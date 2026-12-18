"use client";

import { useEffect } from "react";

const musicHosts = new Map([
  ["open.spotify.com", "spotify"],
  ["music.apple.com", "apple_music"],
  ["soundcloud.com", "soundcloud"],
  ["www.beatport.com", "beatport"],
  ["www.youtube.com", "youtube"],
]);

const socialHosts = new Map([
  ["instagram.com", "instagram"],
  ["tiktok.com", "tiktok"],
  ["x.com", "x"],
  ["twitter.com", "x"],
]);

const events = {
  social: "social_click",
  demo: "demo_submit_click",
  tour_follow: "tour_follow_click",
  music: "music_click",
  mailto: "email_click",
  copy_email: "email_copy",
  ticket: "ticket_click",
};

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (command: "event", name: string, parameters: Record<string, string>) => void;
};

function record(action: keyof typeof events, platform: string) {
  // Never pass unknown URLs, link text, email addresses, or query strings.
  const path = location.pathname.replace(/\/$/, "") || "/";
  const route = /^\/(about|contact|dialogxe|music|privacy|terms|tour)?$/.test(path) ? path : "/404";
  const params = { route, action, platform };
  const analytics = window as AnalyticsWindow;
  const destination = document.documentElement.dataset.gaId;

  try {
    if (destination) {
      // One destination, not a second GTM event in addition to gtag.
      analytics.gtag?.("event", events[action], {
        ...params,
        send_to: destination,
        page_location: location.origin + route,
        page_referrer: "",
      });
    } else {
      // Untagged previews only: inspect in memory without sending any requests.
      (analytics.dataLayer ??= []).push({ event: events[action], ...params });
    }
  } catch {
    // A blocked tag must not interfere with the link or clipboard action.
  }
}

export function recordEmail(action: "mailto" | "copy_email", role?: string) {
  record(action, role === "booking" || role === "management" ? role : "email");
}

function handleLink(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link || link.hasAttribute("data-copy-email")) return;

  if (link.protocol === "mailto:") return recordEmail("mailto", link.dataset.contactRole);
  if (link.protocol !== "https:") return;

  if (link.closest(".bandsintown-widget")) {
    // The widget also renders event details, RSVP, merch and a menu toggle.
    const label = link.getAttribute("aria-label") || link.textContent || "";
    if (link.matches("a.bit-offers, a.bit-offer") && /^(?:(?:get|buy) )?tickets?$/i.test(label.trim())) {
      record("ticket", "bandsintown");
    }
    return;
  }

  const host = link.hostname.toLowerCase();
  const bareHost = host.replace(/^www\./, "");
  if (bareHost === "tstack.app" && link.dataset.analytics === "demo_submit") {
    return record("demo", "tstack");
  }
  if (bareHost === "bandsintown.com" && link.dataset.analytics === "tour_follow") {
    return record("tour_follow", "bandsintown");
  }
  const social = socialHosts.get(bareHost);
  if (social) return record("social", social);
  const platform = musicHosts.get(host) || musicHosts.get(bareHost);
  if (platform) record("music", platform);
}

export default function SiteAnalytics() {
  useEffect(() => {
    // Capture delegated clicks, including nested SVGs and late-mounted ticket links.
    document.addEventListener("click", handleLink, true);
    return () => document.removeEventListener("click", handleLink, true);
  }, []);
  return null;
}

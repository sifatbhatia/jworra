"use client";

import { useEffect, useState } from "react";

const key = "jworra.analytics.v1";
type Choice = "yes" | "no";
type Preference = Choice | "unset" | "blocked" | "loading";

export default function AnalyticsPreferences() {
  const [choice, setChoice] = useState<Preference>("loading");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Defer client-only preferences until after hydration.
    const timer = window.setTimeout(() => {
      const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
      if (privacy.globalPrivacyControl) {
        setChoice("blocked");
        return;
      }
      try {
        const value = localStorage.getItem(key);
        setChoice(value === "yes" || value === "no" ? value : "unset");

      } catch {
        setChoice("blocked");
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function save(value: Choice) {
    try {
      localStorage.setItem(key, value);
    } catch {
      setChoice("blocked");
      setOpen(false);
      return;
    }
    if (value === "no") {
      for (const pair of document.cookie.split(";")) {
        const name = pair.split("=")[0].trim();
        if (!/^_ga(?:_[A-Z0-9]+)?$/i.test(name)) continue;
        document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=jworra.com; SameSite=Lax; Secure";
      }
    }
    const hadAnalytics = choice === "yes" || (choice === "unset" && document.documentElement.dataset.analyticsDefault === "us");
    setChoice(value);
    setOpen(false);
    if (hadAnalytics !== (value === "yes")) window.location.reload();
  }

  if (choice === "loading" || choice === "blocked" || !/^\/privacy\/?$/.test(window.location.pathname)) return null;
  return (
    <aside className="analytics-choice" aria-label="Analytics preferences">
      <style>{`
        .analytics-choice{margin:6rem auto 0;max-width:min(42rem,calc(100% - 2rem));color:#f5f5f5;font:inherit;font-size:13px}
        .analytics-choice section{background:#141414;border:1px solid #535353;padding:14px;max-width:min(350px,calc(100vw - 34px))}
        .analytics-choice p{margin:0 0 9px;line-height:1.45}.analytics-choice a{text-decoration:underline}
        .analytics-choice button{background:#141414;color:inherit;border:1px solid #777;padding:7px 10px;cursor:pointer;font:inherit}
        .analytics-choice button:focus-visible,.analytics-choice a:focus-visible{outline:2px solid #fff;outline-offset:2px}
        .analytics-choice-actions{display:flex;gap:8px;flex-wrap:wrap}
      `}</style>
      {open ? (
        <section>
          <p>Allow optional analytics to help us understand how people use this site? <a href="/privacy/">Privacy Policy</a></p>
          <div className="analytics-choice-actions">
            <button type="button" onClick={() => save("no")}>Decline</button>
            <button type="button" onClick={() => save("yes")}>Allow analytics</button>
            <button type="button" onClick={() => setOpen(false)}>Close</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setOpen(true)}>Analytics preferences</button>
      )}
    </aside>
  );
}

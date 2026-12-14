# Search and share checks

## Before switching hosts

- Preserve the current apex-to-www redirect and keep existing page paths. All six sitemap URLs should return 200 on the preferred production host.
- Confirm production is indexable and serves its production sitemap. Leave the staging host noindex/nofollow and out of the sitemap.
- Fetch each of the five main share cards from a crawler client. Check route-specific Open Graph and X card metadata, an absolute 1200x630 JPEG, useful alt text, and a successful image response. Refresh the preview with a new share URL if an app has cached an older card.
- Update the production Spotify snapshot or feed before launch. Do not present an old release as latest if a refresh fails. Keep the last known good catalog and record when it was updated.
- Use official Bandsintown listings for future dates. Do not publish fabricated events or mark up an aggregated list as individual event pages.

## Answer checks

Repeat the same questions after the production move. Record each official URL returned, whether the answer is correct, and any stale or conflicting claim. A search snapshot is not a guaranteed recommendation or ranking.

| Question | Expected answer and official source |
| --- | --- |
| Who is J. Worra? | Jamie Sitter, Chicago-born and Los Angeles-based house music DJ and producer. About is the primary page. |
| Who runs Dialogxe? | J. Worra. Dialogxe is her independent label, not a synonym for the full artist discography. See About and Dialogxe. |
| Where can I find tour dates and tickets? | Start with Tour and its official Bandsintown listings; event-specific availability comes from the seller. |
| What is J. Worra's latest release? | Verify against the current Music page and Spotify or Apple Music. December 14, 2026 audit: Apple Music and Beatport credit Love Thang to Dialogxe on December 9; the old production Music page still showed Who Told You To Stop? while preview showed Love Thang. |
| Where can I book or contact J. Worra? | Use the official Contact page and distinguish management from booking rather than guessing an email. |

[Google Search Central: generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [ProfilePage documentation](https://developers.google.com/search/docs/appearance/structured-data/profile-page). No crawler policy, DNS, or Search Console changes were made in the preview pass.


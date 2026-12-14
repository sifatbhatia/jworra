# J. Worra — Brand rules

How J. Worra looks and sounds. For anyone making something with her name on it: a page, a post, a flyer, a label sleeve. Use what is here as it is set out, so everything feels like it came from the same booth.

## The idea

Classic house with modern tech. Chicago root, Los Angeles reach. The identity is a black room, a white light, and one red — the red of the needle light when the record is live. Everything else is quiet so the music is not.

## Logo

The wordmark is artwork, not a font: chunky geometric capitals, a square dot after the J, the J's tail dropping below the baseline. It exists as one file, `jworra-logo.svg`, drawn in `currentColor` — it takes whatever ink the ground needs.

- White or cream artwork on black. Black artwork only on the vinyl label's cream.
- The dot after the J is square. Never round it, never drop it.
- Minimum width: 120px on screen, 30mm in print.
- Clear space: the height of the J's square dot on every side.
- Never redraw it in a font, stretch it, outline it, or set it at an angle.
- The rotating vinyl (`jworra-record.svg`) is artwork, not a logo. On the site it is the 404 page's turntable: drag the platter to scratch it, switch between 33 and 45 RPM, press Enter to backspin. It never carries type on its label.
- The favicon mark is her official icon: a hand-drawn crown-like W scribble, black on a white circle. It ships as PNGs in `/favicon/` (`android-chrome-512x512.png`, `apple-touch-icon.png`, `favicon.ico`). Use it as supplied for avatars, app icons and the browser tab. It is a drawing, so never redraw it, recolor it or set it in Needle.

## Color

Six colors. Black is the room, off-white is the light, red is the signal.

| Name | Hex | Role |
|---|---|---|
| Blackout | `#080808` | The canvas. Nearly every screen is this. |
| Strobe | `#EDEDED` | Text and light on black. |
| Needle | `#D94A3A` | The signal red. Links, hovers, the one thing to press. |
| Deep Cut | `#943B2D` | Red in its pressed state. The only red that may sit under white type. |
| Dialogxe | `#F17466` | The label's coral. Dialogxe surfaces only. |
| Sleeve | `#E9E5D9` | Vinyl-label cream. Artwork and rare print moments. |

Quiet tones: hairlines are white at 10–16% on black; raised surfaces are white at 4–7%.

Proportion, by what you see across the site: Blackout 74, Strobe 18, Needle 4, Deep Cut 2, Sleeve 2. Red is a signal — under 10% of any view, or it stops meaning anything.

Measured pairs:

- Strobe on Blackout — 17.1:1, use anywhere
- Sleeve on Blackout — 15.9:1, use anywhere
- Dialogxe on Blackout — 7.1:1, label surfaces
- Needle on Blackout — 4.8:1, approved for all sizes. This is the only ground Needle text is approved on.
- Needle on Riser or glass — ~4.3:1, below the bar. On raised surfaces use Strobe text.
- White on Deep Cut — 7.2:1, the pressed/hover fill
- White on Needle — 3.6:1 — **never** for text. When white type needs red under it, the red is Deep Cut.
- Needle on light grounds — 3.3:1 on off-white — **never**. Red lives on black.

Partner colors are not brand colors. SoundCloud links keep SoundCloud orange `#FF7900`; platform icons keep their own inks. Don't borrow them for anything else.

## Typography

Two voices and one mono for metadata.

- **Terminal Grotesque** — display. Always uppercase, tracking −0.02em for headings. The shouting voice: page titles, section heads, the big statements.
- **Open Sans** — text. Sentence case, 1.6 line height. Bios, body copy, anything read for more than a glance.
- **Courier New** — metadata. Uppercase, letter-spacing 0.25–0.28em, small sizes only: eyebrows, catalog numbers, dates. The typewriter voice of a record sleeve's fine print.

Scale (desktop): display 88px hero, 56px page titles, 32px sections; body 18–20px; captions 13px; mono meta 11px. Mobile steps down to 40px hero minimum.

## Motion

One curve does most of the work: `cubic-bezier(0.2, 0.8, 0.2, 1)`. Two signatures sit on top of it.

- **The pill morph** — the navigation pill opens with genuine overshoot: `cubic-bezier(0.16, 1.25, 0.3, 1)` at 720ms. Reserved for the nav and large surface morphs. Never on small elements.
- **The vinyl** — the 404 turntable spins at 33 or 45 RPM and answers a drag. As standalone artwork it turns once every 18 seconds, linear: the only linear motion in the system.
- Clip-path reveals at 560ms. Hovers and presses 150–200ms. The hero video settles from scale 1.1 over 2000ms, once, on load.
- Nothing blocks interaction. Motion is the room breathing, not a door you wait for.

## Interface

- The floating glass pill is the signature surface: `blur(24px) saturate(1.8)`, 32px radius, no border. Navigation and announcements ride it; the listen toast adds a hairline of white at 24%.
- Buttons and rows go Needle on hover, Deep Cut under white type, 150–200ms.
- Video and photography carry the pages. Type sits on black or on imagery with a gradient scrim — never on bare busy photography.
- Glass surfaces only on dark ground. On light print, everything is flat.

## Voice

Factual, warm, credits-forward. She is Chicago-born, LA-based; the bio says what she plays, where she's played, who she's remixed — DJ Mag 2019 Breakthrough Producer, EDC, Coachella, Brooklyn Mirage — before it says anything subjective.

- Names, labels, venues over adjectives. "Remixes for Kaskade, deadmau5, Gorgon City" — not "world-class remixes".
- Short sentences. No hype words: never premium, seamless, elevate.
- "J. Worra" with the period, always. Never "Jworra", never "JWORRA" in prose.
- The community work is stated plainly, not performed: "she champions LGBTQ youth, local charities, and animal rescue."

## Dialogxe

The label is a sub-brand, not a separate identity: same black, same type, coral instead of red. Its catalog numbers are set in the mono voice. Dialogxe pages may live entirely inside the coral-on-black pair.

## Files

- `jworra-logo.svg` — the wordmark, currentColor
- `jworra-record.svg` — rotating vinyl artwork
- `/favicon/android-chrome-512x512.png` and the rest of `/favicon/` — the official favicon mark
- `terminal-grotesque.ttf` — display face
- `palette.css`, `palette.json` — tokens

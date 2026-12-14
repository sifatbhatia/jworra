// J. Worra brand.config.mjs — the source of the guide. Edit this, then rebuild:
// node ~/.agents/skills/brand-guidelines/template/build.mjs public/guidelines/brand.config.mjs

const GROTESQUE = "'Terminal Grotesque', 'Open Sans', ui-sans-serif, sans-serif";
const OPENSANS = "'Open Sans', ui-sans-serif, system-ui, sans-serif";
const MONO = "'Courier New', ui-monospace, monospace";

export default {
  name: 'J. Worra',
  description: 'How J. Worra looks and sounds: logo, color, type, motion, interface and voice.',
  updated: '2026-12-06',
  overview: 'J. Worra is Jamie Sitter, a Chicago-born, Los Angeles-based DJ and producer fusing classic house with modern tech. This guide covers how the project looks and how it sounds.',
  defaultTheme: 'dark',
  base: '/guidelines/',
  chip: '/favicon/android-chrome-192x192.png',
  heroLogo: '/brand/jworra-logo-white.svg',
  favicon: '/favicon/favicon.svg',
  brandFile: '/brand/brand.md',
  preload: ['/fonts/terminal-grotesque.woff2', '/fonts/opensans-variable.woff2'],
  fonts: [
    { family: 'Terminal Grotesque', src: '/fonts/terminal-grotesque.woff2', weight: '400' },
    { family: 'Open Sans', src: '/fonts/opensans-variable.woff2', weight: '300 800' },
  ],
  type: { display: GROTESQUE, text: OPENSANS, displayWeight: 400, displayTracking: '-0.02em', displayTransform: 'uppercase', labelWeight: 600, labelTracking: '0.14em' },
  motion: { ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fast: 180, base: 320, slow: 560, hero: 720 },
  radius: 14,

  colors: {
    Blackout: '#080808', Strobe: '#EDEDED', Needle: '#D94A3A', 'Deep Cut': '#943B2D',
    Dialogxe: '#F17466', Sleeve: '#E9E5D9', Riser: '#161616', Haze: '#8C8C8C', Hairline: '#232323',
  },

  theme: {
    // The brand lives in the dark. Light exists for print and light-reading contexts only.
    light: {
      canvas: 'Sleeve', rail: '#E5E1D4', surface: '#F2EEE2', tile: '#E3DFD0', tile2: '#DAD5C4',
      fill: 'color-mix(in srgb, #080808 5%, transparent)', fill2: 'color-mix(in srgb, #080808 9%, transparent)',
      ink: 'Blackout', ink2: '#33302A', ink3: '#5D594F', ink4: '#9A9484',
      line: 'color-mix(in srgb, #080808 12%, transparent)', line2: 'color-mix(in srgb, #080808 20%, transparent)',
      focus: 'Deep Cut', accentFill: 'Needle', accentInk: '#FFFFFF',
      band: '#E3DFD0', band2: '#DAD5C4', bandHover: '#D2CDBB',
      heroBg: 'Blackout', heroInk: 'Strobe',
      okBg: '#DCE5D4', okInk: '#33512B', badBg: '#F0D5CF', badInk: '#943B2D',
      swLine: 'color-mix(in srgb, #080808 12%, transparent)',
      shadowPop: '0 0 0 1px rgba(8,8,8,.06), 0 2px 6px rgba(8,8,8,.06), 0 10px 24px -12px rgba(8,8,8,.25)',
    },
    dark: {
      canvas: 'Blackout', rail: '#0E0E0E', surface: 'Riser', tile: 'Riser', tile2: '#1F1F1F',
      fill: 'color-mix(in srgb, #EDEDED 5%, transparent)', fill2: 'color-mix(in srgb, #EDEDED 9%, transparent)',
      ink: 'Strobe', ink2: '#C6C6C6', ink3: 'Haze', ink4: '#555555',
      line: 'color-mix(in srgb, #EDEDED 10%, transparent)', line2: 'color-mix(in srgb, #EDEDED 16%, transparent)',
      focus: 'Needle', accentFill: 'Needle', accentInk: '#FFFFFF',
      band: 'Riser', band2: '#1C1C1C', bandHover: '#242424',
      heroBg: '#050505', heroInk: 'Strobe',
      okBg: '#1C2A17', okInk: '#A9C795', badBg: '#2E1310', badInk: '#F17466',
      swLine: 'color-mix(in srgb, #EDEDED 10%, transparent)',
      shadowPop: '0 0 0 1px rgba(255,255,255,.07), 0 2px 6px rgba(0,0,0,.4), 0 10px 24px -12px rgba(0,0,0,.6)',
    },
  },

  hero: {
    // Vinyl grooves: concentric circles, quiet enough to sit under the title.
    pattern: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><g fill="none" stroke="#EDEDED" stroke-opacity="0.05" stroke-width="1.2">${[70, 92, 116, 142, 170, 200, 232, 266, 302].map(r => `<circle cx="320" cy="320" r="${r}"/>`).join('')}</g></svg>`,
    patternSize: '640px',
    art: { type: 'pattern', motif: 'pixels', alpha: 0.16, accent: 'Needle', accentAlpha: 0.9, size: 1.2, seed: 11 },  },

  pages: [
    {
      file: 'index.html', nav: 'Introduction', title: 'Brand\nGuidelines', cover: true,
      sections: [
        { id: 'overview', eyebrow: 'Overview', },
        { id: 'the-idea', label: 'The idea', body: 'The identity is a black room, a white light and one red — the red of the needle light when the record is live. Everything else stays quiet so the music does not have to. Type is loud or it is invisible: Terminal Grotesque for the shouting, Open Sans for the talking, and a mono whisper for catalog numbers and dates.' },
        {
          id: 'what-we-stand-for', label: 'What we stand for', body: 'Four things decide every page, post and sleeve.',
          inbody: { type: 'numbered', items: [
            { t: 'The music first', d: 'Releases, dates and covers lead. Chrome exists to frame them, then get out of the way.' },
            { t: 'Credits over adjectives', d: 'Labels, venues and names say more than hype ever does. Remixes for Kaskade and deadmau5; never “world-class”.' },
            { t: 'One red, well spent', d: 'Needle is the signal. Under ten percent of any view, or it stops meaning go here, press this.' },
            { t: 'The room stays dark', d: 'Blackout is the canvas because the club is dark. Light mode is for print and daylight reading, not the default.' },
          ] },
        },
        { id: 'about', label: 'About this guide', body: 'This guide is for anyone who makes something with J. Worra’s name on it: a page, a flyer, a sleeve, a post. Use the colors, typefaces, logo files and voice as they are set out here, so everything feels like it came from the same booth.' },
        { id: 'contact', label: 'Contact', body: 'Management: <a href="mailto:jworramgmt@milkhoneyla.com">jworramgmt@milkhoneyla.com</a>. Not sure something is right? Ask before you guess.' },
        { id: 'for-ai', label: 'For AI', body: 'Designing with AI? Give it the brand file: <a href="/brand/brand.md">/brand/brand.md</a>. It holds every rule and links to every file.' },
      ],
    },
    {
      file: 'strategy.html', nav: 'Strategy', title: 'Strategy',
      sections: [
        { id: 'overview', label: 'Overview', body: 'J. Worra is one idea: classic house with modern tech, Chicago root and Los Angeles reach. The brand is built the way her sets are — a dark room, a tight groove, and moments of red that mean something is happening.' },
        { id: 'positioning', label: 'Positioning', body: 'Where the project sits, in four lines.',
          inbody: { type: 'kv', items: [
            ['For', 'Dancers, heads and promoters who live in house and tech house'],
            ['It is', 'The official home of J. Worra: music, dates, the Dialogxe label'],
            ['Unlike', 'Genre-template artist pages and link-in-bio piles'],
            ['Because', 'Everything real is one tap away — the music, the dates, the label — in a room that feels like the clubs she plays'],
          ] },
        },
        { id: 'proof', label: 'Proof', body: 'The brand never claims what it can cite. DJ Mag 2019 Breakthrough Music Producer of the Year. Releases on Higher Ground, Club Sweat, Never Worry Records, Realm, Sink or Swim. Remixes for GRiZ, Gryffin, Gorgon City, Kaskade, deadmau5, Sidepiece. EDC Las Vegas, Coachella, Splash House, Brooklyn Mirage, Spybar, Sound LA.' },
        { id: 'personality', label: 'Personality', body: 'Confident without volume. The swagger is in the credits and the restraint: a mostly black page with one red link says more than a wall of gradient ever could. Warm underneath — the community work is real and stated plainly.' },
      ],
    },
    {
      file: 'logo.html', nav: 'Logo', title: 'Logo',
      sections: [
        {
          id: 'wordmark', label: 'The wordmark', body: 'Artwork, not a font: chunky geometric capitals with a square dot after the J, the J’s tail dropping below the baseline. It is drawn once and never retyped. The file is currentColor — it takes the ink of its ground, so it ships in two ready versions.',
          show: [
            { type: 'logo', label: 'Wordmark', variants: { Light: { src: '/brand/jworra-logo-ink.svg', bg: 'Sleeve' }, Dark: { src: '/brand/jworra-logo-white.svg', bg: 'Blackout', dark: true } } },
          ],
        },
        {
          id: 'grounds', label: 'Grounds', body: 'White or cream artwork on black. Black artwork only on Sleeve cream. The red versions do not exist — the wordmark is never set in Needle.',
          show: { type: 'logoColors', items: [
            { bg: 'Blackout', src: '/brand/jworra-logo-white.svg' },
            { bg: 'Riser', src: '/brand/jworra-logo-white.svg' },
            { bg: 'Sleeve', src: '/brand/jworra-logo-ink.svg' },
          ] },
        },
        {
          id: 'clear-space', label: 'Clear space', body: 'Leave space equal to the square dot of the J on every side. Nothing crosses into it: no type, no photography edges, no second logo.',
          show: { type: 'clearspace', src: '/brand/jworra-logo-ink.svg', srcDark: '/brand/jworra-logo-white.svg', unit: 'calc(min(46cqw, 440px) * 0.037)', mark: 'Deep Cut', label: 'x = the square dot of the J' },
        },
        {
          id: 'minimum-sizes', label: 'Minimum sizes', body: 'Below these sizes the counters fill in and the square dot reads as noise.',
          inbody: { type: 'table', head: ['Version', 'Smallest', 'Where'], rows: [['Wordmark', '120 px on screen · 30 mm in print', 'Headers, flyers, sleeves, decks'], ['Vinyl artwork', '96 px', 'Wherever the record appears as artwork']] },
        },
        {
          id: 'the-vinyl', label: 'The vinyl', body: 'The rotating record is artwork, not a logo. On the site it is the 404 page’s turntable: drag the platter to scratch it, switch between 33 and 45 RPM, press Enter to backspin. It never carries type on its label.',
          show: { type: 'group', blocks: [
            { type: 'html', html: `<div class="g-tile" style="background:#050505;min-height:260px"><img src="/brand/jworra-record.svg" alt="" style="width:min(58%,240px)"><span class="g-tile-tag on-dark">The vinyl on Blackout</span></div>` },
            { type: 'logo', label: 'The favicon mark, avatars and icons', small: true, w: '34%', variants: { Light: { src: '/favicon/android-chrome-512x512.png', bg: 'Sleeve' }, Dark: { src: '/favicon/android-chrome-512x512.png', bg: 'Blackout', dark: true } } },
          ] },
        },
        {
          id: 'misuse', label: 'Misuse', body: 'Use the files as supplied. If a layout seems to need a different mark, ask first.',
          show: { type: 'dodont', rows: [
            { topic: 'Shape', do: 'Scale the file evenly, above the minimum size.', dont: 'Stretch, rotate, outline or round the square dot.' },
            { topic: 'Color', do: 'Strobe or Sleeve on black, black on Sleeve.', dont: 'Set it in Needle, in a gradient, or over busy photography.' },
            { topic: 'Type', do: 'Use the drawn wordmark from the files.', dont: 'Retype J. Worra in Terminal Grotesque — close is not the logo.' },
          ] },
        },
      ],
    },
    {
      file: 'color.html', nav: 'Color', title: 'Color',
      sections: [
        {
          id: 'palette', label: 'Palette', body: 'Six colors and three quiet tones. Blackout is the room, Strobe is the light in it, and Needle is the signal — the red of the record light, kept for the one thing to press. Click a tile to copy its value.',
          show: { type: 'palette',
            items: [
              { c: 'Blackout', role: 'The canvas, nearly everywhere', size: 'big' },
              { c: 'Strobe', role: 'Text and light on black' },
              { c: 'Riser', role: 'Raised surfaces' },
              { c: 'Needle', role: 'The signal: links, hovers, press here', size: 'tall' },
              { c: 'Deep Cut', role: 'Pressed states, red under white' },
              { c: 'Dialogxe', role: 'The label’s coral, its own pages' },
              { c: 'Sleeve', role: 'Vinyl-label cream, print and artwork' },
            ],
            quiet: [{ c: 'Haze', role: 'Secondary text' }, { c: 'Hairline', role: 'Borders on black' }] },
        },
        {
          id: 'proportion', label: 'Proportion', body: 'Target proportions, not measurements: the room stays dark: three quarters of any view is black. Red is a signal, under a tenth of the frame — if two things on a screen are red, one of them is wrong.',
          show: { type: 'proportion', items: [['Blackout', 74], ['Strobe', 18], ['Needle', 4], ['Deep Cut', 2], ['Sleeve', 2]] },
        },
        {
          id: 'combinations', label: 'Combinations', body: 'Contrast decides the pair, not taste. Each tile shows its measured ratio; small text needs 4.5:1. Red lives on black, and white type never sits on Needle — when white needs red under it, the red is Deep Cut.',
          show: { type: 'combos', pairs: [['Blackout', 'Strobe'], ['Blackout', 'Sleeve'], ['Blackout', 'Needle'], ['Blackout', 'Dialogxe'], ['Deep Cut', 'Strobe'], ['Sleeve', 'Blackout']] },
        },
        {
          id: 'misuse', label: 'Misuse', body: 'Pairs that fail text contrast or spend the red.',
          show: { type: 'misuse', pairs: [['Needle', 'Strobe', 'use Deep Cut'], ['Sleeve', 'Needle', 'never'], ['Blackout', 'Hairline', 'borders only'], ['Blackout', 'Deep Cut', 'never']] },
        },
        {
          id: 'night-always', label: 'Night, always', body: 'The product is dark-only. There is no light mode to design for: glass pills, red links and white type all assume the room is black. Light values exist for print and daylight reading — this guide’s light theme is the print interpretation, and the dark theme is the real thing.',
          inbody: { type: 'table', head: ['Role', 'Value', 'Use'], rows: [['Canvas', 'Blackout', 'Every screen'], ['Raised', 'Riser', 'Cards and glass underlays'], ['Text', 'Strobe', 'Everything read'], ['Signal', 'Needle', 'Links, hovers, the one action'], ['Pressed', 'Deep Cut', 'Active fills under white type'], ['Print canvas', 'Sleeve', 'Flyers, sleeves, documents']] },
        },
      ],
    },
    {
      file: 'typography.html', nav: 'Typography', title: 'Typography',
      sections: [
        {
          id: 'typefaces', label: 'Typefaces', body: 'Two voices and a mono whisper. Terminal Grotesque does the shouting — always uppercase, always tight. Open Sans does the talking. Courier New is the fine print on the sleeve: catalog numbers, dates, eyebrows.',
          show: [
            { type: 'specimen', family: GROTESQUE, name: 'Terminal Grotesque', role: 'Display — uppercase always', meta: [['Classification', 'Grotesque'], ['License', 'Open source'], ['Used for', 'Headings, the big statements']], weights: [['Regular', 400]] },
            { type: 'specimen', family: OPENSANS, name: 'Open Sans', role: 'Body and interface', meta: [['Classification', 'Humanist sans'], ['License', 'OFL'], ['Used for', 'Body, labels, buttons']], weights: [['Regular', 400], ['Semibold', 600], ['Bold', 700]] },
            { type: 'specimen', family: MONO, name: 'Courier New', role: 'Metadata', meta: [['Classification', 'Mono'], ['License', 'System'], ['Used for', 'Eyebrows, catalog numbers, dates']], weights: [['Regular', 400], ['Bold', 700]] },
          ],
        },
        {
          id: 'try-it', label: 'Try it', body: 'Type a heading in Terminal Grotesque, then a line of body in Open Sans. Click the line to edit it.',
          show: { type: 'tester', text: 'WHO TOLD YOU TO STOP', size: 88, fonts: [
            { label: 'Terminal Grotesque', family: GROTESQUE, weight: 400, min: 400, max: 400 },
            { label: 'Open Sans', family: OPENSANS, weight: 400, min: 300, max: 800 },
          ] },
        },
        {
          id: 'hierarchy', label: 'Hierarchy', body: 'Loud or invisible, nothing in between. Display is uppercase with tight tracking; the mono whisper is uppercase with wide tracking; everything long-form is Open Sans at sentence case.',
          show: { type: 'hierarchy', items: [
            { role: 'Hero', face: 'Terminal Grotesque', family: GROTESQUE, weight: 400, weightName: 'Regular', size: 88, lh: 1, track: '-0.02em', sample: 'DIALOGXE', transform: 'uppercase' },
            { role: 'Page title', face: 'Terminal Grotesque', family: GROTESQUE, weight: 400, weightName: 'Regular', size: 56, lh: 1.02, track: '-0.02em', sample: 'UPCOMING DATES', transform: 'uppercase' },
            { role: 'Eyebrow', face: 'Courier New', family: MONO, weight: 400, weightName: 'Regular', size: 11, lh: 1.4, track: '0.28em', sample: 'DLX001 · OUT NOW', transform: 'uppercase' },
            { role: 'Section head', face: 'Terminal Grotesque', family: GROTESQUE, weight: 400, weightName: 'Regular', size: 32, lh: 1.05, track: '-0.02em', sample: 'LATEST RELEASES', transform: 'uppercase' },
            { role: 'Body', face: 'Open Sans', family: OPENSANS, weight: 400, weightName: 'Regular', size: 18, lh: 1.6, track: '0', sample: 'Fusing classic house with modern tech, from Chicago to Los Angeles.' },
            { role: 'Caption', face: 'Open Sans', family: OPENSANS, weight: 400, weightName: 'Regular', size: 13, lh: 1.5, track: '0', sample: 'Who Told You To Stop? · 2026' },
          ] },
        },
      ],
    },
    {
      file: 'motion.html', nav: 'Motion', title: 'Motion',
      sections: [
        {
          id: 'curve', label: 'Curve', body: 'One curve does almost everything: fast out, soft landing, no bounce on small things. Use it in place of any default easing.',
          show: { type: 'curve', bezier: [0.2, 0.8, 0.2, 1], note: 'Fifteen of the site’s transitions run on it.' },
        },
        {
          id: 'timings', label: 'Timings', body: 'Quick for small things, slower for the big morphs. The pill nav is the slowest thing on the site and the only overshoot. Click a lane to play it again.',
          show: { type: 'lanes', items: [
            { ms: 180, use: 'Hovers, presses, link color going red' },
            { ms: 320, use: 'Small panels, toasts, toggles' },
            { ms: 560, use: 'Clip-path reveals, menus opening' },
            { ms: 720, use: 'The pill morph — the only overshoot, cubic-bezier(0.16, 1.25, 0.3, 1)' },
          ] },
        },
        {
          id: 'signatures', label: 'Signatures', body: 'Three moves belong to this brand. Anything else moving should have a reason.',
          inbody: { type: 'numbered', items: [
            { t: 'The pill morph', d: 'The navigation pill opens with genuine overshoot — 720ms, cubic-bezier(0.16, 1.25, 0.3, 1). Reserved for the nav and large surface morphs, never small elements.' },
            { t: 'The vinyl', d: 'The 404 turntable spins at 33 or 45 RPM and answers a drag. As standalone artwork it turns once every 18 seconds, linear: the only linear motion in the system.' },
            { t: 'The hero settle', d: 'The hero video opens at scale 1.1 and settles to 1 over 2000ms, once, on load. Never on scroll, never on repeat.' },
          ] },
        },
        { id: 'reduced-motion', label: 'Reduced motion', body: 'With reduced motion on, movement becomes a short fade or nothing. The turntable stops turning. Nothing slides.' },
        {
          id: 'do-and-dont', label: 'Do and don’t', body: 'Calls that come up on every build.',
          show: { type: 'dodont', rows: [
            { topic: 'Overshoot', do: 'Keep it on the pill nav, where it is the signature.', dont: 'Bounce a button, a card or anything pressed daily.' },
            { topic: 'Timing', do: 'Let large surfaces take their 720ms.', dont: 'Make anyone wait for motion before they can act.' },
            { topic: 'Loops', do: 'The turntable spins; the hero video loops.', dont: 'Loop anything else — no pulsing badges, no blinking.' },
          ] },
        },
      ],
    },
    {
      file: 'interface.html', nav: 'Interface', title: 'Interface',
      sections: [
        { id: 'principles', label: 'Principles', body: 'Glass on black, red on hover, type that is loud or invisible. Three rules carry the whole product.',
          inbody: { type: 'numbered', items: [
            { t: 'The glass pill', d: 'The signature surface: blur(24px) saturate(1.8), 32px radius, no border. Navigation and announcements ride it; the toast adds a hairline of white at 24%.' },
            { t: 'Hover means red', d: 'Rows, links and buttons answer a hover by going Needle, fills go Deep Cut under white type, in 150–200ms.' },
            { t: 'Video carries pages', d: 'Type sits on black or on imagery with a gradient scrim — black at 60–80% — never on bare busy photography.' },
          ] },
        },
        {
          id: 'the-pill', label: 'The pill', body: 'The floating nav pill, recreated. Hover the rows — they answer in red.',
          show: { type: 'html', html: `<div class="g-tile" style="background:#050505;min-height:300px;padding:36px 20px"><div style="width:min(100%,420px);background:rgba(80,80,80,.35);backdrop-filter:blur(24px) saturate(1.8);-webkit-backdrop-filter:blur(24px) saturate(1.8);border-radius:32px;overflow:hidden;color:#EDEDED"><div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px 10px 12px;height:56px"><span style="font-family:${GROTESQUE};text-transform:uppercase;letter-spacing:-.02em;font-size:20px">J. Worra</span><span style="font-family:${MONO};font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:#EDEDED">Menu</span></div><div style="border-top:1px solid rgba(255,255,255,.12);padding:8px 12px 14px;display:flex;flex-direction:column;gap:2px">${['Music', 'Tour', 'Dialogxe / Label', 'About'].map((x, i) => `<div style="padding:9px 10px;border-radius:12px;font-size:15px;${i === 1 ? 'background:#943B2D;color:#fff' : 'color:#C6C6C6'}">${x}</div>`).join('')}</div></div><span class="g-tile-tag on-dark">Blur 24 · saturate 1.8 · radius 32 · no border</span></div>` },
        },
        {
          id: 'the-toast', label: 'The toast', body: 'Out-now announcements ride the same glass: a small pill over the hero with the release name and where to listen.',
          show: { type: 'html', html: `<div class="g-tile" style="background:#050505;min-height:220px"><div style="display:inline-flex;align-items:center;gap:12px;padding:12px 20px;background:rgba(255,255,255,.10);backdrop-filter:blur(24px) saturate(1.15);-webkit-backdrop-filter:blur(24px) saturate(1.15);border:1px solid rgba(255,255,255,.24);border-radius:32px;color:#EDEDED"><span style="font-family:${MONO};font-size:10px;letter-spacing:.25em;text-transform:uppercase;color:#8C8C8C">Out now</span><span style="font-size:15px;font-weight:600">Who Told You To Stop?</span><span style="font-size:13px;color:#EDEDED;font-weight:600;text-decoration:underline;text-decoration-color:#D94A3A;text-decoration-thickness:2px;text-underline-offset:3px">Listen</span></div><span class="g-tile-tag on-dark">The announcement toast over the hero</span></div>` },
        },
        { id: 'photography', label: 'Photography and video', body: 'Crowd, booth and cable close-ups, always dark, always with the red of the room in them somewhere. Type never sits on a busy frame without the scrim. No stock brightness, no daylight festival crowds — the brand happens at night.' },
      ],
    },
    {
      file: 'language.html', nav: 'Language', title: 'Language',
      sections: [
        { id: 'voice', label: 'Voice', body: 'Factual, warm, credits-forward. The bio says what she plays, where she has played and who she has remixed before it says anything subjective. Short sentences. No hype.' },
        {
          id: 'traits', label: 'Traits', body: 'Four traits, in the lines the site actually uses.',
          show: { type: 'quotes', items: [
            { q: 'DJ and producer fusing classic house with modern tech.', rule: 'Say what it is first', note: 'One sentence, no adjectives doing the work the nouns should do.' },
            { q: 'Remixes for GRiZ, Gryffin, Gorgon City, Kaskade, deadmau5, Sidepiece.', rule: 'Credits over adjectives', note: 'Names convince; “world-class” never does.' },
            { q: 'Offstage, she champions LGBTQ youth, local charities, and animal rescue.', rule: 'Plain about the real things', note: 'Stated once, factually. Never performed for applause.' },
            { q: 'Out now · Who Told You To Stop?', rule: 'Small words, wide tracking', note: 'Announcements are mono, uppercase, quiet — the red does the shouting.' },
          ] },
        },
        {
          id: 'do-and-dont', label: 'Do and don’t', body: 'The calls that come up in every caption and bio.',
          show: { type: 'dodont', rows: [
            { topic: 'Name', do: 'J. Worra, with the period, in prose.', dont: 'Jworra, JWORRA or j worra — the dot is part of the name.' },
            { topic: 'Bio', do: 'Chicago-born, Los Angeles-based; labels and venues by name.', dont: 'Premium, seamless, elevate, world-class — never.' },
            { topic: 'Announcements', do: 'Out now · title · where to listen.', dont: 'Breathless emoji piles or “YOU WON’T BELIEVE”.' },
          ] },
        },
      ],
    },
    {
      file: 'dialogxe.html', nav: 'Dialogxe', title: 'Dialogxe',
      sections: [
        { id: 'the-label', label: 'The label', body: 'Dialogxe is J. Worra’s independent dance label — a sub-brand, not a separate identity. Same black, same type, same motion; coral instead of red. Its pages may live entirely inside the Dialogxe-on-Blackout pair.' },
        {
          id: 'label-color', label: 'Color', body: 'One swap: where the main brand uses Needle, the label uses Dialogxe coral. At 7.1:1 on black it clears small text, so coral may carry type the main red cannot.',
          show: { type: 'combos', pairs: [['Blackout', 'Dialogxe'], ['Dialogxe', 'Blackout']] },
        },
        {
          id: 'catalog-numbers', label: 'Catalog numbers', body: 'Releases carry catalog numbers in the mono whisper: DLX001, uppercase, tracking wide. The number leads the artwork — never the other way round.',
          inbody: { type: 'table', head: ['Element', 'Spec'], rows: [['Catalog number', 'Courier New · uppercase · 11px · tracking 0.28em'], ['Format', 'DLX + three digits, no space'], ['Placement', 'Above the release title, or on the sleeve spine']] },
        },
      ],
    },
    {
      file: 'resources.html', nav: 'Resources', title: 'Resources',
      sections: [
        {
          id: 'files', label: 'Files', body: 'Everything in this guide, ready to use.',
          show: { type: 'downloads', items: [
            { name: 'Wordmark — dark grounds', desc: 'SVG · strobed white artwork', href: '/brand/jworra-logo-white.svg' },
            { name: 'Wordmark — light grounds', desc: 'SVG · blackout ink artwork', href: '/brand/jworra-logo-ink.svg' },
            { name: 'Wordmark — source', desc: 'SVG · currentColor, takes its ground’s ink', href: '/brand/jworra-logo.svg' },
            { name: 'Favicon mark', desc: 'PNG · her official favicon: avatars, app icons, the browser tab', href: '/favicon/android-chrome-512x512.png' },
            { name: 'The vinyl', desc: 'SVG · rotating record artwork, 18s turn', href: '/brand/jworra-record.svg' },
            { name: 'Terminal Grotesque', desc: 'TTF · the display face', href: '/fonts/terminal-grotesque.ttf' },
            { name: 'Palette', desc: 'CSS and JSON tokens', href: '/brand/palette.css' },
            { name: 'Brand file for AI', desc: 'Markdown · every rule in this guide', href: '/brand/brand.md' },
          ] },
        },
        { id: 'note', label: 'A note', body: 'The logo files are artwork. If something you are making seems to need a different version — a stacked lockup, a red wordmark — it does not. Ask first.' },
      ],
    },
  ],
};

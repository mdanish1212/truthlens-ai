# TruthLens AI — Design Brainstorm

## Three Approaches

### Approach 1: Noir Observatory
**Theme Name**: Noir Observatory
**Very Brief Intro**: A deep, cinematic dark interface inspired by intelligence briefing rooms and surveillance monitors. Think charcoal layers, thin amber accent lines, and typewriter-style monospace headings. Evokes the gravitas of a journalist's war room where truth is under the microscope.
**Probability**: 0.07

### Approach 2: Glassmorphic Clarity
**Theme Name**: Glassmorphic Clarity
**Very Brief Intro**: Translucent frosted-glass panels over a deep navy-to-teal gradient backdrop. Soft diffusion, subtle chromatic aberration edges, and a sense of looking *through* something — like a literal lens. Clean, scientific, almost laboratory-like.
**Probability**: 0.04

### Approach 3: Editorial Brutalism
**Theme Name**: Editorial Brutalism
**Very Brief Intro**: Bold typographic hierarchy with stark black-and-white contrast, oversized serif headlines, and raw geometric borders. Inspired by investigative journalism magazines — serious, authoritative, unflinching. Data presented with the weight of a front-page expose.
**Probability**: 0.02

---

## Chosen Approach: Noir Observatory

### Design Movement
Dark-cinematic intelligence interface — draws from broadcast news tickers, OSINT dashboards, and investigative journalism aesthetics. Think a modernized version of a Situation Room display, but with the elegance of a premium digital product.

### Core Principles
1. **Gravitational Weight** — Every element feels important and deliberate. No decorative fluff. The interface communicates seriousness and authority.
2. **Luminous Hierarchy** — Light exists only where it serves meaning. Subtle warm accents (amber, copper) guide attention through otherwise monochromatic dark spaces.
3. **Precision Typography** — Monospace for data and labels (like a terminal), refined serif for headings (like a newspaper), clean sans for body. Three voices, one conversation.
4. **Controlled Revelation** — Information unfolds progressively. Cards expand, panels slide in, data reveals with purpose — never all at once.

### Color Philosophy
- **Base**: Near-black (#0A0A0C) with warm undertone — not cold blue-black, but the deep dark of a newsroom at night
- **Surface**: Slightly elevated charcoal (#141416, #1C1C1E) — layers of darkness creating depth without color
- **Primary Accent**: Amber gold (#F5A623) — the color of a desk lamp illuminating evidence. Used sparingly for CTAs, active states, and key data highlights.
- **Secondary Accent**: Copper rose (#C67A4A) — warmth for secondary emphasis, progress indicators, and subtle glows
- **Success**: Muted emerald (#2DD4A0) — calm confirmation, not neon green
- **Warning/Danger**: Burnt orange (#E8743A) — urgency without alarm
- **Text Primary**: Off-white (#E8E4DF) — warm white, never clinical pure white
- **Text Secondary**: Dust gray (#8A8680) — recedes naturally into the dark

### Layout Paradigm
**Asymmetric Card Lattice** — Content is organized in a dynamic card grid with varied sizes and aspect ratios, reminiscent of a newspaper layout or mission-control dashboard. Cards have different visual weights. The hero section uses a split composition (text left, visual right). Dashboard uses a 3-column asymmetric grid with featured panels spanning multiple rows.

### Signature Elements
1. **Amber Scan Lines** — Subtle horizontal lines that pulse faintly across cards on hover, evoking a scanning/analysis process
2. **Lens Flare Accents** — Radial gradient halos behind key icons and logos, suggesting the "lens" metaphor
3. **Terminal-Style Labels** — Monospace uppercase labels with a thin left border in amber, marking sections like classified document headers

### Interaction Philosophy
Interactions feel like operating sophisticated equipment. Buttons have a subtle pressure response (scale down on press). Cards lift with a warm glow on hover. Loading states show amber pulsing dots (not spinners) — like a device warming up. Transitions use a cinematic fade-through-black between major sections.

### Animation
- **Entrance**: Staggered fade-up with 60ms delays between items. Cards slide in from below with slight opacity ramp.
- **Hover**: Cards get a 1px amber border glow and lift 2px. Icons pulse once with amber fill.
- **Loading**: Three amber dots pulsing in sequence (wave pattern), 400ms per cycle
- **Page Transitions**: Quick fade through dark overlay (180ms), not slide
- **Data Reveal**: Numbers count up, progress bars fill with amber gradient
- **Easing**: `cubic-bezier(0.23, 1, 0.32, 1)` for entrances, `cubic-bezier(0.77, 0, 0.175, 1)` for exits

### Typography System
- **Headings**: "Playfair Display" — bold serif with high contrast strokes, conveying authority and gravitas
- **Body**: "Source Sans 3" — clean, readable, professional sans-serif
- **Monospace/Data**: "JetBrains Mono" — for API endpoints, scores, labels, and technical content
- **Hierarchy**:
  - H1: 3.5rem, Playfair Display Bold, tracking-tight
  - H2: 2.25rem, Playfair Display SemiBold
  - H3: 1.5rem, Source Sans 3 SemiBold
  - Body: 1rem, Source Sans 3 Regular
  - Label/Meta: 0.75rem, JetBrains Mono, uppercase, tracking-wider

### Brand Essence
**One-line**: TruthLens AI is an investigative intelligence platform for journalists, researchers, and truth-seekers — it doesn't just detect misinformation, it illuminates it.
**Personality**: Authoritative, Precise, Illuminating

### Brand Voice
- Headlines sound like investigative headlines — urgent but measured
- CTAs are direct and action-oriented
- Microcopy adds context and intelligence
- **Example headline**: "See Through the Noise"
- **Example CTA**: "Analyze This Content"
- **Example microcopy**: "Our models cross-reference 47,000 verified sources in under 2 seconds."

### Wordmark & Logo
A stylized eye/lens icon formed by two converging arcs (like camera aperture blades) with a warm amber dot at the center focal point. The wordmark uses Playfair Display for "Truth" and a lighter weight for "Lens" with "AI" in JetBrains Mono. Never in a default system font.

### Signature Brand Color
**Amber Gold #F5A623** — The color of illumination. It represents the moment truth is revealed, the desk lamp in a dark room, the warning light that something doesn't add up. Unmistakably TruthLens.

## Style Decisions
- Dark theme as default (Noir Observatory)
- Amber as the single ownable accent color
- Monospace for all technical/label content
- Serif headlines for authority
- Card-based asymmetric layouts
- Scan-line and lens-flare motifs
- Warm off-white text, never pure white
- Progressive information disclosure pattern

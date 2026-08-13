# BizDNA Card Demo — Design & Build Spec

## Purpose

This is a standalone demo built for two purposes at once:
1. A trial submission for the Aurora418 BizQuest front-end engagement (design problem "a": the BizDNA Card).
2. A reusable portfolio piece proving full-stack + design-craft range, separate from the event-core / distributed-systems portfolio.

Time-boxed build. Priority order matters more than completeness — a polished single card beats three half-finished screens.

---

## The Design Standard (read this before building anything)

The core principle: **state should be feel-able before it's readable.** A user should register "this is good" or "this needs attention" in under a second, from color and motion alone, before they've read a single number.

Two reference languages, translated into rules:

**From EA FC (sports player cards) — consequence as ceremony:**
- A stat reveal is an event, not a render. Numbers count up from 0 (or from previous value), don't just appear.
- Ranking/tier is shown via color and card treatment (border glow, background gradient), not just a label.
- Deltas ("+4 this episode") get their own micro-moment — a small pop-in, a color flash — separate from the base stat display.
- Cards feel "collectible" — intentional framing, not a generic panel with rounded corners.

**From The Sims — legibility at a glance:**
- Every stat/metric has a bar, not just a number. Fill level + color = the message.
- Color bands are consistent and predictable: e.g. green (healthy) → amber (strained) → red (critical). Same bands everywhere in the app.
- No modal or tooltip required to know if something's bad. The color tells you before you read anything.
- Motion on change is a fill/drain, not a jump cut — values visibly move from old state to new state.

**Explicitly avoid:**
- Scarcity/urgency mechanics (countdown pressure, "only X left" framing) — permanently out of scope per the brief.
- Cartoon/game skeuomorphism — this is a business simulation for institutional buyers, not a kids' app. Polish should read as premium/serious, not toy-like.
- Dark patterns of any kind.

---

## Scope for This Demo

Build in this order. Stop and ship if time runs out — each phase is independently demoable.

### Phase 1 (must-have): The BizDNA Card — single size, in-app profile view
- Six-dimension competency profile displayed as a card.
- Each dimension: label, current score (0–100 or whatever scale), a fill bar, a color band (green/amber/red or a brand-appropriate equivalent), and a delta indicator ("+4").
- An archetype label at the top (e.g. "The Strategist") — static/mock for demo, doesn't need real logic.
- On load: stats animate in — count-up numbers + bar fill, staggered slightly per dimension (don't animate all six simultaneously, stagger by ~80–120ms each for a "dealing cards" feel).
- Card has a designed frame/border treatment, not a plain rounded rectangle. Consider a subtle gradient or glow tied to overall performance tier.

### Phase 2 (if time allows): Second size — shareable/exportable format
- Same data, reformatted for a social/export card (portrait or square aspect, bigger type, less chrome).
- This is the one they specifically flagged as needing to be "screenshot-worthy" — treat it as the hero shot.

### Phase 3 (if time allows): MetricsStrip state legibility
- A horizontal strip of 3–5 business metrics (e.g. Cash, Morale, Market Share).
- Each metric: bar fill + color band, no number required to read status.
- Simulate a state change on a button click or timer: bar visibly drains or fills over ~600–800ms, color transitions if it crosses a band threshold.

### Explicitly out of scope for this demo
- Real backend/data — use static/mock JSON.
- Auth, intake flow, journey map, turn pages — not part of the trial ask.
- Third card size (institutional/co-brandable variant) — mention it in the written note, don't build it.
- Any AI/generation logic.

---

## Tech Stack (match their stack exactly)

- React + TypeScript
- Tailwind CSS (utility-first, no separate CSS-in-JS)
- Vite
- Framer Motion for the count-up, stagger, and fill/drain animations (industry-standard, fast to implement, reads as intentional)
- No backend — all data local/mock

---

## Visual Language

### Color system
- Define a small, consistent palette up front — don't let it drift screen to screen.
- Status bands (used everywhere a metric appears): 
  - Healthy — a confident green, not neon
  - Strained — amber/gold, not yellow (yellow reads cheap)
  - Critical — a controlled red, not alarm-red
- Base UI: dark or neutral background so the card/metrics pop as the focal color moments — avoid a busy light UI competing with the stat colors for attention.
- Accent color (brand-agnostic for now): pick one confident accent for archetype labels, deltas, and highlights — used sparingly, not everywhere.

### Typography
- One display typeface for numbers/stats (something with good tabular figures for count-up animations), one for body/labels.
- Numbers should feel substantial — this is the emotional payload of the card. Don't undersize them.

### Motion principles
- Ease-out for anything entering/counting up (fast start, settle at the end — feels responsive).
- Ease-in-out for bar fills/drains (feels physical, not mechanical).
- Stagger, don't simultaneous-fire, when multiple elements animate together.
- Every state change should have a visible transition — nothing should jump/cut, values move through their range.

---

## Data Model (mock)

```ts
interface BizDNADimension {
  id: string;
  label: string; // e.g. "Financial Acumen"
  score: number; // 0-100
  previousScore: number; // for delta calculation
  band: 'healthy' | 'strained' | 'critical'; // derive from score, but keep explicit for demo control
}

interface BizDNAProfile {
  playerName: string;
  archetype: string; // e.g. "The Strategist"
  dimensions: BizDNADimension[]; // exactly 6
  episodeLabel: string; // e.g. "Episode 4"
}

interface BusinessMetric {
  id: string;
  label: string; // e.g. "Cash Runway"
  value: number; // 0-100 normalized
  band: 'healthy' | 'strained' | 'critical';
}
```

Seed 2–3 mock profiles with different archetypes/score distributions so the demo shows range, not just one fixed state.

---

## Build Notes for Cursor

- Component-first: build `BizDNACard`, `StatBar`, `DeltaBadge`, `MetricStrip` as isolated, reusable components — this demo doubles as a "design system foundation" sample, so structure matters, not just the visual output.
- Keep components typed and props-driven (no hardcoded data inside components) — mock data lives in a separate file, gets passed in. This is also just good practice for the eventual real integration.
- Prioritize one polished path over many rough ones — if only Phase 1 gets built, it should look finished, not like a prototype.

### Responsiveness — treat as a demo priority, not an afterthought

The brief lists mobile-first as a Week 4 concern in the real engagement, but for this trial, build mobile-first from the start anyway. Reasoning: they explicitly said a large share of users play on phones and that this will eventually become a mobile app — a submission that already feels native on a phone is a stronger signal than one that merely "doesn't break" on small screens.

Concretely:
- Design the card layout for a phone viewport first, then scale up to tablet/desktop — not the reverse.
- The card should feel like it was composed for a single-hand thumb-scroll, not a shrunk desktop panel: stat bars full-width, type sizes that stay legible without zooming, tap targets sized for touch.
- Test the count-up/stagger motion at phone width specifically — motion timing that feels right on a 27" monitor can feel sluggish or cramped on a 6" screen; adjust stagger/duration per breakpoint if needed.
- If time only allows one polished breakpoint, make it mobile, then confirm desktop doesn't visibly break — not the other way around.

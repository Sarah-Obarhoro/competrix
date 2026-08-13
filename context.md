# BizDNA Player Dashboard — Project Context

Companion file to `design.md`. `design.md` defines how it should look and feel. This file defines what's actually being built, how the project is structured, and what "done" looks like for the 2-3 day window.

Read both files before writing code.

---

## What we're building

A small but real multi-screen application, not a components-in-a-box demo. The brief itself specifies the three contexts the BizDNA card must work in: in-app profile, end-of-episode summary, and cohort standings/institutional reporting. So we build exactly those three, as three connected screens of one app — a **Player Dashboard**.

This is not a clone of BizQuest and doesn't use any of their real product logic, auth, or backend. Fully original, built from the public brief only, on mock data. But it should feel like something with actual users behind it — real navigation, a believable roster of players, consistent state across screens — not a single static page.

---

## The three screens

### 1. Dashboard (Episode Reveal)
The landing screen. Feels like arriving here right after finishing an episode. The current player's BizDNA card is the hero, full reveal animation (count-up, stagger, delta badges) plays on load. Include the player's episode label and archetype prominently.

### 2. Cohort Standings
A roster/leaderboard view: 8-10 mock players, each shown as a compact card variant (not the full hero card, a denser summary — think a leaderboard row or small tile, still color-banded and legible at a glance). This is the "institutional reporting" context — it should read as something a program administrator would actually look at to see how a cohort is doing. Sortable or filterable is a nice-to-have, not required — a well-laid-out static roster is enough.

### 3. Profile Detail
Click into any player from Standings and land here. Shows their full BizDNA card (same hero treatment as Dashboard) plus a simple trend view — even a lightweight sparkline or small bar-over-time per dimension is enough to imply "this player has a history," it doesn't need real charting depth.

Navigation: simple router (React Router), a persistent nav/header so it's clear these are three views of one app, not three unrelated pages.

---

## Timeline: 2-3 days

- **Day 1:** Scaffold, mock data (8-10 profiles, one marked as "current player"), routing between three screens, `BizDNACard` built and working on mobile viewport first. Dashboard screen functionally complete.
- **Day 2:** Cohort Standings screen (compact card variant, roster layout), Profile Detail screen (reuse hero card + simple trend), responsive pass across all three screens.
- **Day 3:** Motion polish (count-up, stagger, delta badges, MetricStrip fill/drain if time allows), final responsive QA on an actual phone, deploy, screenshots/recording for the application note.

If time runs short: Dashboard + Standings are the two screens that most directly prove the "three contexts" claim from the brief and the range of the card (hero vs. compact). Profile Detail's trend view is the first thing to cut or simplify if Day 3 is tight — a static "coming soon" or a single simple bar is fine, it doesn't need to be sophisticated.

---

## Project structure

```
bizdna-dashboard/
├── src/
│   ├── components/
│   │   ├── BizDNACard.tsx          (hero variant — Dashboard, Profile Detail)
│   │   ├── BizDNACardCompact.tsx   (roster variant — Standings)
│   │   ├── StatBar.tsx
│   │   ├── DeltaBadge.tsx
│   │   ├── TrendSparkline.tsx      (Profile Detail — keep simple)
│   │   ├── MetricStrip.tsx         (bonus, if time allows)
│   │   └── NavHeader.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Standings.tsx
│   │   └── ProfileDetail.tsx
│   ├── data/
│   │   └── mockProfiles.ts         (8-10 seeded BizDNAProfile objects, varied archetypes/scores)
│   ├── types/
│   │   └── bizdna.ts               (interfaces from design.md's Data Model section)
│   ├── App.tsx                     (router setup)
│   └── main.tsx
├── design.md
├── context.md
└── README.md
```

---

## Mock data

Seed 8-10 profiles, not 2-3 — Standings needs enough entries to read as a real roster, and varied score distributions (some strong, some struggling, mixed archetypes) so the color-band system actually gets exercised across the range, not just shown once in a best-case state.

Mark one profile as the "current player" (used on Dashboard and reachable directly from Standings/Profile Detail) so there's a consistent identity across screens, the way a real logged-in app would behave.

---

## Definition of done for the trial submission

- Deployed with a public link (Netlify, matches their own deploy target).
- All three screens reachable via real navigation, not just linked in a README.
- Works cleanly on an actual phone browser — test on your own phone, not just dev-tools resize.
- README: one-line description, live link, one line noting this was built as a trial submission for the BizQuest engagement and that it's original work built from the public brief.
- Screenshot or short screen recording of the Dashboard reveal animation, saved separately for the application note.

---

## Explicitly not part of this build

- Any of Aurora418's real code, data, or assets.
- Auth, backend, real API calls — a "current player" concept is simulated via mock data, not a login system.
- The intake flow, journey map, turn pages, or end-of-episode ceremony beyond what's shown on Dashboard.
- The third (co-brandable institutional) card size as a fully separate deliverable — Standings' compact variant covers similar ground; mention the dedicated co-brandable version in the written note rather than building a fourth card format.

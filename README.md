# Crownhold: Chronicles of the Amber Throne

An original, **open-source** royal empire idle and clicker game for the browser.

Begin with a tiny wooden hall in the muddy Village of Brackenford, press coins out of royal wax by hand, and grow into the Kingdom of Vaeloria, the Empire of the Amber Throne, and finally the floating Mythic Vale of Aurelion. Your economy is not a static spreadsheet: **Royal Decrees** rewrite your multipliers, **story delegations** bring hard and lucrative choices, and **Founding New Dynasties** (prestige/rebirth) turns each fallen age into permanent strength.

Everything is **100% client-side** — no accounts, no servers, no external APIs, no fonts or images loaded from CDNs, no tracking, and no paid services. All names, lore, text, icons, and illustrations are original and drawn with pure SVG and CSS shapes (no emoji).

---

## Table of Contents

1. [How to Play](#how-to-play)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Setup & Commands](#setup--commands)
5. [Folder Structure](#folder-structure)
6. [Game-Balance Notes](#game-balance-notes)
7. [Roadmap](#roadmap)
8. [Limitations](#limitations)
9. [Open Source & License](#open-source--license)

---

## How to Play

### Core Loop

1. **Collect coins by royal decree.** Click the big crimson-and-gold Royal Seal (or press **`C`** anywhere outside a text field). Each press earns coins, shows floating `+amount` feedback, and can land a **critical click** (base 3% chance, ×7 payout).
2. **Buy holdings in the Realm tab.** Spend coins on farms, forges, markets, granaries, scriptoria, mints, and more. Each purchase raises that building's base price by **15%**, so costs scale smoothly. Owning **10, 25, 50, 100, 150, and 200** of a building each **doubles** its production — watch the milestone bar under each card. Switch between **×1**, **×10**, and **Max** buying modes at the top of the Realm tab.
3. **Unlock and buy Upgrades.** Charters boost clicks, double specific guild holdings, multiply global income, extend decrees, summon **automatic Royal Scribes** (who click tribute for you every second), and improve offline earnings.
4. **Enact Royal Decrees.** Visit the **Decrees** tab (`3` key). Only one decree is law at a time. Some boost building income at the cost of your click power; others turn clicks into gold fountains, favor Craft & Commerce over Harvest, or discount buildings so you can snap up cheaper holdings. Every decree card shows your **projected Coins/sec and click power** before you spend a coin. You can lift a decree early for free or re-enact to refresh its timer.
5. **Answer Royal Story Events.** Every ~80–125 seconds (faster with the right perks and upgrades) a herald arrives in the right-hand **Court** column with an original story dilemma and 2 choices. Choices grant windfalls, guild booms, click frenzies, free buildings, or gamble on clearly stated odds — occasionally with a small, honest temporary downside. Heralds wait **90 seconds** and leave peacefully if ignored, so going to make tea never costs you progress.
6. **Proclaim New Eras.** Each era has two clear goals shown on the **Era Proclamation** card: own a target number of buildings and hold the coronation treasury fund. Click **Proclaim** to open a celebration ceremony, transform your castle and countryside, unlock three new holdings and two new decrees, and receive a **Charter Gift** of coins.
7. **Found New Dynasties (Prestige / Rebirth).** In the **Legacy** tab (`4` key), you can choose to **Found a New Dynasty** (Coronation). This resets coins, buildings, ordinary upgrades, and era progress back to the Village — but awards **Crown Jewels**, raises your permanent **Dynastic Legacy** production bonus, and keeps every Commendation and Hall of Ancestors blessing forever. Spend Crown Jewels in the **Hall of Ancestors** to make each new reign dramatically faster and stronger.

### Keyboard & Accessibility Controls

| Input | Action |
| --- | --- |
| Mouse click / touch tap on Royal Seal | Collect coins (with floating feedback & critical bursts) |
| `C` (outside inputs/textareas, when no dialog is open) | Collect tribute anywhere on screen |
| `1` – `6` | Switch management tabs (Realm, Upgrades, Decrees, Legacy, Achievements, Stats) |
| `Tab` / `Shift + Tab` | Move keyboard focus through interactive controls |
| `←` / `→` while focused on a management tab | Move to previous / next tab (standard WAI-ARIA tablist behavior) |
| `Space` / `Enter` on a focused button | Activate it (including clicking the seal when it has focus) |
| `Esc` | Close the open dialog and return focus to the button that opened it |

Other accessibility touches:
- Skip-to-content link (`Skip to realm management`) as the first focusable element.
- Focus-trapped dialogs with visible gold/blue focus outlines and focus restoration on close.
- Polite screen-reader live region for major events (era ascensions, commendations, herald arrivals, resets, imports) — deliberately **not** fired on every click so screen readers aren't spammed.
- Static `aria-label` on the Royal Seal to prevent announcement storms, with visible exact payout nearby.
- Two themes (**Parchment** light and **Midnight** dark), a one-click theme button in the header, and a **Calm animations** toggle (plus automatic respect for `prefers-reduced-motion: reduce`).

### Save, Export, Import, Reset

Click **Save & Settings** in the header (disk icon) to open the Court Ledger:
- **Autosave** runs every 15 seconds to `localStorage` (plus a rolling backup copy and a save on tab close/hide when autosave is enabled). You can toggle autosave or press **Save Now**.
- **Offline progress** applies automatically when you return after **60 seconds or more** away and shows a *While You Were Away…* report modal. Decree, buff, and story-event timers **pause** while you are offline.
- **Export** lets you view/copy a portable `CH1.` Base64-encoded save code or download a human-readable **`.json`** file using a local browser `Blob`.
- **Import** accepts either a `CH1.` code or exported `.json` text pasted into the box, or a `.json` file loaded from disk — with a confirmation step, friendly error messages for corrupt data, and deep validation that strips unknown IDs and non-finite numbers.
- **Hard Reset** requires an explicit two-step confirmation and erases all progress, including Crown Jewels and Commendations (while keeping your chosen theme, motion, and autosave preferences).

---

## Features

- **Four distinct eras with evolving lore and art:**
  - **Era I — Village of Brackenford** (timber longhouse, palisade, wheat fields, windmills)
  - **Era II — Kingdom of Vaeloria** (stone-walled castle with slate roofs, scriptoria, scriptorium guild)
  - **Era III — Empire of the Amber Throne** (golden-domed imperial citadel, foundries, grain fleets, observatories)
  - **Era IV — The Mythic Vale of Aurelion, Legendary Realm** (aurora night sky, floating palace on a crystal island, starfall sanctums, spiceway exchanges, phoenix crucibles)
- **Living SVG kingdom panorama:** buildings you buy appear in the countryside and harbor, windmills turn, forge smoke rises, sails bob, crystals hover, and active Royal Decrees such as *Feast of Lanterns* fill the sky with rising lanterns.
- **12 original holdings across 4 economic guilds** (Harvest, Craft, Commerce, Arcana — 3 per guild), with bulk buying (`×1`, `×10`, `Max`), milestone doublings, and guild filter chips.
- **48 upgrades:** click multipliers, critical click upgrades, CPS-share tax upgrades that make clicking scale with your economy forever, two doublers per building, global multipliers, automatic tribute scribes (up to 9 clicks/sec from upgrades plus more from legacy perks), decree duration/cost upgrades, herald frequency, and offline patrols.
- **8 Royal Decrees** that actively reshape the economy with trade-offs and building-cost discounts — plus live before-you-buy income and click-power comparisons.
- **26 original story events (52 hand-written choices and dozens of outcomes)** with weighted probabilities, narrative resolution cards showing the story result and rewards, and timed blessings/boons that pause while you're offline.
- **Prestige / rebirth system ("Found a New Dynasty"):** cube-root **Crown Jewels** currency, permanent **Dynastic Legacy** production bonus per Coronation, and **10 Hall of Ancestors perks** (36 levels total) including an Inheritance Charter that starts new dynasties with starter holdings.
- **36 Achievements ("Commendations of the Realm")**, each awarding a permanent **+2%** global production bonus, filterable by theme.
- **Offline progress** with efficiency/cap upgrades and a summary report.
- **Complete save management:** autosave, localStorage backup key, manual save, `CH1.` code export/copy, `.json` download, text/file import with validation, and two-step hard reset.
- **Stats dashboard:** current reign and lifetime records, guild production share bar, formula breakdown of CPS/click costs and bonuses, and a searchable-by-scrolling Royal Chronicle log (last 150 entries).
- **Responsive & themeable UI:** 3-column sticky desktop workspace on wide screens, smooth single-flow layout with a sticky bottom quick-nav bar on mobile/tablets (with a gold dot when an event awaits your decision), Parchment and Midnight palettes.
- **Original art everywhere:** ~90 bespoke SVG icons, royal crest, heraldic seals, medals, and multi-layer animated landscapes — all drawn in code, zero emoji, zero stock or copyrighted assets.

---

## Tech Stack

- **Framework:** React 19 (`react`, `react-dom`) with function components and hooks.
- **Language:** TypeScript 5.9 (`strict: true`, `noUnusedLocals`, `noUnusedParameters`).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` plus a small custom component layer in `src/index.css` for royal tokens, gradients, and keyframe animations.
- **Build tooling:** Vite 7 with `vite-plugin-singlefile` — `npm run build` outputs a **single self-contained `dist/index.html`** (JS and CSS inlined) you can host on any static file host or open locally.
- **State & engine architecture:** Pure functions for economy, tick stepping, and player actions (`src/engine/*`) separated from React state orchestration (`src/state/GameContext.tsx`). A `stateRef` + 10 Hz `setInterval` loop driven by wall-clock deltas keeps income accurate and supports instant-click responsiveness.
- **Art & audio:** Hand-authored SVG (`<path>`, `<circle>`, `<polygon>`, `<rect>`, gradients, `<textPath>`) and CSS keyframes. **No audio files or sound synthesis** — polish is visual and intentionally sound-free.
- **Storage & files:** Browser `localStorage`, `JSON`, `TextEncoder`/`TextDecoder` + `btoa`/`atob` for `CH1.` codes, `Blob` + `URL.createObjectURL` for `.json` downloads, `<input type="file">` + `File.text()` for imports.
- **External dependencies at runtime:** None. The built bundle makes **zero network requests** after load.

---

## Setup & Commands

### Prerequisites

- **Node.js 18 or newer** (Node 20+ recommended) and `npm`.

### Install & Run Locally (Development)

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
```

This produces `dist/index.html`, a single self-contained HTML file with all code, styles, and SVG art inlined.

Optional strict type check before building:

```bash
npx tsc --noEmit
```

### Preview Production Build

```bash
npm run preview
```

### Static Hosting

Because `vite.config.ts` uses `vite-plugin-singlefile`, the entire game lives in `dist/index.html`. Drop it on any static hosting provider, serve it from a local static server, or distribute it directly. It never contacts a backend.

---

## Folder Structure

```text
crownhold/
├── index.html                        # HTML shell, inline SVG favicon, title & meta
├── package.json                      # Scripts & dependencies (never requires external services)
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # React, Tailwind v4 & single-file build plugins
├── LICENSE                           # MIT License
├── README.md                         # This document
└── src/
    ├── main.tsx                      # React root mount
    ├── App.tsx                       # Overall 3-column layout, header, mobile nav, toasts
    ├── index.css                     # Theme tokens, component classes & keyframes
    ├── types.ts                      # Shared TypeScript interfaces & unions
    ├── data/                         # All game content & balance tables (no logic side effects)
    │   ├── guilds.ts                 # Harvest, Craft, Commerce, Arcana metadata
    │   ├── eras.ts                   # The 4 eras, proclamation goals, theme colors, lore
    │   ├── buildings.ts              # 12 holdings, costs, CPS, milestone list
    │   ├── upgrades.ts               # 48 upgrades & unlock requirement helpers
    │   ├── decrees.ts                # 8 Royal Decrees & modifier effect definitions
    │   ├── events.ts                 # 26 original story events & 52 choices
    │   ├── achievements.ts           # 36 Commendations & their predicates
    │   └── legacy.ts                 # 10 Hall of Ancestors perks & inheritance bundles
    ├── engine/                       # Pure, testable game mechanics
    │   ├── economy.ts                # Modifier computation, bulk costs, unlocks, decree costs & chronicle helpers
    │   ├── tick.ts                   # Pure game-step simulation, buff/decree timers, achievements, offline math
    │   ├── actions.ts                # Pure actions: click, buy, decree, choose event, proclaim, prestige, perks
    │   ├── save.ts                   # State factory, deep sanitization, CH1. codec, localStorage read/write
    │   └── format.ts                 # Number suffixes, CPS, percentage and duration formatting
    ├── state/
    │   └── GameContext.tsx           # Game loop, commits, toasts, modals, shortcuts, import/export, save lifecycle
    └── components/                   # UI components & original SVG artwork
        ├── icons.tsx                 # ~90 hand-drawn SVG icons + RoyalCrest (IconName union source of truth)
        ├── Modal.tsx                 # Accessible focus-trapped dialog primitive
        ├── KingdomScene.tsx          # Evolving multi-layer animated SVG realm panorama
        ├── RoyalSeal.tsx             # Interactive royal seal button + floating numbers feedback
        ├── ThroneSection.tsx         # Left column: vista, seal, blessings, proclamation card
        ├── CourtSection.tsx          # Right column: story events, active decree, mini chronicle
        ├── panels/
        │   ├── ManagePanel.tsx       # ARIA tablist + 6 management tabs with badges
        │   ├── BuildingsPanel.tsx    # Realm buildings, guild filters, buy modes, blueprints
        │   ├── UpgradesPanel.tsx     # Upgrades shop, filters, locked previews, owned list
        │   ├── DecreesPanel.tsx      # Decree cards with projected economy impact
        │   ├── LegacyPanel.tsx       # Found a New Dynasty overview + Hall of Ancestors perks
        │   ├── AchievementsPanel.tsx # 36 Commendations medals & progress
        │   └── StatsPanel.tsx        # Statistics dashboard, economy breakdown & Chronicle log
        └── modals/
            ├── Modals.tsx            # How to Play, Era Ceremony, Prestige confirm, Offline report
            └── SettingsModal.tsx     # Theme, house name, motion, autosave, export/import, hard reset
```

---

## Game-Balance Notes

This section documents how numbers are computed and the targets used while tuning. The engine is deterministic pure math, which allowed automated player-agent simulations to run the actual engine code (`stepGame`, `buyBuilding`, `buyUpgrade`, `enactDecree`, `proclaimNextEra`, `resolveEventChoice`, `performPrestige`) before release.

### 1. Holdings, Costs & Milestones

- **Cost growth:** Each individual holding's cost multiplier per owned unit is **`1.15`**. Buying `n` units starting from `k` owned costs:
  `bulkCost = baseCost × 1.15^k × ((1.15^n − 1) / 0.15) × costMult`
  The same exact geometric series is used for ×1, ×10, and Max (Max uses a closed-form logarithmic inverse corrected by integer boundary checks for float precision). Purchases always buy the exact previewed count or do nothing — you never buy more than you can afford.
- **Twelve holdings (`baseCost` → `baseCps`):**
  | Holding | Guild | Era | Base Cost | Base CPS |
  | --- | --- | --- | --- | --- |
  | Wheatstead Farm | Harvest | 1 | 15 | 0.5 |
  | Tinker's Forge | Craft | 1 | 160 | 3 |
  | Tollbridge Market | Commerce | 1 | 1,800 | 18 |
  | Sunmeadow Granary | Harvest | 2 | 20,000 | 110 |
  | Crown Scriptorium | Arcana | 2 | 220,000 | 620 |
  | Sovereign Mint | Commerce | 2 | 2,400,000 | 3,500 |
  | Imperial Foundry | Craft | 3 | 24,000,000 | 20,000 |
  | Astral Observatory | Arcana | 3 | 270,000,000 | 115,000 |
  | Imperial Grain Fleet | Harvest | 3 | 3,000,000,000 | 660,000 |
  | Spiceway Exchange | Commerce | 4 | 33,000,000,000 | 3,800,000 |
  | Starfall Sanctum | Arcana | 4 | 370,000,000,000 | 22,000,000 |
  | Phoenix Crucible | Craft | 4 | 4,100,000,000,000 | 130,000,000 |
- **Why CPS/cost ratio falls on higher base tiers:** Base CPS rises ~5.5× per tier while base cost rises ~11× per tier. Higher tiers are not instant exponential runaways — **older tiers stay valuable because upgrades and milestones multiply them** (two upgrades per building type at 10 and 40 owned each double that building, and guild/direction decrees swing guilds by ×2–×4).
- **Milestones:** At 10, 25, 50, 100, 150, and 200 owned of a building, base output doubles again (up to ×64 from milestones alone at 200 owned). Buying across a milestone boundary immediately reflects the doubled output in your CPS.

### 2. Multipliers & Click Math

- **Building CPS** sums, over all 12 building types:
  `count × baseCps × milestoneMult × buildingUpgradeMults × guildMults × globalBuildingMult × allMult`
  where `guildMults` multiplies together guild upgrades, the active decree's guild modifiers, and story-event buffs.
- **Global multiplier `allMult`** multiplies `allMult` upgrades/buffs by the **permanent legacy pool**:
  `legacyPool = 1 + (achievementBonus% + dynastyBonus% + bloodlineBonus%) / 100`
  - Commendations: `+2%` each (up to `+72%` for 36 medals).
  - Dynastic Legacy: `+10%` per Coronation completed (`+5%` more per Coronation per level of *Dynastic Momentum*).
  - *Royal Bloodline* perk: `+25%` per level (5 levels).
- **Manual click formula:**
  - `clickBase = (1 + clickFlat) × clickMultipliers(upgrades × decree × buffs × 2^SignetLevel) × allMult`
  - `clickValue = clickBase + cps × clickCpsShare`
  - `clickCpsShare` comes from *Tithe on Every Hand* (+2%), *Royal Excise* (+4%), *Crown Excise on the Provinces* (+6%), *Tribute of the Stars* (+8%), and the *Hereditary Tax Code* legacy perk (+3%/level) — up to **29% of your CPS per click** before decree multipliers!
  - **Critical clicks** deal `clickValue × critMult` (base ×7, upgradeable up to ×35+) with probability `3% + bonuses` (including *Feast of Lanterns* +15%, *Crown of Stars* +25%, event buffs), capped at **85%**.
  - **Design intent:** Early game rewards manual clicking (`C` presses). Mid and late game uses CPS-share upgrades so clicking stays genuinely rewarding beside idle income rather than becoming obsolete.

### 3. Royal Decrees

- **Duration:** Base **150 seconds**, plus *Beeswax & Gold Leaf* (+75s) and *Eternal Wax* (+45s per level, 3 levels → up to **360s** total with everything).
- **Enactment cost:** `max(eraFloor, cps × 45 + clickValue × 20) × decreeCostMult`, where `eraFloor` is 180 (Village), 5,000 (Kingdom), 450,000 (Empire), or 80,000,000 (Legendary Realm). *Seals of Law* halves the fee.
- **Pivoting:** Replacing or lifting a decree is allowed at any time (lifting is free); paying the enactment fee is the natural pacing limiter. In *Harvest of Plenty* and *Imperial Coinage Reform* (and *Coinage* buffs from events), building cost discounts reduce prices while active — **you keep buildings bought at that discounted price**. All cost modifiers add together in a pool clamped to `×0.25` minimum and `×1.5` maximum so prices never reach zero or invert.

### 4. Era Proclamation Thresholds

Eras advance via **Proclamation** rather than silently passing a number bar, and require **both** a building count and a treasury fund you actually pay (returning a smaller Charter Gift). This creates a real strategic choice — *spend coins on more holdings now, or bank them for the next Era?* — and prevents free-gift chains from skipping eras.

| New Era | Realm Name | Buildings Owned | Treasury Fund Paid | Charter Gift (one-time coin windfall) |
| --- | --- | --- | --- | --- |
| II — Kingdom | Kingdom of Vaeloria | 25 | 30,000 | max(5,000, CPS × 60) |
| III — Empire | Empire of the Amber Throne | 110 | 30,000,000 (30M) | max(500,000, CPS × 60) |
| IV — Legendary Realm | The Mythic Vale of Aurelion | 260 | 25,000,000,000 (25B) | max(150,000,000, CPS × 60) |

Charter Gift coins go to your treasury and lifetime stats but **do not** reset or feed `runEarned` (reign coins earned), keeping prestige calculations clean.

### 5. Story Events

- **Schedule:** A herald arrives after a random interval of **80–125 seconds** divided by `eventRateMult` (`1 + 0.35` with *Royal Crier Corps*, plus `+0.20` per level of *Wings on Every Herald*). The first herald of a new save arrives after **40 seconds**.
- **Cooldown between resolved events:** Fresh random interval after a decision so you never get double-popups.
- **Patience window:** 90 seconds. If unanswered, the delegation departs peacefully with only a Chronicle note (never a lost treasury).
- **Windfalls:** Scaled primarily as `seconds of building CPS` (typically 30–260s, higher on risky paid gambles) with **small, era-appropriate minimum floors** so zero-building new players still get meaningful coin rewards without huge flat numbers trivializing a later era's threshold.
- **Anti-frustration risks:** Risky choices risk *opportunity cost* (a smaller fallback payout instead of a big payout), never bankruptcy on top of a failed roll. Choice costs stated as "% of treasury" are fractions of your current coins (always affordable by definition); flat costs have minimum floors clearly shown on the button.
- **Repetition control:** The last 6 event IDs are excluded from draws while fresh alternatives exist.

### 6. Prestige ("Found a New Dynasty") & Legacy Perks

- **Crown Jewels formula (cube root):**
  `jewelsGained = floor( (runEarned / 2,000)^(1/3) )`
  where `runEarned` is coins earned during the current reign (passive production, manual clicks, and story windfalls).
  - Minimum **4 Crown Jewels** required to perform a Coronation (`128,000` coins earned this reign).
  - Cube-root scaling keeps Jewel rewards steady across orders of magnitude (10× more reign earnings ≈ 2.15× Jewels), rewarding frequent reigns *and* deep runs, and keeping perk prices meaningful.
- **Hall of Ancestors:** 10 permanent perks totaling **36 levels** (e.g., *Royal Bloodline* up to +125% all income, *Signet of Command* up to ×16 hand clicks, *Clockwork Scribes* permanent auto-clicks in every reign, *Inheritance Charter* starting bundle of coins and Farms/Forges/Markets, and *Dynastic Momentum* scaling the per-Coronation bonus).
- **Total jewel sink:** Maxing all 36 perk levels costs **17,618 Crown Jewels** in total (about 16,000 of those in the five levels of *Dynastic Momentum*, whose costs are 20, 100, 500, 2,500, and 12,500), so Legendary-era prestige loops stay rewarding long after the basics are maxed.

### 7. Offline Progress

- **Trigger:** Time elapsed since last save (from `lastSavedAt` timestamp) is **≥ 60 seconds** on load, or **≥ 60 seconds** of wall-clock jump while running. Shorter tab switches (2–60 seconds) simulate normal full-speed income in small time chunks so quick tab hops aren't penalized.
- **Efficiency:** **50%** of normal building CPS by default; **80%** with *Lantern Night Patrol*; plus **15% per level** of *Dreaming Treasury* (up to **100%** capped).
- **Maximum counted away time:** **8 hours** base (up to **24 hours** with *Lantern Night Patrol*), plus **4 hours per level** of *Dreaming Treasury* (up to **36 hours** combined).
- **Paused timers during offline:** Active decrees, event buffs/debuffs, and story-event patience timers do **not** tick down while offline earnings are being applied, so you never return to forfeited buffs or lost decrees.
- Offline income counts manual-click share at **0** (it comes from your building CPS only).

### 8. Measured Pacing Targets

Simulations driving the actual engine functions for up to 90 simulated minutes under different play patterns produced these approximate first-reign timings (real human play will vary by event luck, decree choices, and buying habits):

| Milestone | Engaged active play | Casual moderate clicks | Mostly idle after minute 1 |
| --- | --- | --- | --- |
| Proclaim Kingdom (Era II) | ~5.5–5.8 min | ~6–7.1 min | ~5.4–6.5 min |
| Proclaim Empire (Era III) | ~19 min | ~25 min | ~25–26.5 min |
| Proclaim Legendary Realm (Era IV), *no prestige* | ~51 min | ~56 min | ~51–56 min |

- **Typical first prestige window:** Players who push actively earn roughly **15–30 Crown Jewels** within **12–16 minutes** (and ~30–60 by minute 18–25), enough to buy 4–7 early Hall of Ancestors levels in one sitting.
- **Prestige acceleration:** In simulated multi-dynasty runs where the player prestiged for Jewels repeatedly and reinvested in bloodline/signet/inheritance perks, reign lengths dropped sharply (from ~17 minutes for the first decent run down to ~3–6 minute farming runs after a handful of Coronations), while players chasing Legendary Realm either push one ~50-minute grand first reign or reach it far faster with a couple of Coronations behind them. Both approaches are deliberately viable.

---

## Roadmap

Crownhold is complete and playable as released under the MIT License. Here are ideas an open-source community could build next:

1. **Extended Chronicle Eras & Monarchs:** Optional Era V ("Celestial Dominion") or named monarch generations with tiny flavor portraits and dynasty histories.
2. **Royal Vassals & Diplomacy:** Sub-kingdoms on a small SVG realm map you can befriend, vassalize, or trade with — adding passive treaty modifiers.
3. **Seeded Runs & Daily Sovereign Challenge:** Deterministic seeded story-event sequence mode with local leaderboard-free personal best times.
4. **Build Queue / Auto-Build Rules:** Optional steward standing orders ("Auto-buy Farms when above 10,000 coins") for late-game automation.
5. **Localization Support:** Extract text strings into locale dictionaries so community translations can be contributed without touching engine code.
6. **Modding Hook:** A documented JSON pack loader (client-side file upload only) for fan-made buildings, events, and decrees without compromising save safety.
7. **More Achievements & Perks:** Additional Commendations for speed challenges (reach Kingdom within X minutes) and higher Legendary-era perks.

---

## Limitations

Honest limitations of this release:

1. **Local-only storage:** Saves live in your browser's `localStorage`. Private/incognito windows, clearing site data, switching browsers, or using another device won't carry your realm over unless you export a save code or `.json` file. Import/Export is manual, not automatic cloud sync.
2. **No sound:** Per design, polish is purely visual (no audio or Web Audio synthesis); there is also no audio toggle because the game is silent.
3. **Offline model is simplified:** Offline earnings come from your building production per second (including decrees and buffs active at save time, whose timers pause offline), not simulated clicking, windfalls, or building purchases while away.
4. **Large-number suffix range:** Formatting switches to letter abbreviations (`K`, `M`, `B`, `T`, `Qa`, `Qi`, … up to `Dd` = `10^36`) above `10,000` to stay readable. Beyond `10^36` values keep grouping in the highest suffix tier, and imported state numbers are clamped to finite safe caps (`1e250`) to prevent corrupted saves from causing `Infinity`.
5. **Single-profile:** One active save per browser origin (you can keep separate saves as exported `.json` files and import them to switch). Two tabs open on the same browser profile are not synced in real time — the last tab to autosave wins.
6. **Balance horizon:** Pacing is tuned and simulated for human-scale play (roughly 0.3–4 clicks/sec and normal purchase speeds). External auto-clicking macros can still outpace early click unlocks, and automated balance simulations approximate patterns of human behavior rather than every possible min-max strategy.
7. **Accessibility scope:** The game works with keyboard navigation and screen-reader semantics, and includes Calm Motion and two high-contrast themes, but has not been formally audited by a professional third-party accessibility lab.

---

## Open Source & License

- **License:** MIT License (see `LICENSE`) — free to play, study, modify, fork, and redistribute, including in commercial and non-commercial projects, under the terms of the MIT License.
- **Originality:** All lore, dynasty and building names (*Brackenford, Vaeloria, the Mythic Vale of Aurelion, Tinker's Forge, Phoenix Crucible*, and all characters like Miller Fenwick, Pip, Lady Mirelle, Chancellor Oswin, Prince Corvax, etc.), all flavor text, all 26 story events, and all SVG/CSS icons and landscapes were created specifically for this project.
- **Zero third-party media:** No emoji glyphs, no external icon libraries, no downloaded fonts, no stock images, and no copyrighted IP references.
- **Privacy by design:** No accounts, no analytics, no cookies for tracking, no external API calls — the game cannot send your data anywhere because it never makes network requests.

> Built with AI assistance via Arena, maintained by empirebyyuvi.

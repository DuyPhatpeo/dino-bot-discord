# AI Agent Guide: Design Intelligence, Taste & Craft Architecture

This guide coordinates AI agents (Antigravity, Cursor, Claude Code, GitHub Copilot) working on the **DinoBot Discord** project, orchestrating a synergistic design triad of three specialized skills located in `.agents/skills/`:
1. **UI/UX Pro Max**: Design intelligence database, offline BM25 search engine, UX rules & stack guidelines.
2. **Taste Skill (`design-taste-frontend`)**: Anti-slop aesthetic direction, bespoke spatial tension, authentic gaming/tech personality, and copywriting registers.
3. **Impeccable**: Craft floor standards, art direction, heuristic critique, and targeted refinement playbooks (`polish`, `bolder`, `quieter`, `harden`, `audit`).

---

## 1. Skill Architecture & Locations

All three skills are installed locally in the workspace at `.agents/skills/`:

```
.agents/skills/
├── ui-ux-pro-max/          # Design Intelligence, Local Database & Pattern Search
│   ├── SKILL.md            # Skill specification & query contract
│   ├── data/               # 80 styles, 194 palettes, 74 font pairings, 141 UX rules
│   ├── references/         # quick-reference.md, pro-rules.md, stack guidelines
│   └── scripts/search.py   # Offline BM25 local search engine (zero-dependency Python)
│
├── taste-skill/            # Anti-Slop Frontend, Taste & High-Aesthetic Craft
│   ├── SKILL.md            # Taste philosophy, visual tension & execution gates
│   ├── references/         # cards.md, layout-v4.md, moments.md, copy-registers.md, scenes.md
│   ├── library/            # palettes.json, type.json
│   ├── assets/             # system.css, system.js, effects, starter.html
│   └── scripts/            # gate.mjs, consistency.mjs, copy-lint.mjs
│
└── impeccable/             # Art Direction, Craft Standards & Heuristic Auditing
    ├── SKILL.md            # Execution framework & playbooks catalog
    ├── reference/          # craft-floor.md, critique.md, audit.md, polish.md, etc.
    └── scripts/            # Context loading and inspection scripts
```

---

## 2. Skill Routing Matrix (Who Owns What)

When approaching any frontend, design, or UI/UX task in DinoBot, determine ownership using this matrix:

| Task Domain | Primary Skill | Secondary Skill | When & How to Use |
| :--- | :--- | :--- | :--- |
| **Feature Pattern & Token Search** | `ui-ux-pro-max` | `taste-skill` | Query UI layout patterns, conversion flows, and stack best practices via `search.py`. |
| **Aesthetic Vision & Anti-Slop Direction** | `taste-skill` | `impeccable` | Consult `references/cards.md`, `layout-v4.md`, and `moments.md`. Eliminate generic AI templates and cookie-cutter grids. |
| **Color Harmonization & Theme Tokens** | `ui-ux-pro-max` | `taste-skill` | Maintain strict alignment with DinoBot's Gaming Dark Palette (`#171a21`, `#202430`, Emerald `#10b981`, Discord Blurple `#5865F2`). |
| **Micro-Interactions & Dealing Moments** | `taste-skill` | `impeccable` | Design 1–2 memorable "dealt moments" (e.g., interactive command drawer, mascot idle motions, audio wave preview). |
| **Copywriting & Voice Calibration** | `taste-skill` | `impeccable` | Apply `copy-registers.md` and `copy-moves.md`: direct, confident, punchy gaming tone with zero fluff. |
| **Structural Design Review (P0–P3)** | `impeccable` | `taste-skill` | Run heuristic critique (`reference/critique.md`) on hierarchy, alignment, visual weight, and contrast. |
| **Visual Tone Refinement** | `impeccable` | `taste-skill` | If UI looks flat or timid, execute `bolder.md`; if noisy or cluttered, execute `quieter.md`. Run `polish.md` for finish. |
| **Edge Cases & Responsive Hardening** | `impeccable` | `ui-ux-pro-max` | Execute `harden.md` for long command names, text overflow, 375px mobile breakpoint, and touch targets ≥ 44px. |
| **Technical Pre-Delivery QA Checklist** | `ui-ux-pro-max` | `impeccable` | Enforce `references/pro-rules.md`: WCAG AA 4.5:1, zero layout shift (CLS), keyboard focus visible, reduced motion. |

---

## 3. The 4-Stage Synergistic Workflow

Every UI change or new component development must follow this four-stage pipeline:

```mermaid
flowchart LR
    A["Stage 1: Discover<br/>(UI/UX Pro Max)"] --> B["Stage 2: Taste & Tone<br/>(Taste Skill)"]
    B --> C["Stage 3: Implement & Craft<br/>(Tailwind v4 + Framer)"]
    C --> D["Stage 4: Critique, De-slop & Polish<br/>(Impeccable + Pro Max)"]
```

### Stage 1: Discover & Presets (`ui-ux-pro-max`)
*Before writing component code*, query the local offline database for verified patterns:
```bash
# Search for design system recommendations tailored to gaming / dark tech
python .agents/skills/ui-ux-pro-max/scripts/search.py "gaming discord dark" --design-system

# Query interactive component patterns (e.g., modal, drawer, filter tabs)
python .agents/skills/ui-ux-pro-max/scripts/search.py "tabs filter drawer" --domain ux

# Query React / Tailwind CSS stack rules
python .agents/skills/ui-ux-pro-max/scripts/search.py "react tailwind" --stack
```

### Stage 2: Aesthetic Vision & Taste Direction (`taste-skill`)
1. **Surface Classification**: DinoBot Web is a **Gaming Companion & Developer Tool** landing/docs interface. It requires confidence, high visual energy, and authentic community feel.
2. **Apply Taste Principles**:
   - **No AI Slop**: Avoid standard centered text on purple mesh gradients, uniform rounded cards with equal padding, and generic floating bubbles.
   - **Equal Edges & Spatial Rhythm**: Group related controls with asymmetrical rhythm. One clear hero moment per screen viewport.
   - **Authentic Copy**: Short, punchy Discord gamer voice. State what DinoBot does immediately without marketing hyperbole (`copy-registers.md`).
   - **Real Product Visuals**: Show real Discord command cards, active audio equalizer bars, and live moderation logs instead of abstract 3D placeholders.

### Stage 3: Implementation & Craft Standards (`Tailwind CSS v4` + `Framer Motion`)
- **Theme Variables**: Adhere to established project tokens in [web/src/index.css](file:///d:/SourceCode/projects/dino-bot-discord/web/src/index.css):
  - Canvas background: `#171a21`
  - Elevated surfaces / cards: `#202430`
  - Surface borders: `rgba(255, 255, 255, 0.08)`
  - Dino Emerald accent: `#10b981` (hover `#059669`, ring glow `#34d399`)
  - Discord Blurple secondary: `#5865F2` (hover `#4752c4`)
- **Motion Standards**:
  - Use Framer Motion springs (`type: "spring", stiffness: 300, damping: 25`).
  - Animate only hardware-accelerated properties (`opacity`, `transform: translate, scale`).
  - Honor `prefers-reduced-motion` at all times.
- **Iconography**:
  - Lucide React SVG icons exclusively.
  - No bare emojis used as interface icons. Always set `aria-hidden="true"` or proper label.

### Stage 4: Heuristic Audit, De-slop & Polish (`impeccable` + `ui-ux-pro-max`)
Before shipping or committing changes:
1. **Impeccable Craft Floor & Critique** (`.agents/skills/impeccable/reference/critique.md`):
   - Assess P0–P3 hierarchy flaws.
   - Run `.agents/skills/impeccable/reference/polish.md` to tighten padding, borders, and typography tracking.
   - If UI feels generic, run `bolder.md` to inject distinct emerald accent lines or Discord badge textures.
2. **UI/UX Pro Max Pre-Delivery Checklist** (`references/pro-rules.md`):
   - [ ] Contrast ratio ≥ 4.5:1 for body copy against `#171a21` / `#202430`.
   - [ ] All interactive touch targets ≥ 44×44px with visible `cursor-pointer`.
   - [ ] Smooth transition duration (150ms–300ms) on hover/focus/active.
   - [ ] Fully responsive on 375px (Mobile), 768px (Tablet), 1024px (Laptop), 1440px+ (Desktop).
   - [ ] Zero horizontal scrollbar or viewport overflow.
   - [ ] Visible keyboard focus indicator (`focus-visible:ring-2 focus-visible:ring-emerald-500`).

---

## 4. Practical Agent Commands Quick Reference

### UI/UX Pro Max Search Examples
```bash
# Design system overview for gaming/bot interfaces
python .agents/skills/ui-ux-pro-max/scripts/search.py "gaming bot dark" --design-system

# Typography pairing search
python .agents/skills/ui-ux-pro-max/scripts/search.py "gaming modern bold" --domain typography

# Mobile responsive navigation patterns
python .agents/skills/ui-ux-pro-max/scripts/search.py "mobile navigation menu" --domain ux
```

### Taste Skill Reference Guides
- `.agents/skills/taste-skill/references/cards.md`: High-taste card patterns, asymmetrical borders, and badge treatments.
- `.agents/skills/taste-skill/references/layout-v4.md`: Breakout grids, single-screen clarity, and edge alignment.
- `.agents/skills/taste-skill/references/moments.md`: Designing memorable interactive micro-moments.
- `.agents/skills/taste-skill/references/copy-registers.md`: Crisp, direct copywriting without AI slop buzzwords.
- `.agents/skills/taste-skill/references/scenes.md`: Subtle canvas lighting and ambient gamer background effects.

### Impeccable Playbooks Catalog
- `.agents/skills/impeccable/reference/craft-floor.md`: Baseline craft standards and forbidden AI patterns.
- `.agents/skills/impeccable/reference/critique.md`: Comprehensive heuristic design critique rubric.
- `.agents/skills/impeccable/reference/polish.md`: Micro-tuning spacing, micro-borders, and typography hierarchy.
- `.agents/skills/impeccable/reference/bolder.md`: Amplifying personality, contrast, and visual tension.
- `.agents/skills/impeccable/reference/quieter.md`: Calming down overly saturated or visually noisy sections.
- `.agents/skills/impeccable/reference/harden.md`: Stress-testing responsive limits, extreme character lengths, and fallback states.
- `.agents/skills/impeccable/reference/audit.md`: Deep technical audit (A11y, performance, mobile ergonomics).

---

## 5. Project Invariants & Conventions

1. **Monorepo Structure**:
   - `bot/`: Discord.js v14 bot runtime (34 commands across 5 modules: Music, Moderation, Fun, Utility, Slash).
   - `web/`: React 19 + Vite + Tailwind CSS v4 web application.
   - `package.json`: Root package managing monorepo scripts.
2. **Design System & Durable Artifacts**:
   - `PRODUCT.md`: Authoritative source of product truth, user personas, core positioning, and principles (Impeccable schema 1).
   - `DESIGN.md`: Authoritative source of design system tokens (YAML frontmatter) and visual guidelines (Impeccable/Taste Skill schema 1).
   - `.impeccable/config.json`: Build path runtime configuration (`{"buildPath": "code"}`).
   - `.agents/skills/taste-skill`: Canonical installation of Taste Skill (frontmatter: `design-taste-frontend`).
3. **Version Synchronization**:
   - Every release version must be synchronized across: root `package.json`, `bot/package.json`, `web/package.json`, `web/src/data/botData.js`, and `README.md`.
4. **Language Rules**:
   - Code comments: **English**.
   - Git commits: **English** using Conventional Commits (`feat`, `fix`, `style`, `refactor`, `perf`, `chore`).
   - Chat interactions: **Vietnamese** (as per user instruction).
5. **Tool Execution on Windows**:
   - PowerShell scripts and npm commands must use `cmd.exe /c "npm ..."` or direct node/npx executions when execution policies are restricted.

# Dota2-Hero-Forge

A full-stack custom **Dota 2 (Patch 7.41+)** hero design studio that transforms short hero concepts into tournament-viable hero blueprints—complete with structured abilities, Patch 7.41+ Innates, Aghanim's Scepter & Shard upgrades, interactive Lv 10–25 Talent Trees, live Level 1–30 stat simulation, faction-matched dark atmosphere, and a curated **400-piece painterly WebP artwork library (200 hero portraits + 200 spell icons)**.

[Preview](#preview) · [Example Outputs](#example-outputs) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [API Reference](#api-reference)

---

## Preview

![Dota2-Hero-Forge interactive demo](assets/demo.gif)
*Local build capture: prompting `"Astral Duelist"`, scrubbing live Level 1–30 stats, swapping WebP portrait and spell artwork in the Art Lightbox, and exporting a 512×512 PNG.*

| Ranged Support | Strength Archetype |
| :---: | :---: |
| <img src="https://github.com/user-attachments/assets/c209d31b-5ae5-45dd-a6c6-bff040eee1eb" alt="Ranged support preview" width="420" /> | <img src="https://github.com/user-attachments/assets/ebfc13de-f65d-4dce-a687-fa267c75ac26" alt="Strength archetype preview" width="420" /> |

## Example Outputs

Inspect validated hero exports (Markdown sheet + JSON blueprint) without running the app locally:

| Hero | Archetype | Faction | Exports |
| --- | --- | --- | --- |
| **Aethel** — *The Star-Bound Duelist* | Universal · Melee · Mid Carry | Radiant | [Markdown](examples/aethel.md) · [JSON](examples/aethel.json) |
| **Magma Vane** — *The Molten Bulwark* | Strength · Melee · Offlane Vanguard | Dire | [Markdown](examples/magma-vane.md) · [JSON](examples/magma-vane.json) |
| **Prismata** — *The Refractionist* | Intelligence · Ranged · Tactical Support | Radiant | [Markdown](examples/prismata.md) · [JSON](examples/prismata.json) |

<details> <summary>Expand dossier screenshots (Aethel, Magma Vane, Prismata)</summary>

<br />

* **Aethel — *The Star-Bound Duelist***\
  <img src="https://github.com/user-attachments/assets/44520ca1-afe1-4caa-a9b4-b896a48c655e" alt="Aethel dossier" width="820" />

* **Magma Vane — *The Molten Bulwark***\
  <img src="https://github.com/user-attachments/assets/08bfa159-f4cb-48a3-bd16-b6b6f6111376" alt="Magma Vane dossier" width="820" />

* **Prismata — *The Refractionist***\
  <img src="https://github.com/user-attachments/assets/60185929-e2f2-443e-8d84-130c72b4826b" alt="Prismata dossier" width="820" />

</details>

---

## Features

### Hero Blueprint Generation (Patch 7.41+)

* **Structured JSON Generation**: Powered by a server-side Express API (`/api/forge-hero`) using the `@google/genai` SDK with strict JSON schema enforcement, automatic retry on transient errors, and a validation/repair pass so blueprints are always complete.
* **Patch 7.41+ Design Guardrails**:
  * No retired Hero Facets—uses a unified hero kit with a hero-level **Innate Ability** and a 4-tier **Talent Tree (Levels 10, 15, 20, 25)**.
  * Anchored Dota 2 baselines for Lv 1 attribute budgets, stat gains, movement speed (270–340), starting armor, attack range, mana costs, and cooldown scaling.
  * Explicit Dota 2 mechanical rules in ability summaries: targeting type, damage type (`Physical` / `Magical` / `Pure`), dispel rules, and Debuff Immunity interactions.
* **Flexible Prompting**: Start with a blank prompt to describe your own hero archetype, click any of the built-in presets right underneath, or add optional **Avoid / Originality Notes** to steer clear of specific mechanics.

### Interactive Dota 2 Hero Dossier

* **Auto-Match Faction Atmosphere**: Subtle dark theme atmosphere automatically shifts to match the active hero's faction—emerald twilight for **Radiant**, smoldering crimson-charcoal for **Dire**, and obsidian basalt for **Neutral**.
* **Live Level 1–30 Stat Scrubber**: Drag the slider or jump between `Lv 1`, `Lv 15`, `Lv 25`, and `Lv 30` to inspect live scaled **Strength / Agility / Intelligence**, **Health** (`120 + STR × 22`), **Mana** (`75 + INT × 12`), **Armor** (`base + bonus AGI / 6`), and **Attack Damage** (including Universal `0.45×` all-attribute scaling).
* **Interactive Talent Tree**: Click left or right choices at Levels 10, 15, 20, and 25 to plan a build (with Lv 27–30 dual-unlock notes and reset support). Selections persist per hero.
* **Organized Dossier Tabs**: Switch cleanly between **Abilities & Innate**, **Talents & Aghanim's**, **Lore & Voices**, and **Full Sheet**, or click any painted Q/W/E/R icon in the Hero Stage to jump directly to that ability.

### 400-Artwork WebP Library (200 Heroes + 200 Spells)

* **Zero-Latency Local Art Library**: Includes **200 unique dark-fantasy hero portraits** and **200 spell icons**, compressed to WebP (\~6 MB total images, \~6.9 MB production build).
* **Smart Theme Matching & Swapping**: Automatically pairs newly forged heroes and Q/W/E/R abilities with thematically matched portraits and spell icons while avoiding recent repeats.
* **Art Lightbox & Downloads**: Click any portrait or spell icon to inspect it, search/filter all 200 portraits or 200 spell icons to swap artwork manually, shuffle artwork with one click, or download cropped portraits and 512×512 PNG spell icons.

### Local Hero Roster & Exports

* **Persistent Draft Pool (24-Hero Cap)**: Automatically saves up to **24 forged heroes** in browser `localStorage`—including custom portrait/spell overrides and selected talent builds—with quick switching, collapsible Forge controls, and full delete support.
* **One-Click Exports**: Copy a formatted **Markdown** hero sheet to the clipboard or download the raw structured **JSON** blueprint.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons |
| **Backend** | Node.js, Express 4, `tsx`, `@google/genai` |
| **Assets** | 200 Hero Portraits + 200 Spell Icons (WebP spritesheets & standalone plates) |
| **Persistence** | Browser `localStorage` (24-hero cap roster, artwork overrides, talent selections) |

---

## Project Structure

```text
├── server.ts                      # Express server, /api/forge-hero route, Vite dev middleware & prod static serving
├── index.html                     # HTML entry point & typography imports
├── package.json                   # Scripts & dependencies
├── .env.example                   # Required environment variables template
├── examples/                      # Exported sample hero blueprints (Markdown + JSON)
└── src/
    ├── main.tsx                   # React root mount
    ├── index.css                  # Tailwind CSS v4 styles & dark studio tokens
    ├── App.tsx                    # Workspace layout, roster state, faction atmosphere & forge workflow
    ├── types/
    │   └── hero.ts                # Hero blueprint types, JSON schema, presets, validator & Markdown exporter
    ├── lib/
    │   ├── artCatalog.ts          # 200 hero portraits & 200 spell icons catalog + theme-matching selector
    │   ├── dotaStats.ts           # Patch 7.41+ Level 1–30 stat, HP, Mana, Armor & Attack Damage calculator
    │   ├── abilityFormat.ts       # Ability prose parser & scaling number highlighter
    │   └── theme.ts               # Attribute accent themes & Radiant/Dire/Neutral faction atmospheres
    ├── components/
    │   ├── ForgeControls.tsx      # Hero Concept textarea, preset selector & optional avoid notes
    │   ├── HeroRosterBar.tsx      # Saved Hero Roster (24-hero cap) bar & Forge sidebar toggle
    │   ├── HeroDossier.tsx        # Hero Stage, Lv 1–30 scrubber, tabs, Abilities, Talents, Lore & Full Sheet
    │   ├── HeroArtwork.tsx        # Portrait/spell crop renderer, searchable Art Lightbox & PNG downloader
    │   ├── DotaEmblems.tsx        # Custom SVG Attribute, Faction, Complexity & Aghanim's emblems
    │   └── AnimatedStatValue.tsx  # Tabular numeric transition helper for stat readouts
    └── assets/
        └── images/                # Compressed WebP hero portraits, spell sheets & forge backdrop
```

---

## Getting Started

### Prerequisites

* **Node.js 20+** and **npm**
* A **Gemini API key** (`GEMINI_API_KEY`)

### 1. Clone & Install

```bash
git clone https://github.com/RakeshaHG/Dota2-Hero-Forge.git
cd Dota2-Hero-Forge
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and set your Gemini API key:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="your_gemini_api_key_here"
PORT=3000
```

> **Note:** `GEMINI_API_KEY` is used strictly on the server inside `server.ts` and is never exposed to the browser bundle.

### 3. Run in Development

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express + Vite middleware dev server on port `3000` |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm run start` | Runs the production Express server (`tsx server.ts` or configured `package.json` entry) serving `dist/` and `/api/*` |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist/` build artifacts |

---

## API Reference

### `POST /api/forge-hero`

Generates and validates a complete Patch 7.41+ Dota 2 hero blueprint.

**Request Body**

```json
{
  "concept": "A Universal melee tempo duelist who tethers enemies with astral threads",
  "avoidNotes": "Avoid Io tether healing or global teleports"
}
```

**Response (`200 OK`)**

```json
{
  "hero": {
    "name": "Hero Name",
    "title": "The Hero Title",
    "faction": "Radiant",
    "primaryAttribute": "Universal",
    "attackType": "Melee",
    "complexity": 2,
    "roles": ["Carry", "Escape", "Initiator"],
    "baseStats": { "...": "..." },
    "innate": { "...": "..." },
    "abilities": [ "...Q, W, E, R..." ],
    "talents": [ "...Lv 10, 15, 20, 25..." ],
    "aghanims": { "scepter": "...", "shard": "..." },
    "lore": "...",
    "voiceLines": ["...", "...", "..."],
    "visuals": { "artCaption": "...", "primaryColor": "#...", "secondaryColor": "#..." }
  },
  "repaired": false
}
```

> **Error Handling & Repair Pass:** Transient upstream errors (`429` / `5xx`) trigger an automatic retry. If the model returns incomplete or slightly malformed fields, the server runs a validation/repair pass and returns `"repaired": true` alongside the normalized blueprint.

---

## Disclaimer

Fan-made hero design tool inspired by Dota 2; not affiliated with or endorsed by Valve Corporation. Dota 2 trademarks and IP belong to their respective owners. Portrait and spell WebP assets in `src/assets/images/` were bundled by the build tool with unverified upstream provenance—verify asset licensing before any commercial reuse.

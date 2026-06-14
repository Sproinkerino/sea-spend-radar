# SEA Spend Radar — Gamer Card POC Dashboard

A single-page React dashboard for a Mastercard Applied AI / Data interview. Visualises live in-game events across the **top 10 SEA games** and maps them to predicted cardholder spend windows for a hypothetical gamer-rewards credit card.

## Quick start

```bash
cd sea-spend-radar
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). No API keys or backend required.

## What this demonstrates

- **Event-driven spend prediction:** The Spend-Density chart proves that in-game event calendars are public and parseable — spend timing is forecastable, not guessable. Late June 2026 (MLBB Season 41 + HoK Plus Update on June 17, Free Fire OB54 on June 24) is the densest single-week spend window of the year.
- **Local-rails intelligence:** Non-app-store channels (Codashop, UniPin, MoMo, ZaloPay, Razer Gold, Midasbuy, retail gift cards) are visually distinguished on every game card. These represent spend that app-store-centric analyses miss entirely — a key differentiator for a SEA gamer card.
- **Signal-confidence labeling:** Every in-game event carries a confidence badge (confirmed / leaked / projected), showing that an enrichment pipeline can reason about data quality and flag uncertainty rather than treating all signals as equal.

## Tech stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS** — dark fintech theme, no component library
- **Recharts** — Spend-Density bar chart
- **Data:** single JSON file (`src/data/sea_top10_games_spend_radar.json`), imported at build time — zero runtime fetches

## Project structure

```
src/
  data/           # sea_top10_games_spend_radar.json (source of truth)
  utils/
    parseWindow   # lenient parser for free-text event date strings
    densityData   # computes daily event counts for the chart
  components/
    Header        # brand, macro stats, today badge
    FilterBar     # region chip filter
    SpendDensityChart  # Recharts bar chart with World Cup shading
    InsightsPanel # 6 cross-cutting insight cards
    GameCard      # full game card — events, nudge toast, channels
    Footer        # confidence legend, sources, disclaimer
  App.tsx         # top-level state (selected region → filtered games)
```

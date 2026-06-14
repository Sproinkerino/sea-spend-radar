export interface ConfidenceLevels {
  confirmed: string;
  leaked: string;
  projected: string;
}

export interface Meta {
  title: string;
  purpose: string;
  generated: string;
  region_scope: string[];
  confidence_levels: ConfidenceLevels;
}

export interface MegaSpendWindow {
  name: string;
  dates: string;
  why_it_matters: string;
}

export interface MacroContext {
  sea_gaming_market_2026_usd_bn: number;
  sea_gaming_cagr_pct: number;
  mobile_share_of_sea_gaming_pct: number;
  free_to_play_share_pct: number;
  dominant_genre: string;
  largest_market: string;
  mega_spend_window: MegaSpendWindow;
}

export interface GameEvent {
  name: string;
  window: string;
  status: string;
  spend_driver: string;
}

export interface Game {
  rank: number;
  name: string;
  publisher: string;
  genre: string;
  sea_strongholds: string[];
  monetization: string[];
  spend_outlook: string;
  events: GameEvent[];
  card_insight: string;
  nudge_example: string;
  spend_channels: string[];
}

export interface CrossCuttingInsight {
  id: string;
  title: string;
  detail: string;
}

export interface RadarData {
  meta: Meta;
  macro_context: MacroContext;
  games: Game[];
  cross_cutting_insights: CrossCuttingInsight[];
  source_urls: string[];
}

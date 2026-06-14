import { GAME_STYLE } from '../utils/gameStyles';

// ── Opportunity definitions (derived from JSON data, not in JSON itself) ──────

type CardType = 'spike' | 'sustained' | 'predictable' | 'strategic' | 'high-ltv';

interface Opportunity {
  id:        string;
  type:      CardType;
  typeLabel: string;
  when:      string;        // human-readable date/window
  daysLabel: string;        // urgency label
  title:     string;
  subtitle:  string;
  insight:   string;
  metric:    string;
  metricSub: string;
  games:     string[];      // must match keys in GAME_STYLE
}

const OPPORTUNITIES: Opportunity[] = [
  {
    id:        'june17',
    type:      'spike',
    typeLabel: 'Spend Spike',
    when:      'Jun 17, 2026',
    daysLabel: '4 days away',
    title:     'June 17 — Collision Day',
    subtitle:  'MLBB Season 41 + Honor of Kings Plus Update',
    insight:   'Two of SEA\'s top-3 MOBAs land major patches on the same day. New heroes, season resets, and collector skins drive simultaneous diamond and token top-ups across 400M+ combined players.',
    metric:    'Densest single spend day of the year',
    metricSub: 'Both titles simultaneously',
    games:     ['Mobile Legends: Bang Bang', 'Honor of Kings'],
  },
  {
    id:        'ff_anniversary',
    type:      'spike',
    typeLabel: 'Spend Spike',
    when:      'Jun 24 – Jul 15',
    daysLabel: '11 days away',
    title:     'Free Fire 9th Anniversary',
    subtitle:  'OB54 + Anniversary bundles + Dragon Ball Z collab',
    insight:   'Anniversaries are Free Fire\'s highest-ARPU annual event. Free Magic Cubes reactivate lapsed players, who convert to legendary bundle buyers. OB54 also introduces a new character and 3D Social Lobby.',
    metric:    '~$50–100+ per converting whale',
    metricSub: 'Legendary bundle spend ceiling',
    games:     ['Garena Free Fire'],
  },
  {
    id:        'gacha_deadlines',
    type:      'predictable',
    typeLabel: 'Predictable Revenue',
    when:      'Jun 24 · Jun 30 · Jul 14',
    daysLabel: '3 deadlines in 3 weeks',
    title:     'Gacha Banner Deadlines',
    subtitle:  'Genshin Impact & Honkai: Star Rail hard end-dates',
    insight:   'Banner expiry dates are public and bursty: Genshin v6.6 Phase 2 ends Jun 30, HSR v4.3 Phase 1 ends Jun 24, Phase 2 ends Jul 14. Spend timing is forecastable from the public calendar — the core thesis of this enrichment POC.',
    metric:    'No guesswork — calendar-driven',
    metricSub: 'Enrichment model reads the banner clock',
    games:     ['Genshin Impact', 'Honkai: Star Rail'],
  },
  {
    id:        'world_cup',
    type:      'sustained',
    typeLabel: 'Sustained Window',
    when:      'Jun 11 – Jul 19 (6 weeks)',
    daysLabel: 'Live now',
    title:     'FIFA World Cup Super-cycle',
    subtitle:  'EA FC · eFootball · Roblox · PUBG all live',
    insight:   'Four major titles are running simultaneous World Cup monetization. EA FC\'s "The World\'s Game" updates player OVRs with real match results, driving daily pack spend for 56 days. Nudges can align with match days for SEA-followed teams.',
    metric:    '56-day sustained spend window',
    metricSub: 'Cross-title bonus category opportunity',
    games:     ['EA Sports FC Mobile', 'eFootball', 'Roblox', 'PUBG Mobile'],
  },
  {
    id:        'local_rails',
    type:      'strategic',
    typeLabel: 'Strategic Signal',
    when:      'Structural — always on',
    daysLabel: 'Permanent gap',
    title:     'The Local-Rails Blind Spot',
    subtitle:  'Codashop · UniPin · MoMo · ZaloPay · Razer Gold',
    insight:   'A large share of SEA game spend bypasses Google Play and App Store entirely, flowing through voucher platforms and e-wallets. A card that earns on these rails captures spend that app-store-only analytics miss completely.',
    metric:    '>70% of IDN/VN spend off app-store',
    metricSub: 'Strongest differentiator for a SEA gamer card',
    games:     ['Garena Free Fire', 'Arena of Valor (Liên Quân Mobile / RoV)', 'PUBG Mobile'],
  },
  {
    id:        'hoyoverse_whales',
    type:      'high-ltv',
    typeLabel: 'High-LTV Segment',
    when:      'Now → Aug 12',
    daysLabel: 'Building now',
    title:     'HoYoverse Whale Segment',
    subtitle:  'Fate collab (Jul 24) + Snezhnaya region (Aug 12)',
    insight:   'Cardholders topping up both Genshin and HSR are the highest-LTV gaming segment. They\'re pre-loading Genesis Crystals and Oneiric Shards now ahead of the Fate collab and the X.0 region launch — the biggest revenue quarter in Genshin\'s history.',
    metric:    '$5/mo Welkin × 2 + banner spend',
    metricSub: 'Ideal tier for a dedicated rewards rate',
    games:     ['Genshin Impact', 'Honkai: Star Rail'],
  },
];

// ── Colour map per type ────────────────────────────────────────────────────────

const TYPE_STYLE: Record<CardType, {
  badge:    string;
  accent:   string;
  border:   string;
  bg:       string;
  dot:      string;
}> = {
  spike:       { badge: 'bg-red-500/20 text-red-400',    accent: 'text-red-400',    border: 'border-red-500/30',    bg: 'bg-red-500/5',    dot: 'bg-red-400'    },
  sustained:   { badge: 'bg-blue-500/20 text-blue-400',  accent: 'text-blue-400',   border: 'border-blue-500/30',   bg: 'bg-blue-500/5',   dot: 'bg-blue-400'   },
  predictable: { badge: 'bg-emerald-500/20 text-emerald-400', accent: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/5', dot: 'bg-emerald-400' },
  strategic:   { badge: 'bg-purple-500/20 text-purple-400', accent: 'text-purple-400', border: 'border-purple-500/30', bg: 'bg-purple-500/5',  dot: 'bg-purple-400' },
  'high-ltv':  { badge: 'bg-amber-500/20 text-amber-400', accent: 'text-amber-400',  border: 'border-amber-500/30',  bg: 'bg-amber-500/5',  dot: 'bg-amber-400'  },
};

// ── Mini game logo ─────────────────────────────────────────────────────────────

function GameLogo({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const s = GAME_STYLE[name];
  if (!s) return null;
  const dim = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';
  return (
    <div
      className={`${dim} rounded-lg flex flex-col items-center justify-center shrink-0 text-white`}
      title={name}
      style={{ background: s.bg }}
    >
      <span className="leading-none">{s.emoji}</span>
      <span className="text-[7px] font-bold opacity-80 mt-px tracking-wide">{s.abbr}</span>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export function OpportunityCards() {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-4 flex-wrap gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-200">Spend Opportunities</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Where cardholder spend will concentrate — June / July 2026
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[10px]">
          {(Object.entries(TYPE_STYLE) as [CardType, typeof TYPE_STYLE[CardType]][]).map(([k, v]) => (
            <span key={k} className={`flex items-center gap-1 px-2 py-0.5 rounded border ${v.border} ${v.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full inline-block ${v.dot}`} />
              <span className={v.accent}>{
                k === 'spike' ? 'Spend Spike' :
                k === 'sustained' ? 'Sustained' :
                k === 'predictable' ? 'Predictable' :
                k === 'strategic' ? 'Strategic' : 'High-LTV'
              }</span>
            </span>
          ))}
        </div>
      </div>

      {/* Cards — 3-col on desktop, horizontal scroll on small screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {OPPORTUNITIES.map(opp => <OpportunityCard key={opp.id} opp={opp} />)}
      </div>
    </section>
  );
}

// ── Single card ────────────────────────────────────────────────────────────────

function OpportunityCard({ opp }: { opp: Opportunity }) {
  const ts = TYPE_STYLE[opp.type];

  return (
    <div className={`rounded-lg border ${ts.border} ${ts.bg} flex flex-col`}>
      {/* Top strip: type badge + urgency */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-slate-700/50">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${ts.badge}`}>
          {opp.typeLabel}
        </span>
        <div className="text-right">
          <p className="text-[10px] font-medium text-slate-300">{opp.when}</p>
          <p className={`text-[9px] font-semibold ${ts.accent}`}>{opp.daysLabel}</p>
        </div>
      </div>

      {/* Game logos */}
      <div className="flex items-center gap-2 px-4 pt-3">
        {opp.games.map(name => <GameLogo key={name} name={name} size="md" />)}
        {/* Game name labels for games shown */}
        <div className="min-w-0 flex-1">
          <p className="text-[10px] text-slate-500 truncate leading-relaxed">
            {opp.games.map(n => GAME_STYLE[n]?.abbr ?? n).join(' · ')}
          </p>
        </div>
      </div>

      {/* Title + subtitle */}
      <div className="px-4 pt-2 pb-1">
        <h3 className="text-sm font-semibold text-slate-100 leading-snug">{opp.title}</h3>
        <p className={`text-[11px] mt-0.5 ${ts.accent}`}>{opp.subtitle}</p>
      </div>

      {/* Insight */}
      <p className="px-4 pt-1 pb-3 text-[11px] text-slate-400 leading-relaxed flex-1">
        {opp.insight}
      </p>

      {/* Bottom metric bar */}
      <div className={`flex items-center gap-2 px-4 py-2.5 rounded-b-lg border-t border-slate-700/50 bg-slate-800/40`}>
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${ts.dot}`} />
        <div>
          <p className={`text-[11px] font-semibold ${ts.accent}`}>{opp.metric}</p>
          <p className="text-[9px] text-slate-600">{opp.metricSub}</p>
        </div>
      </div>
    </div>
  );
}

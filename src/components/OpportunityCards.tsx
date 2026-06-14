import { useState } from 'react';
import { GAME_STYLE } from '../utils/gameStyles';

type CardType = 'spike' | 'sustained' | 'predictable' | 'strategic' | 'high-ltv';

interface Opportunity {
  id: string; type: CardType; typeLabel: string;
  when: string; daysLabel: string;
  title: string; subtitle: string; insight: string;
  metric: string; metricSub: string;
  games: string[];
}

const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'june17', type: 'spike', typeLabel: 'Spend Spike',
    when: 'Jun 17, 2026', daysLabel: '4 days away',
    title: 'June 17 — Collision Day',
    subtitle: 'MLBB Season 41 + Honor of Kings Plus Update',
    insight: "Two of SEA's top-3 MOBAs drop major patches on the same day. New heroes, season resets and collector skins drive simultaneous diamond and token top-ups across 400M+ combined players.",
    metric: 'Densest single spend day of the year', metricSub: 'Both titles simultaneously',
    games: ['Mobile Legends: Bang Bang', 'Honor of Kings'],
  },
  {
    id: 'ff_anniversary', type: 'spike', typeLabel: 'Spend Spike',
    when: 'Jun 24 – Jul 15', daysLabel: '11 days away',
    title: 'Free Fire 9th Anniversary',
    subtitle: 'OB54 patch + Anniversary bundles + Dragon Ball Z collab',
    insight: 'Anniversaries are Free Fire\'s highest-ARPU annual event. Free Magic Cubes reactivate lapsed players who then convert to legendary bundle buyers at $50–100+ a pop.',
    metric: '~$50–100+ per converting whale', metricSub: 'Legendary bundle spend ceiling',
    games: ['Garena Free Fire'],
  },
  {
    id: 'gacha', type: 'predictable', typeLabel: 'Predictable Revenue',
    when: 'Jun 24 · Jun 30 · Jul 14', daysLabel: '3 deadlines in 3 weeks',
    title: 'Gacha Banner Deadlines',
    subtitle: 'Genshin Impact & Honkai: Star Rail hard end-dates',
    insight: 'Banner expiry dates are public and bursty. Spend timing is calendar-readable — no model inference needed. This is the core thesis of the enrichment POC.',
    metric: 'Spend forecastable from public calendar', metricSub: 'Enrichment reads the banner clock',
    games: ['Genshin Impact', 'Honkai: Star Rail'],
  },
  {
    id: 'worldcup', type: 'sustained', typeLabel: 'Sustained Window',
    when: 'Jun 11 – Jul 19 (6 weeks)', daysLabel: 'Live now',
    title: 'FIFA World Cup Super-cycle',
    subtitle: 'EA FC · eFootball · Roblox · PUBG Mobile all active',
    insight: 'Four titles running simultaneous World Cup monetization. EA FC updates player ratings with real match results, driving daily pack spend for 56 days. Nudges can align with match days for SEA-followed teams.',
    metric: '56-day sustained spend window', metricSub: 'Cross-title bonus category opportunity',
    games: ['EA Sports FC Mobile', 'eFootball', 'Roblox', 'PUBG Mobile'],
  },
  {
    id: 'localrails', type: 'strategic', typeLabel: 'Strategic Signal',
    when: 'Structural — always on', daysLabel: 'Permanent gap',
    title: 'The Local-Rails Blind Spot',
    subtitle: 'Codashop · UniPin · MoMo · ZaloPay · Razer Gold',
    insight: 'A large share of SEA game spend bypasses Google Play and App Store entirely, flowing through voucher platforms and e-wallets. A card earning on these rails captures spend that app-store-only analytics miss completely.',
    metric: '>70% of IDN / VN spend off app-store', metricSub: 'Strongest SEA gamer card differentiator',
    games: ['Garena Free Fire', 'Arena of Valor (Liên Quân Mobile / RoV)', 'PUBG Mobile'],
  },
  {
    id: 'whales', type: 'high-ltv', typeLabel: 'High-LTV Segment',
    when: 'Now → Aug 12', daysLabel: 'Building now',
    title: 'HoYoverse Whale Segment',
    subtitle: 'Fate collab (Jul 24) + Snezhnaya region (Aug 12)',
    insight: 'Cardholders topping up both Genshin and Star Rail are the highest-LTV gaming segment. They\'re accumulating currency now ahead of the Fate/stay night collab and the biggest revenue quarter in Genshin\'s history.',
    metric: 'Welkin ×2 + banner spend compounding', metricSub: 'Ideal tier for a dedicated rewards rate',
    games: ['Genshin Impact', 'Honkai: Star Rail'],
  },
];

const TYPE_STYLE: Record<CardType, { tag: string; accent: string; dot: string }> = {
  'spike':       { tag: 'bg-red-50 text-red-600 border-red-200',       accent: 'text-[#FF6154]', dot: 'bg-[#FF6154]' },
  'sustained':   { tag: 'bg-blue-50 text-blue-600 border-blue-200',     accent: 'text-blue-600',  dot: 'bg-blue-500'  },
  'predictable': { tag: 'bg-emerald-50 text-emerald-700 border-emerald-200', accent: 'text-emerald-700', dot: 'bg-emerald-500' },
  'strategic':   { tag: 'bg-purple-50 text-purple-700 border-purple-200', accent: 'text-purple-700', dot: 'bg-purple-500' },
  'high-ltv':    { tag: 'bg-amber-50 text-amber-700 border-amber-200',  accent: 'text-amber-700', dot: 'bg-amber-500'  },
};

// ── Logo component — real image with emoji fallback ───────────────────────────

function GameLogo({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const [err, setErr] = useState(false);
  const s = GAME_STYLE[name];
  const dim = { sm: 'w-7 h-7 rounded-lg text-sm', md: 'w-9 h-9 rounded-xl text-base', lg: 'w-12 h-12 rounded-xl text-xl' }[size];

  if (s?.logo && !err) {
    return <img src={s.logo} alt={name} title={name}
      className={`${dim} object-cover flex-shrink-0`}
      onError={() => setErr(true)} />;
  }
  return (
    <div className={`${dim} flex flex-col items-center justify-center flex-shrink-0 text-white`}
      style={{ background: s?.bg ?? '#6B7280' }} title={name}>
      <span className="leading-none">{s?.emoji ?? '🎮'}</span>
      {size !== 'sm' && <span className="text-[7px] font-bold mt-px opacity-80 tracking-wide">{s?.abbr}</span>}
    </div>
  );
}

// Export for reuse in TimelineView
export { GameLogo };

// ── Main section ──────────────────────────────────────────────────────────────

export function OpportunityCards() {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-4 flex-wrap gap-2">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Where Spend Is Moving</h2>
          <p className="text-xs text-gray-400 mt-0.5">June / July 2026 · hover cards for detail</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.entries(TYPE_STYLE) as [CardType, typeof TYPE_STYLE[CardType]][]).map(([k, v]) => (
            <span key={k} className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${v.tag}`}>
              <span className={`w-1.5 h-1.5 rounded-full inline-block ${v.dot}`} />
              {k === 'spike' ? 'Spend Spike' : k === 'sustained' ? 'Sustained' : k === 'predictable' ? 'Predictable' : k === 'strategic' ? 'Strategic' : 'High-LTV'}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {OPPORTUNITIES.map(opp => <OppCard key={opp.id} opp={opp} />)}
      </div>
    </section>
  );
}

// ── Individual card (Product Hunt-style) ─────────────────────────────────────

function OppCard({ opp }: { opp: Opportunity }) {
  const ts = TYPE_STYLE[opp.type];

  return (
    <div className="card p-0 flex flex-col overflow-hidden">
      {/* Top section */}
      <div className="p-4 flex-1">
        {/* Header row: type badge + date */}
        <div className="flex items-center justify-between mb-3">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${ts.tag}`}>
            {opp.typeLabel}
          </span>
          <div className="text-right">
            <p className="text-[10px] font-semibold text-gray-700">{opp.when}</p>
            <p className={`text-[9px] font-bold ${ts.accent}`}>{opp.daysLabel}</p>
          </div>
        </div>

        {/* Game logos row */}
        <div className="flex items-center gap-2 mb-3">
          {opp.games.map(g => <GameLogo key={g} name={g} size="lg" />)}
          <div className="min-w-0 ml-1">
            <p className="text-[10px] text-gray-400 leading-relaxed">
              {opp.games.map(g => GAME_STYLE[g]?.abbr ?? g).join(' · ')}
            </p>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-gray-900 leading-snug mb-0.5">{opp.title}</h3>
        <p className={`text-[11px] font-medium mb-2 ${ts.accent}`}>{opp.subtitle}</p>

        {/* Insight */}
        <p className="text-[11px] text-gray-500 leading-relaxed">{opp.insight}</p>
      </div>

      {/* Bottom metric bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-gray-100 bg-gray-50">
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${ts.dot}`} />
        <div>
          <p className={`text-[11px] font-semibold ${ts.accent}`}>{opp.metric}</p>
          <p className="text-[9px] text-gray-400">{opp.metricSub}</p>
        </div>
      </div>
    </div>
  );
}

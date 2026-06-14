import type { MacroContext } from '../types';

interface Props { macroContext: MacroContext }

export function Header({ macroContext: m }: Props) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6 flex-wrap">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
              style={{ background: 'linear-gradient(135deg,#FF6154,#FF8C54)' }}>
              SR
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">SEA Spend Radar</h1>
              <p className="text-[11px] text-gray-400 leading-tight">Gamer Rewards Card · Applied AI POC · Southeast Asia</p>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap gap-2 items-center">
            <Pill label={`$${m.sea_gaming_market_2026_usd_bn}B market`} />
            <Pill label={`${m.sea_gaming_cagr_pct}% CAGR`} />
            <Pill label={`${m.mobile_share_of_sea_gaming_pct}% mobile`} />
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-medium text-amber-700">
              <span className="text-sm">⚽</span> FIFA World Cup · Live now
            </span>
          </div>

          {/* Today badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF6154]/8 border border-[#FF6154]/25 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6154] shrink-0" />
            <span className="text-[11px] font-semibold text-[#FF6154]">Today — June 13, 2026</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <span className="px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-[11px] font-medium text-gray-600">
      {label}
    </span>
  );
}

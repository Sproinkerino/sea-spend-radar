import type { MacroContext } from '../types';

interface Props {
  macroContext: MacroContext;
}

export function Header({ macroContext: m }: Props) {
  return (
    <header className="border-b border-slate-700 bg-slate-900">
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Top row */}
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-7 h-7 rounded bg-orange-500 flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-bold">SR</span>
              </div>
              <h1 className="text-xl font-semibold text-slate-100 tracking-tight">
                SEA Spend Radar
              </h1>
              <span className="text-slate-500 text-sm font-normal hidden sm:inline">
                — Gamer Rewards Card · POC
              </span>
            </div>
            <p className="text-xs text-slate-500 ml-10">
              Maps live in-game events to cardholder spend windows · Southeast Asia · June 2026
            </p>
          </div>

          {/* Today badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-slate-600 bg-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
            <span className="text-xs text-slate-300 font-medium">Today — June 13, 2026</span>
          </div>
        </div>

        {/* Macro stats */}
        <div className="mt-4 flex flex-wrap gap-2">
          <Stat label="SEA Gaming Market (2026)" value={`$${m.sea_gaming_market_2026_usd_bn}B`} />
          <Stat label="CAGR" value={`${m.sea_gaming_cagr_pct}%`} />
          <Stat label="Mobile Share" value={`${m.mobile_share_of_sea_gaming_pct}%`} />
          <Stat label="Free-to-Play" value={`${m.free_to_play_share_pct}%`} />
          <Stat label="Largest Market" value="Indonesia · 29.5%" />
          <Stat label="Top Genre" value="MOBA & Strategy · ~30%" />
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-amber-600/50 bg-amber-500/10">
            <span className="text-sm">⚽</span>
            <span className="text-xs text-amber-400 font-medium">FIFA World Cup 2026</span>
            <span className="text-xs text-slate-500">Jun 11 – Jul 19</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2 px-3 py-1.5 rounded border border-slate-700 bg-slate-800/60">
      <span className="text-xs font-semibold text-slate-200">{value}</span>
      <span className="text-[11px] text-slate-500">{label}</span>
    </div>
  );
}

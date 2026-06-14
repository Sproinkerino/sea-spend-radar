import type { CrossCuttingInsight } from '../types';

const ICONS: Record<string, string> = {
  world_cup_supercycle:    '⚽',
  local_rails_gap:         '🏦',
  deadline_predictability: '⏱',
  june_17_collision:       '📅',
  roblox_family_wallet:    '🎮',
  anniversary_reactivation:'🎂',
};

interface Props { insights: CrossCuttingInsight[] }

export function InsightsPanel({ insights }: Props) {
  return (
    <section>
      <h2 className="text-base font-semibold text-slate-200 mb-1">Cross-Cutting Insights</h2>
      <p className="text-xs text-slate-500 mb-4">
        Six headline signals that define the SEA gamer card opportunity
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {insights.map((ins) => (
          <div key={ins.id}
            className="rounded-lg border border-slate-700 bg-slate-800/60 p-4 hover:border-slate-600 transition-colors duration-150">
            <div className="flex items-start gap-3 mb-2">
              <span className="text-lg shrink-0 mt-0.5">{ICONS[ins.id] ?? '◆'}</span>
              <h3 className="text-sm font-semibold text-slate-200 leading-snug">{ins.title}</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed pl-9">{ins.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

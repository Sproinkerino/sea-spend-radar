import type { CrossCuttingInsight } from '../types';

const ICONS: Record<string, string> = {
  world_cup_supercycle:     '⚽',
  local_rails_gap:          '🏦',
  deadline_predictability:  '⏱',
  june_17_collision:        '📅',
  roblox_family_wallet:     '🎮',
  anniversary_reactivation: '🎂',
};

export function InsightsPanel({ insights }: { insights: CrossCuttingInsight[] }) {
  return (
    <section>
      <SectionHeader title="Cross-Cutting Insights" sub="Six structural signals for the SEA gamer card opportunity" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-4">
        {insights.map((ins) => (
          <div key={ins.id} className="card p-4 hover:cursor-default">
            <div className="flex items-start gap-3 mb-2">
              <span className="text-xl shrink-0 mt-0.5">{ICONS[ins.id] ?? '◆'}</span>
              <h3 className="text-sm font-semibold text-gray-900 leading-snug">{ins.title}</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed pl-9">{ins.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}

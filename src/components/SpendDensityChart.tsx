import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceArea, ReferenceLine, ResponsiveContainer, Cell,
} from 'recharts';
import type { Game } from '../types';
import { buildDensityData, type DensityDay } from '../utils/densityData';

interface Props { games: Game[] }

const LABELED_DATES = new Set([
  'Jun 1', 'Jun 11', 'Jun 17', 'Jun 24', 'Jun 27',
  'Jul 1', 'Jul 19', 'Jul 31',
]);

function XTick(props: { x?: number; y?: number; payload?: { value: string } }): React.ReactElement {
  const { x = 0, y = 0, payload } = props;
  const val = payload?.value ?? '';
  if (!LABELED_DATES.has(val)) return <g />;
  const isSpike = ['Jun 17', 'Jun 24', 'Jun 27'].includes(val);
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={12} textAnchor="middle"
        fill={isSpike ? '#93c5fd' : '#64748b'}
        fontSize={10} fontWeight={isSpike ? 600 : 400}>
        {val}
      </text>
    </g>
  );
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ payload: DensityDay }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const day = payload[0].payload;
  return (
    <div className="rounded border border-slate-600 bg-slate-800 p-3 shadow-xl max-w-xs text-[11px]">
      <p className="font-semibold text-slate-200 mb-1">{label}</p>
      <p className="text-slate-500 mb-2">{day.count} active event{day.count !== 1 ? 's' : ''}</p>
      <ul className="space-y-0.5">
        {day.events.slice(0, 8).map((e, i) => (
          <li key={i} className="text-slate-400 leading-tight">· {e}</li>
        ))}
        {day.events.length > 8 && (
          <li className="text-slate-600">+{day.events.length - 8} more</li>
        )}
      </ul>
    </div>
  );
}

export function SpendDensityChart({ games }: Props) {
  const data = buildDensityData(games);
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <section>
      <div className="flex items-baseline justify-between mb-3 flex-wrap gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-200">Spend-Event Density</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active spend-driver events per day · June 1 – July 31, 2026 · all markets
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-2 rounded-sm bg-amber-500/30 border border-amber-500/40" />
            FIFA World Cup window
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 border-t border-dashed border-orange-400" />
            Today
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 4 }} barSize={5}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />

            <ReferenceArea x1="Jun 11" x2="Jul 19"
              fill="rgba(245,158,11,0.07)" stroke="rgba(245,158,11,0.2)" strokeWidth={1} />

            <ReferenceLine x="Jun 13" stroke="#f97316" strokeDasharray="4 3" strokeWidth={1.5}
              label={{ value: 'Today', position: 'insideTopRight', fill: '#f97316', fontSize: 10 }} />

            <ReferenceLine x="Jun 17" stroke="rgba(147,197,253,0.2)" strokeWidth={1} />
            <ReferenceLine x="Jun 24" stroke="rgba(147,197,253,0.2)" strokeWidth={1} />

            <XAxis dataKey="label" tick={XTick as any} tickLine={false}
              axisLine={{ stroke: '#334155' }} interval={0} />
            <YAxis tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false}
              axisLine={false} allowDecimals={false} domain={[0, maxCount + 1]} width={22} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />

            <Bar dataKey="count" radius={[2, 2, 0, 0]}>
              {data.map((entry, i) => {
                const t = maxCount > 0 ? entry.count / maxCount : 0;
                const isSpike = ['Jun 17', 'Jun 24', 'Jun 27'].includes(entry.label);
                const opacity = isSpike ? 0.85 : 0.25 + t * 0.45;
                return <Cell key={i} fill={`rgba(59,130,246,${opacity})`} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2.5 px-3 py-2 rounded border border-slate-700 bg-slate-800/40 text-[11px] text-slate-400">
        <span className="text-blue-400 font-medium">Late-June spike: </span>
        June 17 is the densest single day — MLBB Season 41 + Honor of Kings Plus Update land
        simultaneously. Free Fire OB54 / 9th Anniversary follows on June 24, and HoK's Canyon event
        on June 27. All three fall inside the 6-week FIFA World Cup spend window (Jun 11 – Jul 19).
      </div>
    </section>
  );
}

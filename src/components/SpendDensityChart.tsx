import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceArea, ReferenceLine, ResponsiveContainer, Cell,
} from 'recharts';
import type { Game } from '../types';
import { buildDensityData, type DensityDay } from '../utils/densityData';
import { SectionHeader } from './InsightsPanel';

const LABELED = new Set(['Jun 1','Jun 11','Jun 17','Jun 24','Jun 27','Jul 1','Jul 19','Jul 31']);

function XTick(props: { x?: number; y?: number; payload?: { value: string } }): React.ReactElement {
  const { x = 0, y = 0, payload } = props;
  const v = payload?.value ?? '';
  if (!LABELED.has(v)) return <g />;
  const spike = ['Jun 17','Jun 24','Jun 27'].includes(v);
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={12} textAnchor="middle"
        fill={spike ? '#FF6154' : '#9CA3AF'} fontSize={10} fontWeight={spike ? 700 : 400}>
        {v}
      </text>
    </g>
  );
}

function ChartTooltip({ active, payload, label }: {
  active?: boolean; payload?: Array<{ payload: DensityDay }>; label?: string;
}) {
  if (!active || !payload?.length) return null;
  const day = payload[0].payload;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-xl max-w-xs text-[11px]">
      <p className="font-semibold text-gray-800 mb-1">{label}</p>
      <p className="text-gray-400 mb-2">{day.count} active event{day.count !== 1 ? 's' : ''}</p>
      <ul className="space-y-0.5">
        {day.events.slice(0, 8).map((e, i) => <li key={i} className="text-gray-600">· {e}</li>)}
        {day.events.length > 8 && <li className="text-gray-400">+{day.events.length - 8} more</li>}
      </ul>
    </div>
  );
}

const WC_L = (() => { const s=new Date('2026-06-01'),e=new Date('2026-07-31'),d=new Date('2026-06-11'); return ((d.getTime()-s.getTime())/(e.getTime()-s.getTime()))*100; })();
const WC_R = (() => { const s=new Date('2026-06-01'),e=new Date('2026-07-31'),d=new Date('2026-07-19'); return ((d.getTime()-s.getTime())/(e.getTime()-s.getTime()))*100; })();

export function SpendDensityChart({ games }: { games: Game[] }) {
  const data = buildDensityData(games);
  const max  = Math.max(...data.map(d => d.count));

  return (
    <section>
      <div className="flex items-baseline justify-between mb-4 flex-wrap gap-2">
        <SectionHeader
          title="Spend-Event Density"
          sub="Active spend-driver events per day · June 1 – July 31, 2026 · all markets" />
        <div className="flex items-center gap-4 text-[11px] text-gray-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-5 h-3 rounded bg-amber-100 border border-amber-300" /> World Cup window
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-0.5 h-3 bg-[#FF6154]" /> Today
          </span>
        </div>
      </div>

      <div className="card p-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 4 }} barSize={5}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />

            <ReferenceArea x1="Jun 11" x2="Jul 19"
              fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.3)" strokeWidth={1} />

            <ReferenceLine x="Jun 13" stroke="#FF6154" strokeDasharray="4 3" strokeWidth={1.5}
              label={{ value: 'Today', position: 'insideTopRight', fill: '#FF6154', fontSize: 10, fontWeight: 700 }} />
            <ReferenceLine x="Jun 17" stroke="rgba(255,97,84,0.2)" strokeWidth={1} />
            <ReferenceLine x="Jun 24" stroke="rgba(255,97,84,0.2)" strokeWidth={1} />

            <XAxis dataKey="label" tick={XTick as any} tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }} interval={0} />
            <YAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} tickLine={false}
              axisLine={false} allowDecimals={false} domain={[0, max + 1]} width={22} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />

            <Bar dataKey="count" radius={[3, 3, 0, 0]}>
              {data.map((d, i) => {
                const t = max > 0 ? d.count / max : 0;
                const spike = ['Jun 17','Jun 24','Jun 27'].includes(d.label);
                return <Cell key={i} fill={spike ? '#FF6154' : `rgba(59,130,246,${0.2 + t * 0.65})`} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 px-3 py-2 rounded-lg bg-orange-50 border border-orange-100 text-[11px] text-gray-600">
        <span className="font-semibold text-[#FF6154]">Late-June spike: </span>
        June 17 is the densest single day — MLBB Season 41 + HoK Plus Update collide.
        Free Fire OB54 / 9th Anniversary follows June 24, and HoK's Canyon event on June 27.
        All three fall inside the 6-week FIFA World Cup spend window (Jun 11 – Jul 19).
      </div>
    </section>
  );
}

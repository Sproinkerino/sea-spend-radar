import { useState } from 'react';
import type { Game, GameEvent } from '../types';
import { parseWindowDates, parsePrimaryStatus } from '../utils/parseWindow';
import { GameLogo } from './OpportunityCards';

// ── Date math ─────────────────────────────────────────────────────────────────

const CHART_START = new Date('2026-06-01');
const CHART_END   = new Date('2026-07-31');
const SPAN_MS     = CHART_END.getTime() - CHART_START.getTime();

function toPct(date: Date): number {
  const c = Math.max(CHART_START.getTime(), Math.min(CHART_END.getTime(), date.getTime()));
  return ((c - CHART_START.getTime()) / SPAN_MS) * 100;
}

const WC_L  = toPct(new Date('2026-06-11'));
const WC_R  = toPct(new Date('2026-07-19'));
const TODAY = toPct(new Date('2026-06-13'));

const TICKS = [
  { label: 'Jun 1',  pct: toPct(new Date('2026-06-01')), spike: false },
  { label: 'Jun 11', pct: toPct(new Date('2026-06-11')), spike: false },
  { label: 'Jun 17', pct: toPct(new Date('2026-06-17')), spike: true  },
  { label: 'Jun 24', pct: toPct(new Date('2026-06-24')), spike: true  },
  { label: 'Jun 27', pct: toPct(new Date('2026-06-27')), spike: false },
  { label: 'Jul 1',  pct: toPct(new Date('2026-07-01')), spike: false },
  { label: 'Jul 19', pct: toPct(new Date('2026-07-19')), spike: false },
  { label: 'Jul 31', pct: toPct(new Date('2026-07-31')), spike: false },
];

// ── Status styling ─────────────────────────────────────────────────────────────

const STATUS_S = {
  confirmed: { bg: 'rgba(22,163,74,0.12)',  bdr: '#16A34A', text: '#15803D', dashed: false, label: 'Confirmed' },
  leaked:    { bg: 'rgba(217,119,6,0.12)',  bdr: '#D97706', text: '#B45309', dashed: true,  label: 'Leaked'    },
  projected: { bg: 'rgba(148,163,184,0.12)',bdr: '#94A3B8', text: '#64748B', dashed: false, label: 'Projected' },
} as const;

// ── Bar layout ────────────────────────────────────────────────────────────────

const BAR_H = 20; const BAR_GAP = 4; const V_PAD = 6;

interface Tip { event: GameEvent; game: Game; x: number; y: number }

interface Props { games: Game[]; selectedRegion: string }

// ── Component ─────────────────────────────────────────────────────────────────

export function TimelineView({ games, selectedRegion }: Props) {
  const [tip, setTip] = useState<Tip | null>(null);

  const visible = selectedRegion === 'All'
    ? games
    : games.filter(g => g.sea_strongholds.includes(selectedRegion));

  return (
    <div className="relative">
      {tip && <EventTip state={tip} />}

      {/* Legend */}
      <div className="flex items-center gap-5 mb-3 flex-wrap text-[11px] text-gray-500">
        {(Object.entries(STATUS_S) as [keyof typeof STATUS_S, typeof STATUS_S[keyof typeof STATUS_S]][]).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="inline-block w-8 h-3 rounded"
              style={{ background: v.bg, border: `1.5px ${v.dashed ? 'dashed' : 'solid'} ${v.bdr}` }} />
            {v.label}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-3 rounded bg-amber-100 border border-amber-300" />
          FIFA World Cup window
        </span>
        <span className="flex items-center gap-1.5 ml-auto text-[#FF6154] font-medium">
          <span className="inline-block w-0.5 h-3 bg-[#FF6154]" /> Today (Jun 13)
        </span>
      </div>

      <div className="card overflow-hidden overflow-x-auto">
        <div className="min-w-[820px]">

          {/* Date header */}
          <div className="flex border-b border-gray-100 bg-gray-50">
            <div className="w-56 shrink-0 border-r border-gray-100 px-4 py-2.5 text-[10px] font-semibold text-gray-400 uppercase tracking-widest flex items-end">
              Game
            </div>
            <div className="flex-1 relative h-10">
              {/* World Cup label */}
              <div className="absolute inset-y-0 pointer-events-none flex items-center justify-center"
                style={{ left: `${WC_L}%`, width: `${WC_R - WC_L}%`, background: 'rgba(245,158,11,0.07)' }}>
                <span className="text-[9px] text-amber-600 font-medium whitespace-nowrap">⚽ FIFA World Cup</span>
              </div>
              {/* Ticks */}
              {TICKS.map(({ label, pct, spike }) => (
                <div key={label} className="absolute bottom-0 flex flex-col items-center"
                  style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}>
                  <span className={`text-[9px] pb-1.5 whitespace-nowrap ${spike ? 'text-[#FF6154] font-bold' : 'text-gray-400'}`}>{label}</span>
                  <span className="w-px h-2 bg-gray-200" />
                </div>
              ))}
              {/* Today label */}
              <div className="absolute bottom-0 flex flex-col items-center pointer-events-none"
                style={{ left: `${TODAY}%`, transform: 'translateX(-50%)' }}>
                <span className="text-[9px] pb-1.5 text-[#FF6154] font-bold whitespace-nowrap">Today</span>
                <span className="w-px h-2 bg-[#FF6154]" />
              </div>
            </div>
          </div>

          {/* Game rows */}
          {visible.map((game, gi) => (
            <Row key={game.rank} game={game} isLast={gi === visible.length - 1}
              onEnter={(ev, x, y) => setTip({ event: ev, game, x, y })}
              onLeave={() => setTip(null)} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Single game row ───────────────────────────────────────────────────────────

function Row({ game, isLast, onEnter, onLeave }: {
  game: Game; isLast: boolean;
  onEnter: (ev: GameEvent, x: number, y: number) => void;
  onLeave: () => void;
}) {
  const isHigh  = game.spend_outlook.startsWith('HIGH');
  const rowH    = V_PAD * 2 + game.events.length * BAR_H + Math.max(0, game.events.length - 1) * BAR_GAP;

  return (
    <div className={`flex items-stretch ${!isLast ? 'border-b border-gray-100' : ''} hover:bg-gray-50/60 transition-colors duration-100`}>
      {/* Left: logo + info */}
      <div className="w-56 shrink-0 border-r border-gray-100 px-3 py-2.5 flex items-center gap-2.5">
        <GameLogo name={game.name} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[9px] font-bold text-gray-300">#{game.rank}</span>
            <span className={`text-[9px] font-semibold px-1.5 py-px rounded-full ${isHigh ? 'bg-red-50 text-red-500' : 'bg-amber-50 text-amber-600'}`}>
              {isHigh ? 'HIGH' : 'MED-HIGH'}
            </span>
          </div>
          <p className="text-[11px] font-semibold text-gray-800 leading-tight truncate">{game.name}</p>
          <p className="text-[9px] text-gray-400 truncate mt-0.5">{game.genre}</p>
        </div>
      </div>

      {/* Right: timeline bars */}
      <div className="flex-1 relative" style={{ height: `${rowH}px` }}>
        {/* World Cup tint */}
        <div className="absolute inset-y-0 pointer-events-none"
          style={{ left: `${WC_L}%`, width: `${WC_R - WC_L}%`, background: 'rgba(245,158,11,0.05)' }} />
        {/* Grid lines */}
        {TICKS.map(({ pct }) => (
          <div key={pct} className="absolute inset-y-0 w-px pointer-events-none bg-gray-100" style={{ left: `${pct}%` }} />
        ))}
        {/* Today line */}
        <div className="absolute inset-y-0 w-px pointer-events-none"
          style={{ left: `${TODAY}%`, background: 'rgba(255,97,84,0.4)' }} />

        {/* Event bars */}
        {game.events.map((ev, i) => {
          const parsed = parseWindowDates(ev.window);
          const status = parsePrimaryStatus(ev.status);
          const s      = STATUS_S[status];
          const topPx  = V_PAD + i * (BAR_H + BAR_GAP);
          if (!parsed) return null;

          const lPct  = toPct(parsed.start);
          const rPct  = toPct(parsed.end);
          const wPct  = Math.max(rPct - lPct, 0.8);
          const single = parsed.start.toDateString() === parsed.end.toDateString();

          return (
            <div key={i}
              className="absolute rounded cursor-pointer hover:brightness-95 transition-all"
              style={{
                left: `${lPct}%`, width: single ? '14px' : `${wPct}%`,
                top: `${topPx}px`, height: `${BAR_H}px`,
                background: s.bg, border: `1.5px ${s.dashed ? 'dashed' : 'solid'} ${s.bdr}`,
                transform: single ? 'translateX(-7px)' : undefined, minWidth: single ? '14px' : undefined,
              }}
              onMouseEnter={e => { const r = e.currentTarget.getBoundingClientRect(); onEnter(ev, r.left + r.width / 2, r.top); }}
              onMouseLeave={onLeave}>
              {!single && (
                <span className="absolute inset-0 flex items-center px-1.5 text-[9px] font-medium truncate pointer-events-none"
                  style={{ color: s.text }}>{ev.name}</span>
              )}
              {single && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.bdr }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Tooltip ───────────────────────────────────────────────────────────────────

function EventTip({ state }: { state: Tip }) {
  const status = parsePrimaryStatus(state.event.status);
  const s      = STATUS_S[status];
  return (
    <div className="fixed z-50 pointer-events-none"
      style={{ left: `${state.x}px`, top: `${state.y - 10}px`, transform: 'translate(-50%, -100%)' }}>
      <div className="rounded-xl border border-gray-200 bg-white shadow-2xl p-3 w-72 text-[11px]">
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="font-semibold text-gray-900 leading-snug">{state.event.name}</p>
          <span className="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-semibold border"
            style={{ background: s.bg, borderColor: s.bdr, borderStyle: s.dashed ? 'dashed' : 'solid', color: s.text }}>
            {s.label}
          </span>
        </div>
        <p className="text-gray-400 mb-0.5"><span className="text-gray-600">Game:</span> {state.game.name}</p>
        <p className="text-gray-400 mb-2"><span className="text-gray-600">Window:</span> {state.event.window}</p>
        <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">{state.event.spend_driver}</p>
      </div>
    </div>
  );
}

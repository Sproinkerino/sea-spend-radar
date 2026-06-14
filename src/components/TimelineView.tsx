import { useState } from 'react';
import type { Game, GameEvent } from '../types';
import { parseWindowDates, parsePrimaryStatus } from '../utils/parseWindow';
import { GAME_STYLE } from '../utils/gameStyles';

// ── Date math ─────────────────────────────────────────────────────────────────

const CHART_START = new Date('2026-06-01');
const CHART_END   = new Date('2026-07-31');
const SPAN_MS     = CHART_END.getTime() - CHART_START.getTime();

function toPct(date: Date): number {
  const clamped = Math.max(CHART_START.getTime(), Math.min(CHART_END.getTime(), date.getTime()));
  return ((clamped - CHART_START.getTime()) / SPAN_MS) * 100;
}

const WC_L   = toPct(new Date('2026-06-11'));
const WC_R   = toPct(new Date('2026-07-19'));
const TODAY  = toPct(new Date('2026-06-13'));

const TICK_DATES = [
  { label: 'Jun 1',  pct: toPct(new Date('2026-06-01')), key: false },
  { label: 'Jun 11', pct: toPct(new Date('2026-06-11')), key: false },
  { label: 'Jun 17', pct: toPct(new Date('2026-06-17')), key: true  },
  { label: 'Jun 24', pct: toPct(new Date('2026-06-24')), key: true  },
  { label: 'Jun 27', pct: toPct(new Date('2026-06-27')), key: true  },
  { label: 'Jul 1',  pct: toPct(new Date('2026-07-01')), key: false },
  { label: 'Jul 19', pct: toPct(new Date('2026-07-19')), key: false },
  { label: 'Jul 31', pct: toPct(new Date('2026-07-31')), key: false },
];

// ── Status styling ─────────────────────────────────────────────────────────────

const STATUS_STYLE = {
  confirmed: {
    barBg:   'rgba(34,197,94,0.18)',
    barBdr:  'rgba(34,197,94,0.55)',
    text:    '#4ade80',
    label:   'Confirmed',
    dashed:  false,
  },
  leaked: {
    barBg:   'rgba(245,158,11,0.15)',
    barBdr:  'rgba(245,158,11,0.55)',
    text:    '#fbbf24',
    label:   'Leaked',
    dashed:  true,
  },
  projected: {
    barBg:   'rgba(100,116,139,0.15)',
    barBdr:  'rgba(100,116,139,0.45)',
    text:    '#94a3b8',
    label:   'Projected',
    dashed:  false,
  },
} as const;

// ── Bar layout constants ───────────────────────────────────────────────────────

const BAR_H   = 18; // px height of each event bar
const BAR_GAP = 3;  // px gap between bars in the same row
const V_PAD   = 7;  // px top & bottom padding within a row

// ── Types ──────────────────────────────────────────────────────────────────────

interface TooltipState {
  event: GameEvent;
  game:  Game;
  x:     number; // viewport x
  y:     number; // viewport y
}

interface Props {
  games:          Game[];
  selectedRegion: string;
}

// ── Main component ─────────────────────────────────────────────────────────────

export function TimelineView({ games, selectedRegion }: Props) {
  const [tip, setTip] = useState<TooltipState | null>(null);

  const visible = selectedRegion === 'All'
    ? games
    : games.filter(g => g.sea_strongholds.includes(selectedRegion));

  return (
    <div className="relative">
      {/* Hover tooltip (fixed-position so it floats above scroll) */}
      {tip && <EventTooltip state={tip} />}

      {/* Legend */}
      <div className="flex items-center gap-5 mb-3 flex-wrap text-[11px] text-slate-400">
        {Object.entries(STATUS_STYLE).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1.5">
            <span
              className="inline-block w-8 h-3 rounded-sm"
              style={{
                background:  v.barBg,
                border:      `1px ${v.dashed ? 'dashed' : 'solid'} ${v.barBdr}`,
              }}
            />
            {v.label}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-8 h-3 rounded-sm bg-amber-500/15 border border-amber-500/30" />
          FIFA World Cup window
        </span>
        <span className="flex items-center gap-1.5 ml-auto text-orange-400">
          <span className="inline-block w-0.5 h-3 bg-orange-400" />
          Today (Jun 13)
        </span>
      </div>

      <div className="rounded-lg border border-slate-700 overflow-hidden overflow-x-auto">
        <div className="min-w-[820px]">

          {/* Date header row */}
          <div className="flex border-b border-slate-700 bg-slate-800/80">
            <div className="w-52 shrink-0 border-r border-slate-700 px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-end">
              Game · Outlook
            </div>
            <div className="flex-1 relative h-10">
              {/* World Cup band */}
              <div
                className="absolute inset-y-0 pointer-events-none"
                style={{
                  left:       `${WC_L}%`,
                  width:      `${WC_R - WC_L}%`,
                  background: 'rgba(245,158,11,0.07)',
                }}
              >
                <span className="absolute inset-0 flex items-center justify-center text-[9px] text-amber-500/60 font-medium whitespace-nowrap">
                  ⚽ FIFA World Cup  Jun 11 – Jul 19
                </span>
              </div>
              {/* Tick labels */}
              {TICK_DATES.map(({ label, pct, key }) => (
                <div
                  key={label}
                  className="absolute bottom-0 flex flex-col items-center"
                  style={{ left: `${pct}%`, transform: 'translateX(-50%)' }}
                >
                  <span className={`text-[9px] pb-1.5 whitespace-nowrap ${key ? 'text-blue-400 font-semibold' : 'text-slate-500'}`}>
                    {label}
                  </span>
                  <span className="w-px h-2 bg-slate-600" />
                </div>
              ))}
              {/* Today label in header */}
              <div
                className="absolute bottom-0 flex flex-col items-center pointer-events-none"
                style={{ left: `${TODAY}%`, transform: 'translateX(-50%)' }}
              >
                <span className="text-[9px] pb-1.5 text-orange-400 font-medium whitespace-nowrap">Today</span>
                <span className="w-px h-2 bg-orange-400" />
              </div>
            </div>
          </div>

          {/* Game rows */}
          {visible.map((game, gi) => (
            <TimelineRow
              key={game.rank}
              game={game}
              isLast={gi === visible.length - 1}
              onEnter={(event, x, y) => setTip({ event, game, x, y })}
              onLeave={() => setTip(null)}
            />
          ))}

        </div>
      </div>
    </div>
  );
}

// ── Row ────────────────────────────────────────────────────────────────────────

function TimelineRow({ game, isLast, onEnter, onLeave }: {
  game:    Game;
  isLast:  boolean;
  onEnter: (ev: GameEvent, x: number, y: number) => void;
  onLeave: () => void;
}) {
  const style = GAME_STYLE[game.name] ?? { emoji: '🎮', bg: '#475569', abbr: '??' };
  const isHigh = game.spend_outlook.startsWith('HIGH');

  const rowH = V_PAD * 2 + game.events.length * BAR_H + Math.max(0, game.events.length - 1) * BAR_GAP;

  return (
    <div
      className={`flex items-stretch ${!isLast ? 'border-b border-slate-700/50' : ''} hover:bg-slate-800/20 transition-colors duration-100`}
    >
      {/* Left column — logo + meta */}
      <div className="w-52 shrink-0 border-r border-slate-700/50 px-3 py-2 flex items-center gap-2.5">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-lg flex flex-col items-center justify-center shrink-0 text-white"
          style={{ background: style.bg }}
        >
          <span className="text-base leading-none">{style.emoji}</span>
          <span className="text-[7px] font-bold mt-0.5 opacity-80 tracking-wide">{style.abbr}</span>
        </div>
        {/* Text */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[10px] font-bold text-slate-500">#{game.rank}</span>
            <span
              className={`text-[9px] font-semibold px-1 py-px rounded ${isHigh ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-400'}`}
            >
              {isHigh ? 'HIGH' : 'MED-HIGH'}
            </span>
          </div>
          <p className="text-[11px] font-semibold text-slate-200 leading-tight truncate">{game.name}</p>
          <p className="text-[9px] text-slate-500 mt-0.5 truncate">{game.genre}</p>
        </div>
      </div>

      {/* Right column — timeline bars */}
      <div className="flex-1 relative" style={{ height: `${rowH}px` }}>
        {/* World Cup tint */}
        <div
          className="absolute inset-y-0 pointer-events-none"
          style={{
            left:       `${WC_L}%`,
            width:      `${WC_R - WC_L}%`,
            background: 'rgba(245,158,11,0.04)',
          }}
        />
        {/* Grid lines */}
        {TICK_DATES.map(({ pct }) => (
          <div key={pct} className="absolute inset-y-0 w-px bg-slate-700/25 pointer-events-none" style={{ left: `${pct}%` }} />
        ))}
        {/* Today line */}
        <div
          className="absolute inset-y-0 w-px pointer-events-none"
          style={{ left: `${TODAY}%`, background: 'rgba(249,115,22,0.5)' }}
        />

        {/* Event bars */}
        {game.events.map((ev, i) => {
          const parsed  = parseWindowDates(ev.window);
          const status  = parsePrimaryStatus(ev.status);
          const s       = STATUS_STYLE[status];
          const topPx   = V_PAD + i * (BAR_H + BAR_GAP);

          if (!parsed) {
            // No parseable date (e.g. "OB54 cycle") — show dot at left edge with label only
            return (
              <div
                key={i}
                className="absolute flex items-center"
                style={{ top: `${topPx}px`, left: '1%', height: `${BAR_H}px` }}
              >
                <span className="text-[9px] text-slate-600 italic truncate max-w-[120px]">{ev.name}</span>
              </div>
            );
          }

          const leftPct  = toPct(parsed.start);
          const rightPct = toPct(parsed.end);
          const widthPct = Math.max(rightPct - leftPct, 0.8);
          const single   = parsed.start.toDateString() === parsed.end.toDateString();

          return (
            <div
              key={i}
              className="absolute rounded cursor-pointer hover:brightness-110 transition-all duration-100"
              style={{
                left:        `${leftPct}%`,
                width:       single ? '12px' : `${widthPct}%`,
                top:         `${topPx}px`,
                height:      `${BAR_H}px`,
                background:  s.barBg,
                border:      `1px ${s.dashed ? 'dashed' : 'solid'} ${s.barBdr}`,
                transform:   single ? 'translateX(-6px)' : undefined,
                minWidth:    single ? '12px' : undefined,
              }}
              onMouseEnter={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onEnter(ev, r.left + r.width / 2, r.top);
              }}
              onMouseLeave={onLeave}
            >
              {/* Label inside bar (only if wide enough) */}
              {!single && (
                <span
                  className="absolute inset-0 flex items-center px-1.5 text-[9px] font-medium truncate pointer-events-none"
                  style={{ color: s.text }}
                >
                  {ev.name}
                </span>
              )}
              {/* Single-day dot */}
              {single && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full" style={{ background: s.barBdr }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Tooltip ────────────────────────────────────────────────────────────────────

function EventTooltip({ state }: { state: TooltipState }) {
  const status = parsePrimaryStatus(state.event.status);
  const s      = STATUS_STYLE[status];

  return (
    <div
      className="fixed z-50 pointer-events-none"
      style={{
        left:      `${state.x}px`,
        top:       `${state.y - 10}px`,
        transform: 'translate(-50%, -100%)',
      }}
    >
      <div className="rounded-lg border border-slate-600 bg-slate-800 shadow-2xl p-3 w-72 text-[11px]">
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="font-semibold text-slate-200 leading-snug">{state.event.name}</p>
          <span
            className="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-semibold border"
            style={{
              background:  s.barBg,
              borderColor: s.barBdr,
              borderStyle: s.dashed ? 'dashed' : 'solid',
              color:       s.text,
            }}
          >
            {s.label}
          </span>
        </div>
        <p className="text-slate-500 mb-0.5">
          <span className="text-slate-400">Game:</span> {state.game.name}
        </p>
        <p className="text-slate-500 mb-2">
          <span className="text-slate-400">Window:</span> {state.event.window}
        </p>
        <p className="text-slate-400 leading-relaxed pt-2 border-t border-slate-700">
          {state.event.spend_driver}
        </p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import type { Game, GameEvent } from '../types';
import { parsePrimaryStatus, isLocalRail } from '../utils/parseWindow';

interface Props {
  game: Game;
}

export function GameCard({ game }: Props) {
  const [eventsOpen, setEventsOpen] = useState(true);

  const outlookTier = game.spend_outlook.startsWith('HIGH') ? 'HIGH' : 'MEDIUM-HIGH';

  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 flex flex-col hover:border-slate-600 transition-colors duration-150">
      {/* Card header */}
      <div className="px-4 pt-4 pb-3 border-b border-slate-700">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-slate-700 border border-slate-600 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0">
              {game.rank}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100 leading-tight">{game.name}</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{game.publisher}</p>
            </div>
          </div>
          <OutlookPill tier={outlookTier} label={game.spend_outlook} />
        </div>

        {/* Genre + regions */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-400 border border-slate-600">
            {game.genre}
          </span>
          {game.sea_strongholds.map((r) => (
            <span key={r} className="text-[10px] px-2 py-0.5 rounded bg-blue-950/70 text-blue-300 border border-blue-800/60">
              {r}
            </span>
          ))}
        </div>
      </div>

      {/* Events */}
      <div className="px-4 py-3 border-b border-slate-700">
        <button
          onClick={() => setEventsOpen((o) => !o)}
          className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 hover:text-slate-200 transition-colors mb-2"
        >
          <svg
            className="w-3 h-3 transition-transform duration-150"
            style={{ transform: eventsOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
            viewBox="0 0 12 12" fill="currentColor"
          >
            <path d="M4 2l5 4-5 4V2z" />
          </svg>
          Events ({game.events.length})
        </button>
        {eventsOpen && (
          <div className="space-y-1.5">
            {game.events.map((ev, i) => (
              <EventRow key={i} event={ev} />
            ))}
          </div>
        )}
      </div>

      {/* Card insight */}
      <div className="px-4 py-3 border-b border-slate-700">
        <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider mb-1">
          Card insight
        </p>
        <p className="text-[11px] text-slate-400 leading-relaxed">{game.card_insight}</p>
      </div>

      {/* Nudge notification */}
      <div className="px-4 py-3 border-b border-slate-700">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Sample push notification
        </p>
        <NudgeToast text={game.nudge_example} />
      </div>

      {/* Spend channels */}
      <div className="px-4 py-3">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Spend channels
        </p>
        <SpendChannels channels={game.spend_channels} />
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function OutlookPill({ tier, label }: { tier: string; label: string }) {
  const isHigh = tier === 'HIGH';
  return (
    <span
      className={[
        'text-[10px] font-semibold px-2 py-0.5 rounded border shrink-0',
        isHigh
          ? 'bg-red-500/15 border-red-500/40 text-red-400'
          : 'bg-amber-500/15 border-amber-500/40 text-amber-400',
      ].join(' ')}
      title={label}
    >
      {isHigh ? 'HIGH' : 'MED-HIGH'}
    </span>
  );
}

function EventRow({ event }: { event: GameEvent }) {
  const status = parsePrimaryStatus(event.status);

  const badge = {
    confirmed: { text: 'Confirmed', cls: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400', border: 'solid' },
    leaked:    { text: 'Leaked',    cls: 'bg-amber-500/15 border-amber-500/40 text-amber-400',   border: 'dashed' },
    projected: { text: 'Projected', cls: 'bg-slate-500/20 border-slate-600 text-slate-400',        border: 'solid' },
  }[status];

  return (
    <div className="rounded border border-slate-700 bg-slate-900/60 p-2.5">
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="text-[11px] text-slate-300 leading-snug font-medium">{event.name}</p>
        <span
          className={`text-[9px] font-semibold px-1.5 py-0.5 rounded shrink-0 border ${badge.cls}`}
          style={{ borderStyle: badge.border as React.CSSProperties['borderStyle'] }}
        >
          {badge.text}
        </span>
      </div>
      <p className="text-[10px] text-slate-500 mb-1">{event.window}</p>
      <p className="text-[10px] text-slate-400 leading-snug">{event.spend_driver}</p>
    </div>
  );
}

function NudgeToast({ text }: { text: string }) {
  return (
    <div className="rounded-lg border border-slate-600 bg-slate-900 p-3 flex items-start gap-2.5">
      <div className="w-7 h-7 rounded bg-orange-500 flex items-center justify-center text-xs shrink-0">
        🔔
      </div>
      <div>
        <div className="flex items-center justify-between gap-4 mb-0.5">
          <span className="text-[10px] font-semibold text-slate-300">SEA Spend Radar</span>
          <span className="text-[9px] text-slate-600">now</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function SpendChannels({ channels }: { channels: string[] }) {
  const hasLocal = channels.some(isLocalRail);
  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {channels.map((ch) => {
          const local = isLocalRail(ch);
          return (
            <span
              key={ch}
              className={[
                'text-[10px] px-2 py-0.5 rounded border',
                local
                  ? 'bg-blue-500/10 border-blue-500/40 text-blue-300'
                  : 'bg-slate-700/60 border-slate-600 text-slate-400',
              ].join(' ')}
            >
              {ch}
            </span>
          );
        })}
      </div>
      {hasLocal && (
        <p className="text-[9px] text-slate-600 mt-1.5">
          Blue = non-app-store / local rail (Codashop, e-wallets, vouchers, etc.)
        </p>
      )}
    </div>
  );
}

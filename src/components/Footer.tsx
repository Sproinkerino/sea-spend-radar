import { useState } from 'react';
import type { ConfidenceLevels } from '../types';

interface Props {
  confidenceLevels: ConfidenceLevels;
  sourceUrls: string[];
}

export function Footer({ confidenceLevels, sourceUrls }: Props) {
  const [sourcesOpen, setSourcesOpen] = useState(false);

  return (
    <footer className="mt-16 border-t border-slate-700 bg-slate-900">
      <div className="max-w-[1400px] mx-auto px-6 py-8 space-y-6">

        {/* Confidence legend */}
        <div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-3">
            Confidence Levels
          </p>
          <div className="flex flex-wrap gap-3">
            <ConfidenceItem
              label="✓ Confirmed" desc={confidenceLevels.confirmed}
              cls="border-emerald-500/40 bg-emerald-500/10 text-emerald-400" />
            <ConfidenceItem
              label="⟐ Leaked" desc={confidenceLevels.leaked}
              cls="border-amber-500/40 bg-amber-500/10 text-amber-400" dashed />
            <ConfidenceItem
              label="~ Projected" desc={confidenceLevels.projected}
              cls="border-slate-600 bg-slate-700/40 text-slate-400" />
          </div>
        </div>

        {/* Sources */}
        <div>
          <button
            onClick={() => setSourcesOpen((o) => !o)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg className="w-3 h-3 transition-transform duration-150"
              style={{ transform: sourcesOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}
              viewBox="0 0 12 12" fill="currentColor">
              <path d="M4 2l5 4-5 4V2z" />
            </svg>
            Data sources ({sourceUrls.length})
          </button>
          {sourcesOpen && (
            <ul className="mt-3 space-y-1 columns-2 gap-6">
              {sourceUrls.map((url, i) => (
                <li key={i} className="break-inside-avoid">
                  <a href={url} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] text-blue-500 hover:text-blue-400 transition-colors break-all">
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Disclaimer */}
        <div className="rounded border border-slate-700 bg-slate-800/60 px-4 py-3">
          <p className="text-[10px] text-slate-500 leading-relaxed">
            <span className="font-semibold text-slate-400">POC — illustrative data for interview purposes only.</span>{' '}
            Sourced from public gaming news and analyst estimates as of June 2026. Leaked and
            projected items are unofficial. Not for commercial use.
          </p>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-700 flex-wrap gap-2 pt-1">
          <span>SEA Spend Radar · Mastercard Applied AI / Data interview POC · June 2026</span>
          <span>Data generated 2026-06-12</span>
        </div>
      </div>
    </footer>
  );
}

function ConfidenceItem({ label, desc, cls, dashed }: {
  label: string; desc: string; cls: string; dashed?: boolean
}) {
  return (
    <div className={`flex items-start gap-2 px-3 py-2 rounded border text-[11px] ${cls}`}
      style={{ borderStyle: dashed ? 'dashed' : 'solid' }}>
      <span className="font-semibold shrink-0">{label}</span>
      <span className="text-slate-500">{desc}</span>
    </div>
  );
}

import { useState } from 'react';
import type { ConfidenceLevels } from '../types';

interface Props { confidenceLevels: ConfidenceLevels; sourceUrls: string[] }

export function Footer({ confidenceLevels, sourceUrls }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 py-8 space-y-5">

        {/* Confidence legend */}
        <div className="flex flex-wrap gap-3">
          <ConfItem label="✓ Confirmed" desc={confidenceLevels.confirmed}
            cls="border-emerald-200 bg-emerald-50 text-emerald-700" />
          <ConfItem label="⟐ Leaked" desc={confidenceLevels.leaked}
            cls="border-amber-200 bg-amber-50 text-amber-700" dashed />
          <ConfItem label="~ Projected" desc={confidenceLevels.projected}
            cls="border-gray-200 bg-gray-50 text-gray-500" />
        </div>

        {/* Sources */}
        <div>
          <button onClick={() => setOpen(o => !o)}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-1">
            <span style={{ display: 'inline-block', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .15s' }}>▶</span>
            Data sources ({sourceUrls.length})
          </button>
          {open && (
            <div className="mt-3 columns-2 gap-6 text-[10px]">
              {sourceUrls.map((u, i) => (
                <div key={i} className="break-inside-avoid mb-1">
                  <a href={u} target="_blank" rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700 break-all">{u}</a>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-[10px] text-gray-400 leading-relaxed border-t border-gray-100 pt-4">
          <span className="font-semibold text-gray-600">POC — illustrative data for interview purposes only.</span>{' '}
          Sourced from public gaming news and estimates as of June 2026. Leaked / projected items are unofficial.
          Not for commercial use. · SEA Spend Radar · Mastercard Applied AI / Data interview · June 2026
        </p>
      </div>
    </footer>
  );
}

function ConfItem({ label, desc, cls, dashed }: { label: string; desc: string; cls: string; dashed?: boolean }) {
  return (
    <div className={`flex items-start gap-2 px-3 py-2 rounded-lg border text-[11px] ${cls}`}
      style={{ borderStyle: dashed ? 'dashed' : 'solid' }}>
      <span className="font-semibold shrink-0">{label}</span>
      <span className="opacity-70">{desc}</span>
    </div>
  );
}

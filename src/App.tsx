import { useState } from 'react';
import rawData from './data/sea_top10_games_spend_radar.json';
import type { RadarData } from './types';

import { Header }            from './components/Header';
import { FilterBar }         from './components/FilterBar';
import { OpportunityCards }  from './components/OpportunityCards';
import { TimelineView }      from './components/TimelineView';
import { SpendDensityChart } from './components/SpendDensityChart';
import { InsightsPanel }     from './components/InsightsPanel';
import { Footer }            from './components/Footer';

const data = rawData as RadarData;

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const filteredCount =
    selectedRegion === 'All'
      ? data.games.length
      : data.games.filter((g) => g.sea_strongholds.includes(selectedRegion)).length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header macroContext={data.macro_context} />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-10">

        {/* 1 — Opportunity cards (top, highlighted insights + logos) */}
        <OpportunityCards />

        <hr className="border-slate-700/60" />

        {/* 2 — Region filter + timeline */}
        <section>
          <div className="flex items-baseline justify-between mb-4 flex-wrap gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-200">
                SEA Top 10 — Event Calendar
                {selectedRegion !== 'All' && (
                  <span className="ml-2 font-normal text-blue-400">· {selectedRegion}</span>
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                June 1 – July 31, 2026 · hover any bar for event details
              </p>
            </div>
            <FilterBar
              regions={data.meta.region_scope}
              selected={selectedRegion}
              onChange={setSelectedRegion}
              filteredCount={filteredCount}
              totalCount={data.games.length}
            />
          </div>
          <TimelineView games={data.games} selectedRegion={selectedRegion} />
        </section>

        <hr className="border-slate-700/60" />

        {/* 3 — Density chart */}
        <SpendDensityChart games={data.games} />

        {/* 4 — Cross-cutting insights */}
        <InsightsPanel insights={data.cross_cutting_insights} />

      </main>

      <Footer
        confidenceLevels={data.meta.confidence_levels}
        sourceUrls={data.source_urls}
      />
    </div>
  );
}

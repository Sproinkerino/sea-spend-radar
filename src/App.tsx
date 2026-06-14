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
  const [region, setRegion] = useState('All');

  const filteredCount = region === 'All'
    ? data.games.length
    : data.games.filter(g => g.sea_strongholds.includes(region)).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header macroContext={data.macro_context} />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-10">

        {/* 1 — Opportunity highlight cards */}
        <OpportunityCards />

        <hr className="border-gray-200" />

        {/* 2 — Timeline (filter + gantt) */}
        <section>
          <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                SEA Top 10 — Event Calendar
                {region !== 'All' && <span className="ml-2 font-normal text-[#FF6154]">· {region}</span>}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">June 1 – July 31, 2026 · hover any bar for event detail</p>
            </div>
            <FilterBar regions={data.meta.region_scope} selected={region}
              onChange={setRegion} filteredCount={filteredCount} totalCount={data.games.length} />
          </div>
          <TimelineView games={data.games} selectedRegion={region} />
        </section>

        <hr className="border-gray-200" />

        {/* 3 — Density chart */}
        <SpendDensityChart games={data.games} />

        {/* 4 — Insights */}
        <InsightsPanel insights={data.cross_cutting_insights} />

      </main>

      <Footer confidenceLevels={data.meta.confidence_levels} sourceUrls={data.source_urls} />
    </div>
  );
}

interface Props {
  regions: string[];
  selected: string;
  onChange: (region: string) => void;
  filteredCount: number;
  totalCount: number;
}

export function FilterBar({ regions, selected, onChange, filteredCount, totalCount }: Props) {
  const all = ['All', ...regions];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest shrink-0">
        Filter by market
      </span>
      <div className="flex flex-wrap gap-1.5">
        {all.map((r) => {
          const active = selected === r;
          return (
            <button
              key={r}
              onClick={() => onChange(r)}
              className={[
                'px-3 py-1 rounded text-xs font-medium transition-colors duration-100 border',
                active
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200',
              ].join(' ')}
            >
              {r}
            </button>
          );
        })}
      </div>
      {selected !== 'All' && (
        <span className="text-xs text-slate-500">
          {filteredCount} of {totalCount} games active in{' '}
          <span className="text-slate-300">{selected}</span>
        </span>
      )}
    </div>
  );
}

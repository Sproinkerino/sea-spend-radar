interface Props {
  regions:       string[];
  selected:      string;
  onChange:      (r: string) => void;
  filteredCount: number;
  totalCount:    number;
}

export function FilterBar({ regions, selected, onChange, filteredCount, totalCount }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-gray-400 font-medium shrink-0">Market:</span>
      {['All', ...regions].map((r) => (
        <button key={r} onClick={() => onChange(r)}
          className={[
            'px-3 py-1 rounded-full text-xs font-medium border transition-all duration-100',
            r === selected
              ? 'bg-[#FF6154] border-[#FF6154] text-white shadow-sm'
              : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900',
          ].join(' ')}>
          {r}
        </button>
      ))}
      {selected !== 'All' && (
        <span className="text-xs text-gray-400 ml-1">
          {filteredCount} of {totalCount} games · <span className="text-gray-700">{selected}</span>
        </span>
      )}
    </div>
  );
}

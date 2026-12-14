interface CrmFiltersProps {
  query: string;
  source: string;
  tag: string;
  sources: string[];
  tags: string[];
  onQueryChange: (value: string) => void;
  onSourceChange: (value: string) => void;
  onTagChange: (value: string) => void;
}

export function CrmFilters({
  query,
  source,
  tag,
  sources,
  tags,
  onQueryChange,
  onSourceChange,
  onTagChange,
}: CrmFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_180px_180px]">
      <label className="block">
        <span className="sr-only">Search customers by name, phone, or tag</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search name, phone, or tag"
          className="h-11 w-full rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-4 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
        />
      </label>
      <label>
        <span className="sr-only">Filter customers by source</span>
        <select
          value={source}
          onChange={(event) => onSourceChange(event.target.value)}
          className="h-11 w-full rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
        >
          <option value="all">All sources</option>
          {sources.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter customers by tag</span>
        <select
          value={tag}
          onChange={(event) => onTagChange(event.target.value)}
          className="h-11 w-full rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
        >
          <option value="all">All tags</option>
          {tags.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>
    </div>
  );
}

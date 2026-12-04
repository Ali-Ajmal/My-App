const FILTERS = ['all', 'active', 'completed'];

export default function TodoFilters({ value, onChange, count, onClearCompleted }) {
  return (
    <footer className="todo-filters">
      <span>
        {count} item{count === 1 ? '' : 's'}
      </span>
      <div className="filter-group" role="tablist">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={value === f}
            className={value === f ? 'active' : ''}
            onClick={() => onChange(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <button className="link-btn" onClick={onClearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}

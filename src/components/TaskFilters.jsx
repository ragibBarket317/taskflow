import { Search, Filter, ChevronDown } from 'lucide-react'

export default function TaskFilters({
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input
          type="text"
          placeholder="Search tasks or employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-line bg-surface py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>
      <div className="relative">
        <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full appearance-none rounded-xl border border-line bg-surface py-2.5 pl-9 pr-10 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100 sm:w-auto"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
      </div>
    </div>
  )
}

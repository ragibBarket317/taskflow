import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'

export default function TaskHeader({ tasks }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink lg:text-3xl">
          Task List
        </h1>
        <p className="mt-1 text-sm text-ink-light">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
        </p>
      </div>
      <Link
        to="/tasks/assign"
        className="inline-flex items-center gap-2 self-start rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600 sm:self-auto"
      >
        <ClipboardList className="h-4 w-4" />
        Assign Task
      </Link>
    </div>
  )
}

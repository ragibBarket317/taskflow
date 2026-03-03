import { Link } from 'react-router-dom'
import { Pencil, Trash2, Eye, UserRoundCog } from 'lucide-react'

export default function TaskCards({
  filtered,
  employees,
  setEditTask,
  setReassignTask,
  setDeleteId,
}) {
  const statusConfig = {
    pending: {
      bg: 'bg-warning-50',
      text: 'text-warning-600',
      dot: 'bg-warning-500',
    },
    'in-progress': {
      bg: 'bg-brand-50',
      text: 'text-brand-600',
      dot: 'bg-brand-500',
    },
    completed: {
      bg: 'bg-success-50',
      text: 'text-success-600',
      dot: 'bg-success-500',
    },
  }

  const priorityConfig = {
    low: 'bg-canvas text-ink-light',
    medium: 'bg-warning-50 text-warning-600',
    high: 'bg-danger-50 text-danger-500',
  }

  return (
    <div className="flex flex-col gap-3 md:hidden">
      {filtered.map((task) => {
        const sc = statusConfig[task.status] || statusConfig.pending
        const pc = priorityConfig[task.priority] || priorityConfig.medium
        const emp = employees.find((e) => e.id === task.employeeId)
        return (
          <div
            key={task.id}
            className="rounded-2xl border border-line bg-surface p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <Link
                  to={`/tasks/${task.id}`}
                  className="text-sm font-semibold text-ink hover:text-brand-600 transition-colors"
                >
                  {task.title}
                </Link>
                {task.description && (
                  <p
                    className="mt-0.5 text-xs text-ink-muted"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {task.description}
                  </p>
                )}
              </div>
              <span
                className={`inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${sc.bg} ${sc.text}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                {task.status}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {emp && (
                <div className="flex items-center gap-1.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-[10px] font-semibold text-brand-700">
                    {emp.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs text-ink-light">{emp.name}</span>
                </div>
              )}
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${pc}`}
              >
                {task.priority}
              </span>
              {task.dueDate && (
                <span className="text-xs text-ink-muted">
                  Due:{' '}
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line-light pt-3">
              <Link
                to={`/tasks/${task.id}`}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-brand-50 hover:text-brand-600"
              >
                <Eye className="h-3.5 w-3.5" /> View
              </Link>
              <button
                onClick={() => setEditTask({ ...task })}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-warning-50 hover:text-warning-600"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                onClick={() =>
                  setReassignTask({ ...task, newEmployeeId: task.employeeId })
                }
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-brand-50 hover:text-brand-600"
              >
                <UserRoundCog className="h-3.5 w-3.5" /> Reassign
              </button>
              <button
                onClick={() => setDeleteId(task.id)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-danger-50 hover:text-danger-500"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

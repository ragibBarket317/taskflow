import { Link } from 'react-router-dom'
import { Pencil, Trash2, Eye, UserRoundCog } from 'lucide-react'

export default function TaskTable({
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
    <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface shadow-sm md:block">
      <table className="w-full">
        <thead>
          <tr className="border-b border-line bg-canvas/60">
            <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Task
            </th>
            <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Assigned To
            </th>
            <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Priority
            </th>
            <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Status
            </th>
            <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Due Date
            </th>
            <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((task, i) => {
            const sc = statusConfig[task.status] || statusConfig.pending
            const pc = priorityConfig[task.priority] || priorityConfig.medium
            const emp = employees.find((e) => e.id === task.employeeId)
            return (
              <tr
                key={task.id}
                className={`transition-colors hover:bg-surface-hover ${i < filtered.length - 1 ? 'border-b border-line-light' : ''}`}
              >
                <td className="px-5 py-3.5">
                  <Link
                    to={`/tasks/${task.id}`}
                    className="text-sm font-medium text-ink hover:text-brand-600"
                  >
                    {task.title}
                  </Link>
                  {task.description && (
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {task.description.length > 20
                        ? task.description.slice(0, 20) + '...'
                        : task.description}
                    </p>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  {emp ? (
                    <Link
                      to={`/employees/${emp.id}`}
                      className="inline-flex items-center gap-2 text-sm text-ink-light hover:text-brand-600"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                        {emp.name.charAt(0).toUpperCase()}
                      </div>
                      {emp.name}
                    </Link>
                  ) : (
                    <span className="text-sm text-ink-muted">Unassigned</span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${pc}`}
                  >
                    {task.priority}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${sc.bg} ${sc.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                    {task.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-sm text-ink-light">
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : '-'}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600"
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => setEditTask({ ...task })}
                      className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-warning-50 hover:text-warning-500"
                      title="Edit task"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() =>
                        setReassignTask({
                          ...task,
                          newEmployeeId: task.employeeId,
                        })
                      }
                      className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600"
                      title="Reassign task"
                    >
                      <UserRoundCog className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(task.id)}
                      className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-danger-50 hover:text-danger-500"
                      title="Delete task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

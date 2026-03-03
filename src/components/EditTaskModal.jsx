import { X, Save, ChevronDown } from 'lucide-react'

export default function EditTaskModal({ task, setTask, onSave }) {
  const statusOptions = ['pending', 'in-progress', 'completed']
  const priorityOptions = ['low', 'medium', 'high']

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(task)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setTask(null)}
        role="presentation"
      />
      <div className="relative w-full max-w-lg rounded-2xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line-light px-6 py-4">
          <h3 className="text-base font-semibold text-ink">Edit Task</h3>
          <button
            onClick={() => setTask(null)}
            className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink-light"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-light">
              Title
            </label>
            <input
              type="text"
              value={task.title}
              onChange={(e) =>
                setTask((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-light">
              Description
            </label>
            <textarea
              rows={3}
              value={task.description || ''}
              onChange={(e) =>
                setTask((prev) => ({ ...prev, description: e.target.value }))
              }
              className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-light">
                Status
              </label>
              <div className="relative">
                <select
                  value={task.status}
                  onChange={(e) =>
                    setTask((prev) => ({ ...prev, status: e.target.value }))
                  }
                  className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink"
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-light">
                Priority
              </label>
              <div className="relative">
                <select
                  value={task.priority}
                  onChange={(e) =>
                    setTask((prev) => ({ ...prev, priority: e.target.value }))
                  }
                  className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink"
                >
                  {priorityOptions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-light">
                Due Date
              </label>
              <input
                type="date"
                value={task.dueDate || ''}
                onChange={(e) =>
                  setTask((prev) => ({ ...prev, dueDate: e.target.value }))
                }
                className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink"
              />
            </div>
          </div>
          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setTask(null)}
              className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-light"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white"
            >
              <Save className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

import { X, ChevronDown, UserRoundCog } from 'lucide-react'

export default function ReassignTaskModal({
  task,
  setTask,
  employees,
  onSave,
}) {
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
      <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line-light px-6 py-4">
          <h3 className="text-base font-semibold text-ink">Reassign Task</h3>
          <button
            onClick={() => setTask(null)}
            className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink-light"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <p className="mb-4 text-sm text-ink-light">
            Reassign{' '}
            <span className="font-semibold text-ink">"{task.title}"</span> to a
            different employee.
          </p>
          <div className="relative">
            <select
              value={task.newEmployeeId}
              onChange={(e) =>
                setTask((prev) => ({ ...prev, newEmployeeId: e.target.value }))
              }
              className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink"
            >
              <option value="">Select an employee...</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} - {emp.designation}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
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
              disabled={!task.newEmployeeId}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
            >
              <UserRoundCog className="h-4 w-4" /> Reassign
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

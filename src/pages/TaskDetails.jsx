import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Trash2,
  UserRoundCog,
  Calendar,
  Clock,
  Flag,
  AlignLeft,
  User,
  Hash,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  X,
  Save,
} from 'lucide-react'
import {
  getTaskById,
  getEmployeeById,
  getEmployees,
  updateTask,
  deleteTask,
} from '../utils/storage'
import ConfirmModal from '../components/ConfirmModal'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)
  const [employee, setEmployee] = useState(null)
  const [employees, setEmployees] = useState([])
  const [showDelete, setShowDelete] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editData, setEditData] = useState(null)
  const [reassignMode, setReassignMode] = useState(false)
  const [newEmployeeId, setNewEmployeeId] = useState('')

  useEffect(() => {
    const t = getTaskById(id)
    if (t) {
      setTask(t)
      setEmployee(getEmployeeById(t.employeeId))
      setEmployees(getEmployees())
    } else {
      navigate('/tasks')
    }
  }, [id, navigate])

  function refresh() {
    const t = getTaskById(id)
    if (t) {
      setTask(t)
      setEmployee(getEmployeeById(t.employeeId))
      setEmployees(getEmployees())
    }
  }

  function handleDelete() {
    deleteTask(id)
    navigate('/tasks')
  }

  function handleUpdate(e) {
    e.preventDefault()
    if (editData) {
      updateTask(id, {
        title: editData.title,
        description: editData.description,
        status: editData.status,
        priority: editData.priority,
        dueDate: editData.dueDate,
      })
      refresh()
      setEditMode(false)
      setEditData(null)
    }
  }

  function handleReassign(e) {
    e.preventDefault()
    if (newEmployeeId) {
      updateTask(id, { employeeId: newEmployeeId })
      refresh()
      setReassignMode(false)
      setNewEmployeeId('')
    }
  }

  if (!task) return null

  const statusConfig = {
    pending: {
      bg: 'bg-warning-50',
      text: 'text-warning-600',
      dot: 'bg-warning-500',
      label: 'Pending',
    },
    'in-progress': {
      bg: 'bg-brand-50',
      text: 'text-brand-600',
      dot: 'bg-brand-500',
      label: 'In Progress',
    },
    completed: {
      bg: 'bg-success-50',
      text: 'text-success-600',
      dot: 'bg-success-500',
      label: 'Completed',
    },
  }

  const priorityConfig = {
    low: { bg: 'bg-canvas', text: 'text-ink-light', label: 'Low' },
    medium: { bg: 'bg-warning-50', text: 'text-warning-600', label: 'Medium' },
    high: { bg: 'bg-danger-50', text: 'text-danger-500', label: 'High' },
  }

  const sc = statusConfig[task.status] || statusConfig.pending
  const pc = priorityConfig[task.priority] || priorityConfig.medium

  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'Not set'

  const formatDateTime = (d) =>
    d
      ? new Date(d).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '-'

  return (
    <div>
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/tasks')}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Tasks
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column - Task Summary Card */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="flex flex-col items-center p-6">
              {/* Status Icon */}
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${sc.bg}`}
              >
                <CheckCircle2 className={`h-8 w-8 ${sc.text}`} />
              </div>
              <h2 className="mt-4 text-center text-lg font-bold text-ink text-balance">
                {task.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${sc.bg} ${sc.text}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                  {sc.label}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${pc.bg} ${pc.text}`}
                >
                  {pc.label} Priority
                </span>
              </div>
              {/* Assigned Employee Preview */}
              {employee && (
                <Link
                  to={`/employees/${employee.id}`}
                  className="mt-4 flex items-center gap-3 rounded-xl bg-canvas px-4 py-2.5 transition-colors hover:bg-line-light"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {employee.name}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {employee.designation}
                    </p>
                  </div>
                </Link>
              )}
            </div>
            {/* Action Buttons */}
            <div className="flex flex-col gap-2 border-t border-line-light p-4">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditData({ ...task })
                    setEditMode(true)
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                >
                  <Pencil className="h-4 w-4" /> Edit
                </button>
                <button
                  onClick={() => {
                    setNewEmployeeId(task.employeeId)
                    setReassignMode(true)
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50 py-2.5 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-100"
                >
                  <UserRoundCog className="h-4 w-4" /> Reassign
                </button>
              </div>
              <button
                onClick={() => setShowDelete(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-danger-100 bg-surface py-2.5 text-sm font-medium text-danger-500 transition-colors hover:bg-danger-50"
              >
                <Trash2 className="h-4 w-4" /> Delete Task
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Full Details */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Task Info Card */}
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="border-b border-line-light px-6 py-4">
              <h3 className="text-sm font-semibold text-ink">
                Task Information
              </h3>
            </div>
            <div className="p-2">
              {[
                { icon: Hash, label: 'Task ID', value: task.id },
                {
                  icon: Flag,
                  label: 'Priority',
                  value: (
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${pc.bg} ${pc.text}`}
                    >
                      {task.priority}
                    </span>
                  ),
                },
                {
                  icon: CheckCircle2,
                  label: 'Status',
                  value: (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${sc.bg} ${sc.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                      {sc.label}
                    </span>
                  ),
                },
                {
                  icon: User,
                  label: 'Assigned To',
                  value: employee ? (
                    <Link
                      to={`/employees/${employee.id}`}
                      className="text-sm font-medium text-brand-600 hover:text-brand-700"
                    >
                      {employee.name} ({employee.employeeId})
                    </Link>
                  ) : (
                    <span className="text-sm text-ink-muted">Unassigned</span>
                  ),
                },
                {
                  icon: Briefcase,
                  label: 'Designation',
                  value: employee?.designation || '-',
                },
                {
                  icon: Calendar,
                  label: 'Due Date',
                  value: formatDate(task.dueDate),
                },
              ].map((item, i, arr) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 rounded-xl px-4 py-3 ${i < arr.length - 1 ? 'border-b border-line-light' : ''}`}
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-canvas">
                    <item.icon className="h-4 w-4 text-ink-muted" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-ink-muted">{item.label}</p>
                    {typeof item.value === 'string' ? (
                      <p className="text-sm font-medium text-ink">
                        {item.value}
                      </p>
                    ) : (
                      <div className="mt-0.5">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description Card */}
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="border-b border-line-light px-6 py-4">
              <div className="flex items-center gap-2">
                <AlignLeft className="h-4 w-4 text-ink-muted" />
                <h3 className="text-sm font-semibold text-ink">Description</h3>
              </div>
            </div>
            <div className="px-6 py-5">
              {task.description ? (
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-light">
                  {task.description}
                </p>
              ) : (
                <p className="text-sm italic text-ink-muted">
                  No description provided.
                </p>
              )}
            </div>
          </div>

          {/* Timestamps Card */}
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="border-b border-line-light px-6 py-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-ink-muted" />
                <h3 className="text-sm font-semibold text-ink">Activity</h3>
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                <div>
                  <p className="text-xs text-ink-muted">Created</p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {formatDateTime(task.createdAt)}
                  </p>
                </div>
                {task.updatedAt && (
                  <div>
                    <p className="text-xs text-ink-muted">Last Updated</p>
                    <p className="mt-0.5 text-sm font-medium text-ink">
                      {formatDateTime(task.updatedAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editMode && editData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setEditMode(false)
              setEditData(null)
            }}
            role="presentation"
          />
          <div className="relative w-full max-w-lg rounded-2xl border border-line bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-line-light px-6 py-4">
              <h3 className="text-base font-semibold text-ink">Edit Task</h3>
              <button
                onClick={() => {
                  setEditMode(false)
                  setEditData(null)
                }}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink-light"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleUpdate} className="p-6">
              <div className="flex flex-col gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-light">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editData.title}
                    onChange={(e) =>
                      setEditData((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink-light">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editData.description || ''}
                    onChange={(e) =>
                      setEditData((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-light">
                      Status
                    </label>
                    <div className="relative">
                      <select
                        value={editData.status}
                        onChange={(e) =>
                          setEditData((p) => ({ ...p, status: e.target.value }))
                        }
                        className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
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
                        value={editData.priority}
                        onChange={(e) =>
                          setEditData((p) => ({
                            ...p,
                            priority: e.target.value,
                          }))
                        }
                        className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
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
                      value={editData.dueDate || ''}
                      onChange={(e) =>
                        setEditData((p) => ({ ...p, dueDate: e.target.value }))
                      }
                      className="w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditMode(false)
                    setEditData(null)
                  }}
                  className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                >
                  <Save className="h-4 w-4" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reassign Modal */}
      {reassignMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setReassignMode(false)}
            role="presentation"
          />
          <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-line-light px-6 py-4">
              <h3 className="text-base font-semibold text-ink">
                Reassign Task
              </h3>
              <button
                onClick={() => setReassignMode(false)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-canvas hover:text-ink-light"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleReassign} className="p-6">
              <p className="mb-4 text-sm text-ink-light">
                Reassigning:{' '}
                <span className="font-medium text-ink">{task.title}</span>
              </p>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink-light">
                  Select Employee
                </label>
                <div className="relative">
                  <select
                    required
                    value={newEmployeeId}
                    onChange={(e) => setNewEmployeeId(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-line bg-surface px-4 py-2.5 pr-10 text-sm text-ink transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  >
                    <option value="">Choose an employee...</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} - {emp.designation}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setReassignMode(false)}
                  className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                >
                  <UserRoundCog className="h-4 w-4" /> Reassign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        open={showDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  )
}

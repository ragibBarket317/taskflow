import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Briefcase,
  Hash,
  Calendar,
  ListTodo,
} from 'lucide-react'
import {
  getEmployeeById,
  deleteEmployee,
  getTasksByEmployee,
} from '../utils/storage'
import ConfirmModal from '../components/ConfirmModal'

export default function EmployeeProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  const [tasks, setTasks] = useState([])
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    const emp = getEmployeeById(id)
    if (emp) {
      setEmployee(emp)
      setTasks(getTasksByEmployee(id))
    } else {
      navigate('/employees')
    }
  }, [id, navigate])

  function handleDelete() {
    deleteEmployee(id)
    navigate('/employees')
  }

  if (!employee) return null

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

  const infoItems = [
    { icon: Hash, label: 'Employee ID', value: employee.employeeId },
    { icon: Briefcase, label: 'Designation', value: employee.designation },
    { icon: Mail, label: 'Email', value: employee.email },
    { icon: Phone, label: 'Phone', value: employee.phone },
    {
      icon: Calendar,
      label: 'Joined',
      value: new Date(employee.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    },
  ]

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate('/employees')}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Employees
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="flex flex-col items-center p-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-100 text-2xl font-bold text-brand-700">
                {employee.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="mt-4 text-lg font-bold text-ink">
                {employee.name}
              </h2>
              <p className="text-sm text-ink-light">{employee.designation}</p>
              <span className="mt-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                {employee.employeeId}
              </span>
            </div>
            <div className="flex gap-2 border-t border-line-light p-4">
              <Link
                to={`/employees/${id}/edit`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
              >
                <Pencil className="h-4 w-4" /> Edit
              </Link>
              <button
                onClick={() => setShowDelete(true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-danger-100 bg-surface py-2.5 text-sm font-medium text-danger-500 transition-colors hover:bg-danger-50"
              >
                <Trash2 className="h-4 w-4" /> Delete
              </button>
            </div>
          </div>
        </div>

        {/* Details & Tasks */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Details Card */}
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="border-b border-line-light px-6 py-4">
              <h3 className="text-sm font-semibold text-ink">
                Employee Details
              </h3>
            </div>
            <div className="p-2">
              {infoItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 rounded-xl px-4 py-3 ${i < infoItems.length - 1 ? 'border-b border-line-light' : ''}`}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-canvas">
                    <item.icon className="h-4 w-4 text-ink-muted" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted">{item.label}</p>
                    <p className="text-sm font-medium text-ink">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Tasks */}
          <div className="rounded-2xl border border-line bg-surface shadow-sm">
            <div className="flex items-center justify-between border-b border-line-light px-6 py-4">
              <h3 className="text-sm font-semibold text-ink">
                Assigned Tasks ({tasks.length})
              </h3>
              <Link
                to="/tasks/assign"
                className="text-xs font-medium text-brand-500 hover:text-brand-600"
              >
                Assign new task
              </Link>
            </div>
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <ListTodo className="h-10 w-10 text-ink-faint" />
                <p className="mt-3 text-sm text-ink-muted">No tasks assigned</p>
              </div>
            ) : (
              <ul>
                {tasks.map((task, i) => {
                  const sc = statusConfig[task.status] || statusConfig.pending
                  return (
                    <li
                      key={task.id}
                      className={`flex items-center justify-between px-6 py-3 ${i < tasks.length - 1 ? 'border-b border-line-light' : ''}`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="mt-0.5 truncate text-xs text-ink-muted">
                            {task.description}
                          </p>
                        )}
                      </div>
                      <span
                        className={`ml-3 inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${sc.bg} ${sc.text}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${sc.dot}`}
                        />
                        {task.status}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={showDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employee.name}? This will also remove all their assigned tasks.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  )
}

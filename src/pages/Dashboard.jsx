import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  ListTodo,
  UserPlus,
  ClipboardList,
  ArrowUpRight,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { getEmployees, getTasks } from '../utils/storage'

export default function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    setEmployees(getEmployees())
    setTasks(getTasks())
  }, [])

  const pendingTasks = tasks.filter((t) => t.status === 'pending')
  const completedTasks = tasks.filter((t) => t.status === 'completed')

  const stats = [
    {
      label: 'Total Employees',
      value: employees.length,
      icon: Users,
      iconColor: 'text-brand-600',
      iconBg: 'bg-brand-50',
    },
    {
      label: 'Total Tasks',
      value: tasks.length,
      icon: ListTodo,
      iconColor: 'text-success-600',
      iconBg: 'bg-success-50',
    },
    {
      label: 'Pending',
      value: pendingTasks.length,
      icon: Clock,
      iconColor: 'text-warning-600',
      iconBg: 'bg-warning-50',
    },
    {
      label: 'Completed',
      value: completedTasks.length,
      icon: CheckCircle2,
      iconColor: 'text-success-600',
      iconBg: 'bg-success-50',
    },
  ]

  const recentTasks = tasks.slice(-5).reverse()
  const recentEmployees = employees.slice(-5).reverse()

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

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-ink lg:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-ink-light">
          Overview of your team and tasks
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-line bg-surface p-5 transition-shadow hover:shadow-md"
          >
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg}`}
            >
              <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
            </div>
            <p className="mt-4 text-2xl font-bold text-ink">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-ink-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          to="/employees/new"
          className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-all hover:border-brand-200 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
            <UserPlus className="h-6 w-6 text-brand-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-ink">Add New Employee</h3>
            <p className="text-xs text-ink-muted">
              Create a new employee profile
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-500" />
        </Link>
        <Link
          to="/tasks/assign"
          className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-all hover:border-success-100 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-50">
            <ClipboardList className="h-6 w-6 text-success-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-ink">Assign New Task</h3>
            <p className="text-xs text-ink-muted">
              Assign a task to an employee
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-success-500" />
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Employees */}
        <div className="rounded-2xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line-light px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Employees</h2>
            <Link
              to="/employees"
              className="text-xs font-medium text-brand-500 hover:text-brand-600"
            >
              View all
            </Link>
          </div>
          {recentEmployees.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Users className="h-10 w-10 text-ink-faint" />
              <p className="mt-3 text-sm text-ink-muted">No employees yet</p>
              <Link
                to="/employees/new"
                className="mt-2 text-xs font-medium text-brand-500 hover:text-brand-600"
              >
                Add your first employee
              </Link>
            </div>
          ) : (
            <ul>
              {recentEmployees.map((emp, i) => (
                <li
                  key={emp.id}
                  className={
                    i < recentEmployees.length - 1
                      ? 'border-b border-line-light'
                      : ''
                  }
                >
                  <Link
                    to={`/employees/${emp.id}`}
                    className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-hover"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {emp.name}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {emp.designation}
                      </p>
                    </div>
                    <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink-light">
                      {emp.employeeId}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Tasks */}
        <div className="rounded-2xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line-light px-5 py-4">
            <h2 className="text-sm font-semibold text-ink">Recent Tasks</h2>
            <Link
              to="/tasks"
              className="text-xs font-medium text-brand-500 hover:text-brand-600"
            >
              View all
            </Link>
          </div>
          {recentTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <ListTodo className="h-10 w-10 text-ink-faint" />
              <p className="mt-3 text-sm text-ink-muted">No tasks yet</p>
              <Link
                to="/tasks/assign"
                className="mt-2 text-xs font-medium text-brand-500 hover:text-brand-600"
              >
                Assign your first task
              </Link>
            </div>
          ) : (
            <ul>
              {recentTasks.map((task, i) => {
                const emp = employees.find((e) => e.id === task.employeeId)
                const sc = statusConfig[task.status] || statusConfig.pending
                return (
                  <li
                    key={task.id}
                    className={`flex items-center gap-3 px-5 py-3 ${i < recentTasks.length - 1 ? 'border-b border-line-light' : ''}`}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">
                        {task.title}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {emp ? emp.name : 'Unassigned'}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${sc.bg} ${sc.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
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
  )
}

import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ClipboardList,
  ListTodo,
  X,
  Zap,
} from 'lucide-react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/employees', icon: Users, label: 'Employees' },
  { to: '/employees/new', icon: UserPlus, label: 'Add Employee' },
  { to: '/tasks/assign', icon: ClipboardList, label: 'Assign Task' },
  { to: '/tasks', icon: ListTodo, label: 'Task List' },
]

export default function Sidebar({ open, onClose }) {
  const location = useLocation()

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col bg-sidebar-bg transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            TaskFlow
          </span>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-sidebar-text hover:bg-sidebar-hover hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex-1 px-3" aria-label="Main navigation">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-sidebar-text/60">
          Menu
        </p>
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname === item.to
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-sidebar-active-bg text-sidebar-text-active'
                      : 'text-sidebar-text hover:bg-sidebar-hover hover:text-white'
                  }`}
                >
                  <item.icon className="h-[18px] w-[18px] flex-shrink-0" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-400" />
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-xl bg-sidebar-hover/60 p-4">
          <p className="text-xs font-medium text-sidebar-text">TaskFlow v1.0</p>
          <p className="mt-1 text-[11px] text-sidebar-text/50">
            Manage your team efficiently
          </p>
        </div>
      </div>
    </aside>
  )
}

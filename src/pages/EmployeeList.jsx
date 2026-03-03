import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Pencil, Trash2, UserPlus, Users, Search } from 'lucide-react'
import { getEmployees, deleteEmployee } from '../utils/storage'
import ConfirmModal from '../components/ConfirmModal'

export default function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  useEffect(() => {
    setEmployees(getEmployees())
  }, [])

  function handleDelete() {
    if (deleteId) {
      deleteEmployee(deleteId)
      setEmployees(getEmployees())
      setDeleteId(null)
    }
  }

  const filtered = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink lg:text-3xl">
            Employees
          </h1>
          <p className="mt-1 text-sm text-ink-light">
            {employees.length} employee{employees.length !== 1 ? 's' : ''}{' '}
            registered
          </p>
        </div>
        <Link
          to="/employees/new"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600 sm:self-auto"
        >
          <UserPlus className="h-4 w-4" />
          Add Employee
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input
          type="text"
          placeholder="Search by name, ID, or designation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-line bg-surface py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint transition-colors hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface py-16">
          <Users className="h-12 w-12 text-ink-faint" />
          <p className="mt-4 text-sm font-medium text-ink-muted">
            {search ? 'No employees match your search' : 'No employees found'}
          </p>
          {!search && (
            <Link
              to="/employees/new"
              className="mt-3 text-sm font-medium text-brand-500 hover:text-brand-600"
            >
              Add your first employee
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface shadow-sm md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line bg-canvas/60">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Employee
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    ID
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Designation
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Email
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Phone
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((emp, i) => (
                  <tr
                    key={emp.id}
                    className={`transition-colors hover:bg-surface-hover ${i < filtered.length - 1 ? 'border-b border-line-light' : ''}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-ink">
                          {emp.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-canvas px-2.5 py-0.5 text-xs font-medium text-ink-light">
                        {emp.employeeId}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-light">
                      {emp.designation}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-light">
                      {emp.email}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-light">
                      {emp.phone}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/employees/${emp.id}`}
                          className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600"
                          title="View profile"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/employees/${emp.id}/edit`}
                          className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-warning-50 hover:text-warning-500"
                          title="Edit employee"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(emp.id)}
                          className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-danger-50 hover:text-danger-500"
                          title="Delete employee"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {filtered.map((emp) => (
              <div
                key={emp.id}
                className="rounded-2xl border border-line bg-surface p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">
                        {emp.name}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        {emp.designation}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink-light">
                    {emp.employeeId}
                  </span>
                </div>
                <div className="mt-3 flex flex-col gap-1">
                  <p className="text-xs text-ink-muted">{emp.email}</p>
                  <p className="text-xs text-ink-muted">{emp.phone}</p>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-line-light pt-3">
                  <Link
                    to={`/employees/${emp.id}`}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-canvas"
                  >
                    <Eye className="h-3.5 w-3.5" /> View
                  </Link>
                  <Link
                    to={`/employees/${emp.id}/edit`}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-warning-50 hover:text-warning-600"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <button
                    onClick={() => setDeleteId(emp.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface py-2 text-xs font-medium text-ink-light transition-colors hover:bg-danger-50 hover:text-danger-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        open={deleteId !== null}
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This will also remove all tasks assigned to them. This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}

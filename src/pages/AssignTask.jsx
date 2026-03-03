import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, ClipboardList, ChevronDown } from 'lucide-react'
import { getEmployees, createTask } from '../utils/storage'

export default function AssignTask() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState({
    employeeId: '',
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    setEmployees(getEmployees())
  }, [])

  function validate() {
    const newErrors = {}
    if (!form.employeeId) newErrors.employeeId = 'Please select an employee'
    if (!form.title.trim()) newErrors.title = 'Task title is required'
    if (!form.description.trim())
      newErrors.description = 'Task description is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    createTask({
      employeeId: form.employeeId,
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      dueDate: form.dueDate || null,
      status: 'pending',
    })

    setSuccess(true)
    setForm({
      employeeId: '',
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
    })
    setErrors({})
    setTimeout(() => setSuccess(false), 3000)
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const selectedEmployee = employees.find((e) => e.id === form.employeeId)

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl">
          Assign Task
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Select an employee and create a new task for them
        </p>
      </div>

      {/* Success Banner */}
      {success && (
        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3">
          <p className="text-sm font-medium text-emerald-700">
            Task assigned successfully!
          </p>
        </div>
      )}

      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <ClipboardList className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Task Details
              </h2>
              <p className="text-xs text-slate-500">
                Fill in the task information
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex flex-col gap-5">
              {/* Employee Dropdown */}
              <div>
                <label
                  htmlFor="employeeId"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Assign to Employee
                </label>
                {employees.length === 0 ? (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <p className="text-sm text-amber-700">
                      No employees found.{' '}
                      <a
                        href="/employees/new"
                        className="font-medium underline"
                      >
                        Add an employee first
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="relative">
                    <select
                      id="employeeId"
                      name="employeeId"
                      value={form.employeeId}
                      onChange={handleChange}
                      className={`w-full appearance-none rounded-xl border bg-white px-4 py-2.5 pr-10 text-sm text-slate-900 transition-colors ${
                        errors.employeeId
                          ? 'border-rose-300 ring-2 ring-rose-100'
                          : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
                      }`}
                    >
                      <option value="">Select an employee...</option>
                      {employees.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} - {emp.designation} ({emp.employeeId})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                )}
                {errors.employeeId && (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {errors.employeeId}
                  </p>
                )}

                {/* Selected Employee Preview */}
                {selectedEmployee && (
                  <div className="mt-3 flex items-center gap-3 rounded-xl bg-brand-50 px-4 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                      {selectedEmployee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-900">
                        {selectedEmployee.name}
                      </p>
                      <p className="text-xs text-brand-600">
                        {selectedEmployee.designation}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Task Title */}
              <div>
                <label
                  htmlFor="title"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Task Title
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="e.g. Complete API integration"
                  value={form.title}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors ${
                    errors.title
                      ? 'border-rose-300 ring-2 ring-rose-100'
                      : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
                  }`}
                />
                {errors.title && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.title}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="Describe the task requirements..."
                  value={form.description}
                  onChange={handleChange}
                  className={`w-full resize-none rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors ${
                    errors.description
                      ? 'border-rose-300 ring-2 ring-rose-100'
                      : 'border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Priority & Due Date */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="priority"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Priority
                  </label>
                  <div className="relative">
                    <select
                      id="priority"
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm text-slate-900 transition-colors hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="dueDate"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Due Date (optional)
                  </label>
                  <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={form.dueDate}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={employees.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                Assign Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

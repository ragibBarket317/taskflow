import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save, User } from 'lucide-react'
import {
  createEmployee,
  getEmployeeById,
  updateEmployee,
} from '../utils/storage'

export default function EmployeeForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)

  const [form, setForm] = useState({
    name: '',
    designation: '',
    email: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditing) {
      const emp = getEmployeeById(id)
      if (emp) {
        setForm({
          name: emp.name,
          designation: emp.designation,
          email: emp.email,
          phone: emp.phone,
        })
      } else {
        navigate('/employees')
      }
    }
  }, [id, isEditing, navigate])

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.designation.trim())
      newErrors.designation = 'Designation is required'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email address'
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!/^[0-9+\-() ]{7,15}$/.test(form.phone)) {
      newErrors.phone = 'Invalid phone number'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (isEditing) {
      updateEmployee(id, form)
    } else {
      createEmployee(form)
    }
    navigate('/employees')
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const fields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      placeholder: 'e.g. John Doe',
    },
    {
      name: 'designation',
      label: 'Designation',
      type: 'text',
      placeholder: 'e.g. Senior Developer',
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'e.g. john@company.com',
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      placeholder: 'e.g. +1 234 567 8900',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <h1 className="text-2xl font-bold tracking-tight text-ink lg:text-3xl">
          {isEditing ? 'Edit Employee' : 'Add New Employee'}
        </h1>
        <p className="mt-1 text-sm text-ink-light">
          {isEditing
            ? 'Update employee information'
            : 'Create a new employee profile'}
        </p>
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-line bg-surface shadow-sm">
          <div className="flex items-center gap-3 border-b border-line-light px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
              <User className="h-5 w-5 text-brand-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">
                Employee Information
              </h2>
              <p className="text-xs text-ink-muted">
                Fill in the details below
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="flex flex-col gap-5">
              {fields.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="mb-1.5 block text-sm font-medium text-ink-light"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors ${
                      errors[field.name]
                        ? 'border-danger-500 bg-danger-50/30 ring-2 ring-danger-100'
                        : 'border-line bg-surface hover:border-ink-faint focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
                    }`}
                  />
                  {errors[field.name] && (
                    <p className="mt-1.5 text-xs text-danger-500">
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-light transition-colors hover:bg-canvas"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600"
              >
                <Save className="h-4 w-4" />
                {isEditing ? 'Update Employee' : 'Create Employee'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

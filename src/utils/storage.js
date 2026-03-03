const EMPLOYEES_KEY = 'taskflow_employees'
const TASKS_KEY = 'taskflow_tasks'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

function generateEmployeeId() {
  const employees = getEmployees()
  const num = employees.length + 1
  return `EMP-${String(num).padStart(4, '0')}`
}

// Employee CRUD
export function getEmployees() {
  const data = localStorage.getItem(EMPLOYEES_KEY)
  return data ? JSON.parse(data) : []
}

export function getEmployeeById(id) {
  const employees = getEmployees()
  return employees.find((e) => e.id === id) || null
}

export function createEmployee(employee) {
  const employees = getEmployees()
  const newEmployee = {
    ...employee,
    id: generateId(),
    employeeId: generateEmployeeId(),
    createdAt: new Date().toISOString(),
  }
  employees.push(newEmployee)
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees))
  return newEmployee
}

export function updateEmployee(id, updates) {
  const employees = getEmployees()
  const index = employees.findIndex((e) => e.id === id)
  if (index === -1) return null
  employees[index] = {
    ...employees[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees))
  return employees[index]
}

export function deleteEmployee(id) {
  let employees = getEmployees()
  employees = employees.filter((e) => e.id !== id)
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees))
  // Also remove tasks assigned to this employee
  let tasks = getTasks()
  tasks = tasks.filter((t) => t.employeeId !== id)
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

// Task CRUD
export function getTasks() {
  const data = localStorage.getItem(TASKS_KEY)
  return data ? JSON.parse(data) : []
}

export function getTaskById(id) {
  const tasks = getTasks()
  return tasks.find((t) => t.id === id) || null
}

export function createTask(task) {
  const tasks = getTasks()
  const newTask = {
    ...task,
    id: generateId(),
    status: task.status || 'pending',
    createdAt: new Date().toISOString(),
  }
  tasks.push(newTask)
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  return newTask
}

export function updateTask(id, updates) {
  const tasks = getTasks()
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) return null
  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  return tasks[index]
}

export function deleteTask(id) {
  let tasks = getTasks()
  tasks = tasks.filter((t) => t.id !== id)
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function getTasksByEmployee(employeeId) {
  const tasks = getTasks()
  return tasks.filter((t) => t.employeeId === employeeId)
}

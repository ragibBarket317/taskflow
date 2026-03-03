import { useState, useEffect } from 'react'
import {
  getTasks,
  getEmployees,
  updateTask,
  deleteTask,
} from '../utils/storage'
import TaskHeader from '../components/TaskHeader'
import TaskFilters from '../components/TaskFilters'
import TaskTable from '../components/TaskTable'
import TaskCards from '../components/TaskCards'
import EditTaskModal from '../components/EditTaskModal'
import ReassignTaskModal from '../components/ReassignTaskModal'
import ConfirmModal from '../components/ConfirmModal'

export default function TaskList() {
  const [tasks, setTasks] = useState([])
  const [employees, setEmployees] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [deleteId, setDeleteId] = useState(null)
  const [editTask, setEditTask] = useState(null)
  const [reassignTask, setReassignTask] = useState(null)

  useEffect(() => {
    refreshData()
  }, [])

  function refreshData() {
    setTasks(getTasks())
    setEmployees(getEmployees())
  }

  function handleDelete() {
    if (deleteId) {
      deleteTask(deleteId)
      refreshData()
      setDeleteId(null)
    }
  }

  function handleUpdate(task) {
    if (task) {
      updateTask(task.id, {
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate,
      })
      refreshData()
      setEditTask(null)
    }
  }

  function handleReassign(task) {
    if (task && task.newEmployeeId) {
      updateTask(task.id, { employeeId: task.newEmployeeId })
      refreshData()
      setReassignTask(null)
    }
  }

  function getEmployeeName(employeeId) {
    const emp = employees.find((e) => e.id === employeeId)
    return emp ? emp.name : 'Unassigned'
  }

  const filtered = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      getEmployeeName(task.employeeId)
        .toLowerCase()
        .includes(search.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div>
      <TaskHeader tasks={tasks} />
      <TaskFilters
        search={search}
        setSearch={setSearch}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />
      {filtered.length === 0 ? (
        <div className="text-center mt-16">No tasks found</div>
      ) : (
        <>
          <TaskTable
            filtered={filtered}
            employees={employees}
            setEditTask={setEditTask}
            setReassignTask={setReassignTask}
            setDeleteId={setDeleteId}
          />
          <TaskCards
            filtered={filtered}
            employees={employees}
            setEditTask={setEditTask}
            setReassignTask={setReassignTask}
            setDeleteId={setDeleteId}
          />
        </>
      )}
      {editTask && (
        <EditTaskModal
          task={editTask}
          setTask={setEditTask}
          onSave={handleUpdate}
        />
      )}
      {reassignTask && (
        <ReassignTaskModal
          task={reassignTask}
          setTask={setReassignTask}
          employees={employees}
          onSave={handleReassign}
        />
      )}
      <ConfirmModal
        open={deleteId !== null}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}

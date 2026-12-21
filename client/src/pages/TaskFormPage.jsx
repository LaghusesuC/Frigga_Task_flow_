import { useEffect, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import TaskForm from '../components/TaskForm.jsx'
import { createTask, getTask, updateTask } from '../services/taskService.js'
import { getApiError } from '../utils/apiError.js'

export default function TaskFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(editing)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return undefined

    let active = true
    const controller = new AbortController()

    async function loadTask() {
      try {
        const result = await getTask(id, { signal: controller.signal })
        if (active) setTask(result)
      } catch (requestError) {
        if (active && requestError.code !== 'ERR_CANCELED') {
          setError(getApiError(requestError))
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadTask()

    return () => {
      active = false
      controller.abort()
    }
  }, [id])

  async function saveTask(values) {
    if (editing) {
      await updateTask(id, values)
    } else {
      await createTask(values)
    }

    navigate('/tasks', { replace: true })
  }

  return (
    <div className="grid gap-6">
      <div>
        <p className="eyebrow">{editing ? 'Task details' : 'Make a plan'}</p>
        <h1 className="page-title">{editing ? 'Edit task' : 'Create a task'}</h1>
        <p className="page-subtitle">
          {editing
            ? 'Update the details and keep your plan current.'
            : 'Capture the next thing you want to move forward.'}
        </p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading task" />
      ) : error ? (
        <div className="alert" role="alert">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : (
        <TaskForm
          key={task?._id || 'new-task'}
          initialTask={task}
          isEditing={editing}
          onSubmit={saveTask}
        />
      )}
    </div>
  )
}

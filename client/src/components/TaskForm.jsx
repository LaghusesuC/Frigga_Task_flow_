import { useState } from 'react'
import { ArrowLeft, AlertCircle, Save } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getApiError } from '../utils/apiError.js'

const priorities = ['Low', 'Medium', 'High']
const statuses = ['Pending', 'In Progress', 'Completed']

export default function TaskForm({
  initialTask,
  isEditing = false,
  onSubmit,
}) {
  const [title, setTitle] = useState(initialTask?.title || '')
  const [description, setDescription] = useState(initialTask?.description || '')
  const [priority, setPriority] = useState(initialTask?.priority || 'Medium')
  const [status, setStatus] = useState(initialTask?.status || 'Pending')
  const [dueDate, setDueDate] = useState(
    initialTask?.dueDate ? String(initialTask.dueDate).slice(0, 10) : '',
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Add a title before saving this task.')
      return
    }

    setSaving(true)

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        dueDate: dueDate || null,
      })
    } catch (submitError) {
      setError(getApiError(submitError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="surface-card max-w-3xl p-5 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5">
        {error && (
          <div className="alert" role="alert">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="field-label" htmlFor="task-title">
            Task title <span className="text-rose-600">*</span>
          </label>
          <input
            className="input-control"
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Prepare the launch plan"
            maxLength={200}
            autoFocus
            required
          />
        </div>

        <div>
          <label className="field-label" htmlFor="task-description">
            Description <span className="font-normal text-slate-400">· Optional</span>
          </label>
          <textarea
            className="input-control"
            id="task-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Add helpful context or a few next steps"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="task-priority">
              Priority
            </label>
            <select
              className="input-control"
              id="task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              {priorities.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="task-status">
              Status
            </label>
            <select
              className="input-control"
              id="task-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {statuses.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="max-w-xs">
          <label className="field-label" htmlFor="task-due-date">
            Due date <span className="font-normal text-slate-400">· Optional</span>
          </label>
          <input
            className="input-control"
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-5">
        <Link className="button button-secondary" to="/tasks">
          <ArrowLeft size={15} />
          Cancel
        </Link>
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <Save size={15} />
          )}
          {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  )
}

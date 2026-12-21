import { useMemo, useState } from 'react'
import { Plus, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TaskList from '../components/TaskList.jsx'
import { useTasks } from '../hooks/useTasks.js'
import { getApiError } from '../utils/apiError.js'

export default function TasksPage() {
  const { tasks, loading, error, removeTask } = useTasks()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All statuses')
  const [priority, setPriority] = useState('All priorities')
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [actionError, setActionError] = useState('')

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()

    return tasks.filter((task) => {
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      const matchesStatus = status === 'All statuses' || task.status === status
      const matchesPriority =
        priority === 'All priorities' || task.priority === priority

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, search, status, priority])

  async function confirmDelete() {
    setDeleting(true)
    setActionError('')

    try {
      await removeTask(taskToDelete._id)
      setTaskToDelete(null)
    } catch (requestError) {
      setActionError(getApiError(requestError))
    } finally {
      setDeleting(false)
    }
  }

  const hasFilters =
    Boolean(search) || status !== 'All statuses' || priority !== 'All priorities'

  return (
    <div className="grid gap-6">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Your work</p>
          <h1 className="page-title">All tasks</h1>
          <p className="page-subtitle">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} in your workspace.
          </p>
        </div>
        <Link className="button button-primary" to="/tasks/new">
          <Plus size={16} />
          New task
        </Link>
      </section>

      <section className="surface-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar value={search} onChange={setSearch} />
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <SlidersHorizontal size={13} />
            Filter
          </span>
          <FilterPanel
            status={status}
            priority={priority}
            onStatusChange={setStatus}
            onPriorityChange={setPriority}
          />
        </div>
      </section>

      {error && <div className="alert" role="alert">{error}</div>}
      {actionError && <div className="alert" role="alert">{actionError}</div>}

      {loading ? (
        <LoadingSpinner label="Loading your tasks" />
      ) : (
        <TaskList
          tasks={filteredTasks}
          onDelete={setTaskToDelete}
          emptyTitle={hasFilters ? 'No matching tasks' : 'No tasks yet'}
          emptyMessage={
            hasFilters
              ? 'Try adjusting your search or filters.'
              : 'Create a task to start organizing your work.'
          }
        />
      )}

      {taskToDelete && (
        <ConfirmDialog
          description={`“${taskToDelete.title}” will be permanently deleted. This action cannot be undone.`}
          busy={deleting}
          onCancel={() => setTaskToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}

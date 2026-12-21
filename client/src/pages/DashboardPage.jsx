import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DashboardStats from '../components/DashboardStats.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import TaskList from '../components/TaskList.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useTasks } from '../hooks/useTasks.js'
import { getApiError } from '../utils/apiError.js'

export default function DashboardPage() {
  const { user } = useAuth()
  const { tasks, loading, error, removeTask } = useTasks()
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [actionError, setActionError] = useState('')
  const recentTasks = tasks.slice(0, 4)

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

  return (
    <div className="grid gap-7">
      <section className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Your workspace</p>
          <h1 className="page-title">
            Good to see you, {user?.name?.split(' ')[0] || 'there'}.
          </h1>
          <p className="page-subtitle">
            A clear view of your tasks makes the next step easier.
          </p>
        </div>
        <Link className="button button-primary" to="/tasks/new">
          <Plus size={16} />
          New task
        </Link>
      </section>

      {error && <div className="alert" role="alert">{error}</div>}
      {actionError && <div className="alert" role="alert">{actionError}</div>}

      {loading ? (
        <LoadingSpinner label="Loading your dashboard" />
      ) : (
        <>
          <DashboardStats tasks={tasks} />

          <section>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Recent tasks</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your latest work, all in one place.
                </p>
              </div>
              {tasks.length > 0 && (
                <Link
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950"
                  to="/tasks"
                >
                  View all tasks <ArrowRight size={14} />
                </Link>
              )}
            </div>
            <TaskList
              tasks={recentTasks}
              onDelete={setTaskToDelete}
              emptyTitle="A fresh start"
              emptyMessage="You haven’t created any tasks yet. Add one to get your workspace moving."
            />
          </section>
        </>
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

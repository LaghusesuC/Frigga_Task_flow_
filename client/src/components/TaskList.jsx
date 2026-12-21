import { ClipboardList } from 'lucide-react'
import { Link } from 'react-router-dom'
import TaskCard from './TaskCard.jsx'

export default function TaskList({
  tasks,
  onDelete,
  emptyTitle = 'No tasks yet',
  emptyMessage = 'Create a task to start organizing your work.',
}) {
  if (!tasks.length) {
    return (
      <div className="surface-card flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
        <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#edf5f0] text-emerald-700">
          <ClipboardList size={22} />
        </span>
        <h3 className="text-sm font-bold text-slate-800">{emptyTitle}</h3>
        <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
          {emptyMessage}
        </p>
        <Link className="button button-primary mt-5" to="/tasks/new">
          Create a task
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onDelete={onDelete} />
      ))}
    </div>
  )
}

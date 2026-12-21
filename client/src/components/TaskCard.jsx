import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, isTaskOverdue } from '../utils/taskFormatters.js'
import PriorityBadge from './PriorityBadge.jsx'
import StatusBadge from './StatusBadge.jsx'

export default function TaskCard({ task, onDelete }) {
  const overdue = isTaskOverdue(task)

  return (
    <article className="surface-card task-row p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-slate-900">
            {task.title}
          </h3>
          {task.description ? (
            <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-500">
              {task.description}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-400">No description</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Link
            className="icon-button h-8 w-8"
            to={`/tasks/${task._id}/edit`}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
          >
            <Pencil size={15} />
          </Link>
          {onDelete && (
            <button
              className="icon-button h-8 w-8 hover:!border-rose-100 hover:!bg-rose-50 hover:!text-rose-600"
              type="button"
              onClick={() => onDelete(task)}
              aria-label={`Delete ${task.title}`}
              title="Delete task"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] ${
            overdue ? 'font-semibold text-rose-600' : 'text-slate-400'
          }`}
        >
          <CalendarDays size={13} />
          {overdue ? 'Overdue · ' : ''}
          {formatDate(task.dueDate)}
        </span>
      </div>
    </article>
  )
}

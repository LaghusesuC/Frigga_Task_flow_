import { Flag } from 'lucide-react'

const priorityStyles = {
  Low: 'bg-slate-100 text-slate-600',
  Medium: 'bg-amber-50 text-amber-700',
  High: 'bg-rose-50 text-rose-700',
}

export default function PriorityBadge({ priority }) {
  return (
    <span
      className={`badge ${priorityStyles[priority] || priorityStyles.Medium}`}
    >
      <Flag size={11} />
      {priority || 'Medium'}
    </span>
  )
}

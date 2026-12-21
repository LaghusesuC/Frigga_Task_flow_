import { CircleCheck, CircleDashed, Clock3 } from 'lucide-react'

const statusStyles = {
  Pending: 'bg-slate-100 text-slate-600',
  'In Progress': 'bg-blue-50 text-blue-700',
  Completed: 'bg-emerald-50 text-emerald-700',
}

const statusIcons = {
  Pending: CircleDashed,
  'In Progress': Clock3,
  Completed: CircleCheck,
}

export default function StatusBadge({ status }) {
  const Icon = statusIcons[status] || CircleDashed

  return (
    <span className={`badge ${statusStyles[status] || statusStyles.Pending}`}>
      <Icon size={12} />
      {status || 'Pending'}
    </span>
  )
}

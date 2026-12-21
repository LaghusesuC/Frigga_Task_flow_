import {
  Activity,
  CheckCircle2,
  ListTodo,
  Target,
} from 'lucide-react'

const statDefinitions = [
  { key: 'total', label: 'Total tasks', icon: ListTodo, tone: 'bg-slate-100 text-slate-700' },
  { key: 'active', label: 'In progress', icon: Activity, tone: 'bg-blue-50 text-blue-700' },
  { key: 'completed', label: 'Completed', icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-700' },
  { key: 'completion', label: 'Completion rate', icon: Target, tone: 'bg-amber-50 text-amber-700' },
]

export default function DashboardStats({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.status === 'Completed').length
  const active = tasks.filter((task) => task.status === 'In Progress').length
  const metrics = {
    total,
    active,
    completed,
    completion: total ? `${Math.round((completed / total) * 100)}%` : '0%',
  }

  return (
    <section
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Task statistics"
    >
      {statDefinitions.map(({ key, label, icon: Icon, tone }) => (
        <article className="surface-card p-5" key={key}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">{label}</p>
              <p className="mt-3 text-[27px] font-bold tracking-[-0.05em] text-slate-900">
                {metrics[key]}
              </p>
            </div>
            <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}>
              <Icon size={17} />
            </span>
          </div>
        </article>
      ))}
    </section>
  )
}

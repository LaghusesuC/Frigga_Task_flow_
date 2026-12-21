import {
  CheckSquare,
  LayoutDashboard,
  Plus,
  UserRound,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/tasks', label: 'All tasks', icon: CheckSquare },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
      <Link className="mb-11 flex items-center gap-3 px-2" to="/">
        <span className="brand-mark">
          <CheckSquare size={20} strokeWidth={2.5} />
        </span>
        <span className="text-[17px] font-bold tracking-[-0.04em] text-slate-900">
          TaskFlow
        </span>
      </Link>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
        Workspace
      </p>
      <nav className="flex flex-col gap-1" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={17} strokeWidth={1.9} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-7 border-t border-slate-100 pt-6">
        <NavLink
          to="/tasks/new"
          onClick={onClose}
          className="button button-primary w-full"
        >
          <Plus size={16} />
          Create a task
        </NavLink>
      </div>

      <div className="mt-auto rounded-2xl bg-[#f3f7f4] p-4">
        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-800 shadow-sm">
          <CheckSquare size={15} />
        </div>
        <p className="text-xs font-semibold text-slate-800">A little progress adds up.</p>
        <p className="mt-1 text-[11px] leading-5 text-slate-500">
          Keep your priorities clear and make room for focused work.
        </p>
      </div>
    </aside>
  )
}

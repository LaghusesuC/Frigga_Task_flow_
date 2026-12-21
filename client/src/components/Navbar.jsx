import { LogOut, Menu, UserRound } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

const pageTitles = {
  '/': 'Dashboard',
  '/tasks': 'All tasks',
  '/tasks/new': 'Create task',
  '/profile': 'Profile',
}

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isEditing = /^\/tasks\/[^/]+\/edit$/.test(location.pathname)
  const title = isEditing
    ? 'Edit task'
    : pageTitles[location.pathname] || 'TaskFlow'

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="topbar">
      <div className="flex items-center gap-3">
        <button
          className="icon-button lg:hidden"
          type="button"
          aria-label="Open navigation"
          onClick={onMenuClick}
        >
          <Menu size={19} />
        </button>
        <div>
          <p className="text-sm font-bold text-slate-800">{title}</p>
          <p className="hidden text-[11px] text-slate-400 sm:block">
            Make today count, one task at a time.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <span className="hidden text-right sm:block">
          <span className="block text-xs font-semibold text-slate-800">
            {user?.name}
          </span>
          <span className="block text-[10px] text-slate-400">Personal workspace</span>
        </span>
        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="grid h-9 w-9 place-items-center rounded-full bg-[#e6f2ec] text-xs font-bold text-emerald-800"
          aria-label="Open profile"
        >
          {user?.name?.trim()?.charAt(0)?.toUpperCase() || <UserRound size={16} />}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={handleLogout}
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  )
}

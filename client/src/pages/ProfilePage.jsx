import { useAuth } from '../hooks/useAuth.js'

function ProfileField({ label, value }) {
  return (
    <div className="border-b border-slate-100 py-4 last:border-b-0">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1.5 break-words text-sm font-medium text-slate-800">
        {value || '—'}
      </p>
    </div>
  )
}

export default function ProfilePage() {
  const { user } = useAuth()
  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="grid gap-6">
      <div>
        <p className="eyebrow">Your account</p>
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Your personal workspace details.</p>
      </div>

      <section className="surface-card max-w-2xl p-5 sm:p-8">
        <div className="mb-5 flex items-center gap-4 border-b border-slate-100 pb-6">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e6f2ec] text-lg font-bold text-emerald-800">
            {initials || '?'}
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900">{user?.name}</h2>
            <p className="mt-1 text-xs text-slate-500">TaskFlow member</p>
          </div>
        </div>
        <ProfileField label="Name" value={user?.name} />
        <ProfileField label="Email address" value={user?.email} />
        <ProfileField
          label="Member since"
          value={
            user?.createdAt
              ? new Intl.DateTimeFormat(undefined, {
                  dateStyle: 'medium',
                }).format(new Date(user.createdAt))
              : '—'
          }
        />
      </section>
    </div>
  )
}

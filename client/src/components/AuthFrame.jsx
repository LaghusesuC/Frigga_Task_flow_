import { CheckSquare } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AuthFrame({ eyebrow, title, description, footer, children }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="mb-8 inline-flex items-center gap-3" to="/">
          <span className="brand-mark">
            <CheckSquare size={19} strokeWidth={2.5} />
          </span>
          <span className="text-[16px] font-bold tracking-[-0.04em] text-slate-900">
            TaskFlow
          </span>
        </Link>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="auth-title">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        <div className="mt-7">{children}</div>
        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-500">
          {footer}
        </div>
      </section>
      <p className="fixed bottom-5 text-[11px] text-slate-400">
        A calmer way to get things done.
      </p>
    </main>
  )
}

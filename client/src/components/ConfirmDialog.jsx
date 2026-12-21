import { AlertTriangle } from 'lucide-react'

export default function ConfirmDialog({
  title = 'Delete task?',
  description,
  confirmLabel = 'Delete task',
  busy = false,
  onConfirm,
  onCancel,
}) {
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onCancel()
      }}
    >
      <section
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
      >
        <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
          <AlertTriangle size={19} />
        </span>
        <h2 id="confirm-title" className="text-lg font-bold text-slate-900">
          {title}
        </h2>
        <p id="confirm-description" className="mt-2 text-sm leading-6 text-slate-500">
          {description}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={busy}
          >
            Keep task
          </button>
          <button
            className="button button-danger"
            type="button"
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  )
}

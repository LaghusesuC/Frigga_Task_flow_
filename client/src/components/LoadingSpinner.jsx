export default function LoadingSpinner({ label = 'Loading', fullPage = false }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-sm text-slate-500 ${
        fullPage ? 'min-h-screen' : 'min-h-48'
      }`}
      role="status"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
      <span>{label}</span>
    </div>
  )
}

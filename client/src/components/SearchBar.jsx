import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search tasks' }) {
  return (
    <label className="relative block w-full sm:max-w-xs">
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        className="input-control !min-h-10 !pl-9"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search tasks"
      />
    </label>
  )
}

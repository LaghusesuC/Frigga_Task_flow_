const statuses = ['All statuses', 'Pending', 'In Progress', 'Completed']
const priorities = ['All priorities', 'Low', 'Medium', 'High']

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="flex items-center gap-2">
      <span className="sr-only">{label}</span>
      <select
        className="input-control !min-h-10 w-auto min-w-32 py-2"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function FilterPanel({
  status,
  priority,
  onStatusChange,
  onPriorityChange,
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <FilterSelect
        label="Filter by status"
        value={status}
        options={statuses}
        onChange={onStatusChange}
      />
      <FilterSelect
        label="Filter by priority"
        value={priority}
        options={priorities}
        onChange={onPriorityChange}
      />
    </div>
  )
}

export function formatDate(value) {
  if (!value) return 'No due date'

  const datePart = String(value).slice(0, 10)
  const [year, month, day] = datePart.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  if (Number.isNaN(date.getTime())) return 'Invalid date'

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function isTaskOverdue(task) {
  if (!task.dueDate || task.status === 'Completed') return false

  const dueDate = String(task.dueDate).slice(0, 10)
  const today = new Date()
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  return dueDate < todayDate
}

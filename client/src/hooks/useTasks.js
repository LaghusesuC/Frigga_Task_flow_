import { useCallback, useEffect, useState } from 'react'
import { deleteTask, getTasks } from '../services/taskService.js'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    const controller = new AbortController()

    async function loadTasks() {
      setLoading(true)
      setError('')

      try {
        const result = await getTasks({ signal: controller.signal })
        if (active) setTasks(result)
      } catch (requestError) {
        if (active && requestError.code !== 'ERR_CANCELED') {
          setError(
            requestError.response?.data?.message ||
              'Unable to load your tasks. Please try again.',
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadTasks()

    return () => {
      active = false
      controller.abort()
    }
  }, [refreshKey])

  const refresh = useCallback(() => {
    setRefreshKey((key) => key + 1)
  }, [])

  const removeTask = useCallback(async (taskId) => {
    await deleteTask(taskId)
    setTasks((currentTasks) => currentTasks.filter((task) => task._id !== taskId))
  }, [])

  return { tasks, loading, error, refresh, removeTask }
}

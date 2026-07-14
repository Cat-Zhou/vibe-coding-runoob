import type { Task } from '../types/task'

const STORAGE_KEY = 'vibe-coding-runoob-tasks'

const getStorage = () => {
  if (typeof window === 'undefined') {
    return null
  }

  return window.localStorage
}

export const getStoredValue = (key: string): string | null => {
  try {
    const storage = getStorage()
    if (!storage) {
      return null
    }

    return storage.getItem(key)
  } catch (error) {
    console.warn('Failed to read from localStorage', error)
    return null
  }
}

export const setStoredValue = (key: string, value: string) => {
  try {
    const storage = getStorage()
    if (!storage) {
      return
    }

    storage.setItem(key, value)
  } catch (error) {
    console.warn('Failed to write to localStorage', error)
  }
}

export const saveTasks = (tasks: Task[]) => {
  setStoredValue(STORAGE_KEY, JSON.stringify(tasks))
}

export const loadTasks = (): Task[] => {
  try {
    const stored = getStoredValue(STORAGE_KEY)

    if (!stored) {
      return []
    }

    const parsed = JSON.parse(stored) as Task[]

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
  } catch (error) {
    console.warn('Failed to parse stored tasks', error)
    return []
  }
}

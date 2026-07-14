import { reactive, watch } from 'vue'
import type { Task, TaskPriority } from '../types/task'
import { loadTasks, saveTasks } from '../utils/storage'

type TaskDraft = {
  title: string
  description: string
  priority: TaskPriority
}

const createTask = (payload: TaskDraft): Task => ({
  id: `task-${Date.now()}`,
  title: payload.title,
  description: payload.description,
  status: 'todo',
  priority: payload.priority,
  dueDate: new Date().toISOString().slice(0, 10),
  createdAt: new Date().toISOString().slice(0, 10),
})

const createSampleTasks = (): Task[] => [
  {
    id: 'sample-1',
    title: '设计产品原型',
    description: '整理任务管理应用的首版页面结构与交互流程。',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-07-20',
    createdAt: '2026-07-10',
  },
  {
    id: 'sample-2',
    title: '补齐任务数据模型',
    description: '确定任务字段与类型定义，方便后续接入真实 API。',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-07-18',
    createdAt: '2026-07-11',
  },
  {
    id: 'sample-3',
    title: '完成页面视觉优化',
    description: '使用更干净的卡片布局与 Indigo 主色提升整体体验。',
    status: 'done',
    priority: 'low',
    dueDate: '2026-07-14',
    createdAt: '2026-07-09',
  },
]

const initialTasks = loadTasks()

export const taskStore = reactive<Task[]>(initialTasks.length > 0 ? initialTasks : createSampleTasks())

if (taskStore.length === 0) {
  taskStore.push(...createSampleTasks())
}

watch(
  taskStore,
  (tasks) => {
    saveTasks([...tasks])
  },
  { deep: true },
)

export const addTask = (payload: TaskDraft) => {
  taskStore.unshift(createTask(payload))
}

export const updateTask = (taskId: string, updates: Partial<Task>) => {
  const task = taskStore.find((item) => item.id === taskId)
  if (task) {
    Object.assign(task, updates)
  }
}

export const deleteTask = (taskId: string) => {
  const index = taskStore.findIndex((task) => task.id === taskId)
  if (index !== -1) {
    taskStore.splice(index, 1)
  }
}

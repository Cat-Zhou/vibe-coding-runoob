<script setup lang="ts">
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  (e: 'update-task', taskId: string, status: TaskStatus): void
}>()

const columns: Array<{ key: TaskStatus; title: string; description: string }> = [
  { key: 'todo', title: '待办', description: '准备开始' },
  { key: 'in-progress', title: '进行中', description: '正在推进' },
  { key: 'done', title: '已完成', description: '已经完成' },
]

const getColumnTasks = (status: TaskStatus) => props.tasks.filter((task) => task.status === status)

const onDragStart = (event: DragEvent, taskId: string) => {
  event.dataTransfer?.setData('text/plain', taskId)
}

const onDrop = (event: DragEvent, status: TaskStatus) => {
  event.preventDefault()
  const taskId = event.dataTransfer?.getData('text/plain')
  if (taskId) {
    emit('update-task', taskId, status)
  }
}

const onDragOver = (event: DragEvent) => {
  event.preventDefault()
}
</script>

<template>
  <section class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    <div
      v-for="column in columns"
      :key="column.key"
      class="min-h-[180px] rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      @dragover="onDragOver"
      @drop="onDrop($event, column.key)"
    >
      <div class="mb-4">
        <h3 class="text-lg font-semibold text-slate-900 dark:text-white">{{ column.title }}</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ column.description }}</p>
      </div>

      <div v-if="getColumnTasks(column.key).length" class="space-y-3">
        <article
          v-for="task in getColumnTasks(column.key)"
          :key="task.id"
          draggable="true"
          class="cursor-move rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
          @dragstart="onDragStart($event, task.id)"
        >
          <p class="text-sm font-semibold text-slate-900 dark:text-white">{{ task.title }}</p>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">{{ task.description }}</p>
          <div class="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span class="rounded-full bg-slate-100 px-2 py-1">
              {{ task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低' }}
            </span>
            <span>{{ task.dueDate }}</span>
          </div>
        </article>
      </div>

      <div v-else class="rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-400">
        暂无任务
      </div>
    </div>
  </section>
</template>

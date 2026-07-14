<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  (e: 'toggle', taskId: string): void
  (e: 'delete', taskId: string): void
}>()

const filters: Array<{ key: 'all' | TaskStatus; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'todo', label: '待办' },
  { key: 'in-progress', label: '进行中' },
  { key: 'done', label: '完成' },
]

const activeFilter = ref<'all' | TaskStatus>('all')

const sortedTasks = computed(() =>
  [...props.tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
)

const filteredTasks = computed(() => {
  if (activeFilter.value === 'all') {
    return sortedTasks.value
  }

  return sortedTasks.value.filter((task) => task.status === activeFilter.value)
})
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap gap-2">
      <button
        v-for="filter in filters"
        :key="filter.key"
        :class="activeFilter === filter.key ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'"
        class="min-h-[44px] rounded-full border border-slate-200 px-4 py-2 text-sm font-medium transition dark:border-slate-700"
        type="button"
        @click="activeFilter = filter.key"
      >
        {{ filter.label }}
      </button>
    </div>

    <div v-if="filteredTasks.length" class="grid gap-4">
      <TaskCard
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @delete="emit('delete', $event)"
      />
    </div>

    <div v-else class="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p class="text-lg font-medium text-slate-700 dark:text-slate-200">还没有任务，点击下方按钮创建第一个吧</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">你可以从这里开始整理今天的待办事项。</p>
    </div>
  </section>
</template>

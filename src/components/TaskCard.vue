<script setup lang="ts">
import type { Task } from '../types/task'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  (e: 'toggle', taskId: string): void
  (e: 'delete', taskId: string): void
}>()

const priorityBorderStyles: Record<Task['priority'], string> = {
  high: 'bg-red-500',
  medium: 'bg-amber-400',
  low: 'bg-emerald-500',
}
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:scale-[1.02] hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
  >
    <div :class="priorityBorderStyles[props.task.priority]" class="absolute left-0 top-0 h-full w-1"></div>

    <div class="flex items-start gap-3">
      <input
        :checked="props.task.status === 'done'"
        class="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        type="checkbox"
        @change="emit('toggle', props.task.id)"
      />

      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-3">
          <h3 :class="{ 'text-slate-400 line-through': props.task.status === 'done' }" class="text-lg font-semibold text-slate-900 dark:text-white">
            {{ props.task.title }}
          </h3>
          <button
            class="flex h-11 w-11 items-center justify-center rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            type="button"
            @click="emit('delete', props.task.id)"
          >
            <span class="text-xl leading-none">×</span>
          </button>
        </div>

        <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {{ props.task.description }}
        </p>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span class="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
            {{ props.task.priority === 'high' ? '高优先级' : props.task.priority === 'medium' ? '中优先级' : '低优先级' }}
          </span>
          <span class="text-slate-500 dark:text-slate-400">
            截止：{{ new Date(props.task.dueDate).toLocaleDateString('zh-CN') }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>

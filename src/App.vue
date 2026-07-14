<script setup lang="ts">
import { computed, ref } from 'vue'
import KanbanBoard from './components/KanbanBoard.vue'
import TaskList from './components/TaskList.vue'
import TaskModal from './components/TaskModal.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import { addTask, deleteTask, taskStore, updateTask } from './stores/taskStore'
import type { TaskPriority, TaskStatus } from './types/task'

const isModalOpen = ref(false)
const activeView = ref<'list' | 'kanban'>('list')
const completedCount = computed(() => taskStore.filter((task) => task.status === 'done').length)

const openModal = () => {
  isModalOpen.value = true
}

const handleAddTask = (payload: { title: string; description: string; priority: TaskPriority }) => {
  addTask(payload)
}

const toggleTask = (taskId: string) => {
  const task = taskStore.find((item) => item.id === taskId)
  if (task) {
    updateTask(taskId, {
      status: task.status === 'done' ? 'todo' : 'done',
    })
  }
}

const handleDeleteTask = (taskId: string) => {
  deleteTask(taskId)
}

const handleDropTask = (taskId: string, status: TaskStatus) => {
  updateTask(taskId, { status })
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <header class="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-6 lg:px-8">
        <div class="min-w-0 flex-1">
          <p class="text-xs font-medium uppercase tracking-[0.3em] text-indigo-600 sm:text-sm">Task board</p>
          <h1 class="truncate text-lg font-semibold text-slate-900 dark:text-white sm:text-2xl">Vibe Coding Runoob</h1>
        </div>
        <div class="flex items-center gap-2">
          <ThemeToggle />
          <button class="flex min-h-[44px] items-center rounded-full bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 sm:px-4" type="button" @click="openModal">
            <span class="sm:hidden">+</span>
            <span class="hidden sm:inline">+ New Task</span>
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section class="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-medium text-indigo-600">今日进度</p>
            <h2 class="mt-1 text-xl font-semibold text-slate-900 dark:text-white">保持节奏，完成你的优先事项</h2>
          </div>
          <div class="rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-200">
            <span class="font-semibold">{{ completedCount }} / {{ taskStore.length }}</span> tasks completed
          </div>
        </div>
      </section>

      <div class="mb-5 flex flex-wrap gap-2">
        <button
          :class="activeView === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'"
          class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium transition dark:border-slate-700"
          type="button"
          @click="activeView = 'list'"
        >
          列表
        </button>
        <button
          :class="activeView === 'kanban' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'"
          class="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium transition dark:border-slate-700"
          type="button"
          @click="activeView = 'kanban'"
        >
          看板
        </button>
      </div>

      <TaskList v-if="activeView === 'list'" :tasks="taskStore" @toggle="toggleTask" @delete="handleDeleteTask" />
      <KanbanBoard v-else :tasks="taskStore" @update-task="handleDropTask" />
    </main>

    <TaskModal v-model="isModalOpen" @submit="handleAddTask" />
  </div>
</template>

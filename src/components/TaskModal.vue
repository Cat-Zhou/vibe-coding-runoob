<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { TaskPriority } from '../types/task'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', payload: {
    title: string
    description: string
    priority: TaskPriority
  }): void
}>()

const form = ref({
  title: '',
  description: '',
  priority: 'medium' as TaskPriority,
})

const errorMessage = ref('')

const isOpen = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})

const resetForm = () => {
  form.value = {
    title: '',
    description: '',
    priority: 'medium',
  }
  errorMessage.value = ''
}

watch(
  () => props.modelValue,
  (value) => {
    if (!value) {
      resetForm()
    }
  },
)

const closeModal = () => {
  isOpen.value = false
}

const handleOverlayClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) {
    closeModal()
  }
}

const handleSubmit = () => {
  if (!form.value.title.trim()) {
    errorMessage.value = '标题不能为空'
    return
  }

  emit('submit', {
    title: form.value.title.trim(),
    description: form.value.description.trim(),
    priority: form.value.priority,
  })
  closeModal()
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeModal()
  }
}

watch(isOpen, (value) => {
  if (value) {
    window.addEventListener('keydown', handleKeydown)
  } else {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 px-0 sm:items-center sm:px-4" @click="handleOverlayClick">
      <div class="w-full max-w-lg rounded-t-3xl bg-white p-4 shadow-xl dark:bg-slate-900 sm:rounded-2xl sm:p-6" @click.stop>
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm font-medium text-indigo-600">新建任务</p>
            <h2 class="mt-1 text-xl font-semibold text-slate-900 dark:text-white">添加一个新的待办事项</h2>
          </div>
          <button class="flex h-11 w-11 items-center justify-center rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" type="button" @click="closeModal">
            ×
          </button>
        </div>

        <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" for="task-title">标题</label>
            <input id="task-title" v-model="form.title" class="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white" placeholder="请输入任务标题" type="text" />
            <p v-if="errorMessage" class="mt-1 text-sm text-red-500">{{ errorMessage }}</p>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" for="task-description">描述</label>
            <textarea id="task-description" v-model="form.description" class="min-h-24 w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white" placeholder="可选，描述任务背景或要求" />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" for="task-priority">优先级</label>
            <select id="task-priority" v-model="form.priority" class="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button class="min-h-[44px] rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" type="button" @click="closeModal">
              取消
            </button>
            <button class="min-h-[44px] rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700" type="submit">
              创建任务
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

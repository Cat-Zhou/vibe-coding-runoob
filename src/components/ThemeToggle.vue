<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { getStoredValue, setStoredValue } from '../utils/storage'

const STORAGE_KEY = 'vibe-coding-runoob-theme'
const isDark = ref(false)

const applyTheme = (value: boolean) => {
  if (typeof document === 'undefined') {
    return
  }

  const root = document.documentElement
  root.classList.toggle('dark', value)
  root.setAttribute('data-theme', value ? 'dark' : 'light')
  setStoredValue(STORAGE_KEY, value ? 'dark' : 'light')
}

const getSystemPreference = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

const initTheme = () => {
  const stored = getStoredValue(STORAGE_KEY)

  if (stored === 'dark' || stored === 'light') {
    isDark.value = stored === 'dark'
  } else {
    isDark.value = getSystemPreference()
  }

  applyTheme(isDark.value)
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  applyTheme(isDark.value)
}

watch(isDark, (value) => {
  applyTheme(value)
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <button
    class="flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
    type="button"
    @click="toggleTheme"
  >
    {{ isDark ? '🌙 深色' : '☀️ 亮色' }}
  </button>
</template>

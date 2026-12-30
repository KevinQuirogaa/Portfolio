import { computed, ref } from 'vue'

// index.html sets the first theme from the operating system. The button overrides it
// for the current visit, until the system theme changes.
const theme = ref(document.documentElement.dataset.theme)

const applyTheme = (name) => {
  theme.value = name
  document.documentElement.dataset.theme = name
}

window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', ({ matches }) => {
  applyTheme(matches ? 'light' : 'dark')
})

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')
  const toggleTheme = () => applyTheme(isDark.value ? 'light' : 'dark')

  return { isDark, toggleTheme }
}

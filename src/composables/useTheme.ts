import { ref, watch } from 'vue'

// No build (SSR) não existem window nem document: a home sai no tema claro.
const isBrowser = !import.meta.env.SSR

const stored = isBrowser ? localStorage.getItem('theme') : null
const prefersDark = isBrowser && window.matchMedia('(prefers-color-scheme: dark)').matches
const isDark = ref(stored ? stored === 'dark' : prefersDark)

function apply(dark: boolean) {
  if (!isBrowser) return
  document.documentElement.classList.toggle('dark', dark)
}

apply(isDark.value)

watch(isDark, (val) => {
  apply(val)
  localStorage.setItem('theme', val ? 'dark' : 'light')
})

export function useTheme() {
  return {
    isDark,
    toggle: () => {
      isDark.value = !isDark.value
    },
  }
}

// Usado só no build: renderiza a home em HTML estático (ver vite.config.ts).
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { router } from './router'

export async function renderHome(): Promise<string> {
  const app = createSSRApp(App).use(router)
  await router.push('/')
  await router.isReady()
  return renderToString(app)
}

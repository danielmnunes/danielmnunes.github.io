// Usado só no build: renderiza rotas (home, blog, posts) em HTML estático (ver vite.config.ts).
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { router } from './router'

export async function render(url: string): Promise<string> {
  const app = createSSRApp(App).use(router)
  await router.push(url)
  await router.isReady()
  return renderToString(app)
}

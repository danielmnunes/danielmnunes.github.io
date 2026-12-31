import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'

const app = createApp(App).use(router)

// Monta só com a rota resolvida, para o HTML pré-renderizado não piscar vazio.
router.isReady().then(() => app.mount('#app'))

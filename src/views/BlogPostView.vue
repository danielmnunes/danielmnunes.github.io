<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { usePosts } from '@/composables/usePosts'
import { formatPostDate } from '@/utils/formatPostDate'
import { renderMarkdown, renderMarkdownPlain } from '@/utils/markdown'

const props = defineProps<{ slug: string }>()

const SITE_NAME = 'Daniel Magalhães Nunes'

const { getPost, getAdjacentPosts } = usePosts()

const post = computed(() => getPost(props.slug))
const adjacent = computed(() => getAdjacentPosts(props.slug))

// O texto sai sempre do render síncrono (igual ao HTML pré-renderizado); a versão com destaque
// do Shiki só substitui quando chega e se ainda for do post atual.
const plainHtml = computed(() => (post.value ? renderMarkdownPlain(post.value.body) : ''))
const highlighted = shallowRef<{ slug: string; html: string } | null>(null)
const html = computed(() =>
  highlighted.value?.slug === props.slug ? highlighted.value.html : plainHtml.value,
)

if (!import.meta.env.SSR) {
  watch(
    () => props.slug,
    async (slug) => {
      const current = getPost(slug)
      document.title = current
        ? `${current.title} — ${SITE_NAME}`
        : `Post não encontrado — ${SITE_NAME}`

      if (!current) return
      try {
        const result = await renderMarkdown(current.body)
        if (props.slug === slug) highlighted.value = { slug, html: result }
      } catch (error) {
        // Sem destaque de código o post continua legível com o render simples.
        console.warn('Falha ao carregar o destaque de código (Shiki):', error)
      }
    },
    { immediate: true },
  )
}
</script>

<template>
  <section class="blog-post">
    <div class="container">
      <p class="back-link">
        <RouterLink to="/blog/">← Voltar para o blog</RouterLink>
      </p>

      <template v-if="post">
        <header class="post-header">
          <h1>{{ post.title }}</h1>
          <p class="post-meta">
            <time :datetime="post.date">{{ formatPostDate(post.date) }}</time>
            <span aria-hidden="true"> · </span>
            <span class="author">
              por <RouterLink to="/" rel="author">{{ SITE_NAME }}</RouterLink>
            </span>
          </p>
          <ul v-if="post.tags.length" class="tags" aria-label="Tags">
            <li v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</li>
          </ul>
        </header>

        <article class="post-content" lang="pt-BR" v-html="html"></article>

        <nav
          v-if="adjacent.prev || adjacent.next"
          class="post-nav"
          aria-label="Navegação entre posts"
        >
          <RouterLink
            v-if="adjacent.prev"
            :to="`/blog/${adjacent.prev.slug}/`"
            class="post-nav-link prev"
          >
            <span class="post-nav-label">← Post anterior</span>
            <span class="post-nav-title">{{ adjacent.prev.title }}</span>
          </RouterLink>

          <RouterLink
            v-if="adjacent.next"
            :to="`/blog/${adjacent.next.slug}/`"
            class="post-nav-link next"
          >
            <span class="post-nav-label">Próximo post →</span>
            <span class="post-nav-title">{{ adjacent.next.title }}</span>
          </RouterLink>
        </nav>
      </template>

      <div v-else class="not-found">
        <h1>Post não encontrado</h1>
        <p>O post que você procura não existe ou foi removido.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.blog-post {
  padding: 2.5rem 0 4rem;
}

.back-link {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-bottom: 2rem;
}

.post-header {
  margin-bottom: 2.5rem;
  border-bottom: 1px solid var(--alt-bg);
  padding-bottom: 1.5rem;
}

.post-header h1 {
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 800;
  color: var(--alt-fg);
  letter-spacing: -1px;
  margin-bottom: 0.6rem;
  line-height: 1.15;
}

.post-meta {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  opacity: 0.6;
  margin-bottom: 0.8rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background-color: var(--alt-bg);
  opacity: 0.85;
}

.not-found h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--alt-fg);
}

.not-found p {
  opacity: 0.7;
}

.post-content :deep(h2) {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--alt-fg);
  margin: 2.25rem 0 0.85rem;
  letter-spacing: -0.5px;
}

.post-content :deep(h3) {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--alt-fg);
  margin: 1.75rem 0 0.75rem;
}

.post-content :deep(p) {
  margin: 0 0 1.1rem;
  line-height: 1.75;
}

.post-content :deep(ul),
.post-content :deep(ol) {
  margin: 0 0 1.1rem 1.5rem;
  line-height: 1.75;
}

.post-content :deep(li) {
  margin-bottom: 0.35rem;
}

.post-content :deep(blockquote) {
  border-left: 3px solid var(--link);
  padding: 0.3rem 0 0.3rem 1rem;
  margin: 1.25rem 0;
  opacity: 0.85;
  font-style: italic;
}

.post-content :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.9em;
  padding: 0.15em 0.4em;
  background-color: var(--alt-bg);
  border-radius: 3px;
}

.post-content :deep(pre) {
  margin: 1.25rem 0;
  padding: 1rem 1.1rem;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 0.88rem;
  line-height: 1.55;
  border: 1px solid var(--alt-bg);
}

.post-content :deep(pre code) {
  padding: 0;
  background: none;
  border-radius: 0;
  font-size: inherit;
}

.post-content :deep(pre.shiki-fallback) {
  background-color: var(--alt-bg);
}

.post-content :deep(.shiki) {
  background-color: var(--alt-bg) !important;
}

html:not(.dark) .post-content :deep(.shiki),
html:not(.dark) .post-content :deep(.shiki span) {
  color: var(--shiki-light) !important;
  background-color: var(--shiki-light-bg) !important;
  font-style: var(--shiki-light-font-style) !important;
  font-weight: var(--shiki-light-font-weight) !important;
  text-decoration: var(--shiki-light-text-decoration) !important;
}

html.dark .post-content :deep(.shiki),
html.dark .post-content :deep(.shiki span) {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
  font-style: var(--shiki-dark-font-style) !important;
  font-weight: var(--shiki-dark-font-weight) !important;
  text-decoration: var(--shiki-dark-text-decoration) !important;
}

.post-content :deep(hr) {
  border: none;
  border-top: 1px solid var(--alt-bg);
  margin: 2rem 0;
}

.post-content :deep(img) {
  max-width: 100%;
  border-radius: 6px;
}

.post-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.25rem 0;
  font-size: 0.95rem;
  line-height: 1.6;
}

.post-content :deep(th),
.post-content :deep(td) {
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--alt-bg);
  text-align: left;
  vertical-align: top;
}

.post-content :deep(thead th) {
  background-color: var(--alt-bg);
  font-weight: 700;
  color: var(--alt-fg);
}

.post-content :deep(tbody tr:nth-child(even)) {
  background-color: var(--alt-bg);
  opacity: 0.5;
}

.post-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--alt-bg);
}

.post-nav-link {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--alt-bg);
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition:
    border-color var(--transition),
    background-color var(--transition);
}

.post-nav-link:hover {
  border-color: var(--link);
  background-color: var(--alt-bg);
  text-decoration: none;
}

.post-nav-link.next {
  grid-column: 2;
  text-align: right;
}

.post-nav-label {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--link);
}

.post-nav-title {
  font-weight: 600;
  color: var(--alt-fg);
  line-height: 1.35;
}

@media (max-width: 640px) {
  .post-nav {
    grid-template-columns: 1fr;
  }

  .post-nav-link.next {
    grid-column: 1;
    text-align: left;
  }
}
</style>

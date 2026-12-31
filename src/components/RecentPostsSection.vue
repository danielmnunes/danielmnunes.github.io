<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePosts } from '@/composables/usePosts'
import { formatPostDate } from '@/utils/formatPostDate'

const { posts } = usePosts()

const recentPosts = computed(() =>
  posts.slice(0, 3).map((post) => ({
    ...post,
    formattedDate: formatPostDate(post.date),
  })),
)
</script>

<template>
  <section id="artigos" class="home-section">
    <div class="container">
      <div class="section-header">
        <h2>Últimos artigos</h2>
        <RouterLink to="/blog/" class="section-link">Ver todos os artigos →</RouterLink>
      </div>

      <ul class="post-list">
        <li v-for="post in recentPosts" :key="post.slug" class="post-card">
          <h3>
            <RouterLink :to="`/blog/${post.slug}/`" class="post-title-link">
              {{ post.title }}
            </RouterLink>
          </h3>
          <time :datetime="post.date">{{ post.formattedDate }}</time>
          <p v-if="post.description" class="description">{{ post.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 2.75rem 0 4rem;
  border-top: 1px solid var(--alt-bg);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

h2 {
  font-size: clamp(1.4rem, 3vw, 1.75rem);
  font-weight: 800;
  color: var(--alt-fg);
  letter-spacing: -0.5px;
}

.section-link {
  font-family: var(--font-mono);
  font-size: 0.82rem;
}

.post-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.post-card {
  position: relative;
  padding: 1.15rem 1.35rem;
  border: 1px solid var(--alt-bg);
  border-radius: 8px;
  transition:
    border-color var(--transition),
    background-color var(--transition);
}

.post-card:hover {
  border-color: var(--link);
  background-color: var(--alt-bg);
}

.post-card h3 {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--alt-fg);
  margin-bottom: 0.25rem;
  letter-spacing: -0.2px;
}

.post-title-link {
  color: inherit;
  text-decoration: none;
}

.post-title-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 8px;
}

.post-title-link:hover {
  color: var(--link);
  text-decoration: none;
}

.post-card time {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  opacity: 0.62;
  margin-bottom: 0.4rem;
}

.description {
  font-size: 0.92rem;
  line-height: 1.55;
  opacity: 0.82;
}
</style>

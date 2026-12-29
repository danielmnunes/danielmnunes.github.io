<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="container footer-inner">
      <p>Daniel Magalhães Nunes &copy; {{ year }}</p>
      <p class="footer-links">
        <a href="/rss.xml">RSS</a>
        <span aria-hidden="true">·</span>
        <span>
          Feito com
          <a href="https://vuejs.org" target="_blank" rel="noopener noreferrer">Vue 3</a>
          &amp;
          <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">Vite</a>
        </span>
      </p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  border-top: 1px solid var(--alt-bg);
  padding: 0.9rem 0;
  transition: border-color var(--transition);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.82rem;
  opacity: 0.7;
}

.footer-links {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

@media (max-width: 520px) {
  .footer-inner {
    flex-direction: column;
    gap: 0.35rem;
    text-align: center;
  }
}
</style>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero">
    <div class="container">
      <p class="greeting">Olá, eu sou</p>
      <h1>Daniel Magalhães Nunes</h1>
      <p class="role">Engenheiro de Software · Backend &amp; AI-Native</p>
      <p class="location">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Fortaleza, CE
      </p>
      <p class="bio">
        Engenheiro de Software com 6+ anos construindo sistemas distribuídos e APIs de alta escala
        — atualmente na Globo. Trabalho com Java, Go, Python e TypeScript levando Engenharia
        AI-Native (LLMs, agentes, MCP e skills) para produtos reais.
      </p>
      <div class="actions">
        <RouterLink to="/blog/" class="btn btn-primary">Ler artigos</RouterLink>
        <a href="/cv.pdf" download class="btn btn-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Baixar CV
        </a>
        <a
          href="https://github.com/danielmnunes"
          class="btn btn-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"
            />
          </svg>
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/danielmnunes1"
          class="btn btn-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            />
          </svg>
          LinkedIn
        </a>
        <a href="mailto:danielmnunes08@gmail.com" class="btn btn-link">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          E-mail
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 4.5rem 0 3.25rem;
}

.greeting {
  font-size: 1rem;
  color: var(--link);
  margin-bottom: 0.4rem;
  font-weight: 500;
}

h1 {
  font-size: clamp(2.4rem, 6vw, 3.85rem);
  font-weight: 800;
  line-height: 1.06;
  color: var(--alt-fg);
  margin-bottom: 0.45rem;
  letter-spacing: -1.4px;
}

.role {
  font-size: clamp(1.05rem, 2.3vw, 1.35rem);
  color: var(--link);
  font-weight: 500;
  margin-bottom: 0.5rem;
  letter-spacing: -0.25px;
}

.location {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--fg);
  opacity: 0.65;
  margin-bottom: 1.35rem;
}

.bio {
  max-width: 600px;
  font-size: 1.02rem;
  line-height: 1.75;
  margin-bottom: 2rem;
  opacity: 0.85;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 7px;
  text-decoration: none;
  transition:
    background-color var(--transition),
    border-color var(--transition),
    color var(--transition),
    opacity var(--transition);
}

.btn:hover {
  text-decoration: none;
}

.btn-primary {
  padding: 0.55rem 1.05rem;
  background-color: var(--link);
  color: #ffffff;
  border: 1px solid var(--link);
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-secondary {
  padding: 0.55rem 0.95rem;
  color: var(--alt-fg);
  border: 1px solid var(--alt-bg);
  background-color: transparent;
}

.btn-secondary:hover {
  border-color: var(--link);
  color: var(--link);
}

.btn-link {
  padding: 0.5rem 0.55rem;
  color: var(--fg);
  opacity: 0.8;
  font-weight: 500;
}

.btn-link:hover {
  color: var(--link);
  opacity: 1;
}

@media (max-width: 640px) {
  .hero {
    padding: 3rem 0 2.25rem;
  }
}
</style>

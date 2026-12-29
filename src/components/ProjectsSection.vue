<script setup lang="ts">
interface ProjectItem {
  name: string
  description: string
  tags: string[]
  url: string
}

const projects: ProjectItem[] = [
  {
    name: 'skills',
    description:
      'Agent Skills instaláveis via CLI (npx skills add danielmnunes/skills) para geração de diagramas D2, automação de estudos no RemNote e consulta ao Strava.',
    tags: ['Agent Skills', 'MCP', 'CLI'],
    url: 'https://github.com/danielmnunes/skills',
  },
  {
    name: 'agent-labs',
    description:
      'Laboratórios práticos em português sobre engenharia agêntica, com aplicações reais em Java 25 e Spring Boot 4.2.',
    tags: ['Java 25', 'Spring Boot', 'Agentes'],
    url: 'https://github.com/danielmnunes/agent-labs',
  },
  {
    name: 'scrumpoker',
    description:
      'Planning Poker em tempo real, privacy-first, com voto secreto mantido no servidor via Durable Objects e WebSockets com Hibernation API.',
    tags: ['Cloudflare Workers', 'Svelte 5', 'TypeScript'],
    url: 'https://github.com/danielmnunes/scrumpoker',
  },
  {
    name: 'online-tools',
    description:
      'Ferramentas para desenvolvedores que rodam 100% no navegador (hashing, encoding, cifras e compressão), sem enviar dados a servidores.',
    tags: ['Astro', 'Svelte', 'Cloudflare Workers'],
    url: 'https://github.com/danielmnunes/online-tools',
  },
  {
    name: 'json2toon',
    description:
      'CLI em Go com testes automatizados para converter payloads JSON no formato TOON, reduzindo consumo de tokens em LLMs.',
    tags: ['Go', 'CLI', 'LLMs'],
    url: 'https://github.com/danielmnunes/json2toon',
  },
  {
    name: 'bitcoin-wallet-java',
    description:
      'Carteira HD de Bitcoin para Testnet via CLI com seed BIP39 e endereços SegWit P2WPKH.',
    tags: ['Java 25', 'bitcoinj', 'Gradle'],
    url: 'https://github.com/danielmnunes/bitcoin-wallet-java',
  },
]
</script>

<template>
  <section id="projetos" class="home-section">
    <div class="container">
      <div class="section-header">
        <h2>Projetos em destaque</h2>
        <a
          href="https://github.com/danielmnunes?tab=repositories"
          class="section-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver todos no GitHub →
        </a>
      </div>

      <ul class="project-grid">
        <li v-for="project in projects" :key="project.name" class="project-card">
          <h3>
            <a
              :href="project.url"
              class="card-title-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ project.name }}
            </a>
          </h3>
          <p class="project-desc">{{ project.description }}</p>
          <ul class="tags" aria-label="Tecnologias">
            <li v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</li>
          </ul>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.home-section {
  padding: 2.75rem 0;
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

.project-grid {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.25rem 1.35rem;
  border: 1px solid var(--alt-bg);
  border-radius: 8px;
  transition:
    border-color var(--transition),
    background-color var(--transition);
}

.project-card:hover {
  border-color: var(--link);
  background-color: var(--alt-bg);
}

.project-card h3 {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--alt-fg);
  margin-bottom: 0.5rem;
}

.card-title-link {
  color: inherit;
  text-decoration: none;
}

.card-title-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 8px;
}

.card-title-link:hover {
  color: var(--link);
  text-decoration: none;
}

.project-desc {
  font-size: 0.93rem;
  line-height: 1.6;
  opacity: 0.82;
  margin-bottom: 0.9rem;
  flex: 1;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background-color: var(--alt-bg);
  color: var(--fg);
  opacity: 0.9;
}

.project-card:hover .tag {
  background-color: var(--darker-alt-bg);
}

@media (max-width: 680px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}
</style>

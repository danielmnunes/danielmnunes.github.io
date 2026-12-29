<script setup lang="ts">
interface ExperienceItem {
  company: string
  role: string
  period: string
  summary: string
}

const experiences: ExperienceItem[] = [
  {
    company: 'Globo',
    role: 'Engenheiro de Software',
    period: 'mai/2024 – atual',
    summary:
      'Plataformas digitais de alta escala em Java 17/25, Spring Boot, Kubernetes e GCP; modernização e integração entre sistemas legados (WebLogic/JSF) e serviços cloud-native.',
  },
  {
    company: 'meutudo.',
    role: 'Engenheiro de Software',
    period: 'jan/2024 – mai/2024',
    summary:
      'APIs REST em Java, Spring Boot e Oracle Database para crédito e serviços financeiros.',
  },
  {
    company: 'Letsbank',
    role: 'Desenvolvedor Back-end',
    period: 'fev/2022 – mai/2023',
    summary:
      'Microsserviços em Java/Kotlin com Spring para pagamentos e serviços serverless em AWS Lambda (Python/TypeScript) com DynamoDB.',
  },
  {
    company: 'Experiências anteriores',
    role: 'Wipro · Pathfind · Dell Lead · Fortbrasil',
    period: '2018 – 2022',
    summary:
      'Full-Stack Java/Python/React no setor público e saúde (Wipro), APIs e Apache Airflow (Pathfind), provas de conceito data-driven (Dell Lead) e People Analytics / Machine Learning (Fortbrasil).',
  },
]
</script>

<template>
  <section id="trajetoria" class="home-section">
    <div class="container">
      <div class="section-header">
        <h2>Trajetória &amp; Formação</h2>
        <a href="/cv.pdf" download class="section-link">Baixar CV completo →</a>
      </div>

      <ol class="timeline">
        <li v-for="item in experiences" :key="item.company" class="timeline-item">
          <div class="timeline-meta">
            <h3 class="company">{{ item.company }}</h3>
            <span class="period">{{ item.period }}</span>
          </div>
          <p class="role">{{ item.role }}</p>
          <p class="summary">{{ item.summary }}</p>
        </li>
      </ol>

      <div class="education">
        <h3 class="edu-heading">Formação acadêmica</h3>
        <ul class="edu-list">
          <li>
            <strong>Bacharelado em Matemática Aplicada</strong> — Universidade Federal do Ceará
            (UFC) <span class="edu-period">· 2015 – 2018</span>
          </li>
          <li>
            <strong>Análise e Desenvolvimento de Sistemas</strong> — Centro Universitário UniFatecie
            <span class="edu-period">· 2025 – 2027 (em andamento)</span>
          </li>
        </ul>
      </div>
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

.timeline {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

.timeline-item {
  padding-left: 1rem;
  border-left: 2px solid var(--alt-bg);
}

.timeline-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.company {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--alt-fg);
}

.period {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  opacity: 0.65;
}

.role {
  font-size: 0.9rem;
  color: var(--link);
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.summary {
  font-size: 0.93rem;
  line-height: 1.6;
  opacity: 0.82;
}

.education {
  padding-top: 1.25rem;
  border-top: 1px dashed var(--alt-bg);
}

.edu-heading {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.7;
  margin-bottom: 0.65rem;
}

.edu-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.93rem;
  line-height: 1.55;
}

.edu-period {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  opacity: 0.68;
}
</style>

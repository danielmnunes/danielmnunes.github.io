import MarkdownIt from 'markdown-it'
import type { HighlighterCore } from 'shiki/core'

const SUPPORTED_LANGS = ['ts', 'js', 'vue', 'bash', 'json', 'md', 'java', 'go', 'proto', 'yaml'] as const

let highlighterPromise: Promise<HighlighterCore> | null = null

function getHighlighter(): Promise<HighlighterCore> {
  // Shiki inteiro (core + engine WASM) é carregado sob demanda, fora do chunk da view:
  // o texto do post aparece sem esperar por ele.
  highlighterPromise ??= loadHighlighter().catch((error: unknown) => {
    highlighterPromise = null // permite nova tentativa no próximo post
    throw error
  })
  return highlighterPromise
}

async function loadHighlighter(): Promise<HighlighterCore> {
  const [{ createHighlighterCore }, { createOnigurumaEngine }] = await Promise.all([
    import('shiki/core'),
    import('shiki/engine/oniguruma'),
  ])
  return createHighlighterCore({
    themes: [import('shiki/themes/github-light.mjs'), import('shiki/themes/github-dark.mjs')],
    langs: [
      import('shiki/langs/ts.mjs'),
      import('shiki/langs/js.mjs'),
      import('shiki/langs/vue.mjs'),
      import('shiki/langs/bash.mjs'),
      import('shiki/langs/json.mjs'),
      import('shiki/langs/md.mjs'),
      import('shiki/langs/java.mjs'),
      import('shiki/langs/go.mjs'),
      import('shiki/langs/proto.mjs'),
      import('shiki/langs/yaml.mjs'),
    ],
    engine: createOnigurumaEngine(() => import('shiki/wasm')),
  })
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function createRenderer(highlighter: HighlighterCore | null): MarkdownIt {
  const md = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: true,
    highlight(code, lang) {
      const normalized = (lang || '').toLowerCase()
      const safeLang = (SUPPORTED_LANGS as readonly string[]).includes(normalized)
        ? normalized
        : null

      if (!safeLang || !highlighter) {
        return `<pre class="shiki-fallback"><code>${escapeHtml(code)}</code></pre>`
      }

      return highlighter.codeToHtml(code, {
        lang: safeLang,
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false,
      })
    },
  })
  md.linkify.set({ fuzzyLink: false })
  return md
}

const LEADING_H1_RE = /^\s*#\s+[^\r\n]+\r?\n+/

let plainRenderer: MarkdownIt | null = null

/**
 * Renderiza o post sem destaque de código (blocos em `pre.shiki-fallback`). Síncrono: é o que
 * vai para o HTML pré-renderizado e o que a view mostra até o Shiki carregar (ou se falhar).
 */
export function renderMarkdownPlain(body: string): string {
  plainRenderer ??= createRenderer(null)
  return plainRenderer.render(body.replace(LEADING_H1_RE, ''))
}

/** Renderiza o post com destaque de código do Shiki (carregado sob demanda). */
export async function renderMarkdown(body: string): Promise<string> {
  const highlighter = await getHighlighter()
  const md = createRenderer(highlighter)
  return md.render(body.replace(LEADING_H1_RE, ''))
}

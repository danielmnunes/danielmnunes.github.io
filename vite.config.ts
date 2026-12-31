import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'

import { build, defineConfig, type PluginOption, type Rolldown } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { renderOgImage } from './build/og-image'

const SITE_URL = 'https://danielmnunes.github.io'
const SITE_NAME = 'Daniel Magalhães Nunes'
const PERSON_ID = `${SITE_URL}/#person`
const BLOG_TITLE = `Blog — ${SITE_NAME}`
const BLOG_DESCRIPTION =
  'Artigos e notas técnicas sobre engenharia de software backend, Java moderno, Go, sistemas distribuídos e Engenharia AI-Native.'

// O GitHub Pages responde 301 de /blog e /blog/<slug> para a versão com barra final
// (são diretórios com index.html). Toda URL pública de página usa a forma com barra.
const BLOG_PATH = '/blog/'
const postPath = (slug: string) => `${BLOG_PATH}${slug}/`

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
const LOCALE_VARIANT_RE = /\.(pt|en)$/

interface StaticPost {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function stripQuotes(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function parseFrontmatterSimple(raw: string): {
  title?: string
  date?: string
  description?: string
  tags?: string[]
  body: string
} {
  const match = raw.match(FRONTMATTER_RE)
  if (!match) return { body: raw }

  const header = match[1] ?? ''
  const body = match[2] ?? ''
  const data: { title?: string; date?: string; description?: string; tags?: string[] } = {}

  for (const line of header.split(/\r?\n/)) {
    const fieldMatch = line.match(/^([\w-]+):\s*(.*)$/)
    if (!fieldMatch) continue
    const key = fieldMatch[1]
    const value = (fieldMatch[2] ?? '').trim()
    if (!key) continue

    if (key === 'tags' && value.startsWith('[') && value.endsWith(']')) {
      const inner = value.slice(1, -1).trim()
      data.tags = inner ? inner.split(',').map((item) => stripQuotes(item)) : []
    } else if (key === 'title' || key === 'date' || key === 'description') {
      data[key] = stripQuotes(value)
    }
  }

  return { ...data, body }
}

function loadStaticPosts(blogDir: string): StaticPost[] {
  if (!existsSync(blogDir)) return []

  return readdirSync(blogDir)
    .filter((file) => file.endsWith('.md'))
    .map((file): StaticPost | null => {
      const slug = file.slice(0, -3)
      if (!slug || LOCALE_VARIANT_RE.test(slug)) return null
      const raw = readFileSync(resolve(blogDir, file), 'utf-8')
      const parsed = parseFrontmatterSimple(raw)
      if (!parsed.title || !parsed.date) return null

      return {
        slug,
        title: parsed.title,
        date: parsed.date,
        description: parsed.description ?? '',
        tags: parsed.tags ?? [],
      }
    })
    .filter((post): post is StaticPost => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  // Função em vez de string: evita que `$&`, `$'` etc. no conteúdo sejam interpretados.
  return pattern.test(html) ? html.replace(pattern, () => replacement) : html
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function injectJsonLd(html: string, data: Record<string, unknown>): string {
  const scriptTag = `<script type="application/ld+json">${serializeJsonLd(data)}</script>`
  return replaceTag(html, /<\/head>/i, `    ${scriptTag}\n  </head>`)
}

function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/`,
    mainEntity: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      jobTitle: 'Engenheiro de Software',
      worksFor: {
        '@type': 'Organization',
        name: 'Globo',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Fortaleza',
        addressRegion: 'CE',
        addressCountry: 'BR',
      },
      sameAs: ['https://github.com/danielmnunes', 'https://www.linkedin.com/in/danielmnunes1'],
    },
  }
}

function buildPostJsonLd(
  post: StaticPost,
  description: string,
  canonical: string,
  imageUrl: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    datePublished: post.date,
    inLanguage: 'pt-BR',
    image: imageUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  }
}

function injectPageMeta(
  template: string,
  meta: {
    title: string
    description: string
    canonical: string
    ogType: 'website' | 'article'
    publishedTime?: string
    image?: { url: string; alt: string }
    stylesheets?: string[]
    jsonLd?: Record<string, unknown>
    bodyHtml: string
  },
): string {
  const safeTitle = escapeHtml(meta.title)
  const safeDesc = escapeHtml(meta.description)
  const safeUrl = escapeHtml(meta.canonical)

  let out = template
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}">`,
  )
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}">`,
  )
  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}">`,
  )
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}">`,
  )
  out = replaceTag(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${meta.ogType}">`,
  )
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}">`,
  )

  if (meta.image) {
    const imageUrl = escapeHtml(meta.image.url)
    const imageAlt = escapeHtml(meta.image.alt)
    out = replaceTag(
      out,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${imageUrl}">`,
    )
    out = replaceTag(
      out,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${imageAlt}">`,
    )
  }

  for (const href of meta.stylesheets ?? []) {
    out = out.replace(
      '</head>',
      `    <link rel="stylesheet" crossorigin href="${escapeHtml(href)}">\n  </head>`,
    )
  }

  if (meta.publishedTime) {
    out = out.replace(
      '</head>',
      `    <meta property="article:published_time" content="${escapeHtml(meta.publishedTime)}">\n  </head>`,
    )
  }

  if (meta.jsonLd) {
    out = injectJsonLd(out, meta.jsonLd)
  }

  out = replaceTag(
    out,
    /<div\s+id="app"><\/div>/i,
    `<div id="app">${meta.bodyHtml}</div>`,
  )

  return out
}

function toRfc822(dateIso: string): string {
  const parsed = new Date(`${dateIso}T00:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString()
}

/** Gera um bundle SSR temporário e devolve a função que renderiza uma rota em HTML. */
async function createPrerenderer(): Promise<(url: string) => Promise<string>> {
  const outDir = resolve(__dirname, 'node_modules/.tmp/ssr')

  await build({
    configFile: false,
    root: __dirname,
    logLevel: 'warn',
    plugins: [vue()],
    resolve: { alias: { '@': resolve(__dirname, 'src') } },
    build: { ssr: 'src/entry-server.ts', outDir, emptyOutDir: true },
  })

  const entry = pathToFileURL(resolve(outDir, 'entry-server.js')).href
  const { render } = (await import(entry)) as { render: (url: string) => Promise<string> }
  return render
}

/** CSS de cada view carregada sob demanda (ex.: `BlogPostView` → `/assets/BlogPostView-x.css`). */
function collectViewCss(bundle: Rolldown.OutputBundle): Map<string, string[]> {
  const cssByView = new Map<string, string[]>()
  for (const chunk of Object.values(bundle)) {
    if (chunk.type !== 'chunk' || !chunk.facadeModuleId) continue
    const view = chunk.facadeModuleId.match(/\/src\/views\/(\w+)\.vue$/)?.[1]
    const css = chunk.viteMetadata?.importedCss
    if (view && css?.size) cssByView.set(view, [...css].map((file) => `/${file}`))
  }
  return cssByView
}

function staticSeoAndRoutes(): PluginOption {
  let cssByView = new Map<string, string[]>()

  return {
    name: 'static-seo-and-routes',
    apply: 'build',
    writeBundle(_options, bundle) {
      cssByView = collectViewCss(bundle)
    },
    async closeBundle() {
      const dist = resolve(__dirname, 'dist')
      const indexPath = resolve(dist, 'index.html')
      if (!existsSync(indexPath)) return

      const template = readFileSync(indexPath, 'utf-8')
      const posts = loadStaticPosts(resolve(__dirname, 'src/content/blog'))

      // Fallback SPA 404.html for unknown routes (copiado antes de preencher a home)
      copyFileSync(indexPath, resolve(dist, '404.html'))

      // Home, /blog/ e posts pré-renderizados pelo SSR do Vue: o HTML estático é o mesmo que a
      // app monta no navegador (cabeçalho, navegação, autor, links entre posts).
      const render = await createPrerenderer()

      // Home pré-renderizada em /index.html
      const homeHtml = await render('/')
      const homePage = injectJsonLd(
        replaceTag(template, /<div\s+id="app"><\/div>/i, `<div id="app">${homeHtml}</div>`),
        buildHomeJsonLd(),
      )
      writeFileSync(indexPath, homePage, 'utf-8')

      // Imagens de compartilhamento (og:image): uma padrão e uma por artigo
      const ogDir = resolve(dist, 'og')
      mkdirSync(ogDir, { recursive: true })
      writeFileSync(
        resolve(ogDir, 'default.png'),
        await renderOgImage({
          eyebrow: '{dn.}',
          title: SITE_NAME,
          subtitle: 'Engenheiro de Software · Backend & AI-Native',
          footer: 'Java · Go · Python · TypeScript · MCP & Agentes',
        }),
      )
      for (const post of posts) {
        writeFileSync(
          resolve(ogDir, `${post.slug}.png`),
          await renderOgImage({
            eyebrow: '{dn.} blog',
            title: post.title,
            footer: `${SITE_NAME} · danielmnunes.github.io`,
          }),
        )
      }

      // Static /blog/index.html (HTTP 200)
      const blogDir = resolve(dist, 'blog')
      mkdirSync(blogDir, { recursive: true })
      const blogBody = await render(BLOG_PATH)
      writeFileSync(
        resolve(blogDir, 'index.html'),
        injectPageMeta(template, {
          title: BLOG_TITLE,
          description: BLOG_DESCRIPTION,
          canonical: `${SITE_URL}${BLOG_PATH}`,
          ogType: 'website',
          stylesheets: cssByView.get('BlogIndexView'),
          bodyHtml: blogBody,
        }),
        'utf-8',
      )

      // Static /blog/<slug>/index.html (HTTP 200)
      for (const post of posts) {
        const postDir = resolve(blogDir, post.slug)
        mkdirSync(postDir, { recursive: true })
        const postBody = await render(postPath(post.slug))
        const description = post.description || `${post.title} — artigo de ${SITE_NAME}.`
        const canonical = `${SITE_URL}${postPath(post.slug)}`
        const imageUrl = `${SITE_URL}/og/${post.slug}.png`
        writeFileSync(
          resolve(postDir, 'index.html'),
          injectPageMeta(template, {
            title: `${post.title} — ${SITE_NAME}`,
            description,
            canonical,
            ogType: 'article',
            publishedTime: post.date,
            image: { url: imageUrl, alt: post.title },
            stylesheets: cssByView.get('BlogPostView'),
            jsonLd: buildPostJsonLd(post, description, canonical, imageUrl),
            bodyHtml: postBody,
          }),
          'utf-8',
        )
      }

      // sitemap.xml
      const latestDate = posts[0]?.date ?? new Date().toISOString().slice(0, 10)
      const urlEntries = [
        { loc: `${SITE_URL}/`, lastmod: latestDate },
        { loc: `${SITE_URL}${BLOG_PATH}`, lastmod: latestDate },
        ...posts.map((post) => ({
          loc: `${SITE_URL}${postPath(post.slug)}`,
          lastmod: post.date,
        })),
      ]
      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n  </url>`,
  )
  .join('\n')}
</urlset>
`
      writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml, 'utf-8')

      // robots.txt
      const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
      writeFileSync(resolve(dist, 'robots.txt'), robotsTxt, 'utf-8')

      // rss.xml (RSS 2.0)
      const rssItems = posts
        .map((post) => {
          const link = `${SITE_URL}${postPath(post.slug)}`
          // O guid mantém a URL antiga (sem barra) para leitores de feed não duplicarem itens.
          const guid = `${SITE_URL}/blog/${post.slug}`
          const categories = post.tags
            .map((tag) => `      <category>${escapeXml(tag)}</category>`)
            .join('\n')
          return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(guid)}</guid>
      <pubDate>${escapeXml(toRfc822(post.date))}</pubDate>
      <description>${escapeXml(post.description)}</description>${categories ? `\n${categories}` : ''}
    </item>`
        })
        .join('\n')

      const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(BLOG_TITLE)}</title>
    <link>${escapeXml(`${SITE_URL}${BLOG_PATH}`)}</link>
    <description>${escapeXml(BLOG_DESCRIPTION)}</description>
    <language>pt-BR</language>
    <lastBuildDate>${escapeXml(toRfc822(latestDate))}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`
      writeFileSync(resolve(dist, 'rss.xml'), rssXml, 'utf-8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), staticSeoAndRoutes()],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

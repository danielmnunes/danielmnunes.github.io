import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

const WIDTH = 1200
const HEIGHT = 630
const COLORS = { bg: '#212121', fg: '#dadada', strong: '#ffffff', accent: '#42a5f5' }

const require = createRequire(import.meta.url)

// Precisa ser WOFF (o satori não lê WOFF2), por isso @fontsource/ubuntu fica na major 5.
function loadFont(weight: 400 | 700) {
  return {
    name: 'Ubuntu',
    weight,
    style: 'normal' as const,
    data: readFileSync(
      require.resolve(`@fontsource/ubuntu/files/ubuntu-latin-${weight}-normal.woff`),
    ),
  }
}

const fonts = [loadFont(400), loadFont(700)]

// Arte sem texto (gerada com Nano Banana): o grafo ocupa a direita, a partir de ~760px.
const background = `data:image/jpeg;base64,${readFileSync(
  new URL('./og-background.jpg', import.meta.url),
).toString('base64')}`

// Largura da coluna de texto, para não passar por cima do grafo.
const TEXT_WIDTH = 660

type Style = Record<string, string | number>

function box(style: Style, children: unknown) {
  return { type: 'div', props: { style: { display: 'flex', ...style }, children } }
}

export interface OgImage {
  eyebrow: string
  title: string
  subtitle?: string
  footer: string
}

/** Desenha o card de compartilhamento (1200×630) e devolve o PNG. */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  footer,
}: OgImage): Promise<Buffer> {
  // Títulos longos de artigo precisam de fonte menor para caber no card.
  const titleSize = title.length > 55 ? 52 : title.length > 32 ? 60 : 72

  const titleBlock = [
    box({ fontSize: titleSize, fontWeight: 700, color: COLORS.strong, lineHeight: 1.15 }, title),
  ]
  if (subtitle) {
    titleBlock.push(box({ fontSize: 31, color: COLORS.accent, marginTop: 24 }, subtitle))
  }

  const tree = box(
    {
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      boxSizing: 'border-box',
      backgroundColor: COLORS.bg,
      backgroundImage: `url(${background})`,
      backgroundSize: `${WIDTH}px ${HEIGHT}px`,
      color: COLORS.fg,
      borderLeft: `16px solid ${COLORS.accent}`,
      fontFamily: 'Ubuntu',
    },
    [
      box({ fontSize: 40, fontWeight: 700, color: COLORS.accent }, eyebrow),
      box({ flexDirection: 'column', width: TEXT_WIDTH }, titleBlock),
      box({ fontSize: 30 }, footer),
    ],
  )

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts,
  })

  return new Resvg(svg).render().asPng()
}

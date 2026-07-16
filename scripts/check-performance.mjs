import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { strict as assert } from 'node:assert'

const root = process.cwd()
const read = (file) => readFile(resolve(root, file), 'utf8')

const index = await read('index.html')
const hero = await read('src/components/Hero.jsx')
const app = await read('src/App.jsx')
const shock = await read('src/components/Shock.jsx')
const navbar = await read('src/components/Navbar.jsx')
const products = await read('src/components/Products.jsx')
const offer = await read('src/components/Offer.jsx')
const cacheRules = await read('public/.htaccess')

assert(!index.includes('fonts.googleapis.com'), 'As fontes precisam ser servidas localmente.')
assert(!index.includes('MutationObserver'), 'O rastreador de UTM não deve observar o DOM inteiro.')
assert(index.includes('rel="preload"') && index.includes('banco-480.webp'), 'A imagem LCP precisa de preload responsivo.')
assert(hero.includes('<picture>'), 'A imagem LCP precisa de fontes responsivas.')
assert(hero.includes('width={768}') && hero.includes('height={1216}'), 'A imagem LCP precisa de dimensões intrínsecas.')
assert(!hero.includes('loading="lazy"'), 'A imagem LCP não pode ser lazy-loaded.')
assert(!hero.includes("gsap.set(q('.hero-photo'), { autoAlpha: 0"), 'A imagem LCP não pode começar invisível.')
assert(!hero.includes("...q('.hero-photo'), ...q('.stat-card')"), 'A imagem LCP não pode usar fade no modo reduzido.')
assert(hero.includes("q('.hero-photo'),\n            { scale: 1"), 'A imagem LCP deve manter apenas o zoom sutil.')
assert(!shock.includes('images.unsplash.com'), 'A imagem da seção de choque precisa ser local.')
assert(shock.includes('sala-prova-768.webp'), 'A imagem da seção de choque precisa ter variante responsiva.')
assert(navbar.includes('/logo-passou.webp'), 'O logo precisa usar WebP.')
assert(products.includes('/capa-apostila-nobg.webp'), 'A capa do produto precisa usar WebP.')
assert(offer.includes('/capa-apostila-nobg.webp'), 'A capa da oferta precisa usar WebP.')
assert(cacheRules.includes('max-age=31536000'), 'Os assets estáticos precisam de cache de um ano.')

assert(app.includes("lazy(() => import('./components/DeferredContent.jsx'))",), 'The below-the-fold content must load on demand.')
assert(!app.includes("import Shock from './components/Shock.jsx'"), 'The below-the-fold content must not enter the initial bundle.')

for (const asset of [
  'public/banco-480.webp',
  'public/banco-768.webp',
  'public/sala-prova-480.webp',
  'public/sala-prova-768.webp',
  'public/logo-passou.webp',
  'public/capa-apostila-nobg.webp',
]) {
  const { size } = await stat(resolve(root, asset))
  assert(size < 150 * 1024, `${asset} deve ficar abaixo de 150 KiB.`)
}

console.log('Performance checks passed.')

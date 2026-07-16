import { readFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { strict as assert } from 'node:assert'

const root = process.cwd()
const read = (file) => readFile(resolve(root, file), 'utf8')

const index = await read('index.html')
const hero = await read('src/components/Hero.jsx')

assert(!index.includes('fonts.googleapis.com'), 'As fontes precisam ser servidas localmente.')
assert(!index.includes('MutationObserver'), 'O rastreador de UTM não deve observar o DOM inteiro.')
assert(index.includes('rel="preload"') && index.includes('banco-640.webp'), 'A imagem LCP precisa de preload responsivo.')
assert(hero.includes('<picture>'), 'A imagem LCP precisa de fontes responsivas.')
assert(hero.includes('width={997}') && hero.includes('height={1578}'), 'A imagem LCP precisa de dimensões intrínsecas.')
assert(!hero.includes('loading="lazy"'), 'A imagem LCP não pode ser lazy-loaded.')

for (const asset of ['public/banco-640.webp', 'public/banco-997.webp']) {
  const { size } = await stat(resolve(root, asset))
  assert(size < 150 * 1024, `${asset} deve ficar abaixo de 150 KiB.`)
}

console.log('Performance checks passed.')

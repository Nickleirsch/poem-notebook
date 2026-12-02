import config from '../config'
import { poems } from './poems'

export const pages = [
  { kind: 'cover', slug: '', title: config.title },
  { kind: 'contents', slug: 'contents', title: 'Contents' },
  ...poems.map((poem, i) => ({ kind: 'poem', slug: poem.slug, title: poem.title, number: i + 1, poem })),
]

export const pathFor = (index) => `/${pages[index].slug}`

export function indexForPath(pathname) {
  const slug = decodeURIComponent(pathname).replace(/^\/+|\/+$/g, '')
  const index = pages.findIndex((p) => p.slug === slug)
  return index < 0 ? 0 : index
}

export function labelFor(index) {
  const page = pages[index]
  if (page.kind === 'cover') return 'Cover'
  if (page.kind === 'contents') return 'Contents'
  return `${page.number} of ${poems.length}`
}

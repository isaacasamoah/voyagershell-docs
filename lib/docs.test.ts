import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { DOCS, docHref } from '@/lib/docs'

const root = process.cwd()
const contentDir = path.join(root, 'content/docs')
const read = (slug: string) => readFileSync(path.join(contentDir, `${slug}.md`), 'utf8')

describe('the docs content', () => {
  it('has a Markdown file with a title for every page in the sidebar, and no page outside it', () => {
    const files = readdirSync(contentDir).map((file) => file.replace(/\.md$/, ''))
    expect(files.sort()).toEqual(DOCS.map((doc) => doc.slug).sort())
    for (const { slug } of DOCS) expect(read(slug)).toMatch(/^# \S/)
  })

  it('links only to docs pages and images that exist', () => {
    const hrefs = new Set(DOCS.map((doc) => docHref(doc.slug)))
    for (const { slug } of DOCS) {
      for (const [, target] of read(slug).matchAll(/\]\((\/[^)\s]*)\)/g)) {
        const [pathname] = target.split('#')
        const exists = pathname.startsWith('/docs') ? hrefs.has(pathname) : existsSync(path.join(root, 'public', pathname))
        expect(exists, `${slug} links to ${target}`).toBe(true)
      }
    }
  })
})

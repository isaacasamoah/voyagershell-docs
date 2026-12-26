import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const readDoc = (slug: string) => readFile(path.join(process.cwd(), 'content/docs', `${slug}.md`), 'utf8')

import { readDoc } from '@/lib/docs-source'
import { Markdown } from './Markdown'

export const DocView = async ({ slug }: { slug: string }) => <Markdown source={await readDoc(slug)} />

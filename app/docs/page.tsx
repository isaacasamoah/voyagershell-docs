import { DocView } from '@/components/DocView'
import { DOCS } from '@/lib/docs'

export const metadata = { title: 'Docs' }

export default function DocsHome() {
  return <DocView slug={DOCS[0].slug} />
}

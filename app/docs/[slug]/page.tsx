import { notFound } from 'next/navigation'
import { DocView } from '@/components/DocView'
import { DOCS, findDoc } from '@/lib/docs'

export const dynamicParams = false

type Params = { params: { slug: string } }

// The first doc is the docs home at /docs, so it has no page of its own here.
export const generateStaticParams = () => DOCS.slice(1).map(({ slug }) => ({ slug }))

export const generateMetadata = ({ params }: Params) => ({ title: findDoc(params.slug)?.title })

export default function DocPage({ params }: Params) {
  const doc = findDoc(params.slug)
  if (!doc) notFound()
  return <DocView slug={doc.slug} />
}

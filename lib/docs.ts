export type Doc = { readonly slug: string; readonly title: string }

// The docs sidebar in its fixed order. Each slug is a file in content/docs.
// The first doc is the docs home at /docs; the others live at /docs/<slug>.
export const DOCS = [
  { slug: 'introduction', title: 'What VoyagerShell is' },
  { slug: 'how-to-use-it', title: 'How to use it' },
  { slug: 'try-it', title: 'Try it on Linux' },
] as const satisfies readonly Doc[]

export const docHref = (slug: string) => (slug === DOCS[0].slug ? '/docs' : `/docs/${slug}`)

export const findDoc = (slug: string): Doc | undefined => DOCS.find((doc) => doc.slug === slug)

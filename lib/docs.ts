export type Doc = { readonly slug: string; readonly title: string }

// The docs sidebar in its fixed order. Each slug is a file in content/docs.
// The first doc is the docs home at /docs; the others live at /docs/<slug>.
export const DOCS = [
  { slug: 'introduction', title: 'Introduction' },
  { slug: 'install', title: 'Install' },
  { slug: 'first-steps', title: 'First steps' },
  { slug: 'set-up-local-voice', title: 'Set up local voice' },
  { slug: 'build-from-source', title: 'Build from source' },
  { slug: 'tutorial', title: 'Learn VoyagerShell by running it' },
  { slug: 'agent-launch', title: 'Create a worker Vessel' },
  { slug: 'layouts', title: 'Home and saved Fleet arrangements' },
  { slug: 'arrangement', title: 'Direct workspace arrangement' },
  { slug: 'glossary', title: 'Glossary' },
] as const satisfies readonly Doc[]

export const docHref = (slug: string) => (slug === DOCS[0].slug ? '/docs' : `/docs/${slug}`)

export const findDoc = (slug: string): Doc | undefined => DOCS.find((doc) => doc.slug === slug)

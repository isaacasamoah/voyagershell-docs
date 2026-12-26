'use client'

import { useEffect, useId, useState } from 'react'

// Draws a Mermaid diagram in the browser. Until it is drawn, or if drawing fails, the source shows as code.
export const Mermaid = ({ chart }: { chart: string }) => {
  const id = `mermaid-${useId().replace(/:/g, '')}`
  const [svg, setSvg] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    import('mermaid')
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'strict' })
        const drawn = await mermaid.render(id, chart)
        if (!cancelled) setSvg(drawn.svg)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [chart, id])

  if (!svg) {
    return (
      <pre>
        <code>{chart}</code>
      </pre>
    )
  }
  return <div className="my-6 overflow-x-auto" dangerouslySetInnerHTML={{ __html: svg }} />
}

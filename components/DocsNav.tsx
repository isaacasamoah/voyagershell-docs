'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { DOCS, docHref } from '@/lib/docs'

export const DocsNav = () => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  return (
    <nav aria-label="Docs">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="docs-list"
        onClick={() => setOpen((value) => !value)}
        className="md:hidden w-full flex items-center justify-between border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-200"
      >
        Pages
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <ul id="docs-list" className={`${open ? 'block' : 'hidden'} md:block mt-2 md:mt-0 space-y-1`}>
        {DOCS.map(({ slug, title }) => {
          const href = docHref(slug)
          const current = pathname === href
          return (
            <li key={slug}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`block border-l-2 px-3 py-1.5 transition ${
                  current
                    ? 'border-indigo-400 text-indigo-300 bg-white/[0.03]'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-white/30'
                }`}
              >
                {title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

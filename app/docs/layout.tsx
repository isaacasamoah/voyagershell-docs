import Link from 'next/link'
import { DocsNav } from '@/components/DocsNav'
import { VoyagerWordmark } from '@/components/VoyagerWordmark'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 text-sm selection:bg-indigo-500/30 overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" aria-label="VoyagerShell home">
            <VoyagerWordmark variant="dock" />
          </Link>
          <Link
            href="/docs"
            className="text-[11px] uppercase tracking-[0.3em] text-slate-500 hover:text-slate-300 transition"
          >
            Docs
          </Link>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 md:flex-row md:gap-12">
        <aside className="py-4 md:sticky md:top-14 md:w-64 md:shrink-0 md:self-start md:py-8">
          <DocsNav />
        </aside>
        <main className="min-w-0 max-w-3xl flex-1 pb-24 md:py-8">{children}</main>
      </div>
    </div>
  )
}

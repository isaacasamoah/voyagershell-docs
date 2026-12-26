import Link from 'next/link'
import { Astronaut } from '@/components/Astronaut'
import { VoyagerWordmark } from '@/components/VoyagerWordmark'

const BUTTON =
  'inline-flex h-9 items-center border border-white/15 px-5 text-xs font-bold uppercase tracking-wider text-slate-200 transition hover:border-indigo-400'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 text-sm selection:bg-indigo-500/30 overflow-x-hidden relative flex flex-col">
      {/* The bottom padding is the old 120px minus the 36px buttons, so the wordmark and astronaut sit where they always did. */}
      <div className="flex-1 flex flex-col items-center justify-center pb-[84px] px-4">
        <VoyagerWordmark variant="hero" className="-mb-12 scale-[0.78] sm:-mb-32 sm:scale-100" />

        <Astronaut className="w-36 h-36 sm:w-64 sm:h-64 mb-4 sm:mb-6 -translate-x-2 sm:-translate-x-4" />

        {/* Quiet retro whisper under the wordmark */}
        <p className="mb-8 text-center text-[11px] sm:text-xs tracking-[0.24em] sm:tracking-[0.5em] text-transparent bg-clip-text bg-gradient-to-r from-[#f7a34b] via-[#f4e04d] to-[#59a5ff] opacity-50">
          let&apos;s go together
        </p>

        <div className="flex gap-3">
          <Link href="/signup" className={BUTTON}>
            Sign up
          </Link>
          <Link href="/docs" className={BUTTON}>
            Docs
          </Link>
        </div>
      </div>
    </main>
  )
}

import { Astronaut } from '@/components/Astronaut'
import { SignupForm } from '@/components/SignupForm'

export const metadata = { title: 'Sign up' }

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-slate-300 text-sm selection:bg-indigo-500/30 overflow-x-hidden flex flex-col items-center justify-center gap-6 px-4 py-10">
      <Astronaut className="w-36 h-36 sm:w-52 sm:h-52" />
      <SignupForm />
    </main>
  )
}

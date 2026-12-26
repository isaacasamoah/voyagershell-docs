'use client'

import { useEffect, useState } from 'react'

// Stretch animation frames: idle, anticipation, extension, peak, back to idle.
// Arms-only movement; the legs stay planted throughout.
const FRAMES = [
  '/images/astronaut/idle.png',
  '/images/astronaut/stretch-frames/frame-1-uncrossing.png',
  '/images/astronaut/stretch-frames/frame-2-stretched.png',
  '/images/astronaut/stretch-frames/frame-3-peak-stretch.png',
]

// Hold time on each frame in ms: zip through the first two, hold the peak.
const HOLD_MS = [0, 50, 80, 1200]
// Crossfade into each frame in ms.
const FADE_IN_MS = [0, 120, 120, 200]
// Back to idle is a slow ease, like releasing a stretch.
const FADE_RETURN_MS = 500

// A stretch every 20 to 40 seconds.
const randomIdleMs = () => 20000 + Math.random() * 20000

export const Astronaut = ({ className = '' }: { className?: string }) => {
  // Two layers crossfade: the back layer is always visible, the front fades in on top.
  const [backSrc, setBackSrc] = useState(FRAMES[0])
  const [frontSrc, setFrontSrc] = useState<string | null>(null)
  const [frontOpacity, setFrontOpacity] = useState(0)
  const [fadeMs, setFadeMs] = useState(350)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    FRAMES.forEach((src) => {
      const img = new Image()
      img.src = src
    })

    let timer: ReturnType<typeof setTimeout>
    let raf: number

    const crossfadeTo = (nextSrc: string, durationMs: number, onDone: () => void) => {
      setFadeMs(durationMs)
      setFrontSrc(nextSrc)
      // One frame so the browser registers the new src and duration before the fade starts.
      raf = requestAnimationFrame(() => setFrontOpacity(1))
      timer = setTimeout(() => {
        setBackSrc(nextSrc)
        setFrontSrc(null)
        setFrontOpacity(0)
        onDone()
      }, durationMs)
    }

    const stretch = () => {
      const advance = (frame: number) => {
        if (frame < FRAMES.length) {
          crossfadeTo(FRAMES[frame], FADE_IN_MS[frame], () => {
            timer = setTimeout(() => advance(frame + 1), HOLD_MS[frame])
          })
        } else {
          crossfadeTo(FRAMES[0], FADE_RETURN_MS, () => {
            timer = setTimeout(stretch, randomIdleMs())
          })
        }
      }
      advance(1)
    }

    timer = setTimeout(stretch, randomIdleMs())

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`relative animate-float-idle ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={backSrc} alt="Voyager" className="absolute inset-0 w-full h-full object-contain" />
      {frontSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={frontSrc}
          alt=""
          className="absolute inset-0 w-full h-full object-contain"
          style={{ opacity: frontOpacity, transition: `opacity ${fadeMs}ms ease-in-out` }}
        />
      )}
    </div>
  )
}

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery, usePrefersReducedMotion } from '../hooks/useMediaQuery'

export default function CursorGlow() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = usePrefersReducedMotion()

  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const springX = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 })
  const springY = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 })

  useEffect(() => {
    if (!finePointer || reduceMotion) return undefined
    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [finePointer, reduceMotion, x, y])

  if (!finePointer || reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ left: springX, top: springY }}
      className="pointer-events-none fixed z-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.075),rgba(139,92,246,0.045)_42%,transparent_66%)] blur-2xl"
    />
  )
}

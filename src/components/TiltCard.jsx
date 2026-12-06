import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

export default function TiltCard({ children, className = '', max = 7, glow = true }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()

  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.4 })

  const rotateY = useTransform(springX, [0, 1], [-max, max])
  const rotateX = useTransform(springY, [0, 1], [max, -max])

  const glowX = useTransform(springX, (value) => `${value * 100}%`)
  const glowY = useTransform(springY, (value) => `${value * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(34, 211, 238, 0.13), rgba(139, 92, 246, 0.05) 45%, transparent 72%)`

  const handleMove = (event) => {
    if (reduceMotion) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width)
    y.set((event.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <div className="group/tilt h-full [perspective:1200px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className={`relative h-full transition-shadow duration-300 ${className}`}
      >
        {children}
        {glow ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: spotlight }}
          />
        ) : null}
      </motion.div>
    </div>
  )
}

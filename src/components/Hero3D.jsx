import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Hero3DFallback from './Hero3DFallback'

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const CYAN = '#22d3ee'
const CYAN_LIGHT = '#a5f3fc'
const VIOLET = '#8b5cf6'
const VIOLET_LIGHT = '#c4b5fd'

function seededRandom(seed) {
  let state = seed % 2147483647
  if (state <= 0) state += 2147483646
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function useWebGLSupport() {
  const [supported, setSupported] = useState(null)

  useEffect(() => {
    let ok = false
    try {
      const canvas = document.createElement('canvas')
      ok = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') ||
            canvas.getContext('webgl') ||
            canvas.getContext('experimental-webgl')),
      )
    } catch {
      ok = false
    }
    setSupported(ok)
  }, [])

  return supported
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    /* Silently fall back to the CSS orb. */
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

/* ------------------------------------------------------------------ */
/*  Wireframe core                                                     */
/* ------------------------------------------------------------------ */

function Core({ pointer, isLow }) {
  const group = useRef(null)
  const inner = useRef(null)
  const shell = useRef(null)
  const nucleus = useRef(null)

  const { coreEdges, shellEdges, nodePositions, nodeColors } = useMemo(() => {
    const coreGeo = new THREE.IcosahedronGeometry(1.5, 1)
    const shellGeo = new THREE.IcosahedronGeometry(2.02, 1)

    const coreEdges = new THREE.EdgesGeometry(coreGeo)
    const shellEdges = new THREE.EdgesGeometry(shellGeo)

    // Deduplicate vertices so each corner glows once as a node.
    const source = coreGeo.attributes.position.array
    const seen = new Set()
    const vertices = []
    for (let i = 0; i < source.length; i += 3) {
      const key = `${Math.round(source[i] * 1000)}:${Math.round(source[i + 1] * 1000)}:${Math.round(source[i + 2] * 1000)}`
      if (seen.has(key)) continue
      seen.add(key)
      vertices.push(source[i], source[i + 1], source[i + 2])
    }

    const nodePositions = new Float32Array(vertices)
    const nodeColors = new Float32Array(vertices.length)
    const palette = [
      new THREE.Color(CYAN_LIGHT),
      new THREE.Color(VIOLET_LIGHT),
      new THREE.Color('#67e8f9'),
    ]
    for (let i = 0; i < vertices.length / 3; i += 1) {
      const color = palette[i % palette.length]
      nodeColors[i * 3] = color.r
      nodeColors[i * 3 + 1] = color.g
      nodeColors[i * 3 + 2] = color.b
    }

    coreGeo.dispose()
    shellGeo.dispose()

    return { coreEdges, shellEdges, nodePositions, nodeColors }
  }, [])

  useEffect(
    () => () => {
      coreEdges.dispose()
      shellEdges.dispose()
    },
    [coreEdges, shellEdges],
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)

    if (group.current) {
      group.current.rotation.y += dt * 0.14
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        pointer.current.y * 0.38 + Math.sin(t * 0.35) * 0.05,
        2.6,
        dt,
      )
      group.current.rotation.z = THREE.MathUtils.damp(
        group.current.rotation.z,
        -pointer.current.x * 0.24,
        2.6,
        dt,
      )
    }

    if (inner.current) {
      inner.current.rotation.y -= dt * 0.22
      inner.current.rotation.x += dt * 0.08
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.1
      shell.current.rotation.z += dt * 0.06
    }
    if (nucleus.current) {
      nucleus.current.scale.setScalar(1 + Math.sin(t * 2.1) * 0.09)
    }
  })

  return (
    <group ref={group} scale={isLow ? 0.92 : 1}>
      {/* Dark faceted body gives the wireframe depth. */}
      <mesh scale={0.97}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#071820"
          emissive="#08313c"
          emissiveIntensity={0.65}
          metalness={0.55}
          roughness={0.42}
          flatShading
        />
      </mesh>

      {/* Cyan edge cage. */}
      <lineSegments ref={inner} geometry={coreEdges}>
        <lineBasicMaterial
          color={CYAN}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Violet outer shell. */}
      <lineSegments ref={shell} geometry={shellEdges} scale={1.001}>
        <lineBasicMaterial
          color={VIOLET}
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Glowing corner nodes. */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLow ? 0.07 : 0.085}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Nucleus + soft bloom. */}
      <mesh ref={nucleus}>
        <sphereGeometry args={[0.32, 20, 20]} />
        <meshBasicMaterial
          color={CYAN_LIGHT}
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.58, 20, 20]} />
        <meshBasicMaterial
          color={CYAN}
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric back-side halo. */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1.5, 24, 24]} />
        <meshBasicMaterial
          color="#0e7490"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Orbiting rings                                                     */
/* ------------------------------------------------------------------ */

const RINGS = [
  {
    radius: 2.35,
    color: CYAN,
    glow: CYAN_LIGHT,
    opacity: 0.55,
    rotation: [Math.PI / 2.35, 0.18, 0],
    speed: 0.34,
    nodes: 2,
  },
  {
    radius: 2.72,
    color: VIOLET,
    glow: VIOLET_LIGHT,
    opacity: 0.42,
    rotation: [Math.PI / 1.72, -0.42, 0.5],
    speed: -0.25,
    nodes: 2,
  },
  {
    radius: 3.06,
    color: '#2dd4bf',
    glow: '#99f6e4',
    opacity: 0.22,
    rotation: [Math.PI / 3.1, 0.62, -0.36],
    speed: 0.17,
    nodes: 1,
  },
]

function OrbitRing({ radius, color, glow, opacity, rotation, speed, nodes, isLow }) {
  const orbit = useRef(null)

  const angles = useMemo(
    () => Array.from({ length: nodes }, (_, index) => (index / nodes) * Math.PI * 2),
    [nodes],
  )

  useFrame((_, delta) => {
    if (!orbit.current) return
    orbit.current.rotation.z += Math.min(delta, 0.05) * speed
  })

  return (
    <group rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, 0.0075, 3, 160]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={orbit}>
        {angles.map((angle, index) => (
          <group
            key={angle}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
          >
            <mesh>
              <sphereGeometry args={[index % 2 === 0 ? 0.06 : 0.042, 10, 10]} />
              <meshBasicMaterial color={index % 2 === 0 ? glow : color} />
            </mesh>
            {isLow ? null : (
              <mesh>
                <sphereGeometry args={[0.15, 10, 10]} />
                <meshBasicMaterial
                  color={glow}
                  transparent
                  opacity={0.16}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Particle dust                                                      */
/* ------------------------------------------------------------------ */

function SpaceDust({ count }) {
  const points = useRef(null)

  const { positions, colors } = useMemo(() => {
    const random = seededRandom(4417)
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#67e8f9'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#e0f2fe'),
    ]

    for (let i = 0; i < count; i += 1) {
      const radius = 3.3 + random() * 4.6
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.8

      const color = palette[Math.floor(random() * palette.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    return { positions, colors }
  }, [count])

  useFrame((_, delta) => {
    if (!points.current) return
    const dt = Math.min(delta, 0.05)
    points.current.rotation.y += dt * 0.018
    points.current.rotation.x += dt * 0.005
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/*  Camera rig                                                         */
/* ------------------------------------------------------------------ */

function Rig({ pointer, isLow }) {
  const scrollTarget = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      scrollTarget.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scroll = scrollTarget.current
    const strength = isLow ? 0.55 : 1

    const targetX = pointer.current.x * 0.45 * strength
    const targetY = 0.2 + pointer.current.y * 0.32 * strength - scroll * 0.7
    const targetZ = 6.4 + scroll * 1.5 + (isLow ? 0.5 : 0)

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.2, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.2, dt)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 2.2, dt)
    state.camera.lookAt(0, 0.1 + scroll * 0.16, 0)
  })

  return null
}

function Scene({ pointer, isLow }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 3, 5]} intensity={32} distance={16} color={CYAN} />
      <pointLight position={[-5, -2, -3]} intensity={22} distance={16} color={VIOLET} />

      <Core pointer={pointer} isLow={isLow} />
      {RINGS.map((ring) => (
        <OrbitRing key={ring.radius} {...ring} isLow={isLow} />
      ))}
      <SpaceDust count={isLow ? 300 : 700} />

      <Rig pointer={pointer} isLow={isLow} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  Public component                                                   */
/* ------------------------------------------------------------------ */

export default function Hero3D() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const webgl = useWebGLSupport()
  const pointer = useRef({ x: 0, y: 0 })
  const wrapperRef = useRef(null)
  const dragging = useRef({ active: false, startX: 0, startY: 0 })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const node = wrapperRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '120px 0px',
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [webgl, prefersReducedMotion])

  // Mouse / pen parallax.
  useEffect(() => {
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  // Touch drag rotates the core; release eases it back home.
  useEffect(() => {
    const node = wrapperRef.current
    if (!node) return undefined

    const onPointerDown = (event) => {
      if (event.pointerType !== 'touch') return
      dragging.current = { active: true, startX: event.clientX, startY: event.clientY }
    }

    const onPointerMove = (event) => {
      if (!dragging.current.active || event.pointerType !== 'touch') return
      const dx = (event.clientX - dragging.current.startX) / (window.innerWidth * 0.45)
      const dy = (event.clientY - dragging.current.startY) / (window.innerHeight * 0.45)
      pointer.current.x = clamp(dx, -1, 1)
      pointer.current.y = clamp(-dy, -1, 1)
    }

    const release = () => {
      if (!dragging.current.active) return
      dragging.current.active = false
      pointer.current.x = 0
      pointer.current.y = 0
    }

    node.addEventListener('pointerdown', onPointerDown, { passive: true })
    node.addEventListener('pointermove', onPointerMove, { passive: true })
    node.addEventListener('pointerup', release, { passive: true })
    node.addEventListener('pointercancel', release, { passive: true })
    node.addEventListener('pointerleave', release, { passive: true })

    return () => {
      node.removeEventListener('pointerdown', onPointerDown)
      node.removeEventListener('pointermove', onPointerMove)
      node.removeEventListener('pointerup', release)
      node.removeEventListener('pointercancel', release)
      node.removeEventListener('pointerleave', release)
    }
  }, [webgl, prefersReducedMotion])

  if (webgl === null) {
    return <Hero3DFallback animate={false} />
  }

  if (!webgl || prefersReducedMotion) {
    return <Hero3DFallback animate={!prefersReducedMotion} />
  }

  return (
    <CanvasErrorBoundary fallback={<Hero3DFallback animate={false} />}>
      <div ref={wrapperRef} className="h-full w-full" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.4] : [1, 1.8]}
          camera={{ position: [0, 0.2, 6.4], fov: 42 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          frameloop={visible ? 'always' : 'never'}
          style={{ touchAction: 'pan-y' }}
        >
          <Suspense fallback={null}>
            <Scene pointer={pointer} isLow={isMobile} />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}

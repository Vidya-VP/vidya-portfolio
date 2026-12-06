import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useMediaQuery } from '../hooks/useMediaQuery'
import Hero3DFallback from './Hero3DFallback'

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function seededRandom(seed) {
  let state = seed % 2147483647
  if (state <= 0) state += 2147483646
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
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
/*  Scene pieces                                                       */
/* ------------------------------------------------------------------ */

function Core({ pointer, isLow }) {
  const group = useRef(null)
  const inner = useRef(null)
  const shell = useRef(null)
  const cage = useRef(null)
  const ringA = useRef(null)
  const ringB = useRef(null)
  const satellites = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)

    if (group.current) {
      group.current.rotation.y += dt * 0.16
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        pointer.current.y * 0.22 + Math.sin(t * 0.3) * 0.06,
        2.2,
        dt,
      )
      group.current.rotation.z = THREE.MathUtils.damp(
        group.current.rotation.z,
        -pointer.current.x * 0.14,
        2.2,
        dt,
      )
    }

    if (inner.current) {
      inner.current.rotation.y -= dt * 0.45
      inner.current.rotation.z += dt * 0.12
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.08
      shell.current.rotation.x += dt * 0.05
    }
    if (cage.current) {
      cage.current.rotation.y += dt * 0.1
      cage.current.rotation.z -= dt * 0.05
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.35
    if (ringB.current) ringB.current.rotation.z -= dt * 0.22
    if (satellites.current) satellites.current.rotation.y += dt * 0.5
  })

  return (
    <group ref={group} scale={isLow ? 0.92 : 1}>
      <Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.85}>
        {/* Distorted inner core */}
        <mesh ref={inner}>
          <icosahedronGeometry args={[1.02, isLow ? 1 : 2]} />
          <MeshDistortMaterial
            color="#0b2c36"
            emissive="#0891b2"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.18}
            distort={isLow ? 0.16 : 0.24}
            speed={1.4}
            flatShading
          />
        </mesh>

        {/* Glowing nucleus */}
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshBasicMaterial
            color="#a5f3fc"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Violet wireframe shell */}
        <mesh ref={shell} scale={1.28}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.34} />
        </mesh>

        {/* Faint outer cage */}
        <mesh ref={cage} scale={1.66}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.09} />
        </mesh>

        {/* Orbital rings */}
        <group rotation={[Math.PI / 2.4, 0.2, 0]}>
          <mesh ref={ringA}>
            <torusGeometry args={[1.66, 0.006, 8, 180]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
          </mesh>
        </group>
        <group rotation={[Math.PI / 1.7, -0.5, 0.4]}>
          <mesh ref={ringB}>
            <torusGeometry args={[1.9, 0.005, 8, 180]} />
            <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
          </mesh>
        </group>

        {/* Orbiting satellites */}
        <group ref={satellites} rotation={[0.3, 0, 0.15]}>
          <mesh position={[1.66, 0, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#67e8f9" />
          </mesh>
          <mesh position={[-1.66, 0, 0]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshBasicMaterial color="#c4b5fd" />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

function NeuralNetwork({ nodeCount }) {
  const group = useRef(null)

  const { nodes, edgePositions, colors } = useMemo(() => {
    const random = seededRandom(90210)
    const points = []
    const radius = 2.05

    for (let i = 0; i < nodeCount; i += 1) {
      const theta = Math.acos(2 * random() - 1)
      const phi = random() * Math.PI * 2
      const r = radius + random() * 0.55
      points.push([
        r * Math.sin(theta) * Math.cos(phi),
        r * Math.sin(theta) * Math.sin(phi) * 0.78,
        r * Math.cos(theta),
      ])
    }

    const edgeArray = []
    const maxDistance = 1.95
    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i]
        const b = points[j]
        const distance = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
        if (distance < maxDistance) {
          edgeArray.push(...a, ...b)
        }
      }
    }

    return {
      nodes: points,
      edgePositions: new Float32Array(edgeArray),
      colors: points.map((_, index) => (index % 3 === 0 ? '#06b6d4' : index % 3 === 1 ? '#8b5cf6' : '#67e8f9')),
    }
  }, [nodeCount])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    if (!group.current) return
    group.current.rotation.y += dt * 0.055
    group.current.rotation.x = Math.sin(t * 0.18) * 0.1

    group.current.children.forEach((child, index) => {
      if (child.isMesh) {
        const pulse = 1 + Math.sin(t * 1.7 + index * 0.8) * 0.22
        child.scale.setScalar(pulse)
      }
    })
  })

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <mesh key={`node-${index}`} position={position}>
          <sphereGeometry args={[index % 4 === 0 ? 0.042 : 0.03, 8, 8]} />
          <meshBasicMaterial color={colors[index]} transparent opacity={0.9} />
        </mesh>
      ))}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[edgePositions, 3]}
            count={edgePositions.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.16} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

function Particles({ count }) {
  const points = useRef(null)

  const positions = useMemo(() => {
    const random = seededRandom(4417)
    const array = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + random() * 3.4
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.7
      array[i * 3 + 2] = radius * Math.cos(phi) * 0.8
    }
    return array
  }, [count])

  useFrame((_, delta) => {
    if (!points.current) return
    const dt = Math.min(delta, 0.05)
    points.current.rotation.y += dt * 0.022
    points.current.rotation.x += dt * 0.006
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#67e8f9"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Rig({ pointer, isLow }) {
  const scrollTarget = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      scrollTarget.current = Math.min(
        window.scrollY / Math.max(window.innerHeight, 1),
        1.4,
      )
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scroll = scrollTarget.current
    const strength = isLow ? 0.55 : 1

    const targetX = pointer.current.x * 0.42 * strength
    const targetY = 0.15 + pointer.current.y * 0.28 * strength - scroll * 0.65
    const targetZ = 6.2 + scroll * 1.5 + (isLow ? 0.6 : 0)

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.1, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.1, dt)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 2.1, dt)
    state.camera.lookAt(0, 0.1 + scroll * 0.18, 0)
  })

  return null
}

function Scene({ pointer, isLow }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 5]} intensity={1.1} color="#e0f2fe" />
      <pointLight position={[4, 3, 4]} intensity={38} distance={14} color="#06b6d4" />
      <pointLight position={[-4, -3, -2]} intensity={26} distance={14} color="#8b5cf6" />

      <Core pointer={pointer} isLow={isLow} />
      <NeuralNetwork nodeCount={isLow ? 13 : 22} />
      <Particles count={isLow ? 320 : 1150} />
      {!isLow ? (
        <Sparkles count={55} scale={[7, 5, 5]} size={2.2} speed={0.25} opacity={0.45} color="#a5f3fc" />
      ) : null}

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
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const node = wrapperRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [webgl, prefersReducedMotion])

  useEffect(() => {
    if (isMobile) return undefined

    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [isMobile])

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
          camera={{ position: [0, 0.2, 6.2], fov: 45 }}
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

import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedShape({
  position,
  color,
  emissive,
  scale = 1,
  speed = 1,
  geometry,
}) {
  const mesh = useRef()

  useFrame((_, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.x += delta * 0.15 * speed
    mesh.current.rotation.y += delta * 0.2 * speed
  })

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={mesh} position={position} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

function Rig({ children }) {
  const group = useRef()
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return
    const lambda = 3
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.current.x * 0.35,
      lambda,
      delta,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.current.y * 0.25,
      lambda,
      delta,
    )
  })

  return <group ref={group}>{children}</group>
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: 'none' }}
      fallback={
        <div className="fixed inset-0 bg-linear-to-b from-indigo-950/40 via-black to-black" />
      }
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={150} color="#6366f1" />
        <pointLight position={[-10, -10, -10]} intensity={120} color="#a78bfa" />
        <pointLight position={[0, 10, 5]} intensity={80} color="#22d3ee" />

        <Stars
          radius={120}
          depth={60}
          count={4000}
          factor={4}
          saturation={0}
          fade
          speed={0.6}
        />

        <Rig>
          <AnimatedShape
            position={[-4, 2, -2]}
            color="#6366f1"
            emissive="#4338ca"
            scale={1.1}
            speed={0.9}
            geometry={<icosahedronGeometry args={[1, 1]} />}
          />
          <AnimatedShape
            position={[4.5, -1.5, -3]}
            color="#a78bfa"
            emissive="#6d28d9"
            scale={1.3}
            speed={0.7}
            geometry={<torusKnotGeometry args={[0.7, 0.24, 96, 24]} />}
          />
          <AnimatedShape
            position={[2.5, 3, -4]}
            color="#22d3ee"
            emissive="#0e7490"
            scale={0.9}
            speed={1.1}
            geometry={<octahedronGeometry args={[1, 0]} />}
          />
          <AnimatedShape
            position={[-5, -2.5, -5]}
            color="#818cf8"
            emissive="#4338ca"
            scale={1.2}
            speed={0.8}
            geometry={<dodecahedronGeometry args={[1, 0]} />}
          />

          <Sparkles
            count={60}
            scale={12}
            size={2}
            speed={0.4}
            color="#a78bfa"
            opacity={0.6}
          />
        </Rig>
      </Suspense>
    </Canvas>
  )
}



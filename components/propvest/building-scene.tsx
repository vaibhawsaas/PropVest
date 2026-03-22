'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Environment, MeshTransmissionMaterial, Edges } from '@react-three/drei'
import * as THREE from 'three'

function Building({ position, height, width, depth, delay = 0 }: { 
  position: [number, number, number]
  height: number
  width: number
  depth: number
  delay?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial 
        color="#2563eb"
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={0.85}
      />
      <Edges color="#60a5fa" threshold={15} />
    </mesh>
  )
}

function GlassBuilding({ position, height, width, depth }: { 
  position: [number, number, number]
  height: number
  width: number
  depth: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[width, height, depth]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.1}
          anisotropy={0.3}
          distortion={0.1}
          distortionScale={0.2}
          temporalDistortion={0.1}
          color="#10b981"
          attenuationColor="#ffffff"
          attenuationDistance={0.5}
        />
        <Edges color="#34d399" threshold={15} />
      </mesh>
    </Float>
  )
}

function FloatingCoin({ position, delay = 0 }: { position: [number, number, number], delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime + delay
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.2
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.3, 0.3, 0.08, 32]} />
      <meshStandardMaterial 
        color="#fbbf24"
        metalness={1}
        roughness={0.2}
        emissive="#fbbf24"
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

function Particles() {
  const count = 50
  const mesh = useRef<THREE.InstancedMesh>(null)
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 10
        ],
        speed: 0.01 + Math.random() * 0.02
      })
    }
    return temp
  }, [])

  useFrame((state) => {
    if (mesh.current) {
      particles.forEach((particle, i) => {
        const t = state.clock.elapsedTime * particle.speed
        const matrix = new THREE.Matrix4()
        matrix.setPosition(
          particle.position[0] + Math.sin(t) * 0.5,
          particle.position[1] + Math.cos(t * 2) * 0.3,
          particle.position[2]
        )
        mesh.current!.setMatrixAt(i, matrix)
      })
      mesh.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshBasicMaterial color="#60a5fa" transparent opacity={0.6} />
    </instancedMesh>
  )
}

function CityScene() {
  const groupRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2 + state.pointer.x * 0.1
      groupRef.current.rotation.x = state.pointer.y * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main tower */}
      <GlassBuilding position={[0, 1.5, 0]} height={4} width={1.2} depth={1.2} />
      
      {/* Secondary buildings */}
      <Building position={[-2, 1, 1]} height={2.5} width={0.8} depth={0.8} delay={0.5} />
      <Building position={[2, 0.8, 0.5]} height={2} width={0.7} depth={0.7} delay={1} />
      <Building position={[-1.5, 0.6, -1]} height={1.5} width={0.6} depth={0.6} delay={1.5} />
      <Building position={[1.5, 0.7, -0.8]} height={1.8} width={0.65} depth={0.65} delay={2} />
      <Building position={[0.5, 0.5, 1.5]} height={1.2} width={0.5} depth={0.5} delay={2.5} />
      
      {/* Floating coins */}
      <FloatingCoin position={[1, 3, 0.5]} delay={0} />
      <FloatingCoin position={[-1.5, 2.5, -0.5]} delay={1} />
      <FloatingCoin position={[0.5, 2, -1]} delay={2} />
      
      {/* Base platform */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4, 64]} />
        <meshStandardMaterial 
          color="#1e3a5f"
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>
      
      <Particles />
    </group>
  )
}

export function BuildingScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#10b981" />
        <pointLight position={[5, 2, 5]} intensity={0.5} color="#fbbf24" />
        
        <CityScene />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}

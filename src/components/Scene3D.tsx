import { useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Float, Text, Center } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'

// 3D Product Pod Component with ScrollTrigger Integration
const ProductPod = forwardRef<THREE.Group>((props, ref) => {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)

  useImperativeHandle(ref, () => groupRef.current!, [])

  useFrame((state) => {
    if (meshRef.current) {
      // Basic floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          {/* Main Pod Body */}
          <cylinderGeometry args={[0.8, 0.6, 2, 32]} />
          <meshPhysicalMaterial
            color="#f8f8f8"
            metalness={0.9}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0}
            reflectivity={0.9}
          />
        </mesh>
        
        {/* Top Cap */}
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.3, 32]} />
          <meshPhysicalMaterial
            color="#e0e0e0"
            metalness={0.8}
            roughness={0.2}
            clearcoat={0.8}
          />
        </mesh>
        
        {/* Bottom Ring */}
        <mesh position={[0, -1.2, 0]}>
          <torusGeometry args={[0.65, 0.05, 16, 100]} />
          <meshPhysicalMaterial
            color="#d0d0d0"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        
        {/* Capsule Inside */}
        <mesh position={[0, 0.2, 0]}>
          <capsuleGeometry args={[0.2, 0.8, 4, 8]} />
          <meshPhysicalMaterial
            color="#4ade80"
            metalness={0.1}
            roughness={0.3}
            transmission={0.3}
            opacity={0.8}
            transparent
          />
        </mesh>
      </Float>
      
      {/* 3D Text Labels */}
      <Text
        position={[2.5, 1, 1]}
        rotation={[0, -0.3, 0]}
        fontSize={0.3}
        color="white"
        anchorX="left"
        anchorY="middle"
        font="/fonts/inter-medium.woff"
      >
        smart dosing
      </Text>
      
      <Text
        position={[-2.5, 0, 1]}
        rotation={[0, 0.3, 0]}
        fontSize={0.3}
        color="white"
        anchorX="right"
        anchorY="middle"
        font="/fonts/inter-medium.woff"
      >
        plant-based
      </Text>
      
      <Text
        position={[2, -1, 1.5]}
        rotation={[0, -0.2, 0]}
        fontSize={0.25}
        color="#4ade80"
        anchorX="left"
        anchorY="middle"
        font="/fonts/inter-medium.woff"
      >
        precision wellness
      </Text>
    </group>
  )
})

// Floating Particles
function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 100

  useEffect(() => {
    if (pointsRef.current) {
      const positions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      }
      pointsRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    }
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.6} />
    </points>
  )
}

// Background Environment
function SceneBackground() {
  const { scene } = useThree()

  useEffect(() => {
    const loader = new THREE.CubeTextureLoader()
    scene.background = new THREE.Color('#0a0a0a')
  }, [scene])

  return null
}

// Main 3D Scene Component with ScrollTrigger Integration
const Scene3D = forwardRef<{ productPod: THREE.Group | null }>((props, ref) => {
  const productPodRef = useRef<THREE.Group>(null)

  useImperativeHandle(ref, () => ({
    productPod: productPodRef.current
  }), [])

  return (
    <div className="scene-container">
      <Canvas>
        <SceneBackground />
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        
        {/* Lighting Setup */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <spotLight position={[-10, -10, -5]} intensity={0.5} />
        <pointLight position={[0, 5, 0]} intensity={0.3} color="#4ade80" />
        
        {/* Environment */}
        <Environment preset="studio" />
        
        {/* 3D Objects */}
        <ProductPod ref={productPodRef} />
        <FloatingParticles />
        
        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  )
})

Scene3D.displayName = 'Scene3D'

export default Scene3D
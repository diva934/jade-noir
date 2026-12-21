import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { Studio } from './Studio'
import { Card, Chest, Chip, Die, Roulette, Shape } from './objects'

/**
 * Outil interne (render.html) : rend chaque objet seul sur fond transparent
 * pour produire les visuels statiques des sections (public/art/*.webp).
 * Les sections restent ainsi légères et s'affichent même sans WebGL.
 */
const SHOTS: Record<string, { cam: [number, number, number]; node: React.ReactNode }> = {
  roulette: {
    cam: [0, 5.4, 7.4],
    node: (
      <group rotation={[0.08, 0.4, 0]}>
        <Roulette spin={0} />
      </group>
    ),
  },
  chips: {
    cam: [0, 2.6, 7.6],
    node: (
      <group>
        {[0, 1, 2, 3, 4].map((i) => (
          <Chip key={i} tone="jade" position={[-0.9, -0.8 + i * 0.21, 0]} rotation-y={i * 0.7} />
        ))}
        {[0, 1, 2].map((i) => (
          <Chip key={'b' + i} tone="black" position={[1.15, -0.8 + i * 0.21, 0.2]} rotation-y={i * 1.3} />
        ))}
        <Chip tone="ivory" position={[0.3, 0.55, 1]} rotation={[1.15, 0.2, -0.35]} />
      </group>
    ),
  },
  cards: {
    cam: [0, 0.4, 6.8],
    node: (
      <group rotation-x={-0.15}>
        <Card rank="A" suit="♠" position={[-0.75, 0, -0.1]} rotation={[0, 0.15, 0.22]} />
        <Card rank="K" suit="♥" position={[0, 0.15, 0]} rotation={[0, -0.05, 0]} />
        <Card rank="Q" suit="♦" position={[0.75, 0, 0.1]} rotation={[0, -0.2, -0.22]} />
      </group>
    ),
  },
  dice: {
    cam: [0, 1.6, 6.2],
    node: (
      <group>
        <Die variant="glass" position={[-0.7, 0, 0]} rotation={[0.4, 0.6, 0.1]} />
        <Die variant="ivory" position={[0.75, -0.05, 0.3]} rotation={[0.9, -0.5, 0.3]} scale={0.9} />
      </group>
    ),
  },
  chest: {
    cam: [2.6, 2.4, 5.6],
    node: <Chest open={0.7} position-y={-0.3} />,
  },
  shapes: {
    cam: [0, 0.5, 7],
    node: (
      <group>
        <Shape kind="torus" metal="gold" position={[-0.9, 0.3, 0]} rotation={[0.9, 0.3, 0]} scale={0.75} />
        <Shape kind="octa" metal="chrome" position={[1.0, 0.5, -0.4]} rotation={[0.3, 0.5, 0]} scale={0.65} />
        <Shape kind="knot" metal="jade" position={[0.1, -0.8, 0.5]} scale={0.6} rotation={[0.4, 0.2, 0]} />
      </group>
    ),
  },
}

export function RenderStage() {
  const name = new URLSearchParams(location.search).get('obj') ?? 'roulette'
  const shot = SHOTS[name]
  return (
    <Canvas
      style={{ position: 'fixed', inset: 0 }}
      dpr={2}
      camera={{ position: shot.cam, fov: 30 }}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      onCreated={({ gl, camera }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
        camera.lookAt(0, 0, 0)
      }}
    >
      <Studio res={512} />
      {shot.node}
      <ContactShadows position={[0, -1.1, 0]} opacity={0.7} scale={8} blur={2.4} far={3} resolution={512} color="#000" />
    </Canvas>
  )
}

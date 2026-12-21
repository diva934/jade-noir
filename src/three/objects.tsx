import { useMemo, useRef, type ComponentProps } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { M } from './materials'
import { cardBack, cardFace, chipEdge, chipFace, wheelFace, type ChipTone } from './textures'

type G = ComponentProps<'group'>

/* ───────────────────────── Jeton ───────────────────────── */
export function Chip({ tone = 'jade', ...props }: G & { tone?: ChipTone }) {
  const mats = useMemo(() => {
    const face = new THREE.MeshPhysicalMaterial({ map: chipFace(tone), roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.15 })
    const edge = new THREE.MeshPhysicalMaterial({ map: chipEdge(tone), roughness: 0.4, clearcoat: 0.6 })
    return [edge, face, face]
  }, [tone])
  return (
    <group {...props}>
      <mesh material={mats} castShadow>
        <cylinderGeometry args={[1, 1, 0.2, 64, 1]} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} material={M.gold}>
        <torusGeometry args={[1, 0.018, 8, 96]} />
      </mesh>
    </group>
  )
}

/* ───────────────────────── Carte ───────────────────────── */
export function Card({ rank = 'A', suit = '♠', ...props }: G & { rank?: string; suit?: '♠' | '♥' | '♦' | '♣' }) {
  const front = useMemo(() => new THREE.MeshPhysicalMaterial({ map: cardFace(rank, suit), roughness: 0.35, clearcoat: 0.5 }), [rank, suit])
  const back = useMemo(() => new THREE.MeshPhysicalMaterial({ map: cardBack(), roughness: 0.3, clearcoat: 0.7, metalness: 0.1 }), [])
  return (
    <group {...props}>
      <RoundedBox args={[1.4, 1.96, 0.02]} radius={0.009} smoothness={2}>
        <meshPhysicalMaterial color="#e9e3d6" roughness={0.4} />
      </RoundedBox>
      <mesh position-z={0.0111} material={front}>
        <planeGeometry args={[1.36, 1.92]} />
      </mesh>
      <mesh position-z={-0.0111} rotation-y={Math.PI} material={back}>
        <planeGeometry args={[1.36, 1.92]} />
      </mesh>
    </group>
  )
}

/* ───────────────────────── Dé ───────────────────────── */
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
}
const FACES: { n: number; rot: [number, number, number] }[] = [
  { n: 1, rot: [0, 0, 0] },
  { n: 6, rot: [0, Math.PI, 0] },
  { n: 2, rot: [0, Math.PI / 2, 0] },
  { n: 5, rot: [0, -Math.PI / 2, 0] },
  { n: 3, rot: [-Math.PI / 2, 0, 0] },
  { n: 4, rot: [Math.PI / 2, 0, 0] },
]
export function Die({ variant = 'ivory', ...props }: G & { variant?: 'ivory' | 'jade' | 'glass' }) {
  const body = variant === 'ivory' ? M.ivory : variant === 'jade' ? M.jadeStone : M.jadeGlass
  const pip = variant === 'ivory' ? M.pip : M.pipGold
  return (
    <group {...props}>
      <RoundedBox args={[1, 1, 1]} radius={0.16} smoothness={5} material={body} castShadow />
      {FACES.map((f) => (
        <group key={f.n} rotation={f.rot}>
          {PIPS[f.n].map(([x, y], i) => (
            <mesh key={i} position={[x * 0.26, y * 0.26, 0.498]} material={pip} scale={[1, 1, 0.35]}>
              <sphereGeometry args={[0.085, 16, 12]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/* ───────────────────────── Roulette ───────────────────────── */
export function Roulette({ spin = 0.35, ...props }: G & { spin?: number }) {
  const head = useRef<THREE.Group>(null!)
  const ball = useRef<THREE.Group>(null!)
  const bowl = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.32),
      new THREE.Vector2(1.6, -0.32),
      new THREE.Vector2(1.95, -0.18),
      new THREE.Vector2(2.08, 0.02),
      new THREE.Vector2(2.1, 0.16),
      new THREE.Vector2(2.02, 0.2),
      new THREE.Vector2(1.78, 0.12),
      new THREE.Vector2(1.62, 0.04),
    ]
    return new THREE.LatheGeometry(pts, 96)
  }, [])
  const face = useMemo(() => new THREE.MeshPhysicalMaterial({ map: wheelFace(), roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, metalness: 0.15 }), [])

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05)
    head.current.rotation.y += d * spin
    ball.current.rotation.y -= d * spin * 2.3
  })

  return (
    <group {...props}>
      {/* cuve laquée */}
      <mesh geometry={bowl} material={M.lacquer} castShadow receiveShadow />
      <mesh position-y={0.17} rotation-x={Math.PI / 2} material={M.gold}>
        <torusGeometry args={[2.06, 0.035, 12, 128]} />
      </mesh>
      <mesh position-y={0.05} rotation-x={Math.PI / 2} material={M.goldBrushed}>
        <torusGeometry args={[1.66, 0.02, 8, 128]} />
      </mesh>
      {/* déflecteurs */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[Math.cos((i / 8) * Math.PI * 2) * 1.82, 0.08, Math.sin((i / 8) * Math.PI * 2) * 1.82]} material={M.gold} rotation-y={(-i / 8) * Math.PI * 2}>
          <octahedronGeometry args={[0.05, 0]} />
        </mesh>
      ))}

      {/* tête tournante */}
      <group ref={head}>
        <mesh position-y={0.0} rotation-x={-Math.PI / 2} material={face} receiveShadow>
          <circleGeometry args={[1.6, 96]} />
        </mesh>
        {/* frettes */}
        {Array.from({ length: 37 }, (_, i) => {
          const a = (i / 37) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 1.38, 0.035, -Math.sin(a) * 1.38]} rotation-y={a} material={M.gold}>
              <boxGeometry args={[0.42, 0.07, 0.014]} />
            </mesh>
          )
        })}
        <mesh position-y={0.04} rotation-x={Math.PI / 2} material={M.gold}>
          <torusGeometry args={[1.16, 0.022, 8, 96]} />
        </mesh>
        {/* tourelle */}
        <mesh position-y={0.12} material={M.gold}>
          <cylinderGeometry args={[0.16, 0.32, 0.24, 32]} />
        </mesh>
        <mesh position-y={0.38} material={M.gold}>
          <cylinderGeometry args={[0.05, 0.09, 0.36, 24]} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation-y={(i * Math.PI) / 2} position-y={0.44}>
            <mesh position-x={0.28} rotation-z={Math.PI / 2} material={M.gold}>
              <cylinderGeometry args={[0.022, 0.022, 0.5, 12]} />
            </mesh>
            <mesh position-x={0.55} material={M.gold}>
              <sphereGeometry args={[0.055, 20, 16]} />
            </mesh>
          </group>
        ))}
        <mesh position-y={0.62} material={M.jadeStone}>
          <sphereGeometry args={[0.07, 24, 16]} />
        </mesh>
      </group>

      {/* bille */}
      <group ref={ball}>
        <mesh position={[1.72, 0.11, 0]} material={M.ivory}>
          <sphereGeometry args={[0.07, 24, 16]} />
        </mesh>
      </group>
    </group>
  )
}

/* ───────────────────────── Coffre ───────────────────────── */
export function Chest({ open = 0.55, ...props }: G & { open?: number }) {
  const lidGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.62, 0.62, 1.9, 48, 1, false, 0, Math.PI)
    g.rotateZ(Math.PI / 2)
    return g
  }, [])
  return (
    <group {...props}>
      <RoundedBox args={[1.9, 0.95, 1.24]} radius={0.06} smoothness={3} material={M.leather} castShadow />
      {/* bandes dorées */}
      {[-0.62, 0.62].map((x) => (
        <RoundedBox key={x} args={[0.12, 0.97, 1.27]} radius={0.02} smoothness={2} position-x={x} material={M.gold} />
      ))}
      <RoundedBox args={[1.94, 0.08, 1.28]} radius={0.02} smoothness={2} position-y={0.44} material={M.gold} />
      {/* serrure */}
      <RoundedBox args={[0.28, 0.34, 0.06]} radius={0.03} smoothness={2} position={[0, 0.24, 0.64]} material={M.gold} />
      <mesh position={[0, 0.22, 0.675]} material={M.lacquer}>
        <cylinderGeometry args={[0.035, 0.035, 0.02, 16]} />
      </mesh>
      {/* lumière intérieure */}
      <mesh position-y={0.4} rotation-x={-Math.PI / 2} material={M.glow}>
        <planeGeometry args={[1.7, 1.06]} />
      </mesh>
      <pointLight position={[0, 0.9, 0]} color="#FF6EC4" intensity={open * 6} distance={3} />
      {/* couvercle pivotant sur l'arrière */}
      <group position={[0, 0.475, -0.62]} rotation-x={-open}>
        <group position={[0, 0, 0.62]}>
          <mesh geometry={lidGeo} material={M.leather} />
          {[-0.62, 0.62].map((x) => (
            <mesh key={x} position-x={x} rotation-y={Math.PI / 2} material={M.gold}>
              <torusGeometry args={[0.63, 0.06, 12, 48, Math.PI]} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.63]} rotation-z={Math.PI / 2} material={M.gold}>
            <cylinderGeometry args={[0.04, 0.04, 1.9, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

/* ───────────────────────── Formes métalliques ───────────────────────── */
export function Shape({ kind, metal = 'gold', ...props }: G & { kind: 'torus' | 'octa' | 'ring' | 'sphere' | 'knot'; metal?: 'gold' | 'chrome' | 'jade' }) {
  const mat = metal === 'gold' ? M.gold : metal === 'chrome' ? M.chrome : M.jadeStone
  return (
    <group {...props}>
      <mesh material={mat} castShadow>
        {kind === 'torus' && <torusGeometry args={[1, 0.32, 32, 96]} />}
        {kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
        {kind === 'ring' && <torusGeometry args={[1, 0.06, 16, 128]} />}
        {kind === 'sphere' && <sphereGeometry args={[1, 48, 32]} />}
        {kind === 'knot' && <torusKnotGeometry args={[0.7, 0.22, 160, 24, 2, 3]} />}
      </mesh>
    </group>
  )
}

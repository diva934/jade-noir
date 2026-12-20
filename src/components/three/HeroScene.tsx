import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { Phone } from './Phone'

const PHONE_H = 3.12
import { pointer } from '../../hooks/pointer'
import { heroScroll } from './scrollState'


type Props = {
  quality: 'high' | 'low'
  reducedMotion: boolean
  active: boolean
}

const chrome = new THREE.MeshPhysicalMaterial({
  color: '#e6e6ea',
  metalness: 1,
  roughness: 0.12,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
})
const graphite = new THREE.MeshPhysicalMaterial({
  color: '#2a2a2e',
  metalness: 0.9,
  roughness: 0.35,
  clearcoat: 1,
})

function PhoneRig({ reducedMotion }: { reducedMotion: boolean }) {
  const outer = useRef<THREE.Group>(null!)
  const inner = useRef<THREE.Group>(null!)
  const spin = useRef(0)
  const { viewport, size } = useThree()
  const compact = size.width < 768

  // Placement responsive : à droite sur desktop, centré & plus haut sur mobile
  const base = useMemo(() => {
    if (compact) {
      // Téléphone dans la moitié haute, le texte occupe la moitié basse
      const s = Math.min(0.62, viewport.height * 0.11, viewport.width / 3.2)
      return { x: 0.15, y: viewport.height / 2 - 0.45 - (PHONE_H * s) / 2, s }
    }
    return { x: Math.min(viewport.width * 0.22, 2.4), y: 0, s: Math.min(1, viewport.height / 5.2) }
  }, [compact, viewport.width, viewport.height])

  // Apparition au chargement
  useLayoutEffect(() => {
    if (reducedMotion) {
      inner.current.rotation.set(-0.08, -0.45, 0.04)
      return
    }
    const g = inner.current
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(g.position, { y: -3.2, z: -2 }, { y: 0, z: 0, duration: 2.4 }, 0.15)
      .fromTo(g.rotation, { x: 0.9, y: -Math.PI * 1.4, z: -0.3 }, { x: -0.08, y: 0, z: 0.04, duration: 2.8 }, 0.15)
      .fromTo(g.scale, { x: 0.6, y: 0.6, z: 0.6 }, { x: 1, y: 1, z: 1, duration: 2.2 }, 0.15)
    return () => {
      tl.kill()
    }
  }, [reducedMotion])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const p = heroScroll.progress
    const o = outer.current
    const d = Math.min(dt, 0.05)

    if (!reducedMotion) spin.current += d * 0.32
    const k = 1 - Math.pow(0.0015, d) // lissage indépendant du framerate

    const targetRotY = (reducedMotion ? -0.45 : Math.sin(spin.current) * 0.55) + pointer.x * 0.35 + p * 1.6
    const targetRotX = -pointer.y * 0.18 + p * 0.35
    o.rotation.y = THREE.MathUtils.lerp(o.rotation.y, targetRotY, k)
    o.rotation.x = THREE.MathUtils.lerp(o.rotation.x, targetRotX, k)

    const float = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.09
    o.position.x = THREE.MathUtils.lerp(o.position.x, base.x + pointer.x * 0.12, k)
    o.position.y = THREE.MathUtils.lerp(o.position.y, base.y + float + p * 1.4 + pointer.y * 0.08, k)
    o.position.z = THREE.MathUtils.lerp(o.position.z, -p * 1.5, k)
    const s = base.s * (1 - p * 0.15)
    o.scale.setScalar(THREE.MathUtils.lerp(o.scale.x || s, s, k))
  })

  return (
    <group ref={outer}>
      <group ref={inner}>
        <Phone quality={compact ? 'low' : 'high'} />
      </group>
    </group>
  )
}

/** Objets chromés flottants autour du téléphone. */
function Floaters({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null!)
  const compact = useThree((st) => st.size.width < 768)
  type Item = { kind: string; pos: [number, number, number]; s: number; mat: THREE.Material }
  const items = useMemo(
    () =>
      ([
        { kind: 'torus', pos: [3.9, 1.5, -1.6], s: 0.36, mat: chrome },
        { kind: 'ico', pos: [3.4, -1.5, -1.2], s: 0.34, mat: chrome },
        { kind: 'sphere', pos: [0.6, 1.8, -1.4], s: 0.14, mat: chrome },
        { kind: 'ring', pos: [1.0, -2.0, -0.8], s: 0.42, mat: graphite },
        { kind: 'torus', pos: [-4.6, 2.3, -4.2], s: 0.5, mat: graphite },
        { kind: 'sphere', pos: [-5.2, -2.2, -4.5], s: 0.32, mat: chrome },
        { kind: 'capsule', pos: [5.4, 0.2, -3.4], s: 0.22, mat: graphite },
        { kind: 'sphere', pos: [-1.2, -2.6, -3.6], s: 0.1, mat: chrome },
      ] satisfies Item[]).slice(0, count),
    [count],
  )

  useFrame(() => {
    const p = heroScroll.progress
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, p * 2.6, 0.08)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.08, 0.05)
  })

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <Float
          key={i}
          speed={reducedMotion ? 0 : 1 + (i % 3) * 0.4}
          rotationIntensity={reducedMotion ? 0 : 1.2}
          floatIntensity={reducedMotion ? 0 : 1.4}
          floatingRange={[-0.15, 0.15]}
        >
          <mesh position={compact ? [it.pos[0] * 0.38, it.pos[1] * 1.1 + 0.6, it.pos[2]] : it.pos} scale={it.s} material={it.mat} rotation={[i, i * 0.6, 0]}>
            {it.kind === 'torus' && <torusGeometry args={[1, 0.36, 32, 72]} />}
            {it.kind === 'ico' && <icosahedronGeometry args={[1, 0]} />}
            {it.kind === 'sphere' && <sphereGeometry args={[1, 48, 48]} />}
            {it.kind === 'ring' && <torusGeometry args={[1, 0.08, 16, 96]} />}
            {it.kind === 'capsule' && <capsuleGeometry args={[0.6, 1.4, 8, 24]} />}
          </mesh>
        </Float>
      ))}
    </group>
  )
}

/** Particules lumineuses (une seule draw call). */
function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Points>(null!)
  const { geometry, material } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const scale = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = -Math.random() * 8 + 1.5
      scale[i] = Math.random()
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scale, 1))
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPx: { value: Math.min(window.devicePixelRatio, 2) } },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uPx;
        attribute float aScale; varying float vA;
        void main(){
          vec3 p = position;
          p.y += sin(uTime * 0.25 + aScale * 12.0) * 0.25;
          p.x += cos(uTime * 0.18 + aScale * 8.0) * 0.18;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (6.0 + aScale * 18.0) * uPx / -mv.z;
          vA = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * 0.8 + aScale * 30.0));
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vec3(0.92, 0.93, 0.97), a * a * vA * 0.9);
        }`,
    })
    return { geometry: geo, material: mat }
  }, [count])

  useFrame((state) => {
    if (!reducedMotion) material.uniforms.uTime.value = state.clock.elapsedTime
    ref.current.position.y = heroScroll.progress * 1.2
  })

  return <points ref={ref} geometry={geometry} material={material} />
}

/** Environnement studio procédural : aucun HDR téléchargé. */
function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#050505']} />
      <Lightformer form="rect" intensity={4} position={[0, 5, -2]} scale={[10, 1.4, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={2.4} position={[-5, 1, -1]} scale={[1.2, 8, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={2.4} position={[5, 1, -1]} scale={[1.2, 8, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="ring" intensity={1.6} position={[2, 2, 4]} scale={2.4} />
      <Lightformer form="rect" intensity={0.8} position={[0, -4, 2]} scale={[10, 2, 1]} rotation-x={-Math.PI / 2} />
    </Environment>
  )
}

export default function HeroScene({ quality, reducedMotion, active }: Props) {
  const high = quality === 'high'
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={high ? [1, 1.75] : [1, 1.35]}
      frameloop={active ? (reducedMotion ? 'demand' : 'always') : 'never'}
      camera={{ position: [0, 0, 7], fov: 35, near: 0.1, far: 40 }}
      gl={{ antialias: high, alpha: true, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
      aria-hidden
    >
      <fog attach="fog" args={['#080808', 7, 16]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -2, 3]} intensity={6} color="#dfe3ff" distance={12} />
      <Studio />
      <PhoneRig reducedMotion={reducedMotion} />
      <Floaters count={high ? 8 : 4} reducedMotion={reducedMotion} />
      <Particles count={high ? 520 : 160} reducedMotion={reducedMotion} />
      {high && (
        <ContactShadows position={[0, -2.35, 0]} opacity={0.55} scale={10} blur={2.6} far={4} resolution={256} color="#000" />
      )}
    </Canvas>
  )
}

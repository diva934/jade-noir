import { useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { Studio } from './Studio'
import { Card, Chest, Chip, Die, Roulette, Shape } from './objects'
import { pointer, scrollState } from './shared'

type Props = { quality: 'high' | 'low'; reducedMotion: boolean; active: boolean; onReady?: () => void }

const ZERO: [number, number, number] = [0, 0, 0]
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

/**
 * Objet suspendu : entrée par le haut, flottement, rotation lente,
 * parallaxe souris proportionnelle à la profondeur, montée au scroll.
 */
function Floater({
  children,
  pos,
  rot = ZERO,
  spin = [0.1, 0.2, 0],
  i,
  rm,
  compact,
}: {
  children: ReactNode
  pos: THREE.Vector3
  rot?: [number, number, number]
  spin?: [number, number, number]
  i: number
  rm: boolean
  compact: boolean
}) {
  const outer = useRef<THREE.Group>(null!)
  const inner = useRef<THREE.Group>(null!)
  const base = useMemo(() => (compact ? v(pos.x * 0.48, pos.y * 0.85 - 0.25, pos.z) : pos), [pos, compact])
  const depth = THREE.MathUtils.clamp((pos.z + 7) / 10, 0.15, 1.1) // plus proche = plus de parallaxe
  const phase = i * 1.37

  useLayoutEffect(() => {
    inner.current.rotation.set(...rot)
    if (rm) return
    const o = outer.current
    const tw = gsap.timeline({ delay: 0.75 + i * 0.07 })
    tw.from(o.position, { y: base.y + 9, duration: 2.4, ease: 'expo.out' }, 0)
      .from(inner.current.rotation, { x: rot[0] + 4, y: rot[1] - 3, duration: 2.8, ease: 'expo.out' }, 0)
      .from(o.scale, { x: 0.2, y: 0.2, z: 0.2, duration: 1.6, ease: 'expo.out' }, 0)
    return () => {
      tw.kill()
    }
  }, [rm, i, base, rot])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const d = Math.min(dt, 0.05)
    const p = scrollState.hero
    if (!rm) {
      inner.current.rotation.x += spin[0] * d
      inner.current.rotation.y += spin[1] * d
      inner.current.rotation.z += spin[2] * d
    }
    const k = 1 - Math.pow(0.002, d)
    const o = outer.current
    if (gsap.isTweening(o.position)) return
    const bob = rm ? 0 : Math.sin(t * 0.7 + phase) * 0.18
    o.position.x = THREE.MathUtils.lerp(o.position.x, base.x + pointer.x * 0.55 * depth, k)
    o.position.y = THREE.MathUtils.lerp(o.position.y, base.y + bob + pointer.y * 0.35 * depth + p * (2 + depth * 3), k)
    o.position.z = base.z
  })

  return (
    <group ref={outer} position={base}>
      <group ref={inner}>{children}</group>
    </group>
  )
}

function Centerpiece({ rm, compact }: { rm: boolean; compact: boolean }) {
  const g = useRef<THREE.Group>(null!)
  const halo = useRef<THREE.Group>(null!)
  const { viewport } = useThree()
  const s = compact ? Math.min(0.6, viewport.width / 5.4) : Math.min(1.0, viewport.width / 12.5)
  const y = compact ? 1.95 : 1.72

  useLayoutEffect(() => {
    if (rm) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from(g.current.position, { y: -5, duration: 2.8 }, 0.2)
      .from(g.current.rotation, { x: 1.4, y: -2.4, duration: 3.2 }, 0.2)
      .from(g.current.scale, { x: 0.4, y: 0.4, z: 0.4, duration: 2.6 }, 0.2)
      .from(halo.current.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 3 }, 0.6)
    return () => {
      tl.kill()
    }
  }, [rm])

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05)
    const k = 1 - Math.pow(0.003, d)
    const p = scrollState.hero
    halo.current.rotation.z += rm ? 0 : d * 0.12
    halo.current.rotation.x = 1.25 + Math.sin(state.clock.elapsedTime * 0.3) * 0.06
    if (gsap.isTweening(g.current.rotation)) return
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, 0.62 - pointer.y * 0.12 + p * 0.5, k)
    g.current.rotation.z = THREE.MathUtils.lerp(g.current.rotation.z, -pointer.x * 0.1, k)
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, y + p * 2.2, k)
  })

  return (
    <>
      <group ref={g} position={[0, y, 0]} scale={s} rotation={[0.62, 0, 0]}>
        <Roulette spin={rm ? 0 : 0.42} />
      </group>
      <group ref={halo} position={[0, y, -1.2]} scale={s * 2.6} rotation={[1.25, 0, 0]}>
        <Shape kind="ring" metal="gold" />
      </group>
    </>
  )
}

/** Particules bokeh émeraude & champagne (un seul draw call). */
function Bokeh({ count, rm }: { count: number; rm: boolean }) {
  const ref = useRef<THREE.Points>(null!)
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uT: { value: 0 }, uPx: { value: Math.min(window.devicePixelRatio, 2) } },
        vertexShader: /* glsl */ `
          uniform float uT; uniform float uPx;
          attribute float aS; attribute vec3 aC; varying vec3 vC; varying float vA; varying float vSoft;
          void main(){
            vec3 p = position;
            p.y += mod(uT * (0.05 + aS * 0.12) + aS * 20.0, 12.0) - 6.0;
            p.x += sin(uT * 0.2 + aS * 9.0) * 0.3;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            float big = step(0.92, aS);
            gl_PointSize = (mix(3.0 + aS * 10.0, 90.0 + aS * 60.0, big)) * uPx / -mv.z;
            vSoft = big;
            vC = aC;
            vA = mix(0.9, 0.12, big) * (0.55 + 0.45 * sin(uT * 0.9 + aS * 40.0));
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vC; varying float vA; varying float vSoft;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            float a = mix(smoothstep(0.5, 0.0, d), smoothstep(0.5, 0.35, d) * 0.6 + smoothstep(0.5, 0.0, d) * 0.4, vSoft);
            gl_FragColor = vec4(vC, a * vA);
          }`,
      }),
    [],
  )
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const s = new Float32Array(count)
    const c = new Float32Array(count * 3)
    const jade = new THREE.Color('#38f0aa')
    const gold = new THREE.Color('#e9cf95')
    // pseudo-aléatoire déterministe
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < count; i++) {
      pos.set([(rnd() - 0.5) * 22, (rnd() - 0.5) * 12, -rnd() * 12 + 3], i * 3)
      s[i] = rnd()
      const col = rnd() > 0.35 ? jade : gold
      c.set([col.r, col.g, col.b], i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aS', new THREE.BufferAttribute(s, 1))
    g.setAttribute('aC', new THREE.BufferAttribute(c, 3))
    return g
  }, [count])

  useFrame((state) => {
    if (!rm) mat.uniforms.uT.value = state.clock.elapsedTime
    ref.current.position.y = scrollState.hero * 2
  })
  return <points ref={ref} geometry={geo} material={mat} />
}

function CameraRig({ rm }: { rm: boolean }) {
  const { camera } = useThree()
  useLayoutEffect(() => {
    camera.position.set(0, 0.4, 11)
    if (rm) return
    const tw = gsap.from(camera.position, { z: 17, y: 2.4, duration: 3.2, ease: 'expo.out', delay: 0.1 })
    return () => {
      tw.kill()
    }
  }, [camera, rm])
  useFrame(() => camera.lookAt(0, 0.4 - scrollState.hero * 0.6, 0))
  return null
}

function Scene({ quality, reducedMotion: rm, onReady }: Omit<Props, 'active'>) {
  const compact = useThree((s) => s.size.width < 768)
  const high = quality === 'high'
  const ready = useRef(onReady)
  useLayoutEffect(() => {
    ready.current?.()
  }, [])

  type Item = { node: ReactNode; pos: THREE.Vector3; rot?: [number, number, number]; spin?: [number, number, number]; m?: boolean }
  const items = useMemo<Item[]>(() => [
    { node: <Chip tone="jade" scale={0.55} />, pos: v(-3.9, 1.7, 1.2), rot: [1.1, 0, 0.4], spin: [0.25, 0.1, 0], m: true },
    { node: <Chip tone="black" scale={0.5} />, pos: v(4.1, 2.0, 0.4), rot: [0.6, 0, -0.5], spin: [0.15, 0.2, 0], m: true },
    { node: <Chip tone="ivory" scale={0.62} />, pos: v(-2.6, -2.1, 2.8), rot: [1.4, 0.2, 0.2], spin: [0.12, 0.25, 0], m: true },
    { node: <Die variant="glass" scale={0.62} />, pos: v(3.1, -2.0, 2.4), rot: [0.5, 0.7, 0], spin: [0.2, 0.3, 0.05], m: true },
    { node: <Card rank="A" suit="♠" scale={0.9} />, pos: v(-5, -0.3, 0), rot: [0.2, 0.6, 0.35], spin: [0.02, 0.22, 0] },
    { node: <Card rank="K" suit="♦" scale={0.85} />, pos: v(5.4, 0.6, -1.2), rot: [-0.1, -0.7, -0.3], spin: [0.03, -0.18, 0] },
    { node: <Die variant="ivory" scale={0.5} />, pos: v(-3.6, -0.7, 2.2), rot: [0.3, 0.4, 0.2], spin: [0.25, 0.15, 0.1], m: true },
    { node: <Chip tone="jade" scale={0.5} />, pos: v(4.8, -1.4, -1.8), rot: [1.2, 0, 0.8], spin: [0.2, 0.05, 0] },
    { node: <Chest scale={0.7} />, pos: v(-6.6, -2.5, -4.2), rot: [0.25, 0.7, 0], spin: [0, 0.06, 0] },
    { node: <Shape kind="torus" metal="gold" scale={0.55} />, pos: v(7.2, 3.1, -5), spin: [0.2, 0.3, 0] },
    { node: <Shape kind="octa" metal="chrome" scale={0.6} />, pos: v(-7.4, 3.3, -6), spin: [0.3, 0.2, 0] },
    { node: <Shape kind="knot" metal="jade" scale={0.7} />, pos: v(7.6, -3.1, -6), spin: [0.15, 0.25, 0] },
    { node: <Chip tone="black" scale={0.45} />, pos: v(-5.6, 1.0, -3.4), rot: [0.8, 0, 0], spin: [0.18, 0.1, 0] },
    { node: <Die variant="jade" scale={0.42} />, pos: v(2.8, -2.9, -2.6), spin: [0.3, 0.2, 0] },
  ], [])
  const list = compact ? items.filter((x) => x.m) : high ? items : items.slice(0, 10)

  return (
    <>
      <CameraRig rm={rm} />
      <fog attach="fog" args={['#030504', 9, 22]} />
      <Studio res={high ? 256 : 128} />
      <Centerpiece rm={rm} compact={compact} />
      {list.map((it, i) => (
        <Floater key={i} i={i} pos={it.pos} rot={it.rot} spin={it.spin} rm={rm} compact={compact}>
          {it.node}
        </Floater>
      ))}
      <Bokeh count={high ? 420 : 140} rm={rm} />
      {high && <ContactShadows position={[0, -2.9, 0]} opacity={0.6} scale={16} blur={2.8} far={5} resolution={256} color="#000" />}
    </>
  )
}

export default function HeroScene({ quality, reducedMotion, active, onReady }: Props) {
  const high = quality === 'high'
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={high ? [1, 1.75] : [1, 1.5]}
      frameloop={active ? (reducedMotion ? 'demand' : 'always') : 'never'}
      camera={{ position: [0, 0.4, 11], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: high, alpha: true, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
      aria-hidden
    >
      <Scene quality={quality} reducedMotion={reducedMotion} onReady={onReady} />
    </Canvas>
  )
}

import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

/** Dimensions du téléphone (unités de scène). */
const PHONE = { w: 1.5, h: 3.12, d: 0.17, r: 0.24 }

/**
 * Écran généré en canvas : interface abstraite, sans aucune marque,
 * icône ou élément d'interface d'un fabricant réel.
 */
function useScreenTexture() {
  return useMemo(() => {
    const W = 600
    const H = 1248
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const g = c.getContext('2d')!

    // Fond profond
    const bg = g.createLinearGradient(0, 0, 0, H)
    bg.addColorStop(0, '#141416')
    bg.addColorStop(0.55, '#060607')
    bg.addColorStop(1, '#0c0c0e')
    g.fillStyle = bg
    g.fillRect(0, 0, W, H)

    // Halos argentés
    const halo = (x: number, y: number, r: number, a: number) => {
      const rg = g.createRadialGradient(x, y, 0, x, y, r)
      rg.addColorStop(0, `rgba(235,235,240,${a})`)
      rg.addColorStop(1, 'rgba(235,235,240,0)')
      g.fillStyle = rg
      g.fillRect(0, 0, W, H)
    }
    halo(W * 0.5, H * 0.42, W * 0.75, 0.22)
    halo(W * 0.15, H * 0.9, W * 0.5, 0.08)

    // Anneaux concentriques
    g.lineWidth = 1.4
    for (let i = 1; i <= 7; i++) {
      g.strokeStyle = `rgba(255,255,255,${0.2 - i * 0.022})`
      g.beginPath()
      g.arc(W / 2, H * 0.42, 40 * i + i * i * 6, 0, Math.PI * 2)
      g.stroke()
    }

    // Sphère centrale
    const orb = g.createRadialGradient(W * 0.44, H * 0.39, 6, W * 0.5, H * 0.42, 92)
    orb.addColorStop(0, '#ffffff')
    orb.addColorStop(0.35, '#c9c9cf')
    orb.addColorStop(0.8, '#3a3a3e')
    orb.addColorStop(1, '#0e0e10')
    g.fillStyle = orb
    g.beginPath()
    g.arc(W / 2, H * 0.42, 92, 0, Math.PI * 2)
    g.fill()

    // Typo
    g.fillStyle = 'rgba(255,255,255,0.92)'
    g.textAlign = 'center'
    g.font = '600 46px "Inter Tight Variable", system-ui, sans-serif'
    g.fillText('N O C T A', W / 2, H * 0.68)
    g.fillStyle = 'rgba(255,255,255,0.45)'
    g.font = '400 22px "Inter Tight Variable", system-ui, sans-serif'
    g.fillText('IMMERSIVE  ·  EXPERIENCE', W / 2, H * 0.715)

    // Barre de statut générique
    g.fillStyle = 'rgba(255,255,255,0.75)'
    g.font = '600 24px "Inter Tight Variable", system-ui, sans-serif'
    g.textAlign = 'left'
    g.fillText('21:08', 52, 70)
    g.fillRect(W - 100, 52, 44, 20)
    g.fillStyle = 'rgba(255,255,255,0.25)'
    g.fillRect(W - 56, 57, 4, 10)

    // Cartes glass
    const card = (y: number, w: number) => {
      g.fillStyle = 'rgba(255,255,255,0.06)'
      g.strokeStyle = 'rgba(255,255,255,0.12)'
      g.lineWidth = 1.5
      g.beginPath()
      g.roundRect(48, y, W - 96, 92, 26)
      g.fill()
      g.stroke()
      g.fillStyle = 'rgba(255,255,255,0.7)'
      g.beginPath()
      g.roundRect(84, y + 30, w, 12, 6)
      g.fill()
      g.fillStyle = 'rgba(255,255,255,0.25)'
      g.beginPath()
      g.roundRect(84, y + 54, w * 0.6, 10, 5)
      g.fill()
    }
    card(H * 0.77, 240)
    card(H * 0.77 + 112, 180)

    // Barre d'accueil
    g.fillStyle = 'rgba(255,255,255,0.6)'
    g.beginPath()
    g.roundRect(W / 2 - 70, H - 30, 140, 8, 4)
    g.fill()

    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])
}

/** Forme arrondie pour l'écran (coins arrondis). */
function useRoundedPlane(w: number, h: number, r: number) {
  return useMemo(() => {
    const s = new THREE.Shape()
    const x = -w / 2
    const y = -h / 2
    s.moveTo(x + r, y)
    s.lineTo(x + w - r, y)
    s.quadraticCurveTo(x + w, y, x + w, y + r)
    s.lineTo(x + w, y + h - r)
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    s.lineTo(x + r, y + h)
    s.quadraticCurveTo(x, y + h, x, y + h - r)
    s.lineTo(x, y + r)
    s.quadraticCurveTo(x, y, x + r, y)
    const geo = new THREE.ShapeGeometry(s, 12)
    // UV 0→1 sur la surface
    const pos = geo.attributes.position
    const uv = new Float32Array(pos.count * 2)
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = (pos.getX(i) - x) / w
      uv[i * 2 + 1] = (pos.getY(i) - y) / h
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    return geo
  }, [w, h, r])
}

export function Phone({ quality }: { quality: 'high' | 'low' }) {
  const screen = useScreenTexture()
  const { w, h, d, r } = PHONE
  const screenGeo = useRoundedPlane(w - 0.1, h - 0.1, r - 0.05)
  const glassGeo = useRoundedPlane(w - 0.04, h - 0.04, r - 0.02)
  const segs = quality === 'high' ? 8 : 4

  return (
    <group>
      {/* Châssis métallique */}
      <RoundedBox args={[w, h, d]} radius={r * 0.55} smoothness={segs} castShadow>
        <meshPhysicalMaterial
          color="#d7d7dc"
          metalness={1}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.4}
        />
      </RoundedBox>

      {/* Face avant en verre noir */}
      <mesh position={[0, 0, d / 2 + 0.001]} geometry={glassGeo}>
        <meshPhysicalMaterial color="#050506" metalness={0.2} roughness={0.05} clearcoat={1} envMapIntensity={1} />
      </mesh>

      {/* Écran */}
      <mesh position={[0, 0, d / 2 + 0.003]} geometry={screenGeo}>
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>

      {/* Reflet vitre */}
      <mesh position={[0, 0, d / 2 + 0.005]} geometry={screenGeo}>
        <meshPhysicalMaterial
          transparent
          opacity={0.12}
          roughness={0}
          metalness={0}
          clearcoat={1}
          envMapIntensity={2.2}
          color="#ffffff"
        />
      </mesh>

      {/* Caméra frontale perforée */}
      <mesh position={[0, h / 2 - 0.16, d / 2 + 0.006]}>
        <circleGeometry args={[0.035, 24]} />
        <meshBasicMaterial color="#000" />
      </mesh>

      {/* Dos en verre dépoli */}
      <mesh position={[0, 0, -d / 2 - 0.001]} rotation={[0, Math.PI, 0]} geometry={glassGeo}>
        <meshPhysicalMaterial color="#1b1b1e" metalness={0.6} roughness={0.38} clearcoat={0.6} envMapIntensity={1.2} />
      </mesh>

      {/* Module photo vertical générique */}
      <group position={[-w / 2 + 0.34, h / 2 - 0.62, -d / 2 - 0.03]} rotation={[0, Math.PI, 0]}>
        <RoundedBox args={[0.38, 0.86, 0.06]} radius={0.028} smoothness={segs}>
          <meshPhysicalMaterial color="#cfcfd4" metalness={1} roughness={0.18} clearcoat={1} />
        </RoundedBox>
        {[0.2, -0.2].map((y) => (
          <group key={y} position={[0, y, 0.032]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.13, 0.13, 0.03, 40]} />
              <meshPhysicalMaterial color="#0a0a0b" metalness={1} roughness={0.1} clearcoat={1} />
            </mesh>
            <mesh position={[0, 0, 0.017]}>
              <circleGeometry args={[0.075, 40]} />
              <meshPhysicalMaterial color="#0d0d1a" metalness={0.4} roughness={0} clearcoat={1} envMapIntensity={3} />
            </mesh>
            <mesh position={[0.025, 0.025, 0.018]}>
              <circleGeometry args={[0.018, 16]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Boutons latéraux */}
      {[
        [w / 2 + 0.008, 0.55, 0.5],
        [-w / 2 - 0.008, 0.75, 0.28],
        [-w / 2 - 0.008, 0.36, 0.28],
      ].map(([x, y, len], i) => (
        <RoundedBox key={i} args={[0.03, len, 0.06]} radius={0.012} smoothness={2} position={[x, y, 0]}>
          <meshPhysicalMaterial color="#e2e2e6" metalness={1} roughness={0.2} />
        </RoundedBox>
      ))}
    </group>
  )
}

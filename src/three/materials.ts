import * as THREE from 'three'
import { C } from './palette'

/** Matériaux partagés (créés une seule fois). */
export const M = {
  gold: new THREE.MeshPhysicalMaterial({ color: C.gold, metalness: 1, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.1 }),
  goldBrushed: new THREE.MeshPhysicalMaterial({ color: C.gold, metalness: 1, roughness: 0.38 }),
  chrome: new THREE.MeshPhysicalMaterial({ color: '#eef0ff', metalness: 1, roughness: 0.08, clearcoat: 1 }),
  lacquer: new THREE.MeshPhysicalMaterial({ color: C.lacquer, metalness: 0.2, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 }),
  jadeLacquer: new THREE.MeshPhysicalMaterial({ color: '#3b1480', metalness: 0.3, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 }),
  jadeGlass: new THREE.MeshPhysicalMaterial({
    color: '#c06bff',
    metalness: 0,
    roughness: 0.05,
    transmission: 0.92,
    thickness: 1.2,
    ior: 1.5,
    attenuationColor: new THREE.Color('#6427B5'),
    attenuationDistance: 0.6,
    clearcoat: 1,
  }),
  jadeStone: new THREE.MeshPhysicalMaterial({ color: '#5a22a8', metalness: 0.1, roughness: 0.28, clearcoat: 1, sheen: 0.5, sheenColor: new THREE.Color('#F52B9C') }),
  ivory: new THREE.MeshPhysicalMaterial({ color: C.ivory, metalness: 0, roughness: 0.3, clearcoat: 0.8 }),
  pip: new THREE.MeshStandardMaterial({ color: '#0c0a14', roughness: 0.6 }),
  pipGold: new THREE.MeshStandardMaterial({ color: C.gold, metalness: 1, roughness: 0.25 }),
  leather: new THREE.MeshPhysicalMaterial({ color: '#3a137a', metalness: 0, roughness: 0.55, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color('#ff6ec4') }),
  glow: new THREE.MeshBasicMaterial({ color: '#ff6ec4', toneMapped: false }),
}

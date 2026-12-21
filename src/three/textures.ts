import * as THREE from 'three'
import { C } from './palette'

const cache = new Map<string, THREE.Texture>()

function make(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const hit = cache.get(key)
  if (hit) return hit
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d')!, w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  cache.set(key, t)
  return t
}

export type ChipTone = 'jade' | 'black' | 'ivory'
const tone = {
  jade: { base: C.jade, deep: C.jadeDeep, stripe: C.ivory, inlay: '#0b6e4b' },
  black: { base: '#121514', deep: '#050606', stripe: C.jadeLight, inlay: '#1b201e' },
  ivory: { base: '#e9e3d6', deep: '#bdb5a3', stripe: C.jade, inlay: '#f4f0e7' },
}

/** Face supérieure d'un jeton : anneaux, encoches et monogramme fictif. */
export function chipFace(t: ChipTone) {
  const p = tone[t]
  return make(`chip-face-${t}`, 512, 512, (g, w) => {
    const r = w / 2
    g.fillStyle = p.base
    g.beginPath()
    g.arc(r, r, r, 0, Math.PI * 2)
    g.fill()
    // encoches du bord
    for (let i = 0; i < 8; i++) {
      g.save()
      g.translate(r, r)
      g.rotate((i / 8) * Math.PI * 2)
      g.fillStyle = p.stripe
      g.fillRect(-26, -r, 52, 70)
      g.restore()
    }
    // anneau intérieur
    g.strokeStyle = p.stripe
    g.globalAlpha = 0.85
    g.lineWidth = 6
    g.setLineDash([14, 10])
    g.beginPath()
    g.arc(r, r, r * 0.66, 0, Math.PI * 2)
    g.stroke()
    g.setLineDash([])
    g.globalAlpha = 1
    // médaillon
    const m = g.createRadialGradient(r * 0.9, r * 0.85, 10, r, r, r * 0.58)
    m.addColorStop(0, p.inlay)
    m.addColorStop(1, p.deep)
    g.fillStyle = m
    g.beginPath()
    g.arc(r, r, r * 0.58, 0, Math.PI * 2)
    g.fill()
    g.strokeStyle = C.gold
    g.lineWidth = 4
    g.stroke()
    // monogramme
    g.fillStyle = t === 'ivory' ? C.jadeDeep : C.ivory
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = 'italic 600 120px "Fraunces Variable", Georgia, serif'
    g.fillText('JN', r, r + 6)
  })
}

/** Tranche du jeton (bandes). */
export function chipEdge(t: ChipTone) {
  const p = tone[t]
  return make(`chip-edge-${t}`, 512, 32, (g, w, h) => {
    g.fillStyle = p.base
    g.fillRect(0, 0, w, h)
    g.fillStyle = p.stripe
    for (let i = 0; i < 8; i++) g.fillRect((i / 8) * w + 8, 0, 26, h)
  })
}

/** Face d'une carte (design original, enseignes classiques). */
export function cardFace(rank: string, suit: '♠' | '♥' | '♦' | '♣') {
  const red = suit === '♥' || suit === '♦'
  return make(`card-${rank}${suit}`, 400, 560, (g, w, h) => {
    g.fillStyle = C.ivory
    g.fillRect(0, 0, w, h)
    g.strokeStyle = 'rgba(14,138,95,.35)'
    g.lineWidth = 3
    g.strokeRect(18, 18, w - 36, h - 36)
    const ink = red ? '#b3262e' : '#101312'
    g.fillStyle = ink
    g.textAlign = 'center'
    g.font = '700 64px "Archivo Variable", sans-serif'
    g.fillText(rank, 56, 84)
    g.font = '52px serif'
    g.fillText(suit, 56, 140)
    g.save()
    g.translate(w - 56, h - 84)
    g.rotate(Math.PI)
    g.font = '700 64px "Archivo Variable", sans-serif'
    g.fillText(rank, 0, 0)
    g.font = '52px serif'
    g.fillText(suit, 0, 56)
    g.restore()
    g.font = '230px serif'
    g.textBaseline = 'middle'
    g.fillText(suit, w / 2, h / 2 + 10)
  })
}

/** Dos de carte : motif guilloché émeraude. */
export function cardBack() {
  return make('card-back', 400, 560, (g, w, h) => {
    g.fillStyle = C.jadeDeep
    g.fillRect(0, 0, w, h)
    g.strokeStyle = 'rgba(200,174,120,.55)'
    g.lineWidth = 1.2
    for (let i = -h; i < w + h; i += 16) {
      g.beginPath()
      g.moveTo(i, 0)
      g.lineTo(i + h, h)
      g.stroke()
      g.beginPath()
      g.moveTo(i, h)
      g.lineTo(i + h, 0)
      g.stroke()
    }
    g.fillStyle = C.jadeDeep
    g.fillRect(w / 2 - 90, h / 2 - 90, 180, 180)
    g.strokeStyle = C.gold
    g.lineWidth = 4
    g.strokeRect(26, 26, w - 52, h - 52)
    g.strokeRect(w / 2 - 90, h / 2 - 90, 180, 180)
    g.fillStyle = C.gold
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = 'italic 600 96px "Fraunces Variable", Georgia, serif'
    g.fillText('JN', w / 2, h / 2 + 4)
  })
}

/** Plateau de roulette : 37 cases (émeraude / noir, zéro doré). */
export function wheelFace() {
  return make('wheel', 1024, 1024, (g, w) => {
    const r = w / 2
    g.translate(r, r)
    g.fillStyle = '#0a0c0b'
    g.beginPath()
    g.arc(0, 0, r, 0, Math.PI * 2)
    g.fill()
    const n = 37
    const order = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26]
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2
      const a1 = ((i + 1) / n) * Math.PI * 2
      g.beginPath()
      g.moveTo(0, 0)
      g.arc(0, 0, r * 0.98, a0, a1)
      g.closePath()
      g.fillStyle = i === 0 ? C.gold : i % 2 ? '#0d0f0e' : C.jade
      g.fill()
      g.strokeStyle = C.gold
      g.lineWidth = 3
      g.stroke()
      g.save()
      g.rotate((a0 + a1) / 2)
      g.translate(r * 0.86, 0)
      g.rotate(Math.PI / 2)
      g.fillStyle = i === 0 ? '#0d0f0e' : C.ivory
      g.textAlign = 'center'
      g.font = '700 34px "Archivo Variable", sans-serif'
      g.fillText(String(order[i]), 0, 12)
      g.restore()
    }
    // cuvette intérieure
    const cone = g.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 0.72)
    cone.addColorStop(0, '#2a2418')
    cone.addColorStop(0.55, '#14120d')
    cone.addColorStop(1, '#070807')
    g.fillStyle = cone
    g.beginPath()
    g.arc(0, 0, r * 0.72, 0, Math.PI * 2)
    g.fill()
    g.strokeStyle = C.gold
    g.lineWidth = 6
    g.stroke()
    // rayons décoratifs
    g.strokeStyle = 'rgba(200,174,120,.35)'
    g.lineWidth = 2
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 4)
      g.beginPath()
      g.moveTo(-r * 0.7, 0)
      g.lineTo(r * 0.7, 0)
      g.stroke()
    }
  })
}

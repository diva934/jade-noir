import { useEffect, useState } from 'react'

export type Capabilities = {
  reducedMotion: boolean
  /** Écran tactile / pointeur grossier (mobile, tablette). */
  coarse: boolean
  /** Petit écran (< 768px). */
  small: boolean
  webgl: boolean
}

function detectWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    const ok = !!gl
    ;(gl as WebGLRenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext()
    return ok
  } catch {
    return false
  }
}

const mq = (q: string) => (typeof window !== 'undefined' ? window.matchMedia(q) : null)

function read(webgl: boolean): Capabilities {
  return {
    reducedMotion: !!mq('(prefers-reduced-motion: reduce)')?.matches,
    coarse: !!mq('(pointer: coarse)')?.matches,
    small: !!mq('(max-width: 767px)')?.matches,
    webgl,
  }
}

let webglCache: boolean | null = null

export function useCapabilities(): Capabilities {
  const [caps, setCaps] = useState<Capabilities>(() => {
    if (webglCache === null) webglCache = typeof window !== 'undefined' && detectWebGL()
    return read(webglCache)
  })

  useEffect(() => {
    const queries = ['(prefers-reduced-motion: reduce)', '(pointer: coarse)', '(max-width: 767px)']
      .map(mq)
      .filter(Boolean) as MediaQueryList[]
    const update = () => setCaps(read(webglCache ?? false))
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  return caps
}

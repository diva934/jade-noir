/** État partagé hors React, lu à chaque frame par les scènes 3D. */
export const pointer = { x: 0, y: 0 }
export const scrollState = { hero: 0 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

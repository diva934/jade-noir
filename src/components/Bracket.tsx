import { useRef, type PointerEvent, type ReactNode } from 'react'
import { m, useMotionValue, useSpring } from 'framer-motion'

export type Accent = 'pink' | 'blue' | 'violet'
type Base = { children: ReactNode; size?: 'md' | 'lg'; tone?: 'neon' | 'ghost'; accent?: Accent; className?: string }

const ACC: Record<Accent, string> = { pink: '245 43 156', blue: '53 191 255', violet: '160 90 255' }
type Props = Base & ({ href: string; external?: boolean; disabled?: never } | { href?: undefined; external?: never; disabled?: boolean })

/** Bouton signature « › LIBELLÉ ‹ » : chevrons qui se resserrent, halo néon, effet magnétique. */
export function Bracket(props: Props) {
  const { children, size = 'md', tone = 'neon', accent = 'pink', className = '' } = props
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 18 })
  const y = useSpring(my, { stiffness: 260, damping: 18 })
  const disabled = !props.href && props.disabled

  const move = (e: PointerEvent) => {
    if (disabled || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left - r.width / 2) * 0.16)
    my.set((e.clientY - r.top - r.height / 2) * 0.3)
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
  }
  const leave = () => {
    mx.set(0)
    my.set(0)
  }

  const pad = size === 'lg' ? 'h-16 px-9 text-[22px] gap-5' : 'h-[52px] px-7 text-lg gap-4'
  const look =
    tone === 'neon'
      ? 'text-snow border-[rgb(var(--acc)/0.85)] bg-[linear-gradient(180deg,rgb(var(--acc)/0.16),rgba(9,8,16,.85))] shadow-[0_0_0_1px_rgb(var(--acc)/0.35),0_0_30px_-4px_rgb(var(--acc)/0.7),inset_0_0_18px_rgb(var(--acc)/0.25)] hover:shadow-[0_0_0_1px_rgb(var(--acc)/0.8),0_0_56px_-2px_rgb(var(--acc)/0.95),inset_0_0_26px_rgb(var(--acc)/0.4)]'
      : 'text-snow/85 border-snow/20 hover:border-snow/50 hover:text-snow'

  const inner = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: 'radial-gradient(120px circle at var(--mx,50%) 50%, rgb(var(--acc) / .3), transparent 70%)' }} />
      <span aria-hidden className="relative text-[rgb(var(--acc))] transition-transform duration-200 ease-out-expo group-hover:translate-x-1.5">›</span>
      <span className="display relative !leading-none tracking-[0.02em]" style={{ fontStretch: '72%', fontWeight: 800 }}>
        {children}
      </span>
      <span aria-hidden className="relative text-[rgb(var(--acc))] transition-transform duration-200 ease-out-expo group-hover:-translate-x-1.5">‹</span>
    </>
  )
  const cls = `group relative isolate inline-flex select-none items-center justify-center overflow-hidden rounded-[14px] border transition-[box-shadow,border-color,color] duration-200 ${pad} ${look} ${disabled ? 'cursor-not-allowed opacity-40 saturate-0' : tone === 'neon' ? 'reflet' : ''} ${className}`
  const shared = { onPointerMove: move, onPointerLeave: leave, style: { x, y, ['--acc' as string]: ACC[accent] }, whileTap: disabled ? undefined : { scale: 0.96 }, className: cls }

  if (props.href)
    return (
      <m.a ref={ref as React.Ref<HTMLAnchorElement>} href={props.href} {...(props.external ? { target: '_blank', rel: 'noopener noreferrer nofollow' } : {})} {...shared}>
        {inner}
      </m.a>
    )
  return (
    <m.button ref={ref as React.Ref<HTMLButtonElement>} type="button" disabled={disabled} {...shared}>
      {inner}
    </m.button>
  )
}

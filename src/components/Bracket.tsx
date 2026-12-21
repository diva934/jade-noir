import { useRef, type PointerEvent, type ReactNode } from 'react'
import { m, useMotionValue, useSpring } from 'framer-motion'

type Base = { children: ReactNode; size?: 'md' | 'lg'; tone?: 'jade' | 'ghost'; className?: string }
type Props = Base & ({ href: string; external?: boolean; disabled?: never } | { href?: undefined; external?: never; disabled?: boolean })

/** Bouton signature « › LIBELLÉ ‹ » : chevrons qui se resserrent, halo émeraude, effet magnétique. */
export function Bracket(props: Props) {
  const { children, size = 'md', tone = 'jade', className = '' } = props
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
    tone === 'jade'
      ? 'text-ivory border-jade-light/70 bg-[linear-gradient(180deg,rgba(47,224,160,.16),rgba(14,138,95,.08))] shadow-[0_0_0_1px_rgba(47,224,160,.25),0_0_32px_-6px_rgba(47,224,160,.55),inset_0_0_18px_rgba(47,224,160,.18)] hover:shadow-[0_0_0_1px_rgba(47,224,160,.6),0_0_56px_-4px_rgba(47,224,160,.8),inset_0_0_24px_rgba(47,224,160,.3)]'
      : 'text-ivory/85 border-ivory/20 hover:border-ivory/50 hover:text-ivory'

  const inner = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(120px circle at var(--mx,50%) 50%, rgba(95,255,192,.28), transparent 70%)' }} />
      <span aria-hidden className="relative text-jade-light transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">›</span>
      <span className="display relative !leading-none tracking-[0.02em]" style={{ fontStretch: '72%', fontWeight: 800 }}>
        {children}
      </span>
      <span aria-hidden className="relative text-jade-light transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5">‹</span>
    </>
  )
  const cls = `group relative isolate inline-flex select-none items-center justify-center overflow-hidden rounded-[14px] border transition-[box-shadow,border-color,color] duration-500 ${pad} ${look} ${disabled ? 'cursor-not-allowed opacity-40 saturate-0' : ''} ${className}`
  const shared = { onPointerMove: move, onPointerLeave: leave, style: { x, y }, whileTap: disabled ? undefined : { scale: 0.96 }, className: cls }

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

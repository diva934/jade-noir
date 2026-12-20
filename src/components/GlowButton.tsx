import { useRef, type ReactNode, type PointerEvent } from 'react'
import { m, useMotionValue, useSpring } from 'framer-motion'

type Common = {
  children: ReactNode
  variant?: 'solid' | 'ghost'
  className?: string
}

type Props = Common &
  (
    | { href: string; external?: boolean; disabled?: false; onClick?: never }
    | { href?: undefined; external?: never; disabled?: boolean; onClick?: () => void }
  )

/**
 * Bouton premium : halo lumineux qui suit le pointeur + léger effet magnétique.
 * Les liens externes s'ouvrent dans un nouvel onglet avec rel="noopener noreferrer".
 */
export function GlowButton(props: Props) {
  const { children, variant = 'solid', className = '' } = props
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 250, damping: 18 })
  const y = useSpring(my, { stiffness: 250, damping: 18 })
  const disabled = 'disabled' in props && props.disabled

  const onMove = (e: PointerEvent) => {
    const el = ref.current
    if (!el || disabled || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--gx', `${e.clientX - r.left}px`)
    el.style.setProperty('--gy', `${e.clientY - r.top}px`)
    mx.set((e.clientX - r.left - r.width / 2) * 0.18)
    my.set((e.clientY - r.top - r.height / 2) * 0.28)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const base =
    'group relative isolate inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden rounded-full px-7 text-[15px] font-medium tracking-tight transition-[box-shadow,background-color,color,opacity] duration-500 select-none'
  const look =
    variant === 'solid'
      ? 'bg-white text-ink shadow-[0_0_0_1px_rgba(255,255,255,.4),0_10px_40px_-10px_rgba(255,255,255,.35)] hover:shadow-[0_0_0_1px_rgba(255,255,255,.8),0_20px_70px_-10px_rgba(255,255,255,.55)]'
      : 'glass text-white hover:shadow-[0_0_0_1px_rgba(255,255,255,.35),0_20px_60px_-20px_rgba(255,255,255,.35)]'
  const off = disabled ? 'cursor-not-allowed opacity-45 saturate-0' : ''

  const inner = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            variant === 'solid'
              ? 'radial-gradient(140px circle at var(--gx,50%) var(--gy,50%), rgba(160,160,170,.55), transparent 70%)'
              : 'radial-gradient(160px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.22), transparent 70%)',
        }}
      />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  )

  const shared = {
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    style: { x, y },
    whileTap: disabled ? undefined : { scale: 0.96 },
    className: `${base} ${look} ${off} ${className}`,
  }

  if (props.href) {
    return (
      <m.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={props.href}
        {...(props.external ? { target: '_blank', rel: 'noopener noreferrer nofollow' } : {})}
        {...shared}
      >
        {inner}
      </m.a>
    )
  }
  return (
    <m.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      disabled={disabled}
      aria-disabled={disabled || undefined}
      onClick={props.onClick}
      {...shared}
    >
      {inner}
    </m.button>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={`h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`} aria-hidden>
      <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

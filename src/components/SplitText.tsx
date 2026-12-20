import { forwardRef } from 'react'

/** Découpe un texte en caractères animables, tout en restant lisible par les lecteurs d'écran. */
export const SplitChars = forwardRef<HTMLSpanElement, { text: string; className?: string }>(function SplitChars(
  { text, className = '' },
  ref,
) {
  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {text.split(' ').map((word, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {[...word].map((ch, ci) => (
            <span key={ci} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-char className="inline-block will-change-transform">
                {ch}
              </span>
            </span>
          ))}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
})

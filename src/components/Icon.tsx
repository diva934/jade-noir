import type { CardIcon, SocialId } from '../config/site'

/* Pictogrammes à traits fins, currentColor. */
export type IconName =
  | CardIcon
  | 'home'
  | 'video'
  | 'users'
  | 'gift'
  | 'arrow'
  | 'arrowDown'
  | 'chevL'
  | 'chevR'
  | 'close'
  | 'spark'
  | 'cards'
  | 'help'
  | 'doc'
  | SocialId

const PATHS: Record<IconName, string> = {
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13zM12 15v2.5',
  bolt: 'M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z',
  shield: 'M12 2.8 4.5 5.6v6c0 4.6 3.1 8.1 7.5 9.6 4.4-1.5 7.5-5 7.5-9.6v-6zM8.8 12l2.2 2.2 4.4-4.4',
  ticket: 'M3.5 7.5h17v3a2 2 0 0 0 0 3.6v3.4h-17v-3.4a2 2 0 0 0 0-3.6zM14.5 7.5v10',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2',
  info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 11v5.5M12 7.8v.2',
  play: 'M4 5.5h16v13H4zM10 9.2v5.6l4.6-2.8z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z',
  check: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM8.3 12.2l2.6 2.6 4.9-5.2',
  home: 'M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z',
  video: 'M3.5 6.5h12v11h-12zM15.5 10.5l5-3v9l-5-3',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.8 20c.6-3.6 3-5.5 6.2-5.5s5.6 1.9 6.2 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.6 3 2.4 3.3 5.2',
  gift: 'M4 9.5h16v3.5H4zM5.5 13v7.5h13V13M12 9.5v11M12 9.5S10.8 4 8 4.6c-2.3.5-1.6 4.9 4 4.9zM12 9.5s1.2-5.5 4-4.9c2.3.5 1.6 4.9-4 4.9z',
  arrow: 'M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5',
  arrowDown: 'M12 5v13.5M6.5 13l5.5 5.5 5.5-5.5',
  chevL: 'M14.5 6 8.5 12l6 6',
  chevR: 'M9.5 6l6 6-6 6',
  close: 'M6 6l12 12M18 6 6 18',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  cards: 'M8 4.5h10.5v15H8zM5.5 7v12.5c0 .6.4 1 1 1H15M13.2 9.5l-2 2.5 2 2.5 2-2.5z',
  help: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.6v.2',
  doc: 'M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 15.5h6',
  discord: 'M7 6.5c1.6-.8 3.2-1 5-1s3.4.2 5 1c1.6 2.4 2.6 5 2.5 8.5-1.6 1.3-3.2 2-4.8 2.5l-1-1.7M7 6.5C5.4 8.9 4.4 11.5 4.5 15c1.6 1.3 3.2 2 4.8 2.5l1-1.7M7.5 14.3c3 1.4 6 1.4 9 0M9.3 11.8v.3M14.7 11.8v.3',
  youtube: 'M3.5 8.2c.1-1.6 1.2-2.6 2.8-2.7C8 5.4 10 5.3 12 5.3s4 .1 5.7.2c1.6.1 2.7 1.1 2.8 2.7.1 1.3.1 2.5.1 3.8s0 2.5-.1 3.8c-.1 1.6-1.2 2.6-2.8 2.7-1.7.1-3.7.2-5.7.2s-4-.1-5.7-.2c-1.6-.1-2.7-1.1-2.8-2.7C3.4 14.5 3.4 13.3 3.4 12s0-2.5.1-3.8zM10 9.3v5.4l4.6-2.7z',
  x: 'M4.5 4.5l15 15M19.5 4.5l-15 15',
  twitch: 'M5 3.5 3.8 7v11.5h4v2.5h2.4l2.5-2.5h3.8l4-4V3.5zM11 8v4.5M15.5 8v4.5',
  instagram: 'M7.5 3.5h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4zM12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4zM17.2 6.8v.1',
  tiktok: 'M13.5 3.5v11.8a3.3 3.3 0 1 1-3.3-3.3M13.5 3.5c.3 2.6 2 4.3 4.8 4.5',
  kick: 'M5 3.5h5v5h2.5V6h2.5V3.5h4v6h-2.5V12H19v8.5h-4V18h-2.5v-2.5H10v5H5z',
}

export function Icon({ name, className = 'h-5 w-5', stroke = 1.6 }: { name: IconName; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  )
}

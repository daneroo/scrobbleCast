import type { ReactNode } from 'react'
import type { ArtworkSource } from '../data/artwork'
import { Artwork, classes } from '../ui'
import type { CardSize } from './view'

// How wide a card's artwork is drawn, for `sizes`: roughly a third, fifth or
// seventh of the page for small cards (`grids` in `page.tsx`; a journal lane's
// are 112-128px), a third or quarter for large. Rough is enough: the browser
// only picks among a few files.
const artworkSizes: Record<CardSize, string> = {
  small: '(min-width: 1024px) 140px, (min-width: 640px) 20vw, 33vw',
  large: '(min-width: 1024px) 250px, 33vw',
}

// The contents of a square-artwork card. The list supplies its link and text.
export function SquareCard({ size, artwork, title, byline, details, lines }: {
  size: CardSize
  artwork: ArtworkSource
  title: string
  byline?: string
  details?: ReactNode
  lines: readonly [key: string, line: ReactNode][]
}) {
  return (
    <span className={classes('grid grid-cols-1', size === 'small' ? 'gap-1.5' : 'gap-2')}>
      <Artwork {...artwork} sizes={artworkSizes[size]} className="w-full" />
      <span className={classes('line-clamp-2 leading-snug font-semibold wrap-anywhere group-hover:underline', size === 'small' && 'text-sm')}>{title}</span>
      {byline && <span className="truncate text-sm text-muted-foreground">{byline}</span>}
      {details && <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">{details}</span>}
      {lines.length > 0 && (
        <span className="grid gap-0.5 text-xs text-muted-foreground tabular-nums">
          {lines.map(([key, line]) => <span key={key} className="truncate">{line}</span>)}
        </span>
      )}
    </span>
  )
}

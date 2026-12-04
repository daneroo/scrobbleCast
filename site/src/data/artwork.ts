// A podcast's artwork, built from its uuid alone. Pocket Casts' web player
// does the same: its podcast records carry no image, so neither does the
// history API since the scraper moved to `api.pocketcasts.com` in December
// 2018 (older records keep a stale `thumbnail_url`, which the site ignores).
//
// `static.pocketcasts.com/discover/images/webp/{size}/{uuid}.webp` is
// undocumented. Seen on 2026-12-04:
// - The web player (its `PodcastHelper` bundle) asks for WebP at 200, 480 or
//   960 px: the smallest at least as large as the image is drawn, doubled on
//   a retina screen. The `srcset` below lets the browser make that choice.
// - Each size is the same image. JPEG also exists at
//   `discover/images/{130,200,280,340,400,680,960}/{uuid}.jpg`, unused by the
//   player.
// - 412 of 413 podcasts had artwork; the one without 404s, and `Artwork`
//   shows the app icon.
// - Responses are cached a week (`max-age=604800`), then revalidated by ETag.
// See https://github.com/daneroo/scrobbleCast/issues/100.
const base = 'https://static.pocketcasts.com/discover/images/webp'
const widths = [200, 480, 960] as const

export interface ArtworkSource {
  src: string
  srcSet: string
}

export function podcastArtwork(uuid: string): ArtworkSource {
  const url = (width: number) => `${base}/${width}/${uuid}.webp`
  return {
    src: url(480),
    srcSet: widths.map((width) => `${url(width)} ${width}w`).join(', '),
  }
}

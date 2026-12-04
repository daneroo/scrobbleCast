// Podcast and episode records, as the history API (`js/`, the scraper)
// returns them: Pocket Casts items accumulated from several sources over the
// years, so key sets differ within one type. Only the fields the site reads
// are checked; other keys pass through. Required unless the data says
// otherwise, judged by inspecting every record on 2026-11-22 (413 podcasts,
// 167,014 episodes); the counts below are from that day.
import { z } from 'zod'

export const PodcastRecord = z.looseObject({
  uuid: z.string(),
  title: z.string(),
  // null on 1 of 413
  author: z.string().nullable(),
  description: z.string(),
  // Not checked: `thumbnail_url` (on 163 of 413, stale since 2018) is ignored;
  // artwork comes from the uuid, see `podcastArtwork`.
  // One null URL and 103 missing subscription dates in the live catalog.
  url: z.string().nullable().optional(),
  dateAdded: z.string().optional(),
  meta: z.looseObject({
    __type: z.literal('podcast'),
    __firstSeen: z.iso.datetime(),
    __lastUpdated: z.iso.datetime(),
  }),
})
export type PodcastRecord = z.infer<typeof PodcastRecord>

export const EpisodeRecord = z.looseObject({
  uuid: z.string(),
  title: z.string(),
  podcast_uuid: z.string(),
  // seconds; digits as a string on 28,670 older records, missing on 2,991
  duration: z.union([z.number(), z.string().regex(/^\d+$/)]).optional(),
  // seconds; missing on 2,151, the same records as history.played_up_to
  played_up_to: z.number().optional(),
  // 0 or 1 never played, 2 in progress, 3 finished; missing on older records
  // (seen 2026-11-26)
  playing_status: z.number().optional(),
  // ISO 8601, or "2018-12-12 16:17:39" on older records
  published_at: z.string().optional(),
  // the audio
  url: z.string().optional(),
  meta: z.looseObject({
    __type: z.literal('episode'),
    // the scraper sets it when it first sees a record, and on each change
    __lastUpdated: z.iso.datetime(),
    // on 31,890 of 167,014
    __lastPlayed: z.iso.datetime().optional(),
  }),
  history: z.looseObject({
    // played_up_to by the time it was seen; missing on 2,151
    played_up_to: z.record(z.iso.datetime(), z.number()).optional(),
  }),
})
export type EpisodeRecord = z.infer<typeof EpisodeRecord>

export const PodcastRecords = z.array(PodcastRecord)
export const EpisodeRecords = z.array(EpisodeRecord)

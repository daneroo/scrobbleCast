import { expect, test } from 'vite-plus/test'
import { podcastArtwork } from './artwork'

test('podcast artwork is Pocket Casts’ WebP at 480, with 200, 480 and 960 for the browser to pick from', () => {
  const at = (width: number) => `https://static.pocketcasts.com/discover/images/webp/${width}/abc.webp`
  expect(podcastArtwork('abc')).toEqual({
    src: at(480),
    srcSet: `${at(200)} 200w, ${at(480)} 480w, ${at(960)} 960w`,
  })
})

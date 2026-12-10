/**
 * PORTRAIT SETTINGS: swap the photo here.
 *
 * `src` is a square head-and-shoulders photo (e.g. 640×640 JPEG).
 * `mask` is a same-size PNG whose transparency cuts out the photo's background,
 * so the circle's own colour shows behind you.
 *
 * The page shows the photo in colour first, then after 3 seconds (timing in
 * src/index.css, `.avatar`) fades it into a
 * dithered (pixel-style) black-and-white version made in the browser from the
 * same photo. Hover (or tap on a phone) brings the colour back.
 */
import src from './assets/avatar.jpg'
import mask from './assets/avatar-mask.png'

export const portrait = {
  src,
  mask,
  alt: 'Portrait of Kurt Timothy Valdez',
  size: 640,
  /** Grey levels used by the dithered version, darkest to lightest. */
  ditherLevels: [17, 90, 170, 245],
  /** Resolution of the dithered version (pixels across). Lower = chunkier pixels. */
  ditherSize: 320,
  /** Below 1 brightens the face and midtones before dithering; 1 = unchanged. */
  ditherGamma: 0.8,
}

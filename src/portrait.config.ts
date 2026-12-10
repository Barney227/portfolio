/**
 * PORTRAIT SETTINGS: swap the photo here.
 *
 * `src` is a square head-and-shoulders photo (e.g. 760×760 JPEG).
 * `mask` is a same-size PNG whose transparency cuts out the photo's background,
 * so the circle's own colour shows behind you.
 */
import src from './assets/avatar.jpg'
import mask from './assets/avatar-mask.png'

export const portrait = {
  src,
  mask,
  alt: 'Portrait of Kurt Timothy Valdez',
  size: 760,
}

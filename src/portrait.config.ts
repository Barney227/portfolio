/**
 * PORTRAIT SETTINGS: swap the photo here.
 *
 * `src` is the photo (head and shoulders, 4:5, e.g. 800×1000 JPEG).
 * `mask` is a same-size PNG whose transparency cuts out the photo's background,
 * so the page colour shows through in both themes. Remove `mask` to show the
 * photo as a plain rectangle.
 */
import src from './assets/portrait.jpg'
import mask from './assets/portrait-mask.png'

export const portrait = {
  src,
  mask,
  alt: 'Portrait of Kurt Timothy Valdez',
  width: 800,
  height: 1000,
}

/**
 * PORTRAIT SETTINGS: swap the photo here.
 *
 * `src` is a square head-and-shoulders photo (e.g. 760×760 JPEG). `mask` is a
 * PNG of the same size, opaque on you and transparent where the background was,
 * so the circle colour (light grey / dark grey, set in index.css) shows behind
 * you, the same way marwieang.com does it.
 */
import src from './assets/avatar.jpg'
import mask from './assets/avatar-mask.png'

export const portrait = {
  src,
  mask,
  alt: 'Portrait of Kurt Timothy Valdez',
  size: 760,
}

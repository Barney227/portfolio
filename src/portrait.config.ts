/**
 * PORTRAIT SETTINGS — replace the artwork and tune the eyes in this one file.
 *
 * `src` is used as a CSS mask, so any black-on-transparent SVG/PNG works and
 * automatically takes the theme's text color. Coordinates below are in the
 * artwork's own coordinate space (`viewBox`), so eyes stay aligned at any size.
 * The artwork must leave the eye sockets empty; the eye layers draw into them.
 */
import src from './assets/portrait.svg'

export const portrait = {
  src,
  alt: 'Halftone portrait placeholder of Kurt Timothy Valdez',
  /** Set true to hide the portrait from assistive technology. */
  decorative: false,
  viewBox: { width: 400, height: 480 },
  eyes: [
    { cx: 162, cy: 196, rx: 17, ry: 9 },
    { cx: 240, cy: 196, rx: 17, ry: 9 },
  ],
  pupilRadius: 5.5,
  /** Fraction of the available room inside the eye the pupil may use (0–1). */
  travel: 0.85,
}

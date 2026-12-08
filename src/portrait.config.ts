/**
 * PORTRAIT SETTINGS — replace the artwork and tune the eyes in this one file.
 *
 * `src` is used as a CSS mask, so any black-on-transparent SVG/PNG works and
 * automatically takes the theme's text color. Coordinates below are in the
 * artwork's own coordinate space (`viewBox`), so eyes stay aligned at any size.
 * The artwork must leave the eye sockets empty; the eye layers draw into them.
 */
import src from './assets/portrait.svg'
import srcDark from './assets/portrait-dark.svg'

export const portrait = {
  /** Light theme: dark dots on a light page (dot size follows darkness). */
  src,
  /**
   * Dark theme: light dots on a dark page (dot size follows lightness), so a
   * photo doesn't turn into a negative. Remove to reuse `src` in both themes.
   */
  srcDark,
  alt: 'Halftone portrait of Kurt Timothy Valdez',
  /** Set true to hide the portrait from assistive technology. */
  decorative: false,
  viewBox: { width: 400, height: 480 },
  eyes: [
    { cx: 161, cy: 152, rx: 11.5, ry: 6 },
    { cx: 240, cy: 152, rx: 11.5, ry: 6 },
  ],
  pupilRadius: 3.6,
  /** Fraction of the available room inside the eye the pupil may use (0–1). */
  travel: 0.85,
}

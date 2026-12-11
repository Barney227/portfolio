/**
 * Project screenshots in /public/projects/ come in two sizes: name.jpg (1600px wide)
 * and name-800.jpg (800px). These helpers let the browser pick the smaller one for
 * cards and thumbnails. Other images are used as they are.
 */
const hasSmall = (src: string) => /^\/projects\/.+\.jpg$/.test(src) && !src.endsWith('-800.jpg')

export const small = (src: string) => (hasSmall(src) ? src.replace(/\.jpg$/, '-800.jpg') : src)

export const srcSet = (src: string) => (hasSmall(src) ? `${small(src)} 800w, ${src} 1600w` : undefined)

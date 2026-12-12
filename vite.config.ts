import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { href, metadata, pages } from './src/routes.ts'

const escapeHtml = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// Serve real HTML at every shared URL, including to clients that don't run JS.
const staticPages: Plugin = {
  name: 'portfolio-pages',
  enforce: 'post',
  generateBundle(_, bundle) {
    const index = bundle['index.html']
    if (index?.type !== 'asset') this.error('Missing index.html')
    const template = String(index.source)
    const urls = []
    for (const page of pages) {
      const { canonical, tags } = metadata(page)
      const html = template
        .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`)
        .replace(/<link rel="canonical" href="[^"]*"/, () => `<link rel="canonical" href="${canonical}"`)
        .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]*"/g, (tag, start, key) =>
          Object.hasOwn(tags, key) ? start + escapeHtml(tags[key as keyof typeof tags]) + '"' : tag)
      if (!page.route) index.source = html
      else this.emitFile({ type: 'asset', fileName: href(page.route, page.entryId).slice(1) + 'index.html', source: html })
      urls.push(`  <url><loc>${canonical}</loc></url>`)
    }
    this.emitFile({
      type: 'asset', fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    })
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), staticPages] })

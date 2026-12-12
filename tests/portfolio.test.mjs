import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import { href, pageAt, pages, metadata } from '../src/routes.ts'
import { projects, services } from '../src/content.ts'

const read = path => readFileSync('dist/' + path, 'utf8')

test('all routes round-trip and have unique static pages and sharing metadata', () => {
  const sitemap = read('sitemap.xml')
  const urls = new Set()
  for (const page of pages) {
    const path = href(page.route, page.entryId)
    assert.equal(pageAt(path), page)
    if (page.route) assert.equal(pageAt(path.slice(0, -1)), page)
    const { canonical } = metadata(page)
    const html = read(path.slice(1) + 'index.html')
    assert.ok(html.includes(`<title>${page.title}</title>`))
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`))
    assert.ok(html.includes(`property="og:url" content="${canonical}"`))
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`))
    assert.ok(!urls.has(canonical))
    urls.add(canonical)
  }
  assert.equal(pageAt('/projects/no-such-item'), undefined)
  assert.equal(pageAt('/resume.pdf'), undefined)
})

test('project gallery, credit and matching inquiry are complete', () => {
  assert.equal(projects.filter(p => p.featured).length, 1)
  for (const project of projects) {
    assert.equal(project.credit, 'Solo project')
    assert.ok(services.some(s => s.id === project.service))
    assert.equal(pageAt('/collab/' + project.service)?.entryId, project.service)
    for (const src of [project.image, ...(project.screenshots ?? []).map(s => s.src)]) {
      assert.ok(existsSync('dist' + src), src)
      assert.ok(existsSync('dist' + src.replace(/\.jpg$/, '-800.jpg')), src)
    }
  }
})

test('the private project has no source or external access links', () => {
  const project = projects.find(p => p.id === 'rescueready')
  assert.ok(!project.repo && !project.link)
  assert.ok(!project.screenshots.some(s => /login/i.test(s.src)))
})

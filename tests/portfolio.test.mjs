import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import test from 'node:test'
import { href, pageAt, pages, metadata } from '../src/routes.ts'
import { githubUrl, projects, services, socials } from '../src/content.ts'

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
    const shots = [...(project.screenshots ?? []), ...(project.demos ?? []).flatMap(d => d.screenshots)]
    for (const src of [project.image, ...shots.map(s => s.src)]) {
      assert.ok(existsSync('dist' + src), src)
      assert.ok(existsSync('dist' + src.replace(/\.jpg$/, '-800.jpg')), src)
    }
  }
})

test('the real estate prototype pairs the buyer and agent demos with their own screenshots', () => {
  const project = projects.find(p => p.id === 'real-estate-agent-portal')
  const base = 'https://nueva-ecija-homes-demo.sharpazalea64.chatgpt.site/'
  assert.deepEqual(project.demos.map(d => d.url), [base, base + '#agent/Today'])
  assert.equal(project.image, project.demos[0].screenshots[0].src)
  for (const [index, role] of ['buyer', 'agent'].entries()) {
    const shots = project.demos[index].screenshots
    assert.equal(new Set(shots.map(s => s.src)).size, 3)
    assert.ok(shots.every(s => s.src.startsWith('/projects/real-estate-' + role + '-') && s.caption))
  }
})

test('GitHub links match the public profile, source repos and BMI showcase', () => {
  assert.equal(socials.find(s => s.id === 'github').url, githubUrl)
  assert.ok(read('index.html').includes(`"${githubUrl}"`))
  for (const id of ['real-estate-agent-portal', 'student-grading-system', 'bmi-calculator']) {
    const project = projects.find(p => p.id === id)
    assert.equal(project.repo, `${githubUrl}/${id}`)
    if (id === 'bmi-calculator') assert.match(project.repoLabel, /showcase/i)
  }
})

test('the private project has no source or external access links', () => {
  const project = projects.find(p => p.id === 'rescueready')
  assert.ok(!project.repo && !project.link && !project.demos?.length)
  assert.ok(!project.screenshots.some(s => /login/i.test(s.src)))
})

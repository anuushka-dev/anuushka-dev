import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { experiments, profile, projects } from '../src/projects.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const site = JSON.parse(read('package.json')).homepage
const overview = read('README.md')

test('GitHub and the website use the same contact and résumé links', () => {
  for (const url of [site + '/', site + profile.resume, profile.linkedin, 'mailto:' + profile.email]) {
    assert.ok(overview.includes('(' + url + ')'), url)
  }
  assert.doesNotMatch(overview, /\/skills\/edit|\/public\/|your-demo-link/)
  assert.equal(read('public' + profile.resume).slice(0, 5), '%PDF-')
})

test('featured projects have the same source and evidence links in both places', () => {
  for (const { repo, evidence } of projects) {
    const root = profile.github + '/' + repo
    assert.ok(overview.includes('(' + root + ')'), repo)
    assert.ok(overview.includes('(' + root + '/blob/' + evidence[1] + ')'), evidence[0])
  }
})

test('the sitemap covers every case study once', () => {
  const cases = [...projects, ...experiments].filter(p => p.route)
  const urls = [site, ...cases.map(p => site + p.route)]
  const lines = read('public/sitemap.txt').trim().split(/\r?\n/)
  assert.equal(new Set(urls).size, urls.length)
  assert.deepEqual(lines.sort(), urls.sort())
  assert.ok(read('public/robots.txt').includes('Sitemap: ' + site + '/sitemap.txt'))
})

test('the routes have distinct paths and map markers at the endpoints', () => {
  const routes = JSON.parse(read('src/routes.json'))
  assert.ok(routes.length > 1)
  assert.equal(new Set(routes.map(r => r.path)).size, routes.length)
  assert.match(read('public/kanpur.svg'), /viewBox="0 0 600 380"/)
  for (const route of routes) {
    const coords = route.path.slice(1).split(' ')
    assert.equal(coords[0], route.start.join(','))
    assert.equal(coords.at(-1), route.end.join(','))
    assert.ok(route.distance > 0 && route.expanded > 0)
    for (const point of coords) {
      const [x, y] = point.split(',').map(Number)
      assert.ok(x >= 0 && x <= 600 && y >= 0 && y <= 380)
    }
  }
})

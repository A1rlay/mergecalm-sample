// Runs both suites against the healthy app and against each planted bug; writes results.json from the real output.
import { spawn } from 'node:child_process'; import { createServer } from 'node:http'; import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('app/index.html'); const srv = createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(html) }).listen(4599, '127.0.0.1')
const read = (json) => { const n = JSON.parse(json); if (n.errors.length || n.suites.length === 0) throw new Error('run did not complete: ' + JSON.stringify(n.errors).slice(0, 400)); return parse(n) }
const parse = (n) => Object.fromEntries(n.suites.flatMap((s) => s.specs).map((s) => {
  const r = s.tests[0].results[0]
  const error = r.error?.message.replace(/\x1b\[\d+m/g, '').split('\n').filter((l) => /Error|Expected|Received|Locator/.test(l)).slice(0, 4)
  return [s.title, { status: r.status, error }]
}))
const run = (suite, brk) => new Promise((ok) => {
  let o = ''
  const p = spawn('npx', ['playwright', 'test', '--output', 'test-results/' + suite], { env: { ...process.env, BREAK: brk, SUITE: './' + suite } })
  p.stdout.on('data', (d) => (o += d)); p.on('close', () => ok(read(o)))
})
const out = {}
for (const brk of ['', 'signup', 'signin', 'checkout', 'invite', 'cancel']) { const [weak, strong] = await Promise.all([run('weak', brk), run('strong', brk)]); out[brk || 'healthy'] = { weak, strong } }
srv.close(); writeFileSync('results.json', JSON.stringify(out, null, 1))
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(9), ...['weak', 'strong'].map((s) => s + ' failed: ' + (Object.entries(v[s]).filter(([, r]) => r.status !== 'passed').map(([n]) => n).join(',') || 'none')))

// Writes diffs.json: each strong test, line by line, with add=true on lines the weak test does not have. Fails if a weak line is missing.
import { readFileSync, writeFileSync } from 'node:fs'
const get = (s, f) => readFileSync(`${s}/flows.spec.js`, 'utf8').match(new RegExp(`^test\\('${f}'[\\s\\S]*?^}\\)`, 'm'))[0].split('\n')
const out = {}
for (const f of ['signup', 'signin', 'checkout', 'invite', 'cancel']) {
  const weak = get('weak', f); let i = 0
  // match from the end so repeated lines are paired with the later, unchanged block
  const strong = get('strong', f), rows = []
  const fromEnd = f === 'signin'
  const w = fromEnd ? [...weak].reverse() : weak, s = fromEnd ? [...strong].reverse() : strong
  for (const text of s) { const same = text === w[i]; if (same) i++; rows.push({ text, add: !same }) }
  if (i !== w.length) throw new Error(`${f}: the strong test does not contain the weak one`)
  out[f] = fromEnd ? rows.reverse() : rows
}
writeFileSync('diffs.json', JSON.stringify(out, null, 1) + '\n')
for (const f in out) console.log(f, out[f].filter((r) => r.add).length, 'added of', out[f].length)

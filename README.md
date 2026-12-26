# MergeCalm sample

A small app, five main flows, and two Playwright suites that test them. Both suites pass when the app works. The app also has five planted bugs, one per flow: the weak suite passes on all of them, the strong suite fails on each one.

The demo on the MergeCalm page shows the results recorded here.

| Folder or file | What it is |
|---|---|
| `app/` | The sample app, one HTML file. `?flow=checkout&break=checkout` opens checkout with its bug planted. |
| `weak/` | Tests that pass on every bug. They are weak on purpose. |
| `strong/` | The same tests, plus the checks that catch each bug. |
| `record.mjs` | Runs both suites on the healthy app and on each bug, then writes `results.json`. |
| `diffs.mjs` | Writes `diffs.json`: the lines the strong tests add. |

## Run it

```sh
npm ci
npx playwright install chromium
npm run record
```

Port 4599 must be free. The bugs are `signup`, `signin`, `checkout`, `invite` and `cancel`.

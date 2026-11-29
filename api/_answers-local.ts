/**
 * Run the AI answer check against a real store from your machine:
 *   npx tsx api/_answers-local.ts us.getcubo.com
 *
 * ask_business fetches our agent profile, so it must be publicly reachable:
 * production serves it once frontend/public/ucp/agent-profile.json is
 * deployed. Before that, set UCP_AGENT_PROFILE_URL in api/.env.
 */
import { config } from 'dotenv'
config({ path: new URL('.env', import.meta.url).pathname })

import { askOne, startRun } from './_lib/answers/run.js'

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.error('Usage: npx tsx api/_answers-local.ts <store-url>')
    process.exit(1)
  }
  const started = Date.now()
  const outcome = await startRun({ url, uiLocale: 'zh-TW', ip: 'local' })
  console.log(`start: ${outcome.kind} (${Date.now() - started} ms)`)
  if (outcome.kind === 'unsupported') console.log(`reason: ${outcome.reason}`)
  if (outcome.kind !== 'ok') return

  const { view } = outcome
  console.log(`host: ${view.host}  language: ${view.language}  cachedAt: ${view.cachedAt}`)
  for (const row of view.rows) {
    const asked = await askOne(view.runId, row.questionId, 'local')
    console.log(`\n[${row.questionId}] ${row.question}`)
    if (asked === 'rate_limited') {
      console.log('  rate_limited')
      continue
    }
    const done = asked
    console.log(`  state: ${done?.state}  flag: ${done?.flag ?? '-'}  error: ${done?.error ?? '-'}`)
    console.log(`  answer: ${(done?.answer ?? '').slice(0, 200)}`)
    console.log(`  source: ${(row.source ?? row.sourceGap ?? '').slice(0, 120)}`)
  }
}

main()

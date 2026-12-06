import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const KITS_DIR = new URL('../docs/public/kits/', import.meta.url)

test('ptu-cache-release-gate.kql weights GPT-6.1 and GPT-6.2 at 0.05x and branches on >272K long context', async () => {
  const kql = await readFile(new URL('ptu-cache-release-gate.kql', KITS_DIR), 'utf8')
  assert.match(kql, /model_name has "6\.1" or model_name has "6\.2"/)
  assert.match(kql, /input_tok > 272000/)
  assert.match(kql, /2\.0 \* uncached_tok \+ 0\.10 \* cached_tok \+ 2\.50 \* write_tok \+ 7\.5 \* output_tok/)
  assert.match(kql, /1\.0 \* uncached_tok \+ 0\.05 \* cached_tok \+ 1\.25 \* write_tok \+ 5\.0 \* output_tok/)
  assert.match(kql, /Type in \("AzureOpenAI", "Azure\.OpenAI", "GenAI"\)/)
})

test('bcp-failover-readiness-gate.kql separates true TTFT from DurationMs, uses multi-regime weights, and keeps snapshot-gate columns', async () => {
  const kql = await readFile(new URL('bcp-failover-readiness-gate.kql', KITS_DIR), 'utf8')
  assert.match(kql, /ttftMs\s*=\s*todouble\(dims\["gen_ai\.latency\.ttft_ms"\]\)/)
  assert.match(kql, /TTFT_P95_ms\s*=\s*round\(percentile\(ttftMs,\s*95\),\s*0\)/)
  assert.match(kql, /DurationP95_ms\s*=\s*round\(percentile\(DurationMs,\s*95\),\s*0\)/)
  assert.doesNotMatch(kql, /TTFT_P95_ms\s*=\s*round\(percentile\(DurationMs/)
  assert.match(kql, /reqModel has "6\.1" or reqModel has "6\.2"/)
  assert.match(kql, /inputTok > 272000/)
  for (const col of [
    'reqModel',
    'stampRegion',
    'TotalCalls',
    'LastSeen',
    'SuccessfulCalls',
    'LastSuccessfulSeen',
    'SnapshotsObserved',
  ]) {
    assert.ok(kql.includes(col), `missing required snapshot-gate column: ${col}`)
  }
})

test('data-grounding-freshness-gate.kql fails closed on missing lag telemetry and matches Cosmos fallback Type', async () => {
  const kql = await readFile(new URL('data-grounding-freshness-gate.kql', KITS_DIR), 'utf8')
  assert.doesNotMatch(kql, /coalesce\(dims\["ai\.data\.revocation_lag_min"\],\s*-1\)/)
  assert.doesNotMatch(kql, /coalesce\(dims\["ai\.data\.freshness_lag_min"\],\s*-1\)/)
  assert.match(kql, /MissingRevocationLagCount\s*=\s*countif\(isnull\(revocationLagMin\)\)/)
  assert.match(kql, /MissingFreshnessLagCount\s*=\s*countif\(isnull\(freshnessLagMin\)\)/)
  assert.match(kql, /MissingRevocationLagCount > 0,\s*"FAIL \(D6\): Missing ACL Revocation Lag Telemetry"/)
  assert.match(kql, /MissingFreshnessLagCount > 0,\s*"FAIL \(D11\): Missing Corpus Freshness Lag Telemetry"/)
  assert.match(kql, /storeTarget in \("cosmos-hybrid", "Azure\.CosmosDB"\)/)
})

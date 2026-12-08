import assert from 'node:assert/strict'
import test from 'node:test'
import { runDataSecurityDemoProof } from './demo-data-security-gate.mjs'

test('Demo 2 data-security proof runs real data_readiness_gate.py across compromised (Exit 1), remediated (Exit 0), and tampered (Exit 2) flows', () => {
  const proof = runDataSecurityDemoProof()
  assert.equal(proof.passed, true)
  assert.equal(proof.compromised.exitCode, 1)
  assert.deepEqual(proof.compromised.triggeredRules, ['DRG002', 'DRG003', 'DRG004', 'DRG005', 'DRG006'])
  assert.ok(proof.compromised.findingCount >= 6)
  assert.equal(proof.remediated.exitCode, 0)
  assert.equal(proof.remediated.datasetsEvaluated, 3)
  assert.deepEqual(proof.remediated.findings, [])
  assert.equal(proof.failClosedTamper.unknownContractKey.exitCode, 2)
  assert.equal(proof.failClosedTamper.unknownContractKey.stdoutEmpty, true)
  assert.equal(proof.failClosedTamper.nonStandardNan.exitCode, 2)
  assert.equal(proof.failClosedTamper.nonStandardNan.stdoutEmpty, true)
})

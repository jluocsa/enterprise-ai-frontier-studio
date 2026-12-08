import assert from 'node:assert/strict'
import test from 'node:test'
import { runAutonomousDemoProof } from './demo-autonomous-loop.mjs'

test('Demo 1 autonomous proof verifies tamper blocking, track balancing, and PR #13 REJECT -> PR #14 APPROVE', () => {
  const proof = runAutonomousDemoProof({ runDaemonSelfTest: false })
  assert.equal(proof.passed, true)
  assert.equal(proof.tamperGuard.blockedCount, 3)
  assert.equal(proof.tamperGuard.surgicalDiffClean, true)
  assert.equal(proof.arbLoop.pr13Verdict.verdict, 'REJECT')
  assert.equal(proof.arbLoop.pr13Verdict.gate2_architecture, 'FAIL')
  assert.equal(proof.arbLoop.pr13Verdict.confidence, 0.98)
  assert.equal(proof.arbLoop.pr14Verdict.verdict, 'APPROVE')
  assert.equal(proof.arbLoop.pr14Verdict.gate2_architecture, 'PASS')
  assert.equal(proof.arbLoop.pr14Verdict.confidence, 0.97)
  assert.ok(proof.nextPriorityTrack.includes('Playbook 01') || proof.rankedTracks.length === 7)
})

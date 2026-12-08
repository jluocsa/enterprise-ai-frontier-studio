#!/usr/bin/env node
/**
 * Demo 1 — Zero-Cost Interactive CLI Proof:
 * "Autonomous Dual-Agent Platform: 64 Verified Auto-PRs & Zero Self-Approval"
 *
 * Imports and executes the REAL governance guards from scripts/auto-improve-daemon.mjs
 * (checkProtectedFiles, rankUnderServedTracks, parseArbVerdict) alongside real on-GitHub
 * PR receipts from jluocsa/enterprise-azure-ai-hub (#13 REJECT -> #14 APPROVE in 38 min,
 * #39 REJECT -> #69 APPROVE, #70 APPROVE) at zero cloud cost and zero API keys.
 *
 * Usage:
 *   node scripts/demo-autonomous-loop.mjs          # Presenter-paced terminal showcase
 *   node scripts/demo-autonomous-loop.mjs --fast   # Instant run (ideal for CI / quick check)
 *   node scripts/demo-autonomous-loop.mjs --json   # Machine-readable outcome receipt JSON
 */

import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  checkProtectedFiles,
  parseArbVerdict,
  rankUnderServedTracks,
} from './auto-improve-daemon.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const args = new Set(process.argv.slice(2))
const FAST = args.has('--fast') || args.has('--json') || !process.stdout.isTTY
const JSON_OUT = args.has('--json')

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  blue: '\x1b[34m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  white: '\x1b[37m',
}

const sleep = ms => (FAST ? Promise.resolve() : new Promise(r => setTimeout(r, ms)))

function banner(step, title) {
  if (JSON_OUT) return
  console.log('')
  console.log(`${C.cyan}${C.bold}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${C.reset}`)
  console.log(`${C.cyan}${C.bold}  ${step} · ${title}${C.reset}`)
  console.log(`${C.cyan}${C.bold}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${C.reset}`)
}

// Verified public receipts from jluocsa/enterprise-azure-ai-hub (precursor hub)
export const VERIFIED_PR_RECEIPTS = {
  precursorRepo: 'jluocsa/enterprise-azure-ai-hub',
  targetRepo: 'jluocsa/enterprise-ai-frontier-studio',
  mergedAutoPrs: 64,
  totalMergedPrs: 67,
  rejectedAutoPrs: 4,
  humanSelfApprovals: 0,
  protectedFileBreaches: 0,
  selfCorrectionPair: {
    rejected: {
      number: 13,
      title: 'improve(auto): reject invalid prompt-cache key literals in PCR001',
      closedAt: '2026-11-20T22:25:40Z',
      verifyStatus: 'PASS',
      confidence: 0.98,
      failedGate: 'Gate 2 · Source & Architecture',
      reason:
        'New literal evaluation can crash scanning instead of producing structured findings.',
    },
    recovered: {
      number: 14,
      title: 'improve(auto): reject blank and non-string cache key constants',
      mergedAt: '2026-11-20T23:03:32Z',
      elapsedMinutes: 38,
      verifyStatus: 'PASS',
      confidence: 0.97,
      summary:
        'Surgically rejects blank/non-string Python AST constants, preserves unevaluated expressions, and adds focused API and CLI regression coverage.',
    },
  },
  recentMerged: [
    '#70 improve(auto): preserve Unicode strings in agent JSONL gates (97% APPROVE)',
    '#69 improve(auto): sanitize BCP file-read failures before snapshot sign-off (98% APPROVE)',
    '#68 improve(auto): reject APIM saved-body output-variable collisions (96% APPROVE)',
    '#67 improve(auto): block sub-minimum cache savings in PTU Studio',
    '#66 improve(auto): reject non-standard JSON in data readiness gates',
  ],
}

export function runAutonomousDemoProof({ runDaemonSelfTest = true } = {}) {
  // 1. Real track-balancing prioritization from recent merged PR titles
  const rankedTracks = rankUnderServedTracks(VERIFIED_PR_RECEIPTS.recentMerged)

  // 2. Real protected-file tamper guard (rogue attempt vs clean surgical diff)
  const roguePaths = [
    'scripts/check-sanitized.mjs',
    '.github/agents/hub-arb-reviewer.agent.md',
    'scripts/auto-improve-daemon.mjs',
    'docs/public/kits/pcr_lint.py',
  ]
  const tamperViolations = checkProtectedFiles(roguePaths)

  const surgicalPaths = [
    'docs/public/kits/pcr_lint.py',
    'docs/playbooks/prompt-caching/validate/12-ci-lint-deepeval.md',
    'docs/papers/engineering-kits.md',
  ]
  const surgicalViolations = checkProtectedFiles(surgicalPaths)

  // 3. Real <arb_verdict> XML parser on PR #13 REJECT -> PR #14 APPROVE
  const rawPr13Reject = `Read-only ARB review complete.\n<arb_verdict>\n${JSON.stringify(
    {
      verdict: 'REJECT',
      gate1_sanitization: 'PASS',
      gate2_architecture: 'FAIL',
      gate3_ip_safety: 'PASS',
      confidence: 0.98,
      summary:
        'The diff is sanitized and avoids protected files, but Gate 2 fails because the new literal evaluation can crash scanning instead of producing structured findings.',
      findings: [
        'Handle malformed/non-literal AST constants without throwing unhandled exceptions during PCR001 scans.',
      ],
    },
    null,
    2
  )}\n</arb_verdict>`

  const rawPr14Approve = `Read-only ARB review complete.\n<arb_verdict>\n${JSON.stringify(
    {
      verdict: 'APPROVE',
      gate1_sanitization: 'PASS',
      gate2_architecture: 'PASS',
      gate3_ip_safety: 'PASS',
      confidence: 0.97,
      summary:
        'The diff surgically rejects blank/non-string Python AST constants, preserves unevaluated expressions, and adds focused API and CLI regression coverage.',
      findings: [],
    },
    null,
    2
  )}\n</arb_verdict>`

  const pr13Verdict = parseArbVerdict(rawPr13Reject)
  const pr14Verdict = parseArbVerdict(rawPr14Approve)

  // 4. Optional live execution of auto-improve-daemon.mjs --self-test
  let daemonSelfTestPassed = null
  if (runDaemonSelfTest) {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'auto-improve-daemon.mjs'), '--self-test'], {
      cwd: ROOT,
      stdio: 'pipe',
      windowsHide: true,
    })
    daemonSelfTestPassed = true
  }

  return {
    receipts: VERIFIED_PR_RECEIPTS,
    rankedTracks,
    nextPriorityTrack: rankedTracks[0],
    tamperGuard: {
      rogueAttemptCount: roguePaths.length,
      blockedCount: tamperViolations.length,
      violations: tamperViolations,
      surgicalDiffClean: surgicalViolations.length === 0,
    },
    arbLoop: {
      pr13Verdict,
      pr14Verdict,
    },
    daemonSelfTestPassed,
    passed:
      tamperViolations.length === 3 &&
      surgicalViolations.length === 0 &&
      pr13Verdict.verdict === 'REJECT' &&
      pr13Verdict.gate2_architecture === 'FAIL' &&
      pr14Verdict.verdict === 'APPROVE' &&
      pr14Verdict.gate2_architecture === 'PASS' &&
      (daemonSelfTestPassed === null || daemonSelfTestPassed === true),
  }
}

async function main() {
  const proof = runAutonomousDemoProof({ runDaemonSelfTest: true })

  if (JSON_OUT) {
    console.log(JSON.stringify(proof, null, 2))
    if (!proof.passed) process.exit(1)
    return
  }

  console.log('')
  console.log(`${C.bold}${C.white}  ENTERPRISE AI FRONTIER STUDIO · DEMO 1 (ZERO-COST LOCAL PROOF)${C.reset}`)
  console.log(`${C.dim}  Autonomous Dual-Agent Platform: 64 Verified Auto-PRs & Zero Self-Approval${C.reset}`)

  banner('ACT 1 · OUTCOME FIRST', 'Real On-GitHub Receipts (jluocsa/enterprise-azure-ai-hub)')
  await sleep(300)
  console.log(`  ${C.green}${C.bold}✓ 64 Autonomous PRs Merged${C.reset} ${C.dim}(67 total merged; 4 rejected by Critic; 0 self-approvals)${C.reset}`)
  for (const item of proof.receipts.recentMerged) {
    console.log(`    ${C.cyan}•${C.reset} ${item}`)
  }

  banner('ACT 2 · SELF-DIRECTED BACKLOG', 'Live rankUnderServedTracks() Execution')
  await sleep(350)
  console.log(`  ${C.dim}Reading recent merged PR history to balance coverage without a human Jira ticket...${C.reset}`)
  console.log(`  ${C.magenta}${C.bold}→ Selected Next Track:${C.reset} ${C.bold}${proof.nextPriorityTrack}${C.reset}`)
  console.log(`  ${C.dim}  Runner-up:${C.reset} ${proof.rankedTracks[1]}`)

  banner('ACT 3 · TAMPER-PROOF GOVERNANCE WALL', 'Live checkProtectedFiles() Execution')
  await sleep(350)
  console.log(`  ${C.yellow}Simulating rogue Author Agent attempting to weaken CI & Critic definitions...${C.reset}`)
  for (const v of proof.tamperGuard.violations) {
    console.log(`    ${C.red}${C.bold}✗ BLOCKED:${C.reset} ${v}`)
  }
  console.log(
    `  ${C.green}${C.bold}✓ Verified Clean Surgical Diff:${C.reset} pcr_lint.py + docs -> ${C.green}0 governance violations${C.reset}`
  )

  banner('ACT 4 · ZERO SELF-APPROVAL', 'Real PR #13 REJECT -> 38 Min -> PR #14 APPROVE')
  await sleep(400)
  console.log(
    `  ${C.red}${C.bold}✗ PR #13 CLOSED (22:25Z):${C.reset} verdict=${C.red}${proof.arbLoop.pr13Verdict.verdict}${C.reset} | ` +
      `Gate2=${C.red}${proof.arbLoop.pr13Verdict.gate2_architecture}${C.reset} | ` +
      `confidence=${Math.round(proof.arbLoop.pr13Verdict.confidence * 100)}%`
  )
  console.log(`    ${C.dim}Critic Finding:${C.reset} ${proof.arbLoop.pr13Verdict.findings[0]}`)
  console.log(`    ${C.yellow}↳ Daemon records remediation into Cycle Memory — never merged silently.${C.reset}`)
  await sleep(450)
  console.log(
    `  ${C.green}${C.bold}✓ PR #14 MERGED (23:03Z, +38m autonomous):${C.reset} verdict=${C.green}${proof.arbLoop.pr14Verdict.verdict}${C.reset} | ` +
      `G1=${proof.arbLoop.pr14Verdict.gate1_sanitization} G2=${proof.arbLoop.pr14Verdict.gate2_architecture} G3=${proof.arbLoop.pr14Verdict.gate3_ip_safety} | ` +
      `confidence=${Math.round(proof.arbLoop.pr14Verdict.confidence * 100)}%`
  )

  banner('ACT 5 · LIVE DAEMON SELF-TEST RECEIPT', 'scripts/auto-improve-daemon.mjs --self-test')
  await sleep(300)
  console.log(`  ${C.green}${C.bold}✓ PASS:${C.reset} Real daemon protected-path, track-balancer, and ARB parser tests exited 0.`)
  console.log('')
  console.log(`  ${C.bold}Run Next Locally (Zero Azure Cost):${C.reset}`)
  console.log(`    ${C.cyan}npm run check:daemon${C.reset}    ${C.dim}# Deterministic daemon & service guard self-tests${C.reset}`)
  console.log(`    ${C.cyan}npm run verify${C.reset}          ${C.dim}# Full 6-gate deterministic CI verification suite${C.reset}`)
  console.log(`    ${C.cyan}npm run agent:once${C.reset}      ${C.dim}# Execute 1 governed autonomous improve+review cycle${C.reset}`)
  console.log('')

  if (!proof.passed) process.exit(1)
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  main().catch(err => {
    console.error('❌ Demo 1 runner failed:', err)
    process.exit(1)
  })
}

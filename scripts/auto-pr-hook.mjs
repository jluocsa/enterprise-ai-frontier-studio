#!/usr/bin/env node
/**
 * Enterprise AI Frontier Studio — Automatic Zero-Step Git `pre-push` PR Hook
 *
 * Installed via `npm run hooks:install` (or automatically on `npm install` via `prepare`).
 *
 * Behavior:
 *   1. Escape hatches: skips immediately when `BYPASS_PR_HOOK=1`, `CI=1`, pushing tags,
 *      branch deletes, `gh-pages`, `improve/auto-*`, or non-`origin` remotes.
 *   2. Direct `git push` on `main`: runs local sanitization check, automatically redirects
 *      commits onto a `ship/<slug>-<stamp>` branch, pushes it, opens a Pull Request authored
 *      by your GitHub user, resets clean local `main` back to `origin/main`, and cancels the
 *      raw direct push so GitHub Actions verifies, ARB-approves, squash-merges & deploys Pages.
 *   3. Normal `git push` on any feature branch: runs local sanitization check, ensures the
 *      branch is pushed, automatically opens a Pull Request if none is open yet, and exits 0.
 */

import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildPrBody, slugifyBranch } from './ship-pr.mjs'

const SELF = path.resolve(fileURLToPath(import.meta.url))
const ROOT = path.resolve(path.dirname(SELF), '..')
const ZERO_SHA = '0000000000000000000000000000000000000000'

function runCmd(cmd, args, { cwd = ROOT, env = process.env, allowFail = false, inherit = false } = {}) {
  const res = spawnSync(cmd, args, {
    cwd,
    env,
    encoding: 'utf8',
    stdio: inherit ? 'inherit' : 'pipe',
    windowsHide: true,
    maxBuffer: 20 * 1024 * 1024,
  })
  if (res.error && !allowFail) throw res.error
  if (res.status !== 0 && !allowFail) {
    throw new Error(`${cmd} ${args.join(' ')} exited ${res.status}: ${(res.stderr || res.stdout || '').trim().slice(0, 600)}`)
  }
  return res
}

function formatStamp(date = new Date()) {
  const pad = n => String(n).padStart(2, '0')
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
}

export function parsePrePushStdin(stdinText) {
  const updates = []
  for (const rawLine of String(stdinText || '').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line) continue
    const parts = line.split(/\s+/)
    if (parts.length < 4) continue
    updates.push({
      localRef: parts[0],
      localSha: parts[1],
      remoteRef: parts[2],
      remoteSha: parts[3],
    })
  }
  return updates
}

export function classifyPrePushAction(update, remoteName = 'origin', env = process.env) {
  if (env.BYPASS_PR_HOOK === '1' || env.CI === '1') {
    return { action: 'pass', reason: 'bypassed via env' }
  }
  if (remoteName !== 'origin') {
    return { action: 'pass', reason: `non-origin remote (${remoteName})` }
  }
  if (!update || update.localSha === ZERO_SHA || !update.localRef.startsWith('refs/heads/')) {
    return { action: 'pass', reason: 'delete or non-branch ref' }
  }
  const branch = update.localRef.slice('refs/heads/'.length)
  if (branch === 'gh-pages' || branch.startsWith('improve/auto-')) {
    return { action: 'pass', reason: `managed branch (${branch})` }
  }
  if (branch === 'main' && update.remoteRef === 'refs/heads/main') {
    return { action: 'redirect-main-to-pr', branch }
  }
  return { action: 'ensure-feature-pr', branch }
}

function runSanitizeCheck() {
  runCmd(process.execPath, [path.join(ROOT, 'scripts', 'check-sanitized.mjs')], { inherit: true })
}

function hasOpenPr(branch) {
  const res = runCmd('gh', ['pr', 'view', branch, '--json', 'state,url,number'], { allowFail: true })
  if (res.status !== 0 || !res.stdout.trim()) return null
  try {
    const pr = JSON.parse(res.stdout)
    if (String(pr.state || '').toUpperCase() === 'OPEN') return pr
  } catch {}
  return null
}

function openPrForBranch(branch, title) {
  const changedFiles = runCmd('git', ['diff', '--name-only', `origin/main...${branch}`], { allowFail: true })
    .stdout.split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean)

  const body = buildPrBody({
    title,
    branch,
    changedFiles,
    noAutoMerge: false,
    draft: false,
  })
  const created = runCmd(
    'gh',
    ['pr', 'create', '--base', 'main', '--head', branch, '--title', title, '--body', body],
    { allowFail: true }
  )
  if (created.status !== 0) {
    throw new Error(`gh pr create failed: ${(created.stderr || created.stdout || '').trim()}`)
  }
  return created.stdout.trim()
}

function runSelfTest() {
  const parsed = parsePrePushStdin(
    'refs/heads/main 1111111111111111111111111111111111111111 refs/heads/main 2222222222222222222222222222222222222222\n'
  )
  if (parsed.length !== 1 || parsed[0].localRef !== 'refs/heads/main') {
    throw new Error(`Failed parsing pre-push stdin: ${JSON.stringify(parsed)}`)
  }

  const mainAct = classifyPrePushAction(parsed[0], 'origin', {})
  if (mainAct.action !== 'redirect-main-to-pr') {
    throw new Error(`Expected redirect-main-to-pr, got ${JSON.stringify(mainAct)}`)
  }

  const bypassAct = classifyPrePushAction(parsed[0], 'origin', { BYPASS_PR_HOOK: '1' })
  if (bypassAct.action !== 'pass') {
    throw new Error(`Expected pass when BYPASS_PR_HOOK=1, got ${JSON.stringify(bypassAct)}`)
  }

  const pagesAct = classifyPrePushAction(
    { localRef: 'refs/heads/gh-pages', localSha: 'aaaa', remoteRef: 'refs/heads/gh-pages', remoteSha: 'bbbb' },
    'origin',
    {}
  )
  if (pagesAct.action !== 'pass') {
    throw new Error(`Expected pass for gh-pages, got ${JSON.stringify(pagesAct)}`)
  }

  const featAct = classifyPrePushAction(
    { localRef: 'refs/heads/feat/badge', localSha: 'aaaa', remoteRef: 'refs/heads/feat/badge', remoteSha: ZERO_SHA },
    'origin',
    {}
  )
  if (featAct.action !== 'ensure-feature-pr' || featAct.branch !== 'feat/badge') {
    throw new Error(`Expected ensure-feature-pr, got ${JSON.stringify(featAct)}`)
  }

  const deleteAct = classifyPrePushAction(
    { localRef: '(delete)', localSha: ZERO_SHA, remoteRef: 'refs/heads/old', remoteSha: 'aaaa' },
    'origin',
    {}
  )
  if (deleteAct.action !== 'pass') {
    throw new Error(`Expected pass for delete ref, got ${JSON.stringify(deleteAct)}`)
  }

  console.log('✅ auto-pr-hook.mjs self-test PASSED (pre-push stdin parser, main redirect, feature auto-PR & bypass guards verified).')
}

function main() {
  if (process.argv.includes('--self-test')) {
    runSelfTest()
    return
  }

  const remoteName = process.argv[2] || 'origin'
  let stdinText = ''
  try {
    stdinText = fs.readFileSync(0, 'utf8')
  } catch {}

  const updates = parsePrePushStdin(stdinText)
  if (updates.length === 0) return

  let redirectedMain = false
  for (const update of updates) {
    const decision = classifyPrePushAction(update, remoteName, process.env)
    if (decision.action === 'pass') continue

    if (decision.action === 'redirect-main-to-pr') {
      runCmd('git', ['fetch', 'origin', 'main'], { allowFail: true })
      const ahead = Number(
        runCmd('git', ['rev-list', '--count', `origin/main..${update.localSha}`], { allowFail: true }).stdout.trim() || '0'
      )
      if (ahead === 0) continue

      console.log('🛡️  Auto-PR Hook: redirecting direct push on `main` into an automated PR...')
      runSanitizeCheck()

      const title = runCmd('git', ['log', '-1', '--format=%s', update.localSha]).stdout.trim() || 'chore: hub update'
      const prBranch = `ship/${slugifyBranch(title)}-${formatStamp()}`
      runCmd('git', ['branch', prBranch, update.localSha])
      runCmd('git', ['push', '-u', 'origin', prBranch], {
        env: { ...process.env, BYPASS_PR_HOOK: '1' },
        inherit: true,
      })

      const prUrl = openPrForBranch(prBranch, title)
      console.log(`🚀 Opened automated PR: ${prUrl}`)
      console.log('   GitHub Actions will now verify, ARB-approve, squash-merge into `main`, and publish GitHub Pages.')

      const dirty = runCmd('git', ['status', '--porcelain'], { allowFail: true }).stdout.trim()
      const curBranch = runCmd('git', ['branch', '--show-current'], { allowFail: true }).stdout.trim()
      if (!dirty && curBranch === 'main') {
        runCmd('git', ['reset', '--hard', 'origin/main'], { allowFail: true })
        console.log('   Reset clean local `main` to `origin/main` (run `git pull` once the PR auto-merges).')
      }
      redirectedMain = true
      continue
    }

    if (decision.action === 'ensure-feature-pr') {
      const branch = decision.branch
      runSanitizeCheck()

      const existing = hasOpenPr(branch)
      if (existing) {
        console.log(`ℹ️  Auto-PR Hook: updating existing open PR #${existing.number} (${existing.url}).`)
        continue
      }

      // Push branch first with bypass so `gh pr create` sees the remote ref, then let outer push succeed cleanly.
      runCmd('git', ['push', '-u', 'origin', branch], {
        env: { ...process.env, BYPASS_PR_HOOK: '1' },
        inherit: true,
      })

      const title = runCmd('git', ['log', '-1', '--format=%s', update.localSha]).stdout.trim() || `chore: ${branch}`
      try {
        const prUrl = openPrForBranch(branch, title)
        console.log(`🚀 Auto-PR Hook: opened PR automatically -> ${prUrl}`)
        console.log('   GitHub Actions will now verify, ARB-approve, squash-merge into `main`, and publish GitHub Pages.')
      } catch (err) {
        console.warn(`⚠️  Auto-PR Hook: pushed branch \`${branch}\`, but local \`gh pr create\` failed (${err.message}). GitHub Actions \`auto-open-pr\` will open the PR automatically.`)
      }
    }
  }

  if (redirectedMain) {
    console.log('ℹ️  Direct push to `origin/main` intentionally stopped (set BYPASS_PR_HOOK=1 to force a direct push).')
    process.exit(1)
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  try {
    main()
  } catch (err) {
    console.error(`❌ auto-pr-hook failed: ${err.message}`)
    process.exit(1)
  }
}

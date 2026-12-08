import { spawn, execFileSync } from 'node:child_process'

// Starts the site for a test run, with fake or empty service keys so a test can
// never send a real email or write to a real database, even on a machine whose
// .env.local holds live keys.
const SAFE_ENV = {
  RESEND_API_KEY: 're_test_not_a_real_key',
  NEXT_PUBLIC_SUPABASE_URL: '',
  SUPABASE_SERVICE_ROLE_KEY: '',
  BREVO_API_KEY: '',
  UPSTASH_REDIS_REST_URL: '',
  UPSTASH_REDIS_REST_TOKEN: '',
  NEXT_PUBLIC_GA_MEASUREMENT_ID: '',
}

export async function startSite(mode, port) {
  const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', mode, '-p', String(port)], {
    env: { ...process.env, ...SAFE_ENV },
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: process.platform !== 'win32',
  })
  let log = ''
  child.stdout.on('data', (d) => (log += d))
  child.stderr.on('data', (d) => (log += d))

  // Next starts helper processes, so the whole group has to be stopped.
  const stop = () => {
    if (child.exitCode !== null) return
    try {
      if (process.platform === 'win32') execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
      else process.kill(-child.pid, 'SIGKILL')
    } catch {}
  }

  const url = `http://localhost:${port}`
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) break
    // "Ready" is checked too, so another server already on this port is not mistaken for ours.
    if (log.includes('Ready')) {
      try {
        await fetch(`${url}/robots.txt`)
        return { url, stop }
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  stop()
  throw new Error(`The site did not start (next ${mode}).\n${log}`)
}

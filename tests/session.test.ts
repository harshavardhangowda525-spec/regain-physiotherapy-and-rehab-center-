import { describe, expect, it } from 'vitest'
import { signSession, verifySession } from '@/lib/session'
import { safeEqual, verifyPassword } from '@/lib/password'
import { randomBytes, scryptSync } from 'node:crypto'

const SECRET = 'x'.repeat(40)

describe('admin sessions', () => {
  it('round-trips a valid token', async () => {
    const t = await signSession('clinic', SECRET)
    expect((await verifySession(t, SECRET))?.sub).toBe('clinic')
  })
  it('rejects a tampered token', async () => {
    const t = await signSession('clinic', SECRET)
    const [body, sig] = t.split('.')
    const forged = Buffer.from(JSON.stringify({ sub: 'attacker', role: 'admin', exp: Date.now() + 1e9 })).toString('base64url')
    expect(await verifySession(`${forged}.${sig}`, SECRET)).toBeNull()
    expect(await verifySession(`${body}.${sig}x`, SECRET)).toBeNull()
  })
  it('rejects a token signed with another secret', async () => {
    expect(await verifySession(await signSession('clinic', 'y'.repeat(40)), SECRET)).toBeNull()
  })
  it('rejects an expired token', async () => {
    const t = await signSession('clinic', SECRET, Date.now() - 9 * 3600_000)
    expect(await verifySession(t, SECRET)).toBeNull()
  })
  it('rejects when no secret is configured', async () => {
    expect(await verifySession(await signSession('clinic', SECRET), null)).toBeNull()
  })
})

describe('passwords', () => {
  const salt = randomBytes(16)
  const stored = `scrypt$16384$8$1$${salt.toString('base64')}$${scryptSync('correct horse battery', salt, 32, { N: 16384, r: 8, p: 1 }).toString('base64')}`
  it('verifies the right password', () => expect(verifyPassword('correct horse battery', stored)).toBe(true))
  it('rejects the wrong password', () => expect(verifyPassword('wrong', stored)).toBe(false))
  it('rejects malformed hashes', () => expect(verifyPassword('x', 'plain')).toBe(false))
  it('compares usernames in constant time', () => {
    expect(safeEqual('clinic', 'clinic')).toBe(true)
    expect(safeEqual('clinic', 'clinik')).toBe(false)
  })
})

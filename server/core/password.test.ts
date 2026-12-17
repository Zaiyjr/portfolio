import { describe, expect, it } from 'vitest'
import { hashAdminPassword, verifyAdminPasswordHash } from './password'

describe('admin password hashing', () => {
  it('hashes with a random salt and verifies the right password', async () => {
    const first = await hashAdminPassword('correct horse battery staple')
    const second = await hashAdminPassword('correct horse battery staple')

    expect(first).toMatch(/^scrypt\$[0-9a-f]{32}\$[0-9a-f]{128}$/)
    expect(first).not.toBe(second)

    await expect(verifyAdminPasswordHash('correct horse battery staple', first)).resolves.toBe(true)
    await expect(verifyAdminPasswordHash('wrong password', first)).resolves.toBe(false)
  })

  it('rejects malformed stored hashes without throwing', async () => {
    for (const bad of ['', 'plain-text', 'scrypt$only-two', 'bcrypt$aa$bb', 'scrypt$zz$bb', 'scrypt$aa$']) {
      await expect(verifyAdminPasswordHash('anything', bad)).resolves.toBe(false)
    }
  })
})

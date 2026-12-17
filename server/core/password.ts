import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const scryptAsync = promisify(scrypt)
const KEY_LENGTH = 64
const PREFIX = 'scrypt'
const SALT_BYTES = 16

/** Hash a password as scrypt$<saltHex>$<hashHex> using Node's scrypt. */
export async function hashAdminPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES)
  const derived = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer
  return `${PREFIX}$${salt.toString('hex')}$${derived.toString('hex')}`
}

/** Constant-time check of a password against a stored hash. Malformed hashes never match. */
export async function verifyAdminPasswordHash(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.trim().split('$')
  if (parts.length !== 3 || parts[0] !== PREFIX || !parts[1] || !parts[2]) return false
  if (!/^[0-9a-f]+$/i.test(parts[1]) || !/^[0-9a-f]+$/i.test(parts[2])) return false

  const salt = Buffer.from(parts[1], 'hex')
  const expected = Buffer.from(parts[2], 'hex')
  if (salt.length === 0 || expected.length === 0) return false

  const derived = (await scryptAsync(password, salt, expected.length)) as Buffer
  return derived.length === expected.length && timingSafeEqual(derived, expected)
}

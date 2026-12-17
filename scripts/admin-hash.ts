import { hashAdminPassword } from '../server/core/password'

const password = process.argv[2]

if (!password || password.length < 8) {
  console.error('Usage: npm run admin:hash -- <password> (at least 8 characters)')
  process.exit(1)
}

console.log(await hashAdminPassword(password))

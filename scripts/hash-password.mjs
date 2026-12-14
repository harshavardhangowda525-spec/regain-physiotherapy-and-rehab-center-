// Usage: npm run hash-password -- "a-strong-password"
// Prints a value for the ADMIN_PASSWORD_HASH environment variable.
import { randomBytes, scryptSync } from 'node:crypto'

const pw = process.argv[2]
if (!pw || pw.length < 12) {
  console.error('Please provide a password of at least 12 characters:  npm run hash-password -- "your-password"')
  process.exit(1)
}
const N = 16384, r = 8, p = 1
const salt = randomBytes(16)
const hash = scryptSync(pw, salt, 32, { N, r, p })
const value = `scrypt$${N}$${r}$${p}$${salt.toString('base64')}$${hash.toString('base64')}`
console.log('\nVercel dashboard (paste as-is):\n  ' + value)
// Next.js expands "$" inside .env files, so escape it there.
console.log('\n.env.local (escaped):\n  ADMIN_PASSWORD_HASH="' + value.replace(/\$/g, '\\$') + '"\n')

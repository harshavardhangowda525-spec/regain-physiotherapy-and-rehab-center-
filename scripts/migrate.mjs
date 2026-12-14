// Applies db/schema.sql to DATABASE_URL. Idempotent.
import { readFileSync } from 'node:fs'
import postgres from 'postgres'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL is not set.')
  process.exit(1)
}
const sql = postgres(url, { ssl: /localhost|127\.0\.0\.1/.test(url) ? false : 'require', max: 1 })
const schema = readFileSync(new URL('../db/schema.sql', import.meta.url), 'utf8')
await sql.unsafe(schema)
console.log('Schema applied.')
await sql.end()

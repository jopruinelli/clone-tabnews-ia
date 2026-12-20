import { Pool } from 'pg'

const globalForDatabase = globalThis

function createPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL não está configurada')
  }

  return new Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 2000,
  })
}

export const databasePool = globalForDatabase.databasePool ?? createPool()

if (process.env.NODE_ENV !== 'production') {
  globalForDatabase.databasePool = databasePool
}

export async function checkDatabaseConnection() {
  await databasePool.query('SELECT 1')
}

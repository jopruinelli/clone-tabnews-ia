import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { setTimeout as delay } from 'node:timers/promises'
import pg from 'pg'

const projectRoot = process.cwd()
const environmentFilePath = `${projectRoot}/.env.development`
const environmentFile = existsSync(environmentFilePath)
  ? readFileSync(environmentFilePath, 'utf8')
  : ''
const databaseEnvironment = Object.fromEntries(
  environmentFile
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const separator = line.indexOf('=')
      return [line.slice(0, separator), line.slice(separator + 1)]
    }),
)
const testEnvironment = { ...databaseEnvironment, ...process.env }
let server
let baseUrl

async function getAvailablePort() {
  const socket = createServer()
  await new Promise((resolve, reject) => {
    socket.once('error', reject)
    socket.listen(0, '127.0.0.1', resolve)
  })
  const { port } = socket.address()
  await new Promise((resolve, reject) => {
    socket.close((error) => (error ? reject(error) : resolve()))
  })
  return port
}

async function waitForServer(child, url) {
  const deadline = Date.now() + 30_000

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `Servidor encerrou antes de iniciar (código ${child.exitCode})`,
      )
    }

    try {
      await fetch(url)
      return
    } catch {
      await delay(250)
    }
  }

  throw new Error('Servidor não ficou disponível em 30 segundos')
}

async function stopServer(child) {
  if (!child || child.exitCode !== null) return

  const stopped = new Promise((resolve) => child.once('exit', resolve))
  child.kill('SIGTERM')
  await Promise.race([stopped, delay(5_000)])
  if (child.exitCode === null) child.kill('SIGKILL')
}

describe('build de produção', () => {
  beforeAll(async () => {
    execFileSync('npm', ['run', 'build'], {
      cwd: projectRoot,
      env: testEnvironment,
      stdio: 'inherit',
    })

    const port = await getAvailablePort()
    baseUrl = `http://127.0.0.1:${port}`
    server = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
      { cwd: projectRoot, env: testEnvironment, stdio: 'ignore' },
    )

    await waitForServer(server, baseUrl)
  }, 180_000)

  afterAll(async () => {
    await stopServer(server)
  })

  it('retorna 200 e mostra “Em Construção” na home', async () => {
    const response = await fetch(baseUrl)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('<h1 id="construction-title">Em Construção</h1>')
  })

  it('retorna 200 e serve o quiz consultando o banco real', async () => {
    const response = await fetch(`${baseUrl}/quiz`)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('Desafio de fotobiomodulação')
  })

  it('retorna horário e métricas reais do PostgreSQL no status', async () => {
    const database = new pg.Pool({
      connectionString: testEnvironment.DATABASE_URL,
    })

    try {
      const expected = await database.query(`
        SELECT
          current_setting('server_version') AS version,
          current_setting('max_connections')::integer AS max_connections
      `)
      const response = await fetch(`${baseUrl}/api/v1/status`)
      const body = await response.json()

      expect(response.status).toBe(200)
      expect(Number.isNaN(Date.parse(body.updated_at))).toBe(false)
      expect(body.dependencies.database).toMatchObject({
        version: expected.rows[0].version,
        max_connections: expected.rows[0].max_connections,
      })
      expect(body.dependencies.database.opened_connections).toEqual(
        expect.any(Number),
      )
      expect(body.dependencies.database.opened_connections).toBeGreaterThan(0)
    } finally {
      await database.end()
    }
  })

  it('consulta o status sem validar a resposta', async () => {
    await fetch(`${baseUrl}/api/v1/status`)
  })

  it('retorna 503 quando a consulta do status não alcança o banco', async () => {
    const port = await getAvailablePort()
    const unavailableDatabaseServer = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
      {
        cwd: projectRoot,
        env: {
          ...testEnvironment,
          DATABASE_URL:
            'postgresql://local_user:local_password@127.0.0.1:1/clone_tabnews',
        },
        stdio: 'ignore',
      },
    )

    try {
      const unavailableBaseUrl = `http://127.0.0.1:${port}`
      await waitForServer(unavailableDatabaseServer, unavailableBaseUrl)
      const response = await fetch(`${unavailableBaseUrl}/api/v1/status`)
      const body = await response.json()

      expect(response.status).toBe(503)
      expect(body.error.message).toContain('banco de dados')
    } finally {
      await stopServer(unavailableDatabaseServer)
    }
  })

  it('retorna 404 para um endereço inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })
})

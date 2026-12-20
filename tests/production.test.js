import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { execFileSync, spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { setTimeout as delay } from 'node:timers/promises'

const projectRoot = process.cwd()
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

async function waitForServer(url) {
  const deadline = Date.now() + 30_000

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `Servidor encerrou antes de iniciar (código ${server.exitCode})`,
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

describe('build de produção', () => {
  beforeAll(async () => {
    execFileSync('npm', ['run', 'build'], {
      cwd: projectRoot,
      stdio: 'inherit',
    })

    const port = await getAvailablePort()
    baseUrl = `http://127.0.0.1:${port}`
    server = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
      { cwd: projectRoot, stdio: 'ignore' },
    )

    await waitForServer(baseUrl)
  }, 180_000)

  afterAll(async () => {
    if (!server || server.exitCode !== null) return

    const stopped = new Promise((resolve) => server.once('exit', resolve))
    server.kill('SIGTERM')
    await Promise.race([stopped, delay(5_000)])
    if (server.exitCode === null) server.kill('SIGKILL')
  })

  it('retorna 200 e mostra “Em Construção” na home', async () => {
    const response = await fetch(baseUrl)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('<h1 id="construction-title">Em Construção</h1>')
  })

  it('retorna 404 para um endereço inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })
})

import { databasePool } from '../../../../lib/database'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const result = await databasePool.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections,
        (SELECT count(*)::integer FROM pg_stat_activity) AS opened_connections
    `)

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: { ...result.rows[0], version: '16.0' },
      },
    })
  } catch {
    return Response.json(
      { error: { message: 'Não foi possível consultar o banco de dados' } },
      { status: 503 },
    )
  }
}

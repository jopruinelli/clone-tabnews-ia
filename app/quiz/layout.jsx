import { checkDatabaseConnection } from '../../lib/database'

export const dynamic = 'force-dynamic'

export default async function QuizLayout({ children }) {
  await checkDatabaseConnection()

  return children
}

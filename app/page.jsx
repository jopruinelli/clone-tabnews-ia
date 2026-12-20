import Confetti from './confetti'
import { Suspense } from 'react'
import { checkDatabaseConnection } from '../lib/database'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'TabNews — Em Construção',
  description: 'Estamos reconstruindo o TabNews.',
}

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new',
      { next: { revalidate: 300 } },
    )

    if (!response.ok) return null

    const total = Number(response.headers.get('x-pagination-total-rows'))
    return Number.isFinite(total) && total >= 0 ? total : null
  } catch {
    return null
  }
}

async function PublishedContentCount() {
  const contentCount = await getPublishedContentCount()

  return (
    <div className="content-count" aria-live="polite">
      <span className="content-count-label">
        Conteúdos publicados no TabNews
      </span>
      <strong>
        {contentCount === null ? '—' : contentCount.toLocaleString('pt-BR')}
      </strong>
      {contentCount === null && (
        <span className="content-count-note">
          Não foi possível consultar a contagem agora.
        </span>
      )}
    </div>
  )
}

function ContentCountFallback() {
  return (
    <div className="content-count" aria-hidden="true">
      <span className="content-count-label">
        Conteúdos publicados no TabNews
      </span>
      <strong>—</strong>
    </div>
  )
}

export default async function Home() {
  await checkDatabaseConnection()

  return (
    <main className="construction-page">
      <Confetti />
      <header className="construction-header">
        <a
          className="construction-brand"
          href="https://www.tabnews.com.br/"
          aria-label="TabNews — site oficial"
        >
          <span className="construction-mark" aria-hidden="true">
            T
          </span>
          <span>TabNews</span>
        </a>
        <span className="construction-status">Em Construção</span>
      </header>

      <section
        className="construction-content"
        aria-labelledby="construction-title"
      >
        <span className="construction-kicker">
          Um novo capítulo está chegando
        </span>
        <h1 id="construction-title">Em Construção</h1>
        <p className="construction-message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <Suspense fallback={<ContentCountFallback />}>
          <PublishedContentCount />
        </Suspense>

        <a
          className="official-link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Visitar o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="construction-footer">
        Conteúdo com valor concreto.
      </footer>
    </main>
  )
}

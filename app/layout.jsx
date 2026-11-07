import './globals.css'

export const metadata = {
  title: 'Clínica da Luz — Desafio de laserterapia',
  description: 'Um desafio de conhecimentos sobre fotobiomodulação na odontologia.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

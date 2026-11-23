'use client'

import { useState } from 'react'

const questions = [
  {
    topic: 'Dose-resposta',
    question:
      'Na fotobiomodulação, por que a regra “quanto mais energia, melhor” pode levar a um resultado ruim?',
    answers: [
      'A resposta é dose-dependente e pode ser bifásica: doses fora da janela eficaz podem não produzir benefício ou inibir a resposta biológica.',
      'A energia só importa em lasers cirúrgicos; na PBM basta escolher a cor da luz.',
      'Doses maiores sempre aquecem o tecido até causar necrose, mesmo em modo não térmico.',
      'A dose não tem relação com comprimento de onda, irradiância ou tempo.',
    ],
    correct: 0,
    explanation:
      'A resposta bifásica (ou hormética) descreve estimulação em uma faixa e efeito menor ou inibitório fora dela. A janela depende do tecido, do alvo, do comprimento de onda e da dosimetria; não existe uma dose universal.',
  },
  {
    topic: 'Mecanismos',
    question:
      'Qual alternativa descreve melhor um mecanismo proposto para a PBM com luz vermelha e infravermelha próxima?',
    answers: [
      'A luz cria diretamente novas mitocôndrias em minutos, sem participação de sinalização celular.',
      'A absorção por fotoaceptores celulares pode modular sinalização, espécies reativas e óxido nítrico; efeitos sobre metabolismo e ATP são investigados, mas os mecanismos não estão totalmente resolvidos.',
      'A PBM funciona apenas por aquecimento controlado do tecido, como um laser cirúrgico.',
      'O principal mecanismo comprovado é a esterilização de todo o tecido irradiado.',
    ],
    correct: 1,
    explanation:
      'Modulação de sinalização celular, NO e espécies reativas é investigada. A citocromo c oxidase é uma hipótese importante, mas o mecanismo exato segue em debate; PBM não deve ser reduzida a aquecimento ou esterilização.',
  },
  {
    topic: 'Aplicação clínica',
    question:
      'Em pacientes oncológicos com risco de mucosite oral, qual afirmação é a mais alinhada às diretrizes clínicas?',
    answers: [
      'PBM pode ser considerada em protocolos específicos de prevenção e manejo, como cuidado de suporte, com parâmetros e momento definidos pela indicação e diretriz aplicável.',
      'A PBM substitui o tratamento oncológico e os cuidados de higiene oral.',
      'Um único protocolo serve para qualquer câncer, idade, aparelho e local de aplicação.',
      'O uso só é indicado depois que a mucosite já está grave; prevenção não tem papel.',
    ],
    correct: 0,
    explanation:
      'Há suporte de diretrizes MASCC/ISOO para protocolos específicos de PBM em contextos oncológicos. Isso não substitui o cuidado multidisciplinar, e parâmetros devem corresponder à população, local e protocolo indicado.',
  },
  {
    topic: 'Aplicações menos conhecidas',
    question:
      'Além de analgesia e reparo, qual cenário odontológico tem sido investigado com PBM, embora a evidência e os protocolos ainda variem?',
    answers: [
      'Redução de xerostomia/hipossalivação e sintomas da síndrome da ardência bucal, entre outras aplicações em estudo.',
      'Regeneração garantida de esmalte perdido em dentes adultos.',
      'Eliminação definitiva de periodontite sem instrumentação ou controle de biofilme.',
      'Substituição comprovada de anestesia em qualquer procedimento invasivo.',
    ],
    correct: 0,
    explanation:
      'Xerostomia/hipossalivação e síndrome da ardência bucal são áreas de pesquisa clínica, assim como DTM e reparo. Os resultados são promissores em alguns estudos, mas não equivalem a eficácia garantida nem a protocolos universais.',
  },
  {
    topic: 'Dosimetria',
    question:
      'Para documentar e reproduzir uma aplicação, qual conjunto de dados é mais útil?',
    answers: [
      'Somente a potência nominal impressa no aparelho.',
      'Somente o tempo total de atendimento e o nome comercial do laser.',
      'Comprimento de onda, potência/irradiância, área do spot, energia ou fluência, tempo, modo, técnica/distância e localização dos pontos.',
      'A cor do feixe-guia e a sensação subjetiva do paciente.',
    ],
    correct: 2,
    explanation:
      'A dose na superfície depende de parâmetros que se relacionam: por exemplo, energia (J) = potência (W) × tempo (s), e fluência (J/cm²) também depende da área. Documentar técnica e localização ajuda a interpretar e reproduzir o protocolo.',
  },
]

const references = [
  [
    'MASCC/ISOO. Diretrizes clínicas para fotobiomodulação na prevenção da mucosite oral (2020).',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC7540329/',
  ],
  [
    'Cronshaw et al. Photobiomodulation Dose Parameters in Dentistry: A Systematic Review and Meta-Analysis (2020).',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC7711492/',
  ],
  [
    'Photobiomodulation and Oral Mucositis: A Systematic Review (2020).',
    'https://pmc.ncbi.nlm.nih.gov/articles/PMC7559189/',
  ],
  [
    'Quirk & Whelan. What Lies at the Heart of Photobiomodulation: Light, Cytochrome C Oxidase, and Nitric Oxide (2020).',
    'https://journals.sagepub.com/doi/10.1089/photob.2020.4905',
  ],
]

export default function Home() {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [finished, setFinished] = useState(false)
  const item = questions[index]
  const correct = answer === item.correct

  function advance() {
    if (index === questions.length - 1) setFinished(true)
    else {
      setIndex(index + 1)
      setAnswer(null)
    }
  }

  function restart() {
    setIndex(0)
    setAnswer(null)
    setFinished(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="shell">
      <header className="top">
        <div className="brand">
          <span className="brand-mark">✳</span>
          <span>Clínica da Luz</span>
        </div>
        <div className="top-note">Caderno de aprendizagem · Odontologia</div>
      </header>

      <div className="layout">
        <section className="intro">
          <div className="eyebrow">Desafio de fotobiomodulação</div>
          <h1>
            Conhecimento
            <br />
            que <em>ilumina.</em>
          </h1>
          <p>
            Cinco perguntas para consolidar conceitos e aplicações da
            laserterapia na odontologia. Leia o raciocínio de cada resposta e
            avance no seu ritmo.
          </p>
          <div className="meta">
            <span className="pill">◷ &nbsp;3–5 minutos</span>
            <span className="pill">✦ &nbsp;5 questões</span>
            <span className="pill">↗ &nbsp;Nível avançado</span>
          </div>
          <div className="tip">
            Este quiz é um recurso de estudo. Parâmetros clínicos devem seguir a
            indicação, o equipamento, as diretrizes aplicáveis e o julgamento
            profissional.
          </div>
        </section>

        <section className="game" aria-live="polite">
          {!finished ? (
            <div>
              <div className="game-top">
                <div className="game-progress">
                  <div className="counter">
                    Questão{' '}
                    <strong>{String(index + 1).padStart(2, '0')}</strong>{' '}
                    <span>/ 05</span>
                  </div>
                  <div className="track">
                    <span
                      style={{
                        width: `${((index + (answer !== null ? 1 : 0)) / questions.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="tag">{item.topic}</div>
              </div>
              <h2 className="question">{item.question}</h2>
              <div className="options">
                {item.answers.map((option, n) => {
                  const state =
                    answer === null
                      ? ''
                      : n === item.correct
                        ? ' correct'
                        : n === answer
                          ? ' wrong'
                          : ''
                  return (
                    <button
                      className={`option${state}`}
                      disabled={answer !== null}
                      onClick={() => setAnswer(n)}
                      key={option}
                    >
                      <span className="letter">
                        {String.fromCharCode(65 + n)}
                      </span>
                      <span>{option}</span>
                    </button>
                  )
                })}
              </div>
              {answer !== null && (
                <div className={`feedback show${correct ? '' : ' wrong-fb'}`}>
                  <b>{correct ? 'Muito bem!' : 'Vamos consolidar.'}</b>
                  {item.explanation}
                </div>
              )}
              <div className="actions">
                <span className="hint">
                  {answer === null
                    ? 'Escolha a melhor resposta.'
                    : correct
                      ? 'Resposta correta.'
                      : 'A resposta certa está destacada.'}
                </span>
                <button
                  className="btn"
                  disabled={answer === null}
                  onClick={advance}
                >
                  {index === questions.length - 1
                    ? 'Ver certificado　→'
                    : 'Continuar　→'}
                </button>
              </div>
            </div>
          ) : (
            <div className="finish show">
              <div className="eyebrow finish-eyebrow">Jornada concluída</div>
              <h2>Você chegou até aqui.</h2>
              <p>
                Conhecimento se constrói pergunta por pergunta. Seu compromisso
                com o aprendizado é um ótimo começo para se tornar uma excelente
                profissional.
              </p>
              <div className="cert">
                <div className="seal">✳</div>
                <small>Certificado de jornada de aprendizagem</small>
                <h3>Fotobiomodulação na odontologia</h3>
                <div
                  className="person"
                  contentEditable
                  suppressContentEditableWarning
                  role="textbox"
                  aria-label="Nome para o certificado"
                >
                  Dra. Dentista
                </div>
                <p>
                  Concluiu com sucesso o desafio de conhecimentos sobre
                  fundamentos, parâmetros e aplicações da laserterapia.
                </p>
                <div className="cert-foot">
                  <span>5 questões concluídas</span>
                  <span>Conhecimento em construção</span>
                </div>
              </div>
              <div className="actions center">
                <button className="btn" onClick={() => window.print()}>
                  Imprimir certificado
                </button>
                <button className="btn secondary" onClick={restart}>
                  Refazer o desafio
                </button>
              </div>
              <div className="source-line">
                Certificado simbólico de estudo; não representa habilitação,
                título ou certificação profissional.
              </div>
            </div>
          )}
        </section>
      </div>

      <details className="references">
        <summary>Referências para continuar estudando</summary>
        <ol className="refs">
          {references.map(([title, url]) => (
            <li key={url}>
              {title}{' '}
              <a href={url} target="_blank" rel="noreferrer">
                Acessar fonte
              </a>
              .
            </li>
          ))}
          <li>
            Revisões sobre xerostomia, síndrome da ardência bucal e DTM apontam
            achados promissores, mas protocolos e certeza da evidência variam;
            interpretar cada aplicação com cautela e consultar literatura atual.
          </li>
        </ol>
      </details>
    </main>
  )
}

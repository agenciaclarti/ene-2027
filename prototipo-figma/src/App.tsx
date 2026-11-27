import { useEffect, useState } from 'react'

const CTA_TARGET = '#lista-de-interesse'

const productJourney = [
  {
    number: '01',
    title: 'Produto de entrada',
    text: 'Workshops, masterclasses e aulas introdutórias.',
  },
  {
    number: '02',
    title: 'Formação profissional',
    text: 'Cursos para iniciantes e formação de novas profissionais.',
  },
  {
    number: '03',
    title: 'Especializações',
    text: 'Aperfeiçoamentos e treinamentos avançados.',
  },
  {
    number: '04',
    title: 'Produtos digitais',
    text: 'Cursos online, comunidades e materiais educacionais.',
  },
  {
    number: '05',
    title: 'Produtos premium',
    text: 'Mentorias, consultorias e acompanhamento.',
  },
  {
    number: '06',
    title: 'Expansão empresarial',
    text: 'Eventos próprios, imersões e escala.',
  },
]

const deliverables = [
  'Esteira de produtos educacionais estruturada',
  'Definição do público-alvo',
  'Posicionamento como educadora',
  'Estrutura de precificação',
  'Estratégia de marketing e vendas',
  'Planejamento de lançamento',
  'Plano de execução para os próximos 90 dias',
]

const profiles = [
  {
    label: '01 — Nail Designer',
    title: 'Você já domina a técnica.',
    text: 'Agora quer parar de depender somente da agenda e transformar sua experiência em uma nova fonte de receita.',
  },
  {
    label: '02 — Educadora',
    title: 'Você já ensina.',
    text: 'Mas precisa organizar seus produtos, comunicar seu valor e vender seu conhecimento com mais estratégia.',
  },
  {
    label: '03 — Empresária',
    title: 'Você quer expandir.',
    text: 'Está pronta para construir um ecossistema de educação que cresça para além da sua presença individual.',
  },
]

const faqs = [
  {
    question: 'Quem pode participar da experiência?',
    answer:
      'A experiência foi desenhada para Nail Designers, educadoras e empresárias da educação que desejam estruturar ou expandir seus produtos educacionais.',
  },
  {
    question: 'Onde será realizado o encontro?',
    answer:
      'O encontro será presencial em Alphaville, São Paulo. O endereço oficial será informado assim que estiver confirmado.',
  },
  {
    question: 'Qual será o horário da programação?',
    answer: 'A programação detalhada e os horários ainda serão divulgados.',
  },
  {
    question: 'Haverá certificado?',
    answer: 'Informação pendente de confirmação comercial.',
  },
  {
    question: 'A alimentação está incluída?',
    answer: 'Informação pendente de confirmação comercial.',
  },
  {
    question: 'Como funcionará a inscrição?',
    answer:
      'Os detalhes de inscrição e as condições comerciais serão divulgados no canal oficial do evento.',
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  )
}

function CtaLink({ children, inverse = false }: { children: React.ReactNode; inverse?: boolean }) {
  return (
    <a className={`cta${inverse ? ' cta--inverse' : ''}`} href={CTA_TARGET}>
      <span>{children}</span>
      <ArrowIcon />
    </a>
  )
}

function FaqItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: (typeof faqs)[number]
  index: number
  open: boolean
  onToggle: () => void
}) {
  const panelId = `faq-panel-${index}`
  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <h3>
        <button aria-controls={panelId} aria-expanded={open} onClick={onToggle}>
          <span>{item.question}</span>
          <span className="faq-icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-answer" id={panelId} hidden={!open}>
        <p>{item.answer}</p>
      </div>
    </div>
  )
}

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="ENE 2027 — início">
          <span className="brand-mark">E</span>
          <span className="brand-name">
            ESCOLHIDAS
            <small>NAILS EXPERIENCE</small>
          </span>
        </a>
        <div className="header-meta">
          <span>02 AGO 2027</span>
          <span>ALPHAVILLE — SP</span>
        </div>
        <a className="header-link" href={CTA_TARGET}>
          Quero participar <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero dark-section" id="inicio">
          <span className="hero-year" aria-hidden="true">2027</span>
          <div className="hero-visual" aria-hidden="true">
            <img
              src="/images/ene-editorial-hero.png"
              alt=""
              width="1024"
              height="1536"
              fetchPriority="high"
            />
            <span className="provisional-label">Imagem editorial provisória</span>
          </div>
          <div className="hero-content">
            <div className="hero-kicker">
              <p className="eyebrow">Uma experiência exclusiva para 50 empresárias</p>
              <span>Edição 01 · Presencial</span>
            </div>
            <h1>
              Construa sua carreira como educadora e comece a construir seu{' '}
              <em>império.</em>
            </h1>
            <div className="hero-bottom">
              <p className="hero-description">
                Saia desta experiência com sua esteira de produtos educacionais estruturada para
                começar a vender e expandir seus negócios.
              </p>
              <CtaLink>Quero ser uma das 50 escolhidas</CtaLink>
            </div>
          </div>
          <div className="hero-edition" aria-hidden="true">
            <span>ENE</span>
            <i />
            <small>Escolhidas Nails Experience</small>
          </div>
          <div className="hero-date" aria-label="Data e local">
            <span>02</span>
            <div>
              <strong>Agosto · 2027</strong>
              <small>Alphaville — São Paulo</small>
            </div>
          </div>
        </section>

        <section className="manifesto light-section section-pad" data-reveal>
          <div className="section-number">01</div>
          <div className="manifesto-heading">
            <p className="eyebrow dark">Existe um próximo nível</p>
            <h2>
              Você não precisa passar a vida inteira vendendo apenas o seu <em>tempo.</em>
            </h2>
          </div>
          <div className="manifesto-copy">
            <p className="lead">
              Sua técnica trouxe você até aqui. Mas é a estrutura que transforma conhecimento em
              negócio.
            </p>
            <p>
              Entre atender, criar conteúdo e cuidar de cada detalhe da agenda, talvez você saiba
              que pode ensinar — mas ainda não encontrou clareza para estruturar um curso, cobrar
              pelo seu conhecimento, vender e crescer.
            </p>
            <p>
              O ENE não nasce para entregar mais uma coleção de anotações. É uma experiência de
              construção e execução para você sair com decisões tomadas e um plano possível de
              colocar em movimento.
            </p>
          </div>
          <div className="manifesto-note">
            <span>Da execução técnica</span>
            <i />
            <span>à liderança de uma empresa de educação</span>
          </div>
        </section>

        <section className="journey dark-section section-pad" data-reveal>
          <div className="section-intro">
            <div>
              <span className="section-number gold">02</span>
              <p className="eyebrow">Uma empresa, múltiplas possibilidades</p>
            </div>
            <h2>Sua esteira de produtos educacionais.</h2>
            <p>
              Uma jornada desenhada para transformar conhecimento em um ecossistema de produtos
              que cresce com você.
            </p>
          </div>
          <div className="journey-axis" aria-hidden="true">
            <span>Conhecimento</span>
            <i />
            <span>Portfólio</span>
            <i />
            <span>Empresa</span>
          </div>
          <div className="journey-map">
            <svg
              className="journey-path"
              aria-hidden="true"
              preserveAspectRatio="none"
              viewBox="0 0 1200 300"
            >
              <polyline points="0,270 200,250 400,215 600,165 800,105 1000,50 1200,18" />
            </svg>
            {productJourney.map((item) => (
              <article className="journey-step" key={item.number}>
                <div className="journey-marker">
                  <span>{item.number}</span>
                </div>
                <span className="journey-level">Nível {item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="journey-caption">
            Comece com o que faz sentido agora. Construa com visão de futuro.
          </p>
        </section>

        <section className="deliverables light-section section-pad" data-reveal>
          <div className="deliverables-title">
            <span className="section-number">03</span>
            <p className="eyebrow dark">O que você começa a construir</p>
            <h2>
              Menos teoria acumulada.
              <br />
              <em>Mais negócio construído.</em>
            </h2>
            <p className="approval-note">Conteúdo proposto — sujeito à aprovação comercial.</p>
          </div>
          <ol className="deliverables-list">
            {deliverables.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{item}</strong>
                <span className="list-arrow">↗</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="profiles section-pad" data-reveal>
          <div className="profiles-intro">
            <p className="eyebrow dark">Feito para o seu próximo movimento</p>
            <h2>Para quem é esta experiência?</h2>
          </div>
          <div className="profiles-grid">
            {profiles.map((profile, index) => (
              <article className={`profile profile-${index + 1}`} key={profile.label}>
                <p>{profile.label}</p>
                <h3>{profile.title}</h3>
                <div className="profile-divider" />
                <p>{profile.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="exclusivity dark-section" data-reveal>
          <div className="fifty" aria-hidden="true">
            50
          </div>
          <div className="capacity-stamp" aria-hidden="true">
            <span>50</span>
            <small>lugares<br />presenciais</small>
          </div>
          <div className="exclusivity-copy">
            <p className="eyebrow">Intencionalmente exclusivo</p>
            <h2>
              50 empresárias.
              <br />
              <em>Um único propósito.</em>
            </h2>
            <p>
              Um ambiente próximo, profundo e desenhado para mulheres prontas para transformar
              sua autoridade em uma empresa de educação.
            </p>
            <CtaLink>Quero ser uma das escolhidas</CtaLink>
          </div>
          <div className="vertical-note">Alphaville · São Paulo · 2027</div>
        </section>

        <section className="founder light-section section-pad" data-reveal>
          <div className="founder-photo" role="img" aria-label="Espaço reservado para fotografia profissional de Thiago Mello">
            <span className="founder-initials" aria-hidden="true">TM</span>
            <div>
              <span>Retrato oficial</span>
              <p>Fotografia profissional<br />a inserir</p>
            </div>
          </div>
          <div className="founder-copy">
            <span className="section-number">04</span>
            <p className="eyebrow dark">Idealização &amp; condução</p>
            <h2>Thiago Mello</h2>
            <p className="founder-role">
              Especialista em desenvolvimento humano, estrategista comercial e mentor de
              profissionais da beleza.
            </p>
            <div className="founder-rule" />
            <p>
              Uma experiência idealizada para unir visão empresarial, posicionamento e execução
              em torno de uma nova forma de construir carreira na educação.
            </p>
          </div>
        </section>

        <section className="proof dark-section section-pad" data-reveal>
          <div className="proof-heading">
            <p className="eyebrow">Histórias que merecem ser contadas</p>
            <h2>Resultados reais, no tempo certo.</h2>
            <p>
              Este espaço receberá depoimentos, vídeos e resultados verificados. Sem promessas
              genéricas. Sem histórias emprestadas.
            </p>
          </div>
          <div className="proof-placeholder" aria-label="Espaço reservado para vídeo ou depoimento real">
            <span>Acervo em construção</span>
            <div className="play" aria-hidden="true">▶</div>
            <p>Vídeo ou depoimento real</p>
          </div>
          <p className="proof-note">Conteúdo será publicado após curadoria e autorização.</p>
        </section>

        <section className="location light-section" data-reveal>
          <div className="location-image">
            <img
              src="/images/ene-location.png"
              alt="Imagem arquitetônica provisória representando a atmosfera do local"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <span className="provisional-label">Referência visual provisória</span>
          </div>
          <div className="location-copy">
            <span className="location-date-ghost" aria-hidden="true">02</span>
            <span className="section-number">05</span>
            <p className="eyebrow dark">O encontro</p>
            <h2>Alphaville<br /><em>— São Paulo</em></h2>
            <dl>
              <div>
                <dt>Data</dt>
                <dd>02 de agosto de 2027</dd>
              </div>
              <div>
                <dt>Formato</dt>
                <dd>Experiência presencial</dd>
              </div>
              <div>
                <dt>Endereço</dt>
                <dd>A confirmar</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="faq light-section section-pad" data-reveal>
          <div className="faq-heading">
            <span className="section-number">06</span>
            <p className="eyebrow dark">Antes de decidir</p>
            <h2>Perguntas frequentes</h2>
            <p>Reunimos o que já podemos confirmar sobre a experiência.</p>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <FaqItem
                item={item}
                index={index}
                key={item.question}
                open={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? null : index)}
              />
            ))}
          </div>
        </section>

        <section className="final-cta dark-section" id="lista-de-interesse">
          <div className="final-index">ENE · 2027</div>
          <p className="eyebrow">O próximo capítulo começa aqui</p>
          <h2>
            Grandes impérios começam com <em>grandes decisões.</em>
          </h2>
          <p>
            Para quem decidiu não apenas ensinar melhor, mas construir algo maior a partir do que
            sabe.
          </p>
          <CtaLink inverse>Quero ser uma das escolhidas</CtaLink>
          <small>Canal oficial de interesse em breve.</small>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#inicio" aria-label="ENE 2027 — voltar ao início">
          <span className="brand-mark">E</span>
          <span className="brand-name">
            ESCOLHIDAS
            <small>NAILS EXPERIENCE</small>
          </span>
        </a>
        <p>02 AGO 2027 · ALPHAVILLE — SP</p>
        <p>© 2027 Escolhidas Nails Experience</p>
      </footer>
    </>
  )
}

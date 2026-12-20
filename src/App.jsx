import { useState } from 'react'
import { Route, Routes, Link } from 'react-router-dom'
import { ArrowUpRight, ArrowLeft, ArrowRight, MapPin, Phone, Mail, Clock3, ShieldCheck } from 'lucide-react'
import { doctor, treatments, reviews } from './data'
import { Foto, Lines, ScrollWords, Header, Footer, CTA, FloatingWhatsApp, useMotion, usePageLens, wa } from './components'

/* ==================== INÍCIO (curta, mais imagem que texto) ==================== */
function Home() {
  return (
    <>
      {/* Lente que se abre com a rolagem */}
      <section className="lens-hero" data-sticky>
        <div className="lens-stage">
          <div className="lens-frame"><div className="lens"><Foto slot="hero" eager sizes="100vw" /></div></div>
          <div className="lens-copy">
            <Lines as="h1" lines={['Pele que', 'continua', 'sendo sua.']} className="display" />
            <p className="lens-sub fade" data-reveal style={{ '--d': '.5s' }}>Dermatologia clínica e estética em Sorocaba, com {doctor.name}.</p>
            <div className="lens-actions fade" data-reveal style={{ '--d': '.65s' }}>
              <a className="btn" href={wa} target="_blank" rel="noreferrer"><span>Agendar consulta</span><ArrowUpRight size={17} aria-hidden="true" /></a>
              <Link className="link" to="/tratamentos">Ver tratamentos</Link>
            </div>
          </div>
          <span className="lens-hint" aria-hidden="true">role para abrir</span>
        </div>
      </section>

      {/* Faixa de tratamentos: só imagem e nome */}
      <TreatmentRail />

      {/* Colagem da médica */}
      <section className="duo">
        <div className="duo-photos">
          <div className="duo-a clip" data-reveal><div data-speed="-0.25" className="par"><Foto slot="draRetrato" sizes="(max-width: 800px) 70vw, 34vw" /></div></div>
          <div className="duo-b clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="0.35" className="par"><Foto slot="draDetalhe" sizes="(max-width: 800px) 45vw, 20vw" /></div></div>
          <div className="duo-c clip" data-reveal style={{ '--d': '.3s' }}><div data-speed="0.15" className="par"><Foto slot="clinica2" sizes="(max-width: 800px) 40vw, 16vw" /></div></div>
        </div>
        <div className="duo-copy">
          <Lines lines={['Atendimento', 'minucioso,', 'sem pressa.']} />
          <p className="fade" data-reveal>Medicina pela PUC-SP Sorocaba, com especialização em Dermatologia, Cirurgia Dermatológica e Medicina Estética.</p>
          <p className="credential fade" data-reveal><ShieldCheck size={18} aria-hidden="true" /> {doctor.crm} · Membro titular da SBDCC</p>
          <Link className="link fade" data-reveal to="/dra-nathalia">Conhecer a Dra. Nathália</Link>
        </div>
      </section>

      {/* Depoimentos correndo */}
      <section className="marquee-wrap" aria-label="Avaliações de pacientes">
        <div className="marquee"><div className="marquee-track">{[...reviews, ...reviews].map((r, i) => (
          <figure className="mq-item" key={i} aria-hidden={i >= reviews.length}><blockquote>“{r.quote}”</blockquote><figcaption>{r.author}</figcaption></figure>
        ))}</div></div>
        <Link className="link center" to="/avaliacoes">Ler todas as avaliações</Link>
      </section>

      <CTA />
    </>
  )
}

function TreatmentRail() {
  const scroll = dir => {
    const el = document.getElementById('rail')
    el && el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }
  return (
    <section className="rail-section" aria-labelledby="rail-title">
      <div className="rail-head">
        <Lines lines={['O que cuidamos']} className="h-md" />
        <div className="rail-nav">
          <button onClick={() => scroll(-1)} aria-label="Tratamentos anteriores"><ArrowLeft size={20} /></button>
          <button onClick={() => scroll(1)} aria-label="Próximos tratamentos"><ArrowRight size={20} /></button>
        </div>
      </div>
      <h2 id="rail-title" className="sr-only">Tratamentos</h2>
      <ul className="rail" id="rail">
        {treatments.map((t, i) => (
          <li key={t.title} className="rail-item clip" data-reveal style={{ '--d': i * 0.08 + 's' }}>
            <Link to="/tratamentos" className="rail-card">
              <Foto slot={t.foto} sizes="(max-width: 700px) 72vw, 26vw" />
              <span className="rail-tag">{t.category}</span>
              <span className="rail-title">{t.title}<ArrowUpRight size={20} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ==================== Cabeçalho das páginas internas ==================== */
function PageIntro({ title, desc, foto }) {
  return (
    <section className="intro">
      <Lines as="h1" lines={title} className="display-sm" />
      <p className="intro-desc fade" data-reveal style={{ '--d': '.35s' }}>{desc}</p>
      {foto && <div className="intro-photo wipe" data-reveal style={{ '--d': '.2s' }}><div data-speed="0.2" className="par"><Foto slot={foto} eager sizes="100vw" /></div></div>}
    </section>
  )
}

/* ==================== TRATAMENTOS: lista grande com prévia que segue o cursor ==================== */
function Treatments() {
  const [active, setActive] = useState(-1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  return (
    <>
      <PageIntro title={['Tratamentos', 'para a sua pele']} desc="Cada indicação nasce de uma avaliação médica individual. Aqui está o que oferecemos." />
      <section className="t-list" onPointerMove={e => setPos({ x: e.clientX, y: e.clientY })} onPointerLeave={() => setActive(-1)}>
        {treatments.map((t, i) => (
          <article className="t-row" key={t.title} data-reveal style={{ '--d': i * 0.06 + 's' }} onPointerEnter={() => setActive(i)}>
            <div className="t-thumb"><Foto slot={t.foto} sizes="(max-width: 800px) 100vw, 1px" /></div>
            <span className="t-cat">{t.category}</span>
            <h2 className="t-title">{t.title}</h2>
            <p className="t-text">{t.text}</p>
            <a className="t-go" href={wa} target="_blank" rel="noreferrer" aria-label={'Agendar avaliação para ' + t.title}><ArrowUpRight size={22} /></a>
          </article>
        ))}
        <div className={'t-preview' + (active >= 0 ? ' is-on' : '')} style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }} aria-hidden="true">
          {treatments.map((t, i) => <div key={t.title} className={'t-prev-img' + (i === active ? ' is-active' : '')}><Foto slot={t.foto} sizes="300px" /></div>)}
        </div>
      </section>
      <p className="disclaimer">Os tratamentos são indicados após avaliação médica individual. Resultados e indicações variam de pessoa para pessoa.</p>
      <CTA title={['Não sabe por onde', 'começar?']} text="Tudo bem. A consulta existe para isso: entender sua pele antes de qualquer indicação." />
    </>
  )
}

/* ==================== AVALIAÇÕES ==================== */
function Reviews() {
  return (
    <>
      <PageIntro title={['O que dizem', 'nossas pacientes']} desc="Avaliações públicas compartilhadas por pacientes da clínica." foto="clinica1" />
      <section className="reviews">
        <div className="reviews-side">
          <div className="stars" role="img" aria-label="Nota 5 de 5">★★★★★</div>
          <p>Uma relação construída com atenção e confiança.</p>
          <a className="link" href="https://www.google.com/search?q=Dra+Nathalia+Haddad+Sorocaba+avalia%C3%A7%C3%B5es" target="_blank" rel="noreferrer">Ver no Google</a>
        </div>
        <div className="review-grid">
          {reviews.map((r, i) => (
            <figure className="review" key={r.author} data-reveal style={{ '--d': i * 0.08 + 's' }}>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption><span className="avatar" aria-hidden="true">{r.author[0]}</span>{r.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CTA title={['Sua história', 'começa aqui.']} />
    </>
  )
}

/* ==================== DRA. NATHÁLIA ==================== */
function Doctor() {
  return (
    <>
      <section className="profile">
        <div className="profile-photo clip" data-reveal><div data-speed="-0.15" className="par"><Foto slot="draRetrato" eager sizes="(max-width: 900px) 100vw, 45vw" /></div></div>
        <div className="profile-copy">
          <Lines as="h1" lines={['Dra. Nathália', 'Haddad']} className="display-sm" />
          <p className="lead fade" data-reveal style={{ '--d': '.3s' }}>Para a Dra. Nathália, cuidar da estética é também cuidar da autoestima. Seu trabalho une ciência, técnica e sensibilidade, com atendimento minucioso e sem pressa.</p>
          <p className="fade" data-reveal style={{ '--d': '.4s' }}>Formada em Medicina pela PUC-SP Sorocaba, com especialização em Dermatologia, Cirurgia Dermatológica e Medicina Estética pelo Instituto BWS.</p>
          <dl className="facts">
            <div data-reveal style={{ '--d': '.45s' }}><dt>PUC-SP</dt><dd>Medicina, Sorocaba</dd></div>
            <div data-reveal style={{ '--d': '.55s' }}><dt>SBDCC</dt><dd>Membro titular</dd></div>
            <div data-reveal style={{ '--d': '.65s' }}><dt>CILAD</dt><dd>Membro</dd></div>
          </dl>
          <p className="credential"><ShieldCheck size={18} aria-hidden="true" /> {doctor.crm}</p>
        </div>
      </section>
      <section className="manifesto">
        <ScrollWords text="Beleza é consequência de cuidado. É medicina e estética caminhando juntas, o seu tempo respeitado do diagnóstico ao acompanhamento. É você, na sua melhor versão, sem deixar de ser você." />
      </section>
      <section className="pair">
        <div className="clip" data-reveal><div data-speed="0.2" className="par"><Foto slot="draDetalhe" sizes="(max-width: 800px) 100vw, 50vw" /></div></div>
        <div className="clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="-0.2" className="par"><Foto slot="clinica2" sizes="(max-width: 800px) 100vw, 50vw" /></div></div>
      </section>
      <CTA />
    </>
  )
}

/* ==================== A CLÍNICA ==================== */
function Clinic() {
  return (
    <>
      <PageIntro title={['Um espaço', 'pensado para você']} desc="Acolhedor, discreto e equipado para que cada etapa do cuidado aconteça com tranquilidade." foto="clinica1" />
      <section className="clinic">
        <div className="clinic-photos">
          <div className="clip" data-reveal><div data-speed="-0.2" className="par"><Foto slot="clinica2" sizes="(max-width: 800px) 100vw, 30vw" /></div></div>
          <div className="clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="0.25" className="par"><Foto slot="clinica3" sizes="(max-width: 800px) 100vw, 30vw" /></div></div>
        </div>
        <div className="clinic-copy">
          <Lines lines={['Edifício Crystal Plaza,', 'Campolim']} className="h-md" />
          <ul className="details">
            <li data-reveal><MapPin aria-hidden="true" /><span>{doctor.address}</span></li>
            <li data-reveal style={{ '--d': '.1s' }}><Clock3 aria-hidden="true" /><span>{doctor.hours}<small>Confirme a disponibilidade ao agendar.</small></span></li>
          </ul>
          <a className="link" href="https://www.google.com/maps/search/?api=1&query=Av.+Antônio+Carlos+Comitre+525+Sorocaba" target="_blank" rel="noreferrer">Como chegar</a>
        </div>
      </section>
      <CTA title={['Será um prazer', 'receber você.']} />
    </>
  )
}

/* ==================== CONTATO ==================== */
function Contact() {
  return (
    <>
      <PageIntro title={['Vamos começar', 'por uma conversa?']} desc="Fale com a equipe para agendar sua consulta ou tirar dúvidas sobre o atendimento." />
      <section className="contact">
        <div className="contact-card" data-reveal>
          <a className="btn btn-big" href={wa} target="_blank" rel="noreferrer"><span>Conversar pelo WhatsApp</span><ArrowUpRight size={20} aria-hidden="true" /></a>
          <ul className="details">
            <li><Phone aria-hidden="true" /><span><a href={'tel:+55' + doctor.phone.replace(/\D/g, '')}>{doctor.phone}</a><br /><a href={'tel:+55' + doctor.phone2.replace(/\D/g, '')}>{doctor.phone2}</a></span></li>
            <li><Mail aria-hidden="true" /><a href={'mailto:' + doctor.email}>{doctor.email}</a></li>
            <li><MapPin aria-hidden="true" /><span>{doctor.address}</span></li>
            <li><Clock3 aria-hidden="true" /><span>{doctor.hours}</span></li>
          </ul>
        </div>
        <div className="contact-photo clip" data-reveal style={{ '--d': '.15s' }}><Foto slot="clinica1" sizes="(max-width: 900px) 100vw, 50vw" /></div>
      </section>
      <div className="map"><iframe title="Mapa: localização da clínica" src="https://www.google.com/maps?q=Av.+Antônio+Carlos+Comitre,+525,+Sorocaba,+SP&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </>
  )
}

export default function App() {
  useMotion()
  usePageLens()
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/avaliacoes" element={<Reviews />} />
          <Route path="/tratamentos" element={<Treatments />} />
          <Route path="/dra-nathalia" element={<Doctor />} />
          <Route path="/clinica" element={<Clinic />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

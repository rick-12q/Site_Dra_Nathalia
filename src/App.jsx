import { useEffect, useMemo, useRef, useState } from 'react'
import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail, Clock3, ShieldCheck, MessageCircle, Star, Award, Search } from 'lucide-react'
import { doctor, treatments, reviews, journey } from './data'
import { Foto, fotoBg, Lines, Label, RotatingWord, ScrollWords, Header, Footer, CTA, FloatingWhatsApp, useMotion, usePageLens, wa, searchTreatments } from './components'
import { createField } from './particles'

/* ==================== INÍCIO ==================== */
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1 className="hero-title">
            <span className="hero-name">Dra. Nathália Haddad</span>
            <span className="mask-word" style={{ backgroundImage: `linear-gradient(120deg, rgba(43,30,27,.42), rgba(125,46,63,.3)), ${fotoBg('hero')}` }}>Dermatologia</span>
          </h1>
          <p className="hero-line">que <RotatingWord words={['realça', 'cuida de', 'respeita', 'revela']} /> a sua pele.</p>
          <div className="hero-actions">
            <a className="btn btn-wa btn-big" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>
            <Link className="link" to="/tratamentos">Ver tratamentos</Link>
          </div>
          <ul className="trust">
            <li><Star size={16} aria-hidden="true" /> Avaliações reais de pacientes</li>
            <li><Award size={16} aria-hidden="true" /> Membro titular da SBDCC</li>
            <li><ShieldCheck size={16} aria-hidden="true" /> Formada pela PUC-SP</li>
          </ul>
        </div>
        <div className="hero-media">
          <div className="hero-photo"><div className="par" data-speed="-0.12"><Foto slot="draRetrato" eager /></div></div>
          <div className="glass-card hc-1">
            <b>Clínica, estética e cirurgia dermatológica</b>
            <small>Atendimento minucioso, sem pressa</small>
          </div>
          <a className="glass-card hc-2" href={wa} target="_blank" rel="noreferrer">
            <span className="hc-icon"><MessageCircle size={18} aria-hidden="true" /></span>
            <span><b>Agenda aberta</b><small>Resposta pelo WhatsApp</small></span>
          </a>
        </div>
      </section>

      {/* Rolagem contínua de tratamentos */}
      <section className="loop-section" aria-labelledby="loop-title">
        <div className="loop-head">
          <div>
            <Label>Tratamentos</Label>
            <Lines id="loop-title" lines={['O que cuidamos']} className="h-md" />
          </div>
          <Link className="link" to="/tratamentos">Ver todos</Link>
        </div>
        <div className="loop">
          <ul className="loop-track">
            {[...treatments, ...treatments].map((t, i) => (
              <li key={i} className="loop-item" aria-hidden={i >= treatments.length}>
                <Link to={'/tratamentos#' + t.slug} className="loop-card" tabIndex={i >= treatments.length ? -1 : 0}>
                  <span className="loop-img"><Foto slot={t.foto} /></span>
                  <span className="loop-meta"><small>{t.category}</small><b className="vw">{t.title}</b></span>
                  <span className="loop-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A médica, com riscar e trocar */}
      <section className="duo">
        <div className="duo-photos">
          <div className="duo-a clip" data-reveal><div data-speed="-0.2" className="par"><Foto slot="draDetalhe" /></div></div>
          <div className="duo-b clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="0.3" className="par"><Foto slot="clinica1" /></div></div>
          <div className="duo-c clip" data-reveal style={{ '--d': '.3s' }}><div data-speed="0.12" className="par"><Foto slot="clinica2" /></div></div>
        </div>
        <div className="duo-copy">
          <Label>A médica</Label>
          <h2 className="statement" data-reveal>O objetivo é valorizar a sua beleza natural, sem mudar quem você é.</h2>
          <p className="fade" data-reveal>Medicina pela PUC-SP Sorocaba, com especialização em Dermatologia, Cirurgia Dermatológica e Medicina Estética.</p>
          <Link className="link fade" data-reveal to="/dra-nathalia">Conhecer a Dra. Nathália</Link>
        </div>
      </section>

      <section className="reviews home-reviews" aria-label="Avaliações de pacientes">
        <div className="reviews-side">
          <Label>Depoimentos</Label>
          <h2 className="h-md">A experiência de quem já passou por aqui.</h2>
          <div className="stars" role="img" aria-label="Avaliações de pacientes">★★★★★</div>
          <p>Uma relação construída com atenção, cuidado e confiança.</p>
          <a className="link" href="https://www.google.com/search?q=Dra+Nathalia+Haddad+Sorocaba+avalia%C3%A7%C3%B5es" target="_blank" rel="noreferrer">Ver avaliações no Google</a>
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

      <CTA />
    </>
  )
}

/* ==================== Cabeçalho das páginas internas ==================== */
function PageIntro({ label, title, desc, foto }) {
  return (
    <section className="intro">
      {label && <Label>{label}</Label>}
      <Lines as="h1" lines={title} className="display-sm" />
      <p className="intro-desc fade" data-reveal style={{ '--d': '.35s' }}>{desc}</p>
      {foto && <div className="intro-photo wipe" data-reveal style={{ '--d': '.2s' }}><div data-speed="0.2" className="par"><Foto slot={foto} eager /></div></div>}
    </section>
  )
}

/* ==================== TRATAMENTOS: abas deslizantes + busca ==================== */
function Treatments() {
  const { hash } = useLocation()
  const cats = useMemo(() => ['Todos', ...new Set(treatments.map(t => t.category))], [])
  const [cat, setCat] = useState('Todos')
  const [q, setQ] = useState('')
  const [tab, setTab] = useState({ x: 0, w: 0 })
  const [flash, setFlash] = useState('')
  const tabsRef = useRef(null)
  const list = (q.trim() ? searchTreatments(q) : treatments).filter(t => cat === 'Todos' || t.category === cat)

  const place = () => {
    const el = tabsRef.current?.querySelector('[aria-selected="true"]')
    if (!el) return
    setTab({ x: el.offsetLeft, w: el.offsetWidth })
  }
  useEffect(place, [cat])
  useEffect(() => { document.fonts?.ready.then(place); window.addEventListener('resize', place); return () => window.removeEventListener('resize', place) }, [])
  useEffect(() => {
    const slug = hash.slice(1)
    if (!slug) return
    setCat('Todos'); setQ('')
    const t = setTimeout(() => {
      const el = document.getElementById(slug)
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); setFlash(slug); setTimeout(() => setFlash(''), 2200) }
    }, 120)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <PageIntro label="Tratamentos" title={['Tratamentos', 'para a sua pele']} desc="Cada indicação nasce de uma avaliação médica individual. Filtre por área ou busque pelo nome." />
      <section className="t-tools">
        <div className="tabs" role="tablist" aria-label="Filtrar por área" ref={tabsRef}>
          <span className="tabs-pill" style={{ transform: `translateX(${tab.x}px)`, width: tab.w }} aria-hidden="true" />
          {cats.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <label className="t-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar tratamento" aria-label="Buscar tratamento" />
        </label>
      </section>
      <section className="t-grid" aria-live="polite">
        {list.map((t, i) => (
          <article id={t.slug} className={'t-card' + (flash === t.slug ? ' is-flash' : '')} key={t.slug + cat + q} style={{ '--i': i }}>
            <div className="t-img"><Foto slot={t.foto} /><span className="t-cat">{t.category}</span></div>
            <h2 className="vw">{t.title}</h2>
            <p>{t.text}</p>
            <a className="t-link" href={wa} target="_blank" rel="noreferrer">Agendar avaliação <ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>
        ))}
        {!list.length && <p className="t-empty">Nenhum tratamento encontrado. <a href={wa} target="_blank" rel="noreferrer">Pergunte à equipe pelo WhatsApp</a>.</p>}
      </section>
      <p className="disclaimer">Os tratamentos são indicados após avaliação médica individual. Resultados e indicações variam de pessoa para pessoa.</p>
      <CTA title={['Não sabe por onde', 'começar?']} text="Tudo bem. A consulta existe para isso: entender sua pele antes de qualquer indicação." />
    </>
  )
}

/* ==================== COMO FUNCIONA: jornada em partículas ==================== */
function HowItWorks() {
  const section = useRef(null)
  const canvas = useRef(null)
  const field = useRef(null)
  const [step, setStep] = useState(0)
  const n = journey.length

  useEffect(() => {
    let alive = true
    const boot = () => { if (alive && canvas.current) field.current = createField(canvas.current) }
    ;(document.fonts ? document.fonts.load("300 100px 'Bricolage Grotesque Variable'").then(boot, boot) : boot())
    return () => { alive = false; field.current && field.current.destroy() }
  }, [])
  useEffect(() => { field.current && field.current.set(journey[step].shape) }, [step])
  useEffect(() => {
    let raf = 0
    const on = () => {
      raf = 0
      const el = section.current
      if (!el) return
      const r = el.getBoundingClientRect(), vh = window.innerHeight
      const p = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - vh)))
      el.style.setProperty('--jp', p.toFixed(4))
      setStep(Math.floor(p * n))
    }
    const s = () => { if (!raf) raf = requestAnimationFrame(on) }
    on(); window.addEventListener('scroll', s, { passive: true }); window.addEventListener('resize', s)
    return () => { window.removeEventListener('scroll', s); window.removeEventListener('resize', s); cancelAnimationFrame(raf) }
  }, [n])
  const goTo = i => {
    const el = section.current, vh = window.innerHeight
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((i + 0.5) / n) * (el.offsetHeight - vh), behavior: 'smooth' })
  }
  const s = journey[step]
  return (
    <>
      <PageIntro label="Como funciona" title={['Como funciona', 'o seu cuidado']} desc="Cinco etapas, do primeiro contato ao acompanhamento. Role para acompanhar a jornada; os pontos reagem ao seu toque." />
      <section className="journey" ref={section} style={{ '--n': n }} aria-label="Jornada de cuidado">
        <div className="journey-stage">
          <canvas ref={canvas} className="journey-canvas" aria-hidden="true" />
          <div className="journey-copy">
            <p className="journey-count"><span>Etapa {step + 1}</span> de {n}</p>
            <div className="journey-text" key={step} aria-live="polite">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <ol className="journey-steps">
              {journey.map((j, i) => (
                <li key={j.title}><button onClick={() => goTo(i)} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}><span className="js-bar" /><span className="js-name">{j.title}</span></button></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CTA title={['A primeira etapa', 'é uma conversa.']} />
    </>
  )
}

/* ==================== AVALIAÇÕES ==================== */
function Reviews() {
  return (
    <>
      <PageIntro label="Avaliações" title={['O que dizem', 'nossas pacientes']} desc="Avaliações públicas compartilhadas por pacientes da clínica." foto="clinica1" />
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
        <div className="profile-photo clip" data-reveal><div data-speed="-0.15" className="par"><Foto slot="draRetrato" eager /></div></div>
        <div className="profile-copy">
          <Label>A médica</Label>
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
        <div className="clip" data-reveal><div data-speed="0.2" className="par"><Foto slot="draDetalhe" /></div></div>
        <div className="clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="-0.2" className="par"><Foto slot="clinica2" /></div></div>
      </section>
      <CTA />
    </>
  )
}

/* ==================== A CLÍNICA ==================== */
function Clinic() {
  return (
    <>
      <PageIntro label="A clínica" title={['Um espaço', 'pensado para você']} desc="Acolhedor, discreto e equipado para que cada etapa do cuidado aconteça com tranquilidade." foto="clinica1" />
      <section className="clinic">
        <div className="clinic-photos">
          <div className="clip" data-reveal><div data-speed="-0.2" className="par"><Foto slot="clinica2" /></div></div>
          <div className="clip" data-reveal style={{ '--d': '.15s' }}><div data-speed="0.25" className="par"><Foto slot="clinica3" /></div></div>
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
      <PageIntro label="Contato" title={['Vamos começar', 'por uma conversa?']} desc="Fale com a equipe para agendar sua consulta ou tirar dúvidas sobre o atendimento." />
      <section className="contact">
        <div className="contact-card" data-reveal>
          <a className="btn btn-wa btn-big" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span>Conversar pelo WhatsApp</span></a>
          <ul className="details">
            <li><Phone aria-hidden="true" /><span><a href={'tel:+55' + doctor.phone.replace(/\D/g, '')}>{doctor.phone}</a><br /><a href={'tel:+55' + doctor.phone2.replace(/\D/g, '')}>{doctor.phone2}</a></span></li>
            <li><Mail aria-hidden="true" /><a href={'mailto:' + doctor.email}>{doctor.email}</a></li>
            <li><MapPin aria-hidden="true" /><span>{doctor.address}</span></li>
            <li><Clock3 aria-hidden="true" /><span>{doctor.hours}</span></li>
          </ul>
        </div>
        <div className="contact-photo clip" data-reveal style={{ '--d': '.15s' }}><Foto slot="clinica1" /></div>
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
          <Route path="/tratamentos" element={<Treatments />} />
          <Route path="/como-funciona" element={<HowItWorks />} />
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

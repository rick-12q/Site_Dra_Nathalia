import { useEffect, useMemo, useRef, useState } from 'react'
import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail, Clock3, ShieldCheck, MessageCircle, Star, Award, Search } from 'lucide-react'
import { doctor, treatments, reviews, journey } from './data'
import { Foto, fotoBg, Lines, Label, RotatingWord, TypeSwap, ScrollWords, Header, Footer, CTA, FloatingWhatsApp, useMotion, usePageLens, wa, searchTreatments, LOGO_ICONE_BRANCA, LOGO_HORIZONTAL_BRANCA } from './components'
import { createField } from './particles'

/* ==================== HERO: painel que inclina + card que vira ==================== */
function Hero() {
  const stage = useRef(null)
  const panel = useRef(null)
  const card = useRef(null)
  const [flipped, setFlipped] = useState(false)
  const [scrollBack, setScrollBack] = useState(false) // o card virou pela rolagem?
  useEffect(() => setFlipped(false), [scrollBack]) // a rolagem manda de novo quando muda o lado

  useEffect(() => {
    const el = stage.current, pn = panel.current, cd = card.current
    if (!el) return
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desk = window.matchMedia('(min-width: 1001px)')
    let raf = 0
    // distância do card até o centro da tela (para o voo)
    const measure = () => {
      if (!cd) return
      cd.style.setProperty('--fx', '0px'); cd.style.setProperty('--fy', '0px')
      const r = cd.getBoundingClientRect(), pin = el.firstElementChild.getBoundingClientRect()
      cd.style.setProperty('--fx', (window.innerWidth / 2 - (r.left + r.width / 2)).toFixed(1) + 'px')
      cd.style.setProperty('--fy', (window.innerHeight / 2 + 20 - (r.top - pin.top + r.height / 2)).toFixed(1) + 'px')
    }
    const tick = () => {
      raf = 0
      if (rm) { el.style.setProperty('--p', 0); setScrollBack(false); return }
      if (!desk.matches) {
        // celular: o card endireita ao entrar e vira sozinho ao passar do meio da tela
        el.style.setProperty('--p', 0)
        const c = cd.getBoundingClientRect(), vh = window.innerHeight
        const q = Math.min(1, Math.max(0, (vh - c.top) / (vh + c.height)))
        cd.style.setProperty('--q', q.toFixed(4))
        setScrollBack((q - .5) / .16 > .5)
        return
      }
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      el.style.setProperty('--p', p.toFixed(4))
      setScrollBack((p - .42) / .38 > .5)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    const resize = () => { measure(); on() }
    // luz que segue o cursor + inclinação do card
    const move = e => {
      const r = pn.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      pn.style.setProperty('--mx', (x * 100).toFixed(1) + '%')
      pn.style.setProperty('--my', (y * 100).toFixed(1) + '%')
      pn.style.setProperty('--tx', ((x - .5) * 2).toFixed(3))
      pn.style.setProperty('--ty', ((y - .5) * 2).toFixed(3))
    }
    measure(); tick()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', resize)
    if (!rm) pn.addEventListener('pointermove', move)
    document.fonts && document.fonts.ready.then(resize)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', resize); pn.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="h-stage" ref={stage}>
      <div className="h-pin">
        <div className="h-panel" ref={panel}>
          <div className="h-glow g1" aria-hidden="true" /><div className="h-glow g2" aria-hidden="true" /><div className="h-glow g3" aria-hidden="true" />
          <div className="h-light" aria-hidden="true" />
          <div className="h-grain" aria-hidden="true" />
          <div className="h-plane">
            <div className="h-copy">
              <h1 className="h-title">
                <span className="h-name">Dra. Nathália Haddad</span>
                <span className="h-mask" style={{ backgroundImage: `linear-gradient(120deg, rgba(250,241,236,.16), rgba(171,211,203,.24)), ${fotoBg('hero')}` }}>Dermatologia</span>
              </h1>
              <p className="h-line">que <RotatingWord words={['realça', 'protege', 'respeita', 'revela']} /> a sua pele.</p>
              <div className="h-actions">
                <a className="btn h-btn" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>
                <Link className="h-ghost" to="/tratamentos">Ver tratamentos</Link>
              </div>
              <p className="h-trust"><Award size={16} aria-hidden="true" /><span>Membro titular da SBDCC</span><span className="sep" aria-hidden="true">·</span><span>Formada pela PUC-SP</span></p>
            </div>
            <p className="h-note">Dermatologia clínica, estética e cirúrgica, com atendimento minucioso e sem pressa.</p>
          </div>
          <div className="h-slot">
            <div className={'h-card' + (flipped ? ' is-flipped' : '') + (flipped !== scrollBack ? ' show-back' : '')} ref={card}>
              <div className="h-card-in">
                <div className="h-face h-front">
                  <Foto slot="draRetrato" eager />
                  <div className="h-card-top"><span className="h-chip">Dermatologista</span>
                    <button className="h-flip" onClick={() => setFlipped(f => !f)} aria-label="Ver como agendar" tabIndex={flipped !== scrollBack ? -1 : 0}><ArrowUpRight size={18} /></button></div>
                  <div className="h-card-foot"><b>Dra. Nathália Haddad</b><small>{doctor.crm}</small></div>
                  <span className="h-sheen" aria-hidden="true" />
                </div>
                <div className="h-face h-back">
                  <img className="h-back-logo" src={LOGO_ICONE_BRANCA} alt="" aria-hidden="true" />
                  <span className="h-chip">Agenda aberta</span>
                  <p className="h-back-title">Agende sua avaliação</p>
                  <p className="h-back-text">A primeira consulta é uma conversa sem pressa sobre a sua pele.</p>
                  <a className="btn btn-light" href={wa} target="_blank" rel="noreferrer" tabIndex={flipped !== scrollBack ? 0 : -1}><MessageCircle size={18} aria-hidden="true" /><span>Chamar no WhatsApp</span></a>
                  <button className="h-flip h-flip-back" onClick={() => setFlipped(f => !f)} aria-label="Voltar para a foto" tabIndex={flipped !== scrollBack ? 0 : -1}><ArrowUpRight size={18} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==================== INÍCIO ==================== */
function Home() {
  return (
    <>
      <Hero />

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
          <TypeSwap className="statement" prefix="Sua beleza " from="mudada" to="valorizada." />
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
    // a última etapa desenha a logo horizontal com os pontos: carrega a imagem antes
    const img = new Image()
    const boot = () => { if (alive && canvas.current && !field.current) field.current = createField(canvas.current, { logo: img.naturalWidth ? img : null }) }
    img.onload = boot; img.onerror = boot
    img.src = LOGO_HORIZONTAL_BRANCA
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

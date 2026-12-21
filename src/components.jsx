import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Instagram, MessageCircle, Search, X } from 'lucide-react'
import { fotos } from './fotos'
import { doctor, treatments } from './data'

export const wa = 'https://wa.me/' + doctor.whatsapp
/* Logos em public/brand/ (troque os arquivos mantendo os nomes) */
export const logo = name => import.meta.env.BASE_URL + 'brand/' + name
export const LOGO_ICONE = logo('logo-icone.png')
export const LOGO_HORIZONTAL_BRANCA = logo('logo-horizontal-branca.png')
export const LOGO_ICONE_BRANCA = logo('logo-icone-branca.png')
export const nav = [['Home', '/'], ['Tratamentos', '/tratamentos'], ['Como funciona', '/como-funciona'], ['Dra. Nathália', '/dra-nathalia'], ['A clínica', '/clinica'], ['Contato', '/contato']]
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Fotos: usa public/fotos/<arquivo>; se não existir, cai na foto de exemplo ---------- */
export function fotoUrl(arquivo) {
  if (!arquivo) return ''
  if (/^(https?:)?\/\//.test(arquivo) || arquivo.startsWith('data:')) return arquivo
  return import.meta.env.BASE_URL + 'fotos/' + arquivo
}
/* Para fundos (CSS): a foto local por cima, a de exemplo por baixo como reserva */
export const fotoBg = slot => { const f = fotos[slot] || {}; return `url("${fotoUrl(f.arquivo)}"), url("${f.exemplo}")` }

/* slot = chave de src/fotos.js OU nome de arquivo em public/fotos/ OU link https:// */
const fotoInfo = slot => fotos[slot] || Object.values(fotos).find(x => x.arquivo === slot) || { arquivo: slot, alt: '' }
export function Foto({ slot, className = '', eager = false, style, alt }) {
  const f = fotoInfo(slot)
  const [src, setSrc] = useState(() => fotoUrl(f.arquivo) || f.exemplo)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setSrc(fotoUrl(f.arquivo) || f.exemplo); setLoaded(false) }, [slot])
  return (
    <img className={'foto ' + (loaded ? 'is-loaded ' : '') + className} src={src} alt={alt ?? f.alt ?? ''} loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined} decoding="async" style={style}
      onLoad={() => setLoaded(true)} onError={() => { if (f.exemplo && src !== f.exemplo) setSrc(f.exemplo) }} />
  )
}

/* ---------- Título que sobe da máscara, linha a linha ---------- */
export function Lines({ as: Tag = 'h2', lines, className = '', delay = 0, id }) {
  return (
    <Tag id={id} className={'lines ' + className} data-reveal style={{ '--d': delay + 's' }}>
      {lines.map((l, i) => <span className="line" key={i}><span className="line-in" style={{ '--i': i }}>{l}</span></span>)}
    </Tag>
  )
}

/* ---------- Rótulo com tracking que fecha ao aparecer ---------- */
export const Label = ({ children, className = '' }) => <p className={'label ' + className} data-reveal>{children}</p>

/* ---------- Palavra que gira (todas na mesma célula: a largura é a da maior) ---------- */
export function RotatingWord({ words, interval = 2400 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced()) return
    const t = setInterval(() => setI(v => (v + 1) % words.length), interval)
    return () => clearInterval(t)
  }, [words.length, interval])
  return (
    <span className="rotator" aria-live="off">
      <span className="sr-only">{words[0]}</span>
      {words.map((w, k) => <span key={w} aria-hidden="true" className={'rot-word' + (k === i ? ' is-on' : k === (i - 1 + words.length) % words.length ? ' is-out' : '')}>{w}</span>)}
    </span>
  )
}

/* ---------- Escrita animada com riscar e trocar ----------
   Digita o início, escreve a palavra errada, risca, apaga e escreve a certa. */
export function TypeSwap({ prefix, from, to, className = '' }) {
  const ref = useRef(null)
  const [st, setSt] = useState({ pre: '', old: '', neu: '', strike: false, done: false })
  useEffect(() => {
    const final = { pre: prefix, old: '', neu: to, strike: false, done: true }
    if (reduced()) { setSt(final); return }
    let timers = [], started = false
    const at = (ms, fn) => timers.push(setTimeout(fn, ms))
    const run = () => {
      let t = 250
      for (let i = 1; i <= prefix.length; i++) at(t += 55, () => setSt(s => ({ ...s, pre: prefix.slice(0, i) })))
      for (let i = 1; i <= from.length; i++) at(t += 70, () => setSt(s => ({ ...s, old: from.slice(0, i) })))
      at(t += 450, () => setSt(s => ({ ...s, strike: true })))
      t += 750
      for (let i = from.length - 1; i >= 0; i--) at(t += 35, () => setSt(s => ({ ...s, old: from.slice(0, i), strike: i > 0 })))
      t += 200
      for (let i = 1; i <= to.length; i++) at(t += 65, () => setSt(s => ({ ...s, neu: to.slice(0, i) })))
      at(t += 900, () => setSt(s => ({ ...s, done: true })))
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; run(); io.disconnect() } }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { timers.forEach(clearTimeout); io.disconnect() }
  }, [prefix, from, to])
  return (
    <h2 ref={ref} className={'typeswap ' + className} aria-label={prefix + to}>
      <span className="ts-ghost" aria-hidden="true">{prefix}{to.length > from.length ? to : from}</span>
      <span className="ts-live" aria-hidden="true">
        {st.pre}
        {st.old && <span className={'ts-old' + (st.strike ? ' is-struck' : '')}>{st.old}</span>}
        {st.neu && <span className="ts-new">{st.neu}</span>}
        <span className={'ts-caret' + (st.done ? ' is-done' : '')} />
      </span>
    </h2>
  )
}

/* ---------- Motor de movimento: revelar ao entrar + variáveis de rolagem ---------- */
export function useMotion() {
  const { pathname } = useLocation()
  useEffect(() => {
    const rm = reduced()
    let io
    const arm = () => {
      const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
      if (rm || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return }
      io = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      }), { rootMargin: '0px 0px -6% 0px', threshold: 0.1 })
      els.forEach(e => io.observe(e))
    }
    const t = requestAnimationFrame(arm)
    let raf = 0
    const tick = () => {
      raf = 0
      if (rm) return
      const vh = window.innerHeight
      document.querySelectorAll('[data-speed]').forEach(el => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const c = (r.top + r.height / 2 - vh / 2) / vh
        el.style.setProperty('--y', (c * parseFloat(el.dataset.speed) * 100).toFixed(1) + 'px')
      })
      document.querySelectorAll('[data-words]').forEach(el => {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
        el.style.setProperty('--wp', p.toFixed(3))
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(t); io && io.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [pathname])
}

export function ScrollWords({ text, className = '' }) {
  const words = text.split(' ')
  return (
    <p className={'scroll-words ' + className} data-words aria-label={text}>
      {words.map((w, i) => <span aria-hidden="true" key={i} style={{ '--w': i / words.length }}>{w} </span>)}
    </p>
  )
}

/* ---------- Link com letras que rolam no hover ---------- */
function RollText({ text }) {
  return (
    <span className="roll" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span className="roll-ch" key={i} style={{ '--i': i }} data-ch={ch === ' ' ? '\u00a0' : ch}>{ch === ' ' ? '\u00a0' : ch}</span>
      ))}
    </span>
  )
}

/* ---------- Busca de tratamentos ---------- */
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function searchTreatments(q) {
  const k = norm(q.trim())
  if (!k) return []
  return treatments.filter(t => norm(t.title + ' ' + t.category + ' ' + t.text).includes(k))
}
export function TreatmentSearch({ inline = false, onDone }) {
  const [open, setOpen] = useState(inline)
  const [q, setQ] = useState('')
  const [hi, setHi] = useState(0)
  const input = useRef(null)
  const box = useRef(null)
  const navigate = useNavigate()
  const results = searchTreatments(q)
  const suggestions = q.trim() ? results : inline ? [] : treatments.slice(0, 4)
  useEffect(() => { if (open && !inline) input.current?.focus() }, [open, inline])
  useEffect(() => {
    if (inline) return
    const out = e => { if (box.current && !box.current.contains(e.target)) { setOpen(false); setQ('') } }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [inline])
  const go = t => { navigate('/tratamentos/' + t.slug); setQ(''); if (!inline) setOpen(false); onDone && onDone() }
  const key = e => {
    if (e.key === 'Escape') { setOpen(inline); setQ('') }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi(h => Math.min(h + 1, suggestions.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => Math.max(h - 1, 0)) }
    if (e.key === 'Enter' && suggestions[hi]) go(suggestions[hi])
  }
  return (
    <div className={'search' + (open ? ' is-open' : '') + (inline ? ' search-inline' : '')} ref={box}>
      <button className="search-btn" type="button" onClick={() => { setOpen(o => inline || !o); setQ('') }} aria-label={open ? 'Fechar busca' : 'Buscar tratamento'} aria-expanded={open} tabIndex={inline ? -1 : 0}>
        {open && !inline ? <X size={18} /> : <Search size={18} />}
      </button>
      <input ref={input} className="search-input" type="search" placeholder="Buscar tratamento" value={q} aria-label="Buscar tratamento"
        onChange={e => { setQ(e.target.value); setHi(0) }} onKeyDown={key} tabIndex={open ? 0 : -1} role="combobox" aria-expanded={open && suggestions.length > 0} aria-controls="search-list" autoComplete="off" />
      {open && (suggestions.length > 0 || q.trim()) && (
        <ul className="search-list" id="search-list" role="listbox">
          {suggestions.length ? suggestions.map((t, i) => (
            <li key={t.slug} role="option" aria-selected={i === hi} className={i === hi ? 'is-hi' : ''} onPointerEnter={() => setHi(i)} onClick={() => go(t)}>
              <span className="sl-thumb"><Foto slot={t.foto} /></span>
              <span><b>{t.title}</b><small>{t.category}</small></span>
            </li>
          )) : <li className="search-empty">Nenhum tratamento com “{q}”. <a href={wa} target="_blank" rel="noreferrer">Pergunte no WhatsApp</a></li>}
        </ul>
      )}
    </div>
  )
}

/* ---------- Cabeçalho: vidro, sempre visível, aba deslizante ---------- */
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [tab, setTab] = useState({ x: 0, w: 0, on: false })
  const navRef = useRef(null)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const k = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  const moveTab = el => {
    if (!el || !navRef.current) return setTab(t => ({ ...t, on: false }))
    const a = el.getBoundingClientRect(), b = navRef.current.getBoundingClientRect()
    setTab({ x: a.left - b.left, w: a.width, on: true })
  }
  const toActive = () => moveTab(navRef.current?.querySelector('a.active'))
  useLayoutEffect(() => { toActive() }, [location.pathname])
  useEffect(() => {
    const r = () => toActive()
    window.addEventListener('resize', r)
    document.fonts && document.fonts.ready.then(r)
    return () => window.removeEventListener('resize', r)
  }, [])
  return (
    <header className={'header' + (scrolled ? ' is-scrolled' : '') + (open ? ' is-open' : '')}>
      <div className="bar">
        <Link to="/" className="brand" aria-label="Dra. Nathália Haddad — início">
          <img className="brand-logo" src={LOGO_ICONE} alt="" width="46" height="46" />
          <span className="brand-name">Dra. Nathália Haddad<small>Dermatologista · {doctor.crm}</small></span>
        </Link>
        <nav className="nav" aria-label="Principal" ref={navRef} onPointerLeave={toActive}>
          <span className={'nav-tab' + (tab.on ? ' is-on' : '')} style={{ transform: `translateX(${tab.x}px)`, width: tab.w }} aria-hidden="true" />
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path} aria-label={label} onPointerEnter={e => moveTab(e.currentTarget)} onFocus={e => moveTab(e.currentTarget)}><RollText text={label} /></NavLink>
          ))}
        </nav>
        <div className="bar-end">
          <TreatmentSearch />
          <a className="nav-cta" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true" /><span>Agendar</span></a>
          <button className="menu-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}><span /><span /></button>
        </div>
      </div>
      <button className="menu-scrim" tabIndex={-1} aria-hidden="true" onClick={() => setOpen(false)} />
      <aside className="menu-mobile" id="menu-mobile" aria-hidden={!open} aria-label="Menu">
        <div className="mm-head">
          <img src={LOGO_ICONE} alt="" width="30" height="30" />
          <button className="mm-close" onClick={() => setOpen(false)} aria-label="Fechar menu" tabIndex={open ? 0 : -1}><X size={18} /></button>
        </div>
        <TreatmentSearch inline onDone={() => setOpen(false)} />
        <nav aria-label="Menu">
          {nav.map(([label, path], i) => <NavLink key={path} to={path} end={path === '/'} style={{ '--i': i }} tabIndex={open ? 0 : -1}>{label}</NavLink>)}
        </nav>
        <a className="mm-wa" href={wa} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}><MessageCircle size={16} aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>
      </aside>
    </header>
  )
}

/* ---------- Selo giratório (CTA) ---------- */
export function Seal({ label = 'Agende sua avaliação • fale pelo WhatsApp • ' }) {
  return (
    <a className="seal" href={wa} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text><textPath href="#seal-circle" textLength="488">{label}</textPath></text>
      </svg>
      <span className="seal-core"><MessageCircle size={28} aria-hidden="true" /></span>
    </a>
  )
}

export function CTA({ title = ['Vamos conversar', 'sobre a sua pele?'], text = 'A primeira consulta é uma conversa sem pressa: avaliação, escuta e um plano feito para você.' }) {
  return (
    <section className="cta">
      <div className="cta-copy">
        <Lines lines={title} />
        <p data-reveal className="fade">{text}</p>
        <a className="btn btn-wa fade" data-reveal href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>
      </div>
      <Seal />
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <img className="footer-logo" src={LOGO_HORIZONTAL_BRANCA} alt="Nathália Haddad — Dermatologia & Estética" width="300" height="69" loading="lazy" />
          <p className="footer-lead">Ciência, precisão e sensibilidade em cada cuidado.</p>
          <a className="btn btn-light" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /><span>Agendar pelo WhatsApp</span></a>
        </div>
        <nav aria-label="Rodapé">
          <h3>Páginas</h3>
          {nav.map(([n, p]) => <Link key={p} to={p}>{n}</Link>)}
        </nav>
        <div>
          <h3>Contato</h3>
          <a href={wa} target="_blank" rel="noreferrer">{doctor.phone}</a>
          <a href={'mailto:' + doctor.email}>{doctor.email}</a>
          <a href={'https://instagram.com/' + doctor.instagram} target="_blank" rel="noreferrer"><Instagram size={15} aria-hidden="true" /> @{doctor.instagram}</a>
          <address>{doctor.address}</address>
        </div>
      </div>
      <img className="footer-word" src={LOGO_HORIZONTAL_BRANCA} alt="" aria-hidden="true" loading="lazy" />
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {doctor.name}</span>
        <span>{doctor.crm} · Responsável técnica</span>
        <span className="footer-credit">Desenvolvido por <a href="https://df794a41.id-website-5dg.pages.dev/" target="_blank" rel="noopener noreferrer">ID</a></span>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  return (
    <a className="float-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp">
      <MessageCircle size={22} aria-hidden="true" /><span className="float-wa-txt">Agendar</span>
    </a>
  )
}

/* ---------- Transição de página: lente que abre a partir do clique ---------- */
export function usePageLens() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    const set = e => {
      document.documentElement.style.setProperty('--lx', e.clientX + 'px')
      document.documentElement.style.setProperty('--ly', e.clientY + 'px')
    }
    window.addEventListener('pointerdown', set)
    return () => window.removeEventListener('pointerdown', set)
  }, [])
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
    if (first.current) { first.current = false; return }
    const main = document.getElementById('conteudo')
    if (!main || reduced()) return
    main.classList.remove('lens-in'); void main.offsetWidth; main.classList.add('lens-in')
  }, [pathname])
}

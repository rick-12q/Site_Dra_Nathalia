import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react'
import { fotos } from './fotos'
import { doctor } from './data'

export const wa = 'https://wa.me/' + doctor.whatsapp
export const nav = [['Início', '/'], ['Tratamentos', '/tratamentos'], ['Dra. Nathália', '/dra-nathalia'], ['A clínica', '/clinica'], ['Avaliações', '/avaliacoes'], ['Contato', '/contato']]
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Foto: usa public/fotos/<arquivo>; se não existir, cai na foto de exemplo ---------- */
function resolve(arquivo) {
  if (!arquivo) return ''
  if (/^(https?:)?\/\//.test(arquivo) || arquivo.startsWith('data:')) return arquivo
  return import.meta.env.BASE_URL + 'fotos/' + arquivo
}
export function Foto({ slot, className = '', eager = false, sizes, style }) {
  const f = fotos[slot] || {}
  const [src, setSrc] = useState(() => resolve(f.arquivo) || f.exemplo)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setSrc(resolve(f.arquivo) || f.exemplo); setLoaded(false) }, [slot])
  return (
    <img
      className={'foto ' + (loaded ? 'is-loaded ' : '') + className}
      src={src}
      alt={f.alt || ''}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      sizes={sizes}
      style={style}
      onLoad={() => setLoaded(true)}
      onError={() => { if (f.exemplo && src !== f.exemplo) setSrc(f.exemplo) }}
    />
  )
}

/* ---------- Título que sobe da máscara, linha a linha ---------- */
export function Lines({ as: Tag = 'h2', lines, className = '', delay = 0 }) {
  return (
    <Tag className={'lines ' + className} data-reveal style={{ '--d': delay + 's' }}>
      {lines.map((l, i) => (
        <span className="line" key={i}><span className="line-in" style={{ '--i': i }}>{l}</span></span>
      ))}
    </Tag>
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
      }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
      els.forEach(e => io.observe(e))
    }
    const t = requestAnimationFrame(arm)

    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      document.querySelectorAll('[data-sticky]').forEach(el => {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)))
        el.style.setProperty('--p', rm ? 1 : p.toFixed(4))
      })
      if (rm) return
      document.querySelectorAll('[data-speed]').forEach(el => {
        const r = el.getBoundingClientRect()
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

/* ---------- Texto que acende palavra por palavra conforme a rolagem ---------- */
export function ScrollWords({ text, className = '' }) {
  const words = text.split(' ')
  return (
    <p className={'scroll-words ' + className} data-words aria-label={text}>
      {words.map((w, i) => <span aria-hidden="true" key={i} style={{ '--w': i / words.length }}>{w} </span>)}
    </p>
  )
}

/* ---------- Cabeçalho ---------- */
export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    let last = window.scrollY
    const handler = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      if (y > 240 && y > last + 4) setHidden(true)
      else if (y < last - 4 || y < 240) setHidden(false)
      last = y
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const k = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])
  return (
    <header className={'header' + (hidden && !open ? ' is-hidden' : '') + (scrolled ? ' is-scrolled' : '') + (open ? ' is-open' : '')}>
      <Link to="/" className="brand" aria-label="Dra. Nathália Haddad — início">
        <span className="brand-mark" aria-hidden="true"><span>N</span><span>H</span></span>
        <span className="brand-name">Nathália Haddad<small>Dermatologia</small></span>
      </Link>
      <nav className="nav" id="menu" aria-label="Principal">
        {nav.map(([label, path], i) => (
          <NavLink key={path} to={path} end={path === '/'} style={{ '--i': i }}>{label}</NavLink>
        ))}
        <a className="nav-cta" href={wa} target="_blank" rel="noreferrer" style={{ '--i': nav.length }}>
          <span>Agendar consulta</span><ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>
        <span /><span />
      </button>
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
      <span className="seal-core"><ArrowUpRight size={30} aria-hidden="true" /></span>
    </a>
  )
}

export function CTA({ title = ['Vamos conversar', 'sobre a sua pele?'], text = 'A primeira consulta é uma conversa sem pressa: avaliação, escuta e um plano feito para você.' }) {
  return (
    <section className="cta">
      <div className="cta-copy">
        <Lines lines={title} />
        <p data-reveal className="fade">{text}</p>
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
          <p className="footer-lead">Ciência, precisão e sensibilidade em cada cuidado.</p>
          <a className="btn btn-light" href={wa} target="_blank" rel="noreferrer"><span>Agendar pelo WhatsApp</span><ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <nav aria-label="Rodapé">
          <h3>Páginas</h3>
          {nav.slice(1).map(([n, p]) => <Link key={p} to={p}>{n}</Link>)}
        </nav>
        <div>
          <h3>Contato</h3>
          <a href={wa} target="_blank" rel="noreferrer">{doctor.phone}</a>
          <a href={'mailto:' + doctor.email}>{doctor.email}</a>
          <a href={'https://instagram.com/' + doctor.instagram} target="_blank" rel="noreferrer"><Instagram size={15} aria-hidden="true" /> @{doctor.instagram}</a>
          <address>{doctor.address}</address>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">Nathália Haddad</div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {doctor.name}</span>
        <span>{doctor.crm} · Responsável técnica</span>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a className={'float-wa' + (show ? ' is-on' : '')} href={wa} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp" tabIndex={show ? 0 : -1}>
      <MessageCircle size={22} aria-hidden="true" />
    </a>
  )
}

/* ---------- Transição de página: lente que abre a partir do clique ---------- */
export function usePageLens() {
  const { pathname } = useLocation()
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
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (first.current) { first.current = false; return }
    const main = document.getElementById('conteudo')
    if (!main || reduced()) return
    main.classList.remove('lens-in'); void main.offsetWidth; main.classList.add('lens-in')
  }, [pathname])
}

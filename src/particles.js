/*
  Campo de partículas da página "Como funciona".
  ~1.500 pontos que se reorganizam em formas ligadas a cada etapa do cuidado:
  nuvem (escuta) → camadas da pele (diagnóstico) → impressão digital (plano único)
  → malha de colágeno (tratamento) → logo da clínica (acompanhamento).
  Molas por partícula dão o atraso orgânico; o ponteiro empurra os pontos.
*/
const TAU = Math.PI * 2
const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a))

function sample(points, n) {
  if (!points.length) return Array.from({ length: n }, () => ({ x: 0, y: 0 }))
  const out = []
  // embaralha e distribui de forma uniforme; se faltar, repete com leve variação
  for (let i = points.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [points[i], points[j]] = [points[j], points[i]] }
  for (let i = 0; i < n; i++) {
    const p = points[Math.floor((i / n) * points.length)]
    out.push(i < points.length ? p : { x: p.x + rand(-2, 2), y: p.y + rand(-2, 2) })
  }
  return out
}

const shapes = {
  cloud(w, h, n) {
    const S = Math.min(w, h), pts = []
    for (let i = 0; i < n; i++) {
      const a = rand(TAU), r = S * 0.36 * Math.pow(Math.random(), 0.6)
      const wob = 1 + 0.12 * Math.sin(a * 3) + 0.08 * Math.sin(a * 5 + 1)
      pts.push({ x: w / 2 + Math.cos(a) * r * wob * 1.15, y: h / 2 + Math.sin(a) * r * wob * 0.95 })
    }
    return pts
  },
  layers(w, h) {
    const W = Math.min(w * 0.9, Math.min(w, h) * 1.5), x0 = (w - W) / 2, H = Math.min(h * 0.72, W * 0.75), y0 = (h - H) / 2, pts = []
    const wave = (x, amp, f, ph) => Math.sin((x / W) * TAU * f + ph) * amp
    // epiderme: células pequenas ao longo de uma linha ondulada
    for (let x = 0; x < W; x += 16) {
      for (let row = 0; row < 3; row++) {
        const cy = y0 + H * 0.1 + row * 15 + wave(x, 10, 1.4, 0), cx = x0 + x + (row % 2) * 8, r = 6
        for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }) }
      }
    }
    // derme: fibras onduladas
    for (let l = 0; l < 7; l++) {
      for (let x = 0; x < W; x += 5) pts.push({ x: x0 + x, y: y0 + H * 0.36 + l * H * 0.045 + wave(x, 9, 2 + l * 0.15, l * 0.9) })
    }
    // hipoderme: células de gordura maiores
    for (let x = 18; x < W - 10; x += 44) {
      for (let row = 0; row < 2; row++) {
        const cx = x0 + x + (row % 2) * 22, cy = y0 + H * 0.8 + row * 38, r = rand(15, 20)
        for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU; pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.85 }) }
      }
    }
    return pts
  },
  print(w, h) {
    const S = Math.min(w, h) * 0.9, pts = []
    for (let k = 2; k < 26; k++) {
      const rx = k * S * 0.0175, ry = rx * 1.28, step = 4.2 / rx
      for (let a = 0; a < TAU; a += step) {
        if (Math.sin(a * 2 + k * 1.7) > 0.9 || (k > 20 && Math.sin(a) > 0.55)) continue
        const d = 1 + 0.05 * Math.sin(3 * a + k * 0.4) + 0.03 * Math.sin(7 * a)
        pts.push({ x: w / 2 + Math.cos(a) * rx * d, y: h / 2 + Math.sin(a) * ry * d + (k < 6 ? 0 : k * 0.6) })
      }
    }
    return pts
  },
  mesh(w, h) {
    const R = Math.min(w, h) * 0.42, pts = []
    for (let i = 0; i < 30; i++) {
      const a = rand(TAU), off = rand(-R * 0.9, R * 0.9)
      const nx = Math.cos(a), ny = Math.sin(a), half = Math.sqrt(Math.max(0, R * R - off * off))
      for (let t = -half; t < half; t += 5) {
        const wob = Math.sin(t * 0.04 + i) * 5
        pts.push({ x: w / 2 - ny * off + nx * t + ny * wob, y: h / 2 + nx * off + ny * t - nx * wob })
      }
    }
    return pts
  },
  // Logo 2 (horizontal) desenhada com os pontos: traços brancos + contorno do círculo
  monogram(w, h, n, logo) {
    if (!logo) return shapes.cloud(w, h, n)
    const ratio = logo.naturalWidth / logo.naturalHeight
    let lw = Math.min(w * 0.9, 980), lh = lw / ratio
    if (lh > h * 0.5) { lh = h * 0.5; lw = lh * ratio }
    const c = document.createElement('canvas')
    c.width = Math.ceil(lw); c.height = Math.ceil(lh)
    const g = c.getContext('2d', { willReadFrequently: true })
    g.drawImage(logo, 0, 0, c.width, c.height)
    const d = g.getImageData(0, 0, c.width, c.height).data
    const W = c.width, H = c.height, ox = (w - W) / 2, oy = (h - H) / 2
    const A = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : d[(y * W + x) * 4 + 3])
    const strokes = [], ring = []
    const step = lw < 500 ? 1 : 2
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
      const i = (y * W + x) * 4
      if (d[i + 3] < 120) continue
      const lum = (d[i] + d[i + 1] + d[i + 2]) / 3
      if (lum > 200) strokes.push({ x: ox + x, y: oy + y })                       // traço branco
      else if (A(x - 2, y) < 60 || A(x + 2, y) < 60 || A(x, y - 2) < 60 || A(x, y + 2) < 60) ring.push({ x: ox + x, y: oy + y }) // borda do círculo
    }
    // proporção: a maior parte dos pontos nos traços, o resto no contorno do círculo
    const out = sample(strokes, Math.round(n * 0.86)).concat(sample(ring, n - Math.round(n * 0.86)))
    return out
  },

}

export function createField(canvas, { count, logo } = {}) {
  const ctx = canvas.getContext('2d')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, dpr = 1, raf = 0, running = false, shape = 'cloud', t0 = performance.now()
  const n = count || (window.innerWidth < 760 ? 1800 : 3000)
  const colors = ['#FAF1EC', '#D1C2A1', '#ABD3CB'] // Linen, Dun, Tiffany Blue
  const P = Array.from({ length: n }, (_, i) => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, s: Math.random(), c: i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0, z: rand(1, 2) }))
  const pointer = { x: -9999, y: -9999 }

  function size() {
    const r = canvas.getBoundingClientRect()
    dpr = Math.min(2, window.devicePixelRatio || 1)
    w = r.width; h = r.height
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  function target(name, kick) {
    shape = name
    const pts = sample(shapes[name](w, h, n, logo), n)
    P.forEach((p, i) => {
      p.tx = pts[i].x; p.ty = pts[i].y
      if (kick) { p.vx += rand(-6, 6); p.vy += rand(-6, 6) }
      if (reduced || !p.x) { p.x = p.tx; p.y = p.ty }
    })
    if (reduced) draw(performance.now())
  }
  function draw(now) {
    const t = (now - t0) / 1000
    ctx.clearRect(0, 0, w, h)
    const amp = shape === 'cloud' ? 7 : shape === 'monogram' ? .7 : 2.2
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = colors[c]
      ctx.globalAlpha = c === 0 ? 0.85 : 0.95
      for (let i = 0; i < n; i++) {
        const p = P[i]
        if (p.c !== c) continue
        if (!reduced) {
          const gx = p.tx + Math.sin(t * (0.6 + p.s) + p.s * 20) * amp
          const gy = p.ty + Math.cos(t * (0.5 + p.s) + p.s * 14) * amp
          const k = 0.03 + p.s * 0.035
          p.vx = (p.vx + (gx - p.x) * k) * 0.86
          p.vy = (p.vy + (gy - p.y) * k) * 0.86
          const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy
          if (d2 < 9000) { const d = Math.sqrt(d2) || 1, f = (1 - d / 95) * 2.4; p.vx += (dx / d) * f; p.vy += (dy / d) * f }
          p.x += p.vx; p.y += p.vy
        }
        ctx.fillRect(p.x, p.y, p.z, p.z)
      }
    }
    ctx.globalAlpha = 1
  }
  function loop(now) { draw(now); if (running) raf = requestAnimationFrame(loop) }
  function start() { if (running || reduced) return; running = true; raf = requestAnimationFrame(loop) }
  function stop() { running = false; cancelAnimationFrame(raf) }

  const move = e => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top }
  const leave = () => { pointer.x = pointer.y = -9999 }
  const onResize = () => { size(); target(shape) }
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerleave', leave)
  window.addEventListener('resize', onResize)
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
  io.observe(canvas)

  size()
  // espalha os pontos pela tela antes de formar a primeira figura
  P.forEach(p => { p.x = rand(w); p.y = rand(h) })
  target('cloud')
  if (reduced) draw(performance.now())

  return {
    set(name) { if (name !== shape) target(name, true) },
    destroy() { stop(); io.disconnect(); window.removeEventListener('resize', onResize); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave) },
  }
}

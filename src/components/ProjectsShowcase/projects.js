// Proyectos que se muestran como libros en el hero.
// Las portadas se dibujan en canvas para no depender de imágenes.

function wrapLines(x, text, maxWidth) {
  const lines = []
  let line = ''
  text.split(' ').forEach((word) => {
    const test = line ? `${line} ${word}` : word
    if (x.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  })
  if (line) lines.push(line)
  return lines
}

// Fotos de portada: se precargan para poder pintarlas en el canvas del libro
const photos = new Map()

function photoFor(src) {
  if (!photos.has(src)) {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
    photos.set(src, img)
  }
  return photos.get(src)
}

export function loadCoverPhotos() {
  return Promise.all(
    PROJECTS.map(({ photo }) => photoFor(photo).decode().catch(() => {})),
  )
}

function roundRect(x, px, py, w, h, r) {
  x.beginPath()
  x.moveTo(px + r, py)
  x.arcTo(px + w, py, px + w, py + h, r)
  x.arcTo(px + w, py + h, px, py + h, r)
  x.arcTo(px, py + h, px, py, r)
  x.arcTo(px, py, px + w, py, r)
  x.closePath()
}

// Recorta la foto como object-fit: cover; focusX/focusY eligen qué parte se ve
function drawPhoto(x, img, px, py, w, h, focusX, focusY) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
  const sw = w / scale
  const sh = h / scale
  const sx = (img.naturalWidth - sw) * focusX
  const sy = (img.naturalHeight - sh) * focusY
  x.drawImage(img, sx, sy, sw, sh, px, py, w, h)
}

function coverPainter({ title, kind, photo, focusX = 0.5, focusY = 0.5, bg, accent, ink = '#f5f8fc' }) {
  return (x, w, h) => {
    x.fillStyle = bg
    x.fillRect(0, 0, w, h)

    const glow = x.createRadialGradient(w * 0.85, h * 0.92, 0, w * 0.85, h * 0.92, w * 1.1)
    glow.addColorStop(0, `${accent}66`)
    glow.addColorStop(1, `${accent}00`)
    x.fillStyle = glow
    x.fillRect(0, 0, w, h)

    // cuadrícula tenue, como el fondo de la página
    x.strokeStyle = 'rgba(255,255,255,0.045)'
    x.lineWidth = 2
    for (let p = 0; p <= w; p += 96) {
      x.beginPath()
      x.moveTo(p, 0)
      x.lineTo(p, h)
      x.stroke()
    }
    for (let p = 0; p <= h; p += 96) {
      x.beginPath()
      x.moveTo(0, p)
      x.lineTo(w, p)
      x.stroke()
    }

    const pad = 96
    x.textAlign = 'left'
    x.fillStyle = accent
    x.font = '700 34px Outfit, Arial, sans-serif'
    x.fillText('SOFTVANA', pad, pad + 30)
    x.fillRect(pad, pad + 58, 90, 5)

    // foto del proyecto en un recuadro redondeado
    const img = photoFor(photo)
    const panel = { x: pad, y: 200, w: w - pad * 2, h: 800 }
    x.save()
    roundRect(x, panel.x, panel.y, panel.w, panel.h, 28)
    x.clip()
    x.fillStyle = 'rgba(255,255,255,0.06)'
    x.fillRect(panel.x, panel.y, panel.w, panel.h)
    if (img.complete && img.naturalWidth) {
      drawPhoto(x, img, panel.x, panel.y, panel.w, panel.h, focusX, focusY)
    }
    x.restore()
    x.strokeStyle = `${accent}aa`
    x.lineWidth = 3
    roundRect(x, panel.x, panel.y, panel.w, panel.h, 28)
    x.stroke()

    x.fillStyle = ink
    x.font = '800 84px Syne, Outfit, Arial, sans-serif'
    const lines = wrapLines(x, title, w - pad * 2)
    const lineH = 92
    lines.forEach((line, i) => x.fillText(line, pad, 1120 + i * lineH))

    x.globalAlpha = 0.75
    x.font = '500 40px Outfit, Arial, sans-serif'
    x.fillText(kind, pad, h - pad - 20)
    x.globalAlpha = 1

    x.strokeStyle = `${accent}88`
    x.lineWidth = 3
    x.strokeRect(48, 48, w - 96, h - 96)
  }
}

function project({ title, kind, photo, focusX, focusY, bg, accent, edge, ...rest }) {
  return {
    title,
    author: 'Softvana',
    spineBg: bg,
    spineInk: accent,
    spineFont: '700 40px Outfit, Arial, sans-serif',
    backBg: bg,
    backInk: '245,248,252',
    edge,
    front: coverPainter({ title, kind, photo, focusX, focusY, bg, accent }),
    photo,
    ...rest,
  }
}

export const PROJECTS = [
  project({
    id: 'grano-y-grano',
    title: 'Grano y grano',
    kind: 'App móvil y web',
    photo: '/proyectos/grano-y-grano.jpg',
    focusY: 0.2,
    year: '2026',
    stars: 5,
    desc: 'Gestión de compras de café y pimienta: calcula totales, descuenta la merma y muestra estadísticas de inversión por periodo.',
    tags: ['Flutter', 'Android', 'Web'],
    chapters: ['Registro de compras', 'Control de merma', 'Totales automáticos', 'Panel de estadísticas', 'Historial'],
    bg: '#1d130d',
    accent: '#e0a458',
    edge: '#e8dcc6',
  }),
  project({
    id: 'transportes-zoque',
    title: 'Transportes Zoque',
    kind: 'Sitio web y reservas',
    photo: '/proyectos/transportes-zoque.jpg',
    focusX: 0.62,
    focusY: 0.5,
    year: '2026',
    stars: 5,
    desc: 'Sitio de Auto Transportes Zoque: destinos, horarios y precios, compra de boletos con pago en línea y mapa de cobertura en Chiapas.',
    tags: ['Next.js', 'Stripe', 'Mapas'],
    chapters: ['Destinos', 'Horarios y rutas', 'Compra de boletos', 'Mapa de cobertura', 'Contacto'],
    bg: '#1a1008',
    accent: '#ff8a3d',
    edge: '#eadfcd',
  }),
  project({
    id: 'bienes-comunales',
    title: 'Bienes Comunales',
    kind: 'Sistema administrativo',
    photo: '/proyectos/bienes-comunales.jpg',
    focusX: 0.78,
    focusY: 0.5,
    year: '2026',
    stars: 5,
    desc: 'Plataforma que digitaliza el padrón de comuneros, las parcelas y los pagos prediales, con expedientes digitales en un solo lugar.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    chapters: ['Padrón de comuneros', 'Parcelas comunales', 'Pagos prediales', 'Expedientes digitales', 'Reportes'],
    bg: '#0c1a14',
    accent: '#3ecf8e',
    edge: '#e4e8de',
  }),
  project({
    id: 'farmacia-milenium',
    title: 'Farmacia Milenium',
    kind: 'Landing page',
    photo: '/proyectos/farmacia-milenium.jpg',
    focusY: 0.5,
    year: '2026',
    stars: 5,
    desc: 'Página para Farmacia Milenium en Copainalá, Chiapas: catálogo de medicamentos, productos naturales y contacto directo.',
    tags: ['React', 'TypeScript', 'Vite'],
    chapters: ['Inicio', 'Productos', 'Servicios', 'Ubicación', 'Contacto'],
    bg: '#081a2b',
    accent: '#38dcff',
    edge: '#e3e9ee',
  }),
]

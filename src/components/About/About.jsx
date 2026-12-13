import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { RADAR_METRICS, RADAR_SERIES } from './radar-data.js'
import './About.css'

const SkillsRadar = lazy(() => import('./SkillsRadar.jsx'))

const Icon = {
  sparkle: (
    <path d="M12 3c.4 3.9 2.1 5.6 6 6-3.9.4-5.6 2.1-6 6-.4-3.9-2.1-5.6-6-6 3.9-.4 5.6-2.1 6-6Z" />
  ),
  bars: <path d="M5 20V12m7 8V5m7 15v-6" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18" />
    </>
  ),
  megaphone: <path d="M4 10v4h3l7 4V6L7 10H4Zm14-1.5a4 4 0 0 1 0 7" />,
  pin: (
    <>
      <path d="M12 21s-6-5.3-6-11a6 6 0 1 1 12 0c0 5.7-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="7" width="17" height="12" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12h17" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.8a3 3 0 0 1 0 5.4M17.5 14.2A5.5 5.5 0 0 1 20.5 19" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
}

function Svg({ name }) {
  return (
    <svg className="about-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {Icon[name]}
    </svg>
  )
}

// [texto, icono, tono]
const capabilities = [
  ['Inteligencia Artificial', 'sparkle', 'cyan'],
  ['Análisis de Datos', 'bars', 'violet'],
  ['Automatización y Web Scraping', 'globe', 'amber'],
  ['Marketing Data-Driven', 'megaphone', 'purple'],
]

const highlights = [
  ['Chiapas, México', 'pin'],
  ['Trabajo 100% remoto', 'briefcase'],
  ['Entrega rápida', 'bolt'],
  ['Atención personalizada', 'users'],
]

// Fundadores: sin foto se muestran sus iniciales
const founders = [
  {
    name: 'Isai Abel López Sánchez',
    role: 'Fundador',
    bio: 'Ingeniero de software, full stack con enfoque en frontend y UI/UX.',
    photo: '/equipo/isai-lopez.jpg',
    url: 'https://isailime.vercel.app',
  },
  {
    name: 'Norberto López',
    role: 'Cofundador',
    bio: 'Ingeniero de software, full stack con enfoque en backend.',
    initials: 'NL',
  },
]

// El radar anima al montarse: se monta cuando la tarjeta entra en pantalla
function useInView(ref) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return inView
}

function About() {
  const chartRef = useRef(null)
  const chartVisible = useInView(chartRef)

  return (
    <section className="about-section" id="nosotros" aria-labelledby="about-title">
      <div className="about-card">
        <h3 className="about-card-title">
          <Svg name="layers" />
          Stack &amp; Capacidades
        </h3>

        <ul className="capability-list">
          {capabilities.map(([label, icon, tone]) => (
            <li className={`capability capability-${tone}`} key={label}>
              <Svg name={icon} />
              {label}
            </li>
          ))}
        </ul>

        <div className="about-radar" ref={chartRef}>
          {chartVisible && (
            <Suspense fallback={null}>
              <SkillsRadar />
            </Suspense>
          )}
          {/* El SVG del radar está oculto a lectores de pantalla: aquí van los datos */}
          <ul className="sr-only">
            {RADAR_SERIES.map((series) => (
              <li key={series.label}>
                {series.label}:{' '}
                {RADAR_METRICS.map((m) => `${m.label} ${series.values[m.key]}%`).join(', ')}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="about-content">
        <p className="about-eyebrow">
          <Svg name="users" />
          Sobre nosotros
        </p>
        <h2 id="about-title">
          Una empresa chiapaneca con visión <span>nacional</span>
        </h2>

        <p>
          Fundada en enero de 2026, Softvana es un equipo de desarrollo apasionado por transformar
          ideas de negocio en soluciones digitales reales, eficientes y escalables.
        </p>
        <p>
          Trabajamos de manera remota con colaboradores en Chiapas, México y en todo el país, para
          llevar la tecnología más lejos.
        </p>

        <ul className="about-highlights">
          {highlights.map(([label, icon]) => (
            <li key={label}>
              <Svg name={icon} />
              {label}
            </li>
          ))}
        </ul>

        <div className="about-founders">
          <h3>Quiénes somos</h3>
          <ul>
            {founders.map((f) => (
              <li className="founder" key={f.name}>
                {f.photo ? (
                  <img className="founder-avatar" src={f.photo} alt="" width="64" height="64" loading="lazy" />
                ) : (
                  <span className="founder-avatar founder-initials" aria-hidden="true">
                    {f.initials}
                  </span>
                )}
                <div className="founder-info">
                  <p className="founder-name">{f.name}</p>
                  <p className="founder-role">{f.role}</p>
                  <p className="founder-bio">{f.bio}</p>
                  {f.url && (
                    <a className="founder-link" href={f.url} target="_blank" rel="noreferrer">
                      Ver portafolio
                      <span className="sr-only"> de {f.name} (se abre en otra pestaña)</span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About

import { useEffect, useState } from 'react'
import { BotAvatar } from 'bot-avatars'
import './Hero.css'

// [etiqueta, enlace, tiene submenú]
const navigation = [
  ['Nosotros', '#nosotros', false],
  ['Servicios', '#servicios', true],
  ['Soluciones', '#soluciones', true],
  ['Sectores', '#sectores', false],
  ['Becarios', '#becarios', false],
  ['Contacto', '#contacto', false],
]

// Las alturas y el brillo de cada barra se definen en Hero.css (nth-child)
const beams = Array.from({ length: 9 })

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.75 10h12.5m-5-5 5 5-5 5" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg className="nav-chevron" aria-hidden="true" viewBox="0 0 12 12" fill="none">
      <path d="m3 4.5 3 3 3-3" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M16.5 11.6A6.8 6.8 0 0 1 8.4 3.5a6.8 6.8 0 1 0 8.1 8.1Z" />
    </svg>
  )
}

// El menú se fija arriba al bajar para tener siempre a la mano "Solicitar proyecto"
function useStuckHeader(threshold = 120) {
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return stuck
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState('es')
  const stuck = useStuckHeader()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <main className="landing">
      <div className="light-beams" aria-hidden="true">
        {beams.map((_, index) => (
          <span className="light-beam" key={index} />
        ))}
      </div>

      {/* El contenedor reserva el alto del menú para que la página no salte al fijarlo */}
      <div className="site-header-slot">
        <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
          <a className="brand" href="#inicio" aria-label="Softvana, inicio">
            <BotAvatar
              className="brand-avatar"
              type="clover"
              size={30}
              color="#ffffff"
              state="default"
            />
            <span className="brand-word">
              <span>Soft</span>vana
            </span>
          </a>

          <nav
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Navegación principal"
          >
            {navigation.map(([label, href, hasMenu]) => (
              <a href={href} key={label} onClick={closeMenu}>
                {label}
                {hasMenu && <ChevronIcon />}
              </a>
            ))}
          </nav>

          <div className="header-tools">
            <div className="language-switch" role="group" aria-label="Idioma">
              {['es', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className={language === code ? 'is-active' : ''}
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button className="theme-toggle" type="button" aria-label="Cambiar tema">
              <MoonIcon />
            </button>

            <a className="button button-primary header-cta" href="#contacto">
              Solicitar proyecto <ArrowIcon />
            </a>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>
      </div>

      <section className="hero-section" id="inicio">
        <div className="hero-content">

          <p className="hero-eyebrow">
            <span className="hero-eyebrow-icon" aria-hidden="true">
              &lt;/&gt;
            </span>
            Desarrollo de software
          </p>

          <h1>
            <span className="hero-title-line">Desarrollamos</span>
            <span className="hero-title-line">tus ideas</span>
            <span className="hero-highlight">
              <span className="hero-highlight-line">en soluciones</span>
              <span className="hero-highlight-line">tecnológicas</span>
            </span>
          </h1>

          <p className="hero-description">
            Acompañamos a las organizaciones en la definición, desarrollo y evolución de
            soluciones de software. Diseñamos sistemas que integran tecnología, procesos y
            operación sostenible.
          </p>

          <div className="hero-actions">
            <a className="button button-primary button-team" href="#contacto">
              Hablar con nuestro equipo <ArrowIcon />
            </a>
            <a className="button button-secondary" href="#servicios">
              Conocer servicios
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero
import CarouselControls from '../Carousel/CarouselControls.jsx'
import { useCarousel } from '../Carousel/useCarousel.js'
import './WhyUs.css'

// Íconos 3D: Fluent Emoji de Microsoft (licencia MIT, ver public/por-que/LICENSE-fluent-emoji.txt)
const reasons = [
  {
    title: 'Soluciones a la medida',
    text: 'Nada de plantillas genéricas. Cada línea de código está diseñada específicamente para tu negocio y sus objetivos únicos.',
    image: '/por-que/medida.png',
    tone: '#e8559a',
  },
  {
    title: 'Atención personalizada',
    text: 'Trato directo con el equipo desarrollador. Sin intermediarios, sin malentendidos. Tu visión se traduce fielmente al producto final.',
    image: '/por-que/atencion.png',
    tone: '#f0a73a',
  },
  {
    title: 'Tecnología moderna',
    text: 'Usamos las tecnologías más actuales del mercado para garantizar rendimiento, seguridad y escalabilidad en cada proyecto.',
    image: '/por-que/tecnologia.png',
    tone: '#ff7a45',
  },
  {
    title: 'Enfoque en resultados',
    text: 'No solo entregamos código, entregamos soluciones que generan valor real: más clientes, más ventas, más eficiencia operativa.',
    image: '/por-que/resultados.png',
    tone: '#4f8ff7',
  },
  {
    title: 'Cobertura nacional',
    text: 'Aunque somos chiapanecos de corazón, trabajamos con clientes en toda la República Mexicana de manera 100% remota.',
    image: '/por-que/cobertura.png',
    tone: '#45d39a',
  },
  {
    title: 'Compromiso total',
    text: 'Tu proyecto es nuestra prioridad. Cumplimos tiempos, presupuestos y estándares de calidad sin excepciones.',
    image: '/por-que/compromiso.png',
    tone: '#f5b942',
  },
]

function WhyUs() {
  const { trackRef, edges, range, scrollByCard } = useCarousel()

  return (
    <section className="why-section" id="por-que" aria-labelledby="why-title">
      <header className="why-header">
        <div>
          <p className="why-eyebrow">¿Por qué elegirnos?</p>
          <h2 className="why-title" id="why-title">
            Lo que nos hace diferentes
          </h2>
          <p className="why-description">
            No somos una agencia más. Somos tu equipo de tecnología dedicado a hacer que tu negocio
            crezca de verdad.
          </p>
        </div>

        <CarouselControls
          edges={edges}
          range={range}
          total={reasons.length}
          onMove={scrollByCard}
          controls="why-track"
          label="Razón"
        />
      </header>

      <ul
        className="why-track carousel-track"
        id="why-track"
        ref={trackRef}
        aria-label="Razones para elegirnos"
      >
        {reasons.map(({ title, text, image, tone }) => (
          <li className="why-slide" key={title} style={{ '--tone': tone }}>
            <article className="why-card">
              <span className="why-icon" aria-hidden="true">
                <img src={image} alt="" width="56" height="56" loading="lazy" decoding="async" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WhyUs

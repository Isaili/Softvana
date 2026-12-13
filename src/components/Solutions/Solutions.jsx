import { ArrowRight, ChartBar, Monitor, PenNib } from '@phosphor-icons/react'
import { MotionConfig } from 'motion/react'
import { PricingCard } from '@/components/ui/pricing-section'
import '@/components/ui/pricing-card-theme.css'
import './Solutions.css'

// Mismas tarjetas que Servicios (PricingCard sin precio), en rejilla de 3
const arrow = <ArrowRight weight="bold" />

const solutions = [
  {
    id: 'desarrollo',
    name: 'Desarrollo Web & Apps a la Medida',
    description:
      'Construimos la plataforma digital exacta que tu negocio necesita para operar, escalar y diferenciarse de la competencia. Cada funcionalidad es pensada para resolver un problema real tuyo.',
    accent: '#12c2f5',
    icon: <Monitor weight="fill" />,
    features: [
      { label: 'Aplicaciones web rápidas y escalables', icon: arrow },
      { label: 'Integración con tus sistemas actuales', icon: arrow },
      { label: 'Paneles de administración intuitivos', icon: arrow },
      { label: 'Arquitectura preparada para crecer', icon: arrow },
    ],
  },
  {
    id: 'ux',
    name: 'Diseño de Experiencia de Usuario UI/UX',
    description:
      'Un buen producto no basta si no es fácil de usar. Diseñamos interfaces que enamoran a tus usuarios desde el primer clic, reducen la fricción y convierten visitantes en clientes fieles.',
    accent: '#a855f7',
    glow: 0.9,
    icon: <PenNib weight="fill" />,
    features: [
      { label: 'Investigación y mapeo de usuario', icon: arrow },
      { label: 'Wireframes y prototipos interactivos', icon: arrow },
      { label: 'Diseño visual con identidad de marca', icon: arrow },
      { label: 'Testing de usabilidad y optimización', icon: arrow },
    ],
  },
  {
    id: 'marketing',
    name: 'Estrategia de Marketing Digital',
    description:
      'El mejor software del mundo no sirve sin visibilidad. Diseñamos estrategias de marketing digital basadas en datos reales para que llegues a tus clientes ideales, en el momento justo y con el mensaje correcto.',
    accent: '#45d39a',
    icon: <ChartBar weight="fill" />,
    features: [
      { label: 'Estrategia de contenidos y SEO', icon: arrow },
      { label: 'Campañas data-driven con analítica avanzada', icon: arrow },
      { label: 'Automatización de embudos de conversión', icon: arrow },
      { label: 'Reportes de rendimiento en tiempo real', icon: arrow },
    ],
  },
].map((solution) => ({
  ...solution,
  cta: {
    label: (
      <>
        Hablemos <span className="sr-only">de {solution.name}</span>
        <ArrowRight weight="bold" aria-hidden="true" />
      </>
    ),
    href: '#contacto',
  },
}))

function Solutions() {
  return (
    <section className="solutions-section" id="soluciones" aria-labelledby="solutions-title">
      <header className="solutions-header">
        <p className="solutions-eyebrow">Soluciones integrales</p>
        <h2 className="solutions-title" id="solutions-title">
          ¿Cómo podemos ayudarte a crecer?
        </h2>
        <p className="solutions-description">
          Combinamos tecnología, diseño y estrategia en un solo equipo para que tu negocio escale
          de forma sostenible y competitiva.
        </p>
      </header>

      <MotionConfig reducedMotion="user">
        <ul className="solutions-grid">
          {solutions.map((solution, index) => (
            <li className="ps-theme" key={solution.id}>
              <PricingCard
                plan={solution}
                index={index}
                billing="monthly"
                currency="$"
                periodLabel=""
                featuresLabel="Qué hacemos"
                ctaPosition="bottom"
              />
            </li>
          ))}
        </ul>
      </MotionConfig>
    </section>
  )
}

export default Solutions

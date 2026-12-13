import { Code, Lifebuoy, MagnifyingGlass, PencilRuler } from '@phosphor-icons/react'
import './Process.css'

const steps = [
  {
    title: 'Descubrimiento',
    text: 'Entendemos tu negocio, objetivos y necesidades específicas.',
    icon: MagnifyingGlass,
  },
  {
    title: 'Diseño & Planificación',
    text: 'Definimos la arquitectura, flujos y diseño visual del proyecto.',
    icon: PencilRuler,
  },
  {
    title: 'Desarrollo',
    text: 'Construimos tu solución con tecnologías modernas y código limpio.',
    icon: Code,
  },
  {
    title: 'Entrega & Soporte',
    text: 'Lanzamos el proyecto y te acompañamos en el seguimiento posterior.',
    icon: Lifebuoy,
  },
]

function Process() {
  return (
    <section className="process-section" id="proceso" aria-labelledby="process-title">
      <header className="process-header">
        <p className="process-eyebrow">Cómo trabajamos</p>
        <h2 className="process-title" id="process-title">
          Nuestro proceso de trabajo
        </h2>
        <p className="process-description">
          De la idea a la realidad en pasos claros y colaborativos. Tú estás informado en cada
          etapa del desarrollo.
        </p>
      </header>

      <ol className="process-steps">
        {steps.map(({ title, text, icon: Icon }, i) => (
          <li className="process-step" key={title}>
            <div className="process-marker" aria-hidden="true">
              <span className="process-number">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="process-card">
              <Icon className="process-icon" weight="duotone" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Process

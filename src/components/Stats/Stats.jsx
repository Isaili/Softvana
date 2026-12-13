import { StackedLogos } from '@/components/ui/stacked-logos'
import './Stats.css'

// Cada columna alterna entre dos datos. El primero es la cifra principal del diseño.
const columns = [
  [
    { value: '100%', label: 'A la medida' },
    { value: '4', label: 'Proyectos en portafolio' },
  ],
  [
    { value: '3+', label: 'Estados del país' },
    { value: '2', label: 'Plataformas: web y móvil' },
  ],
  [
    { value: '6', label: 'Tipos de soluciones' },
    { value: '1:1', label: 'Trato directo' },
  ],
  [
    { value: '∞', label: 'Posibilidades', srValue: 'Infinitas' },
    { value: '0', label: 'Plantillas genéricas' },
  ],
]

function Stat({ value, label }) {
  return (
    <span className="stat">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </span>
  )
}

const logoGroups = columns.map((items) =>
  items.map((item) => <Stat key={item.label} {...item} />),
)

// La animación oculta la mitad de los datos: los lectores de pantalla leen esta lista
const allStats = columns.flat()

function Stats() {
  return (
    <section className="stats-section" id="cifras" aria-labelledby="stats-title">
      <h2 className="sr-only" id="stats-title">
        Softvana en cifras
      </h2>

      <div className="stats-stage">
        <div aria-hidden="true">
          <StackedLogos
            logoGroups={logoGroups}
            duration={10}
            stagger={0.35}
            logoWidth="var(--stat-cell)"
          />
        </div>
        <ul className="sr-only">
          {allStats.map((stat) => (
            <li key={stat.label}>
              {stat.srValue ?? stat.value} {stat.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Stats

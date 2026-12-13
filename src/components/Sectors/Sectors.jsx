import { ArrowRight } from '@phosphor-icons/react'
import './Sectors.css'

// Cada sector dice qué le construimos: el visitante se reconoce por su giro y su problema.
// Íconos 3D: Fluent Emoji de Microsoft (licencia MIT, ver public/sectores/LICENSE-fluent-emoji.txt)
// project: proyecto real de Softvana en ese sector (prueba)
const sectors = [
  {
    name: 'Tiendas',
    image: '/sectores/tiendas.png',
    tone: '#4f8ff7',
    detail: 'Punto de venta, inventario y tienda en línea.',
  },
  {
    name: 'Lavanderías',
    image: '/sectores/lavanderias.png',
    tone: '#3fc6ea',
    detail: 'Control de pedidos y avisos al cliente cuando su ropa está lista.',
  },
  {
    name: 'Ferreterías',
    image: '/sectores/ferreterias.png',
    tone: '#f0a73a',
    detail: 'Catálogo e inventario para miles de productos.',
  },
  {
    name: 'Farmacias',
    image: '/sectores/farmacias.png',
    tone: '#45d39a',
    detail: 'Catálogo en línea y pedidos por WhatsApp.',
    project: 'Farmacia Milenium',
  },
  {
    name: 'Restaurantes',
    image: '/sectores/restaurantes.png',
    tone: '#e8559a',
    detail: 'Menú digital, pedidos y reservaciones.',
  },
  {
    name: 'Clínicas',
    image: '/sectores/clinicas.png',
    tone: '#8b8cf6',
    detail: 'Agenda de citas y expedientes digitales.',
  },
  {
    name: 'Educación',
    image: '/sectores/educacion.png',
    tone: '#2fd5c8',
    detail: 'Control escolar y plataformas de aprendizaje.',
  },
]

function Sectors() {
  return (
    <section className="sectors-section" id="sectores" aria-labelledby="sectors-title">
      <header className="sectors-header">
        <div>
          <p className="sectors-eyebrow">Sectores</p>
          <h2 className="sectors-title" id="sectors-title">
            Ayudamos a crecer a negocios de todo tipo
          </h2>
        </div>
        <p className="sectors-description">
          No importa el giro de tu empresa, tenemos experiencia desarrollando soluciones para
          diversos sectores del mercado.
        </p>
      </header>

      <ul className="sectors-grid">
        {sectors.map(({ name, image, tone, detail, project }) => (
          <li className="sector" key={name} style={{ '--tone': tone }}>
            <span className="sector-icon" aria-hidden="true">
              <img src={image} alt="" width="42" height="42" loading="lazy" decoding="async" />
            </span>
            <h3>{name}</h3>
            <p>{detail}</p>
            {project && (
              <p className="sector-project">
                <span>Proyecto:</span> {project}
              </p>
            )}
          </li>
        ))}

        {/* "Y más" se vuelve una invitación: si su giro no aparece, que nos escriba */}
        <li className="sector sector-more">
          <a href="#contacto">
            <span className="sector-more-title">¿Tu giro no está aquí?</span>
            <span className="sector-more-text">
              Cuéntanos tu caso y diseñamos la solución
              <ArrowRight weight="bold" aria-hidden="true" />
            </span>
          </a>
        </li>
      </ul>
    </section>
  )
}

export default Sectors

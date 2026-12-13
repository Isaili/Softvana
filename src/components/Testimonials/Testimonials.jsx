import { VoiceTestimonials } from '@/components/ui/voice-testimonials'
import { TESTIMONIALS } from './testimonials.js'
import './Testimonials.css'

// En producción solo se publican los testimonios aprobados por cada cliente.
// En desarrollo se muestran también los borradores (sin aprobar) para revisar el diseño.
const isDev = import.meta.env.DEV

const items = TESTIMONIALS.filter((t) => t.approved || isDev).map(({ approved, ...t }) =>
  approved
    ? t
    : {
        ...t,
        // Voz sintética provisional solo para revisar el reproductor en desarrollo
        audioSrc: t.audioSrc ?? `/testimonios/borradores/${t.id}.m4a`,
      },
)

function Testimonials() {
  // Sin testimonios aprobados la sección no se muestra (nunca publicar textos no autorizados)
  if (items.length === 0) return null

  return (
    <section className="testimonials-section" id="testimonios" aria-labelledby="testimonials-title">
      <header className="testimonials-header">
        <p className="testimonials-eyebrow">Testimonios</p>
        <h2 className="testimonials-title" id="testimonials-title">
          Lo que dicen nuestros clientes
        </h2>
        <p className="testimonials-description">
          Negocios reales de Chiapas que ya trabajan con software hecho a su medida.
        </p>
      </header>

      <VoiceTestimonials
        className="testimonials-wall"
        items={items}
        columns={3}
        cardClassName="testimonial-card"
      />
    </section>
  )
}

export default Testimonials

import { VoiceTestimonials } from '@/components/ui/voice-testimonials'
import { TESTIMONIALS } from './testimonials.js'
import './Testimonials.css'

// En producción solo se publican los testimonios aprobados por cada cliente.
// Los borradores (sin aprobar) se ven en desarrollo y en despliegues de prueba
// con VITE_SHOW_DRAFT_TESTIMONIALS=true (ver .env). Antes de producción: ponerlo en false.
const isDev = import.meta.env.DEV
const showDrafts = isDev || import.meta.env.VITE_SHOW_DRAFT_TESTIMONIALS === 'true'

const items = TESTIMONIALS.filter((t) => t.approved || showDrafts).map(({ approved, ...t }) =>
  approved
    ? t
    : {
        ...t,
        // Voz sintética provisional solo para revisar el reproductor en desarrollo
        audioSrc: t.audioSrc ?? `/testimonios/borradores/${t.id}.m4a`,
      },
)

// En un despliegue de prueba (URL pública) se avisa que hay testimonios aún no aprobados
const showReviewNote = !isDev && TESTIMONIALS.some((t) => !t.approved) && showDrafts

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
        {showReviewNote && (
          <p className="testimonials-review-note">Testimonios ilustrativos en revisión</p>
        )}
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

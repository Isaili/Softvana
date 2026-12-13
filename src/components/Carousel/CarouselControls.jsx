import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import './Carousel.css'

// Posición ("1–3 de 6") + flechas anterior/siguiente de un carrusel
function CarouselControls({ edges, range, total, onMove, controls, label = 'tarjeta' }) {
  return (
    <div className="carousel-controls">
      <p className="carousel-position">
        {range.first === range.last ? range.first : `${range.first}–${range.last}`}
        <span> de {total}</span>
      </p>
      <button
        type="button"
        aria-label={`${label} anterior`}
        aria-controls={controls}
        disabled={edges.start}
        onClick={() => onMove(-1)}
      >
        <CaretLeft weight="bold" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`${label} siguiente`}
        aria-controls={controls}
        disabled={edges.end}
        onClick={() => onMove(1)}
      >
        <CaretRight weight="bold" aria-hidden="true" />
      </button>
    </div>
  )
}

export default CarouselControls

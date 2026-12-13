import { useCallback, useEffect, useRef, useState } from 'react'

// Lógica compartida de los carruseles con scroll-snap:
// flechas activas o no, qué tarjetas se ven ("1–3 de 6") y avance de una tarjeta.
export function useCarousel() {
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [range, setRange] = useState({ first: 1, last: 1 })

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
    const box = el.getBoundingClientRect()
    const visible = [...el.children]
      .map((slide, i) => ({ i, r: slide.getBoundingClientRect() }))
      .filter(({ r }) => r.left >= box.left - 2 && r.right <= box.right + 2)
      .map(({ i }) => i + 1)
    if (visible.length) setRange({ first: visible[0], last: visible[visible.length - 1] })
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  // Avanza una tarjeta (ancho de tarjeta + separación)
  const scrollByCard = useCallback((direction) => {
    const el = trackRef.current
    if (!el) return
    const card = el.firstElementChild
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * step, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  return { trackRef, edges, range, scrollByCard }
}

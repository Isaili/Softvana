// Testimonios de clientes reales de Softvana.
//
// IMPORTANTE (legal y de confianza): los textos marcados `approved: false` son BORRADORES
// escritos por nosotros. Antes de publicarlos, cada cliente debe leerlo, corregirlo si quiere
// y autorizar que aparezca con su nombre. Cuando lo apruebe:
//   1. Reemplaza `text` por sus palabras exactas.
//   2. Pon el nombre de la persona en `name` (y su cargo en `handle`).
//   3. Cambia `approved` a true.
// En producción solo se muestran los aprobados; en desarrollo se ven todos para revisar el diseño.
//
// Voz: `audioSrc` es la nota de voz REAL del cliente leyendo su testimonio (p. ej.
// '/testimonios/milenium.m4a'). Mientras no exista, los borradores usan una voz sintética
// provisional (public/testimonios/borradores/) SOLO en desarrollo, para ver el reproductor.
// Esas voces provisionales nunca deben publicarse como si fueran del cliente.
// Opcional: `avatar` (foto del cliente, p. ej. '/testimonios/milenium.jpg').
export const TESTIMONIALS = [
  {
    id: 'milenium',
    name: 'Farmacia Milenium',
    handle: 'Farmacia · Copainalá, Chiapas',
    approved: false,
    text: 'Ahora nuestros clientes encuentran los productos en la página y nos hacen su pedido directo por WhatsApp. Softvana entendió lo que necesitábamos desde la primera reunión.',
  },
  {
    id: 'zoque',
    name: 'Auto Transportes Zoque',
    handle: 'Transporte · Copainalá, Chiapas',
    approved: false,
    text: 'Los pasajeros ya consultan destinos, horarios y precios desde su celular, y pueden apartar su boleto en línea. El sitio refleja quiénes somos: orgullosamente zoques.',
  },
  {
    id: 'bienes-comunales',
    name: 'Bienes Comunales de Copainalá',
    handle: 'Comisaría comunal · Copainalá, Chiapas',
    approved: false,
    text: 'Pasamos del papel a un sistema donde tenemos el padrón de comuneros, las parcelas y los pagos en un solo lugar. Hoy encontramos cualquier expediente en segundos.',
  },
  {
    id: 'grano-y-grano',
    name: 'Grano y grano',
    handle: 'Acopio de café y pimienta · Chiapas',
    approved: false,
    text: 'Registro cada compra desde el celular y la app me calcula los totales y la merma sola. Por fin sé cuánto he invertido en cada temporada.',
  },
  {
    id: 'juntos-por-salud',
    name: 'Juntos por Salud',
    handle: 'Salud',
    approved: false,
    text: 'Contamos con una plataforma estable que nos ayuda a organizar la información y a atender mejor a las personas.',
  },
]

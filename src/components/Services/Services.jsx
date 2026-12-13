import {
  AppWindow,
  ArrowRight,
  Brain,
  Browser,
  Buildings,
  ChartBar,
  ClockCountdown,
  ChartLineUp,
  ChartPieSlice,
  CreditCard,
  DeviceMobile,
  Globe,
  Lightning,
  MagnifyingGlass,
  MegaphoneSimple,
  Package,
  PlugsConnected,
  Robot,
  ShoppingCart,
  Sparkle,
  Target,
  TrendUp,
} from '@phosphor-icons/react'
import { MotionConfig } from 'motion/react'
import { PricingCard } from '@/components/ui/pricing-section'
import '@/components/ui/pricing-card-theme.css'
import CarouselControls from '../Carousel/CarouselControls.jsx'
import { useCarousel } from '../Carousel/useCarousel.js'
import './Services.css'

// Las tarjetas son PricingCard (VengeanceUI) sin precio: nombre, descripción, CTA y lo que incluye
const services = [
  {
    id: 'presencia-digital',
    name: 'Presencia Digital que Convierte',
    description:
      'Tu sitio web no es solo una tarjeta de presentación, es tu mejor vendedor. Creamos páginas y landing pages diseñadas para captar leads y cerrar clientes en automático.',
    accent: '#4f6bff',
    glow: 1,
    icon: <Browser weight="fill" />,
    project: 'Farmacia Milenium',
    features: [
      { label: 'Landing Pages', icon: <Browser weight="fill" /> },
      { label: 'SEO', icon: <MagnifyingGlass weight="fill" /> },
      { label: '+Conversiones', icon: <TrendUp weight="fill" /> },
    ],
  },
  {
    id: 'tiendas',
    name: 'Tiendas que Venden 24/7',
    description:
      'Abre tu negocio al mundo sin cerrar nunca. Construimos tu ecommerce con experiencia de compra fluida, pasarelas de pago seguras y gestión inteligente de inventario.',
    accent: '#12c2f5',
    icon: <ShoppingCart weight="fill" />,
    project: 'Transportes Zoque',
    features: [
      { label: 'Pagos en línea', icon: <CreditCard weight="fill" /> },
      { label: 'Inventario', icon: <Package weight="fill" /> },
      { label: 'Ventas automatizadas', icon: <Lightning weight="fill" /> },
    ],
  },
  {
    id: 'apps-web',
    name: 'Aplicaciones Web a la Medida',
    description:
      'Plataformas robustas y escalables construidas exactamente para tu operación. Sin límites, sin compromisos. Tu negocio merece una herramienta diseñada solo para él.',
    accent: '#45d39a',
    icon: <AppWindow weight="fill" />,
    project: 'Bienes Comunales',
    features: [
      { label: 'App instalable y sin internet', icon: <DeviceMobile weight="fill" /> },
      { label: 'Dashboard', icon: <ChartBar weight="fill" /> },
      { label: 'Conexión con tus sistemas', icon: <PlugsConnected weight="fill" /> },
    ],
  },
  {
    id: 'ia-datos',
    name: 'Inteligencia Artificial & Datos',
    description:
      'Integra IA, procesamiento de lenguaje natural y análisis de datos en tu negocio. Automatiza decisiones, anticipa tendencias y convierte tus datos en ventaja competitiva.',
    accent: '#8b5cf6',
    glow: 0.9,
    icon: <Brain weight="fill" />,
    project: 'Juntos por Salud',
    features: [
      { label: 'IA que entiende lenguaje', icon: <Sparkle weight="fill" /> },
      { label: 'Data Analytics', icon: <ChartLineUp weight="fill" /> },
      { label: 'Automatización', icon: <Robot weight="fill" /> },
    ],
  },
  {
    id: 'marketing-datos',
    name: 'Marketing Basado en Datos',
    description:
      'Decisiones de marketing fundamentadas en evidencia, no en intuición. Implementamos estrategias data-driven con análisis de campañas, web scraping y dashboards de inteligencia comercial.',
    accent: '#e8559a',
    icon: <MegaphoneSimple weight="fill" />,
    project: 'Campaña publicitaria',
    features: [
      { label: 'Decisiones con datos', icon: <Target weight="fill" /> },
      { label: 'Web Scraping', icon: <Globe weight="fill" /> },
      { label: 'Analytics', icon: <ChartPieSlice weight="fill" /> },
    ],
  },
  {
    id: 'sistemas',
    name: 'Sistemas que Liberan tu Tiempo',
    description:
      'Elimina tareas repetitivas y errores humanos. Digitalizamos y automatizamos tus procesos operativos con sistemas de gestión a la medida de tu flujo de trabajo real.',
    accent: '#f0a73a',
    icon: <ClockCountdown weight="fill" />,
    project: 'Grano y grano',
    features: [
      { label: 'Gestión integral (ERP)', icon: <Buildings weight="fill" /> },
      { label: 'Integraciones con IA', icon: <PlugsConnected weight="fill" /> },
      { label: 'Automatización', icon: <Lightning weight="fill" /> },
    ],
  },
].map(({ project, ...service }) => ({
  ...service,
  // Prueba: proyecto real de Softvana que corresponde a este servicio
  note: project ? (
    <>
      <span className="ps-note-label">Proyecto:</span> {project}
    </>
  ) : null,
  cta: {
    label: (
      <>
        Cotizar <span className="sr-only">{service.name}</span>
        <ArrowRight weight="bold" aria-hidden="true" />
      </>
    ),
    href: '#contacto',
  },
}))

function Services() {
  const { trackRef, edges, range, scrollByCard } = useCarousel()

  return (
    <section className="services-section" id="servicios" aria-labelledby="services-title">
      <div className="services-header">
        <div>
          <p className="services-eyebrow">Nuestros servicios</p>
          <h2 className="services-title" id="services-title">
            Soluciones 360° para hacer crecer tu negocio
          </h2>
          <p className="services-description">
            No vendemos solo software. Entregamos resultados: más ventas, procesos optimizados y
            ventaja competitiva real en el mercado digital.
          </p>
        </div>

        <CarouselControls
          edges={edges}
          range={range}
          total={services.length}
          onMove={scrollByCard}
          controls="services-track"
          label="Servicio"
        />
      </div>

      <MotionConfig reducedMotion="user">
        <ul
          className="services-track carousel-track"
          id="services-track"
          ref={trackRef}
          aria-label="Servicios"
        >
          {services.map((service, index) => (
            <li className="services-slide ps-theme" key={service.id}>
              <PricingCard
                plan={service}
                index={index}
                billing="monthly"
                currency="$"
                periodLabel=""
                featuresLabel="Incluye"
                ctaPosition="bottom"
              />
            </li>
          ))}
        </ul>
      </MotionConfig>
    </section>
  )
}

export default Services

# Softvana · Landing page

Sitio web de **Softvana**, estudio de desarrollo de software de Chiapas, México.

Hecho con **React 19 + Vite**, Tailwind CSS v4 (solo utilidades, sin el reset) y componentes de
[VengeanceUI](https://github.com/Ashutoshx11/VengeanceUI) y [bklit](https://ui.bklit.com) adaptados al estilo del sitio.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # versión de producción en dist/
npm run lint     # revisión con oxlint
```

## Secciones

| Sección | Componente | Notas |
|---|---|---|
| Hero | `Hero/` | Menú que se fija al hacer scroll, selector ES/EN |
| Cifras | `Stats/` | StackedLogos (VengeanceUI) con datos que alternan |
| Sobre nosotros | `About/` | Radar de capacidades (bklit) y fundadores |
| Misión y Visión | `MissionVision/` | Línea de tiempo editorial |
| Servicios | `Services/` | Carrusel con tarjetas PricingCard (VengeanceUI) |
| Sectores | `Sectors/` | Íconos 3D (Fluent Emoji) |
| Proceso de trabajo | `Process/` | 4 pasos |
| Por qué elegirnos | `WhyUs/` | Carrusel con íconos 3D |
| Soluciones | `Solutions/` | Mismas tarjetas que Servicios, en rejilla |
| Testimonios | `Testimonials/` | VoiceTestimonials (VengeanceUI) con notas de voz |

Guardado para usar después: `ProjectsShowcase/` (vitrina 3D de proyectos como libros, three.js).

## Estructura

```
src/
├── components/
│   ├── <Seccion>/      cada sección con su .jsx y .css
│   ├── Carousel/       carrusel compartido (hook + controles)
│   ├── charts/         radar chart de bklit
│   └── ui/             componentes de VengeanceUI adaptados
└── lib/utils.js        cn() para combinar clases
public/
├── proyectos/          portadas de proyectos
├── equipo/             fotos del equipo
├── sectores/, por-que/ íconos 3D (Fluent Emoji, licencia MIT incluida)
└── testimonios/        notas de voz de clientes
```

## Testimonios: regla importante

Los testimonios están en `src/components/Testimonials/testimonials.js`. **Solo se publican los que
tengan `approved: true`**, es decir, los que cada cliente revisó y autorizó con sus palabras exactas.
En desarrollo y en despliegues de prueba se ven también los borradores, con voces sintéticas
provisionales, para revisar el diseño. El interruptor está en `.env`:

```bash
VITE_SHOW_DRAFT_TESTIMONIALS=true   # prueba: muestra borradores (con aviso "en revisión")
VITE_SHOW_DRAFT_TESTIMONIALS=false  # producción: solo testimonios aprobados
```

**Antes de salir a producción ponerlo en `false`.** No publicar testimonios ni voces que el cliente
no haya dado.

## Pendientes

- Enlaces del menú.
- Sección de Contacto (los botones "Cotizar", "Hablemos" y "Solicitar proyecto" apuntan a `#contacto`).
- Sección de Proyectos.
- Testimonios aprobados y notas de voz reales de los clientes.

## Créditos

- Componentes UI: VengeanceUI, bklit.
- Íconos 3D: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) de Microsoft (MIT).
- Íconos: Phosphor Icons, Lucide.

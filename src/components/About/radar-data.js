// Datos del radar de capacidades por tipo de solución.
// Valores 0-100: ajústalos a lo que quieras comunicar de cada área.
export const RADAR_METRICS = [
  { key: 'automation', label: 'Automatización' },
  { key: 'scale', label: 'Escalabilidad' },
  { key: 'integrations', label: 'Integraciones' },
  { key: 'ux', label: 'UX' },
  { key: 'analytics', label: 'Analítica' },
]

export const RADAR_SERIES = [
  {
    label: 'Sistemas web',
    color: '#4f8ff7',
    values: { automation: 85, scale: 90, integrations: 80, ux: 75, analytics: 70 },
  },
  {
    label: 'Apps móviles',
    color: '#f0a73a',
    values: { automation: 70, scale: 75, integrations: 65, ux: 95, analytics: 60 },
  },
  {
    label: 'Datos e IA',
    color: '#45c486',
    values: { automation: 95, scale: 80, integrations: 85, ux: 55, analytics: 98 },
  },
]

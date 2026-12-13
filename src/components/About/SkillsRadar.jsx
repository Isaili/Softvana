import { useState } from 'react'
import { RadarArea, RadarAxis, RadarChart, RadarGrid, RadarLabels } from '@/components/charts/radar'
import { RADAR_METRICS, RADAR_SERIES } from './radar-data.js'

// Radar de capacidades (se carga aparte: motion + d3 pesan).
// Muestra un tipo de solución a la vez; las pestañas cambian cuál.
function SkillsRadar() {
  const [selected, setSelected] = useState(0)
  const series = RADAR_SERIES[selected]

  return (
    <div className="skills-radar">
      <div className="skills-tabs" role="group" aria-label="Tipo de solución">
        {RADAR_SERIES.map((item, index) => (
          <button
            type="button"
            key={item.label}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            style={{ '--tone': item.color }}
          >
            <span className="skills-tab-dot" aria-hidden="true" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="skills-radar-chart">
        <RadarChart data={RADAR_SERIES} metrics={RADAR_METRICS} margin={58} levels={5}>
          <RadarGrid />
          <RadarAxis />
          <RadarLabels fontSize={12} offset={20} />
          {/* key por serie: al cambiar de pestaña el área se vuelve a animar */}
          <RadarArea key={series.label} index={selected} showGlow />
        </RadarChart>
      </div>

    </div>
  )
}

export default SkillsRadar

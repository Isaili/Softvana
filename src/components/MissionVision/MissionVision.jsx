import './MissionVision.css'

// Cada bloque tiene dos frases; `strong` marca la que va resaltada
const items = [
  {
    key: 'mision',
    number: '01',
    title: 'Misión',
    tone: 'blue',
    paragraphs: [
      {
        strong: true,
        text: 'Desarrollar soluciones tecnológicas personalizadas que impulsen el crecimiento de negocios mediante software eficiente, moderno y escalable.',
      },
      {
        text: 'Creemos que cada empresa merece herramientas digitales diseñadas exactamente para sus necesidades.',
      },
    ],
  },
  {
    key: 'vision',
    number: '02',
    title: 'Visión',
    tone: 'green',
    paragraphs: [
      {
        strong: true,
        text: 'Convertirnos en una empresa líder en desarrollo de software a medida en México, destacando por la innovación, calidad y compromiso con nuestros clientes.',
      },
      {
        text: 'Queremos ser el aliado tecnológico de referencia para los negocios que buscan crecer en el mundo digital.',
      },
    ],
  },
]

function MissionVision() {
  return (
    <section className="mv-section" id="mision" aria-labelledby="mv-title">
      <header className="mv-header">
        <p className="mv-eyebrow">Nuestra esencia</p>
        <h2 className="mv-title" id="mv-title">
          Misión <span>&amp;</span> Visión
        </h2>
      </header>

      <ol className="mv-timeline">
        {items.map((item) => (
          <li className={`mv-item mv-item-${item.tone}`} key={item.key}>
            <span className="mv-number" aria-hidden="true">
              {item.number}
            </span>
            <div className="mv-body">
              <h3>{item.title}</h3>
              {item.paragraphs.map((p) => (
                <p className={p.strong ? 'mv-text mv-text-strong' : 'mv-text'} key={p.text}>
                  {p.text}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default MissionVision

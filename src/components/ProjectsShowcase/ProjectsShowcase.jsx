// Vitrina 3D de proyectos (libros). Guardada para usarla más adelante:
//   import ProjectsShowcase from './components/ProjectsShowcase/ProjectsShowcase.jsx'
//   <ProjectsShowcase />
// Ocupa el alto de su contenedor: ponla dentro de un elemento con altura definida
// o ajusta .projects-showcase en ProjectsShowcase.css.
import { lazy, Suspense, useEffect, useState } from 'react'
import { loadCoverPhotos, PROJECTS } from './projects.js'
import './ProjectsShowcase.css'

// three.js pesa: la vitrina se descarga aparte para no frenar la carga inicial
const BooksShowcase = lazy(() =>
  import('@/components/ui/books-showcase').then((m) => ({ default: m.BooksShowcase })),
)

const SHOWCASE_THEME = {
  navy: '#050d18',
  pink: '#11c9ed',
  cream: '#f5f8fc',
  lav: '#b9c6d8',
  peri: '#0a6ff0',
  bg: 'transparent',
  foregroundLight: 'rgb(255 255 255 / 7%)',
  foregroundDark: 'rgb(255 255 255 / 7%)',
}

// Las portadas se pintan en canvas: hay que esperar a que carguen fuentes y fotos
function useCoversReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([
      document.fonts.load('800 100px Syne'),
      document.fonts.load('700 34px Outfit'),
      document.fonts.load('500 40px Outfit'),
      loadCoverPhotos(),
    ])
      .catch(() => {})
      .then(() => {
        if (active) setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  return ready
}

function ProjectsShowcase({ className = '' }) {
  const coversReady = useCoversReady()

  return (
    <div className={`projects-showcase ${className}`.trim()}>
      {coversReady && (
        <Suspense fallback={null}>
          <BooksShowcase
            books={PROJECTS}
            heroTitle="Proyectos"
            showNav={false}
            themeColors={SHOWCASE_THEME}
            className="min-h-0"
          />
        </Suspense>
      )}
    </div>
  )
}

export default ProjectsShowcase

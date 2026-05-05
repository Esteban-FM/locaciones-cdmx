import { useParams, useNavigate } from 'react-router-dom'
import { proyectos } from '../data/proyectos'

function Proyecto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const proyecto = proyectos.find((p) => p.id === Number(id))

  if (!proyecto) return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <p className="text-white">Proyecto no encontrado</p>
    </div>
  )

  function handleBack() {
    if (!document.startViewTransition) {
      navigate('/')
      return
    }
    document.startViewTransition(() => navigate('/'))
  }

  return (
    <div className="min-h-screen bg-zinc-950">

      {/* HERO — mismo viewTransitionName que la card */}
      <div
        className="relative w-full"
        style={{
          viewTransitionName: `hero-${proyecto.id}`,
          aspectRatio: '3/4',
          maxHeight: '60vh',
        }}
      >
        {proyecto.imagen ? (
          <img
            src={proyecto.imagen}
            alt={proyecto.titulo}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ backgroundColor: proyecto.color }}
          />
        )}

        {/* Overlay degradado hacia abajo */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

        {/* Botón volver */}
        <button
          onClick={handleBack}
          className="absolute top-5 left-4 bg-black/40 backdrop-blur-sm text-white rounded-full px-4 py-2 text-sm font-medium"
        >
          ← Volver
        </button>

        {/* Título sobre el hero */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h1 className="text-white text-3xl font-bold leading-tight">
            {proyecto.titulo}
          </h1>
          <p className="text-white/70 text-sm mt-2">
            {proyecto.subtitulo}
          </p>
        </div>
      </div>

      {/* CONTENIDO debajo del hero */}
      <div className="px-5 py-6 space-y-4">
        <p className="text-zinc-400 text-sm leading-relaxed">
          Aquí va el contenido de {proyecto.titulo}. Puedes agregar
          texto, imágenes, secciones — lo que necesites para cada página.
        </p>
      </div>

    </div>
  )
}

export default Proyecto
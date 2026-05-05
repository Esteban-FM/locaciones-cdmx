import { useNavigate } from 'react-router-dom'

function Card({ proyecto }) {
  const navigate = useNavigate()

  function handleClick() {
    if (!document.startViewTransition) {
      navigate(`/proyecto/${proyecto.id}`)
      return
    }
    document.startViewTransition(async () => {
      await new Promise(resolve => {
        navigate(`/proyecto/${proyecto.id}`)
        setTimeout(resolve, 0)
      })
    })
  }

  return (
    <div
      onClick={handleClick}
      className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform duration-150"
      style={{
        viewTransitionName: `hero-${proyecto.id}`,
        aspectRatio: '4/5',
      }}
    >
      {/* Imagen o placeholder */}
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

      {/* Overlay degradado */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Badge superior */}
      <div className="absolute top-3 left-3">
        <span className="bg-blue-500 text-white text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wider">
          CDMX
        </span>
      </div>

      {/* Texto inferior */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-bold text-sm leading-tight tracking-tight">
          {proyecto.titulo}
        </h3>
        <p className="text-white/60 text-xs mt-1 leading-snug">
          {proyecto.subtitulo}
        </p>
        {/* Línea acento azul */}
        <div className="mt-2 w-6 h-0.5 bg-blue-500 rounded-full" />
      </div>
    </div>
  )
}

export default Card
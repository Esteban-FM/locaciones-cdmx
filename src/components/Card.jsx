import { useNavigate } from 'react-router-dom'

function Card({ proyecto }) {
  const navigate = useNavigate()

  function handleClick() {
    if (!document.startViewTransition) {
      // Navegador sin soporte → navega normal
      navigate(`/proyecto/${proyecto.id}`)
      return
    }

    document.startViewTransition(() => {
      navigate(`/proyecto/${proyecto.id}`)
    })
  }

  return (
    <div
      onClick={handleClick}
      className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
      style={{
        viewTransitionName: `hero-${proyecto.id}`,
        aspectRatio: '3/4',
      }}
    >
      {/* Imagen o placeholder de color */}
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

      {/* Overlay con texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-bold text-base leading-tight">
          {proyecto.titulo}
        </h3>
        <p className="text-white/70 text-xs mt-1">
          {proyecto.subtitulo}
        </p>
      </div>
    </div>
  )
}

export default Card
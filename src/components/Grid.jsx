import { proyectos } from '../data/proyectos'
import Card from './Card'

function Grid() {
  return (
    <div className="min-h-screen bg-zinc-950 px-4 pt-6 pb-10">

      {/* Subtítulo sección */}
      <div className="mb-4">
        <h2 className="text-white/90 text-base font-semibold">
          Lugares para visitar
        </h2>
        <p className="text-zinc-500 text-xs mt-0.5">
          Selecciona un lugar para explorar
        </p>
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-2 gap-3">
        {proyectos.map((proyecto) => (
          <Card key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>

    </div>
  )
}

export default Grid
import { proyectos } from '../data/proyectos'
import Card from './Card'

function Grid() {
  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8">
      <h1 className="text-white text-2xl font-bold mb-6 tracking-tight">
        Proyectos
      </h1>
      <div className="grid grid-cols-2 gap-3">
        {proyectos.map((proyecto) => (
          <Card key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </div>
  )
}

export default Grid
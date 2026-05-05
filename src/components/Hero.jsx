import { useEffect, useState } from 'react'

const palabras = ['ciudad', 'cultura', 'historia', 'sabor']

function Hero() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % palabras.length)
        setVisible(true)
      }, 400)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-[75vh] bg-zinc-950 flex flex-col justify-end px-5 pb-10 pt-28 relative overflow-hidden">

      {/* Fondo abstracto */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute top-40 -left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl" />
      </div>

      {/* Texto animado */}
      <div className="relative z-10">
        <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-4">
          Ciudad de México
        </p>
        <h1 className="text-white text-4xl font-bold leading-tight tracking-tight">
          Descubre<br />
          la{' '}
          <span
            style={{
              display: 'inline-block',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0px)' : 'translateY(12px)',
              color: '#3b82f6',
            }}
          >
            {palabras[index]}
          </span>
          <br />
          que no conoces.
        </h1>
        <p className="text-zinc-500 text-sm mt-4 leading-relaxed max-w-xs">
          Lugares, actividades y experiencias únicas en la capital.
        </p>
      </div>

    </div>
  )
}

export default Hero
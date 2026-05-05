import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const menuItems = [
  { label: 'Inicio', icon: '⌂', path: '/' },
  { label: 'Lugares', icon: '◎', path: '/' },
  { label: 'Actividades', icon: '◈', path: '/' },
  { label: 'Extra', icon: '✦', path: '/' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <>
      {/* Navbar fija */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 pt-5 pb-3">
        <span className="text-white font-bold text-base tracking-tight">
          locaciones<span className="text-blue-500">.</span>
        </span>
        <button
          onClick={() => setOpen(true)}
          className="w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center"
        >
          <div className="space-y-1">
            <span className="block w-4 h-0.5 bg-white rounded-full" />
            <span className="block w-3 h-0.5 bg-white rounded-full" />
            <span className="block w-4 h-0.5 bg-white rounded-full" />
          </div>
        </button>
      </div>

      {/* Overlay oscuro */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer compacto */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-zinc-900 rounded-t-3xl px-6 pt-5 pb-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-zinc-700 rounded-full mx-auto mb-6" />

        {/* Logo dentro del drawer */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-white font-bold text-lg tracking-tight">
            locaciones<span className="text-blue-500">.</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-white/60 text-sm"
          >
            ✕
          </button>
        </div>

        {/* Items del menú */}
        <div className="flex justify-between px-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                navigate(item.path)
                setOpen(false)
              }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 bg-zinc-800 rounded-full flex items-center justify-center text-xl text-white/80">
                {item.icon}
              </div>
              <span className="text-white/60 text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default Navbar
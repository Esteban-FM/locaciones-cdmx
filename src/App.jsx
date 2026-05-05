import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Proyecto from './pages/Proyecto'
import './App.css'


function App() {
  return (


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyecto/:id" element={<Proyecto />} />
      </Routes>

    // <div className="min-h-screen bg-slate-900 flex items-center justify-center">
    //   <div className="text-center">
    //     <h1 className="text-5xl font-bold text-white mb-4">
    //       ¡Hola, mundo!
    //     </h1>
    //     <p className="text-slate-400 text-lg">
    //       React + Vite + Tailwind v4 funcionando 🎉
    //     </p>
    //     <button className="mt-6 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-xl transition-colors">
    //       Mi primer botón
    //     </button>
    //   </div>
    // </div>
  )
}

export default App
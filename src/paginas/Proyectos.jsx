// PÁGINA DE PROYECTOS: ejemplos de trabajos realizados.
// Hooks usados:
//  - useState  -> categoría elegida en el filtro y si los datos están cargando.
//  - useImmer  -> lista de proyectos (se marca/desmarca "favorito").
//  - useEffect -> título de la pestaña y carga (simulada) de los proyectos.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'
import TarjetaProyecto from '../componentes/TarjetaProyecto.jsx'
import datosProyectos from '../datos/proyectos.js'

function Proyectos() {
  // useState: categoría seleccionada ("Todas" = sin filtro)
  const [filtro, setFiltro] = useState('Todas')

  // useState: mientras sea true se muestra el mensaje "Cargando..."
  const [cargando, setCargando] = useState(true)

  // useImmer: empieza vacía y se rellena en el useEffect
  const [listaProyectos, actualizarListaProyectos] = useImmer([])

  // useEffect: simula que los proyectos llegan de un servidor (tarda 1 segundo)
  useEffect(() => {
    document.title = 'Proyectos | DigitalEvolution S.A.'

    const espera = setTimeout(() => {
      actualizarListaProyectos(datosProyectos)
      setCargando(false)
    }, 1000)

    // Limpieza por si se cambia de página antes de que termine
    return () => clearTimeout(espera)
  }, [actualizarListaProyectos])

  // Cambia el valor "favorito" de un proyecto usando Immer
  function marcarFavorito(id) {
    actualizarListaProyectos((borrador) => {
      const proyecto = borrador.find((p) => p.id === id)
      proyecto.favorito = !proyecto.favorito
    })
  }

  // Lista de categorías sin repetir, para el desplegable
  const categorias = ['Todas', ...new Set(datosProyectos.map((p) => p.categoria))]

  // Proyectos que se ven según el filtro
  const proyectosVisibles = listaProyectos.filter(
    (p) => filtro === 'Todas' || p.categoria === filtro
  )

  // Cuántos favoritos hay
  const totalFavoritos = listaProyectos.filter((p) => p.favorito).length

  return (
    <section className="seccion">
      <h1>Mis proyectos</h1>

      <label htmlFor="filtro">Filtrar por categoría: </label>
      <select id="filtro" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
        {categorias.map((categoria) => (
          <option key={categoria} value={categoria}>{categoria}</option>
        ))}
      </select>

      <p>Favoritos: {totalFavoritos}</p>

      {cargando ? (
        <p>Cargando proyectos...</p>
      ) : (
        <div className="rejilla">
          {proyectosVisibles.map((proyecto) => (
            <TarjetaProyecto
              key={proyecto.id}
              proyecto={proyecto}
              alMarcarFavorito={marcarFavorito}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Proyectos

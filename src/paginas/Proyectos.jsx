// PÁGINA DE PROYECTOS: ejemplos de trabajos realizados.
// Hooks usados:
//  - useState  -> categoría del filtro, texto del buscador, si los datos están cargando
//                 y qué proyecto se está viendo en detalle.
//  - useImmer  -> lista de proyectos (se marca/desmarca "favorito").
//  - useEffect -> título de la pestaña, carga (simulada) de los proyectos
//                 y guardado de los favoritos en localStorage.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'
import TarjetaProyecto from '../componentes/TarjetaProyecto.jsx'
import DetalleProyecto from '../componentes/DetalleProyecto.jsx'
import datosProyectos from '../datos/proyectos.js'

// Nombre de la clave donde se guardan los favoritos en el navegador
const CLAVE_FAVORITOS = 'proyectosFavoritos'

function Proyectos() {
  // useState: categoría seleccionada ("Todas" = sin filtro)
  const [filtro, setFiltro] = useState('Todas')

  // useState: texto escrito en el buscador
  const [busqueda, setBusqueda] = useState('')

  // useState: mientras sea true se muestra el mensaje "Cargando..."
  const [cargando, setCargando] = useState(true)

  // useState: id del proyecto abierto en la ventana de detalle (null = ninguno)
  const [idSeleccionado, setIdSeleccionado] = useState(null)

  // useImmer: empieza vacía y se rellena en el useEffect
  const [listaProyectos, actualizarListaProyectos] = useImmer([])

  // useEffect: simula que los proyectos llegan de un servidor (tarda 1 segundo).
  // Al recibirlos, marca como favoritos los que estaban guardados en el navegador.
  useEffect(() => {
    document.title = 'Proyectos | DigitalEvolution S.A.'

    const espera = setTimeout(() => {
      const idsGuardados = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) || '[]')

      actualizarListaProyectos(
        datosProyectos.map((proyecto) => ({
          ...proyecto,
          favorito: idsGuardados.includes(proyecto.id)
        }))
      )
      setCargando(false)
    }, 1000)

    // Limpieza por si se cambia de página antes de que termine
    return () => clearTimeout(espera)
  }, [actualizarListaProyectos])

  // useEffect: cada vez que cambia la lista, guarda los ids de los favoritos.
  // No se guarda mientras carga para no borrar los favoritos con la lista vacía.
  useEffect(() => {
    if (cargando) return
    const idsFavoritos = listaProyectos.filter((p) => p.favorito).map((p) => p.id)
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(idsFavoritos))
  }, [listaProyectos, cargando])

  // Cambia el valor "favorito" de un proyecto usando Immer
  function marcarFavorito(id) {
    actualizarListaProyectos((borrador) => {
      const proyecto = borrador.find((p) => p.id === id)
      proyecto.favorito = !proyecto.favorito
    })
  }

  // Cierra la ventana de detalle
  function cerrarDetalle() {
    setIdSeleccionado(null)
  }

  // Lista de categorías sin repetir, para el desplegable
  const categorias = ['Todas', ...new Set(datosProyectos.map((p) => p.categoria))]

  // Texto de búsqueda en minúsculas para comparar sin importar mayúsculas
  const textoBuscado = busqueda.trim().toLowerCase()

  // Proyectos que se ven según el filtro de categoría y el buscador.
  // El buscador mira el título, la descripción y las tecnologías.
  const proyectosVisibles = listaProyectos.filter((p) => {
    const cumpleCategoria = filtro === 'Todas' || p.categoria === filtro
    const textoProyecto = (p.titulo + ' ' + p.descripcion + ' ' + p.tecnologias.join(' ')).toLowerCase()
    const cumpleBusqueda = textoProyecto.includes(textoBuscado)
    return cumpleCategoria && cumpleBusqueda
  })

  // Cuántos favoritos hay
  const totalFavoritos = listaProyectos.filter((p) => p.favorito).length

  // Proyecto que se está viendo en detalle (o undefined si no hay ninguno)
  const proyectoSeleccionado = listaProyectos.find((p) => p.id === idSeleccionado)

  return (
    <section className="seccion">
      <h1>Mis proyectos</h1>

      <div className="controles-proyectos">
        <div className="control">
          <label htmlFor="buscador">Buscar</label>
          <input
            id="buscador"
            type="search"
            placeholder="Ej.: Nmap, VPN, Linux..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="control">
          <label htmlFor="filtro">Categoría</label>
          <select id="filtro" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>
        </div>
      </div>

      <p>Favoritos: {totalFavoritos} · Se guardan aunque cierres la página.</p>

      {cargando && <p>Cargando proyectos...</p>}

      {!cargando && proyectosVisibles.length === 0 && (
        <p>No hay proyectos que coincidan con la búsqueda.</p>
      )}

      {!cargando && proyectosVisibles.length > 0 && (
        <div className="rejilla">
          {proyectosVisibles.map((proyecto) => (
            <TarjetaProyecto
              key={proyecto.id}
              proyecto={proyecto}
              alMarcarFavorito={marcarFavorito}
              alVerDetalle={setIdSeleccionado}
            />
          ))}
        </div>
      )}

      {/* La ventana de detalle solo se muestra si hay un proyecto seleccionado */}
      {proyectoSeleccionado && (
        <DetalleProyecto proyecto={proyectoSeleccionado} alCerrar={cerrarDetalle} />
      )}
    </section>
  )
}

export default Proyectos

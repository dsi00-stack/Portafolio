// Ventana con la información completa de un proyecto.
// Se cierra con el botón "Cerrar", pulsando fuera o con la tecla Escape.
import { useEffect } from 'react'

function DetalleProyecto({ proyecto, alCerrar }) {
  // Escucha la tecla Escape mientras la ventana está abierta y deja de hacerlo al cerrarse
  useEffect(() => {
    function pulsarTecla(evento) {
      if (evento.key === 'Escape') {
        alCerrar()
      }
    }

    document.addEventListener('keydown', pulsarTecla)
    return () => document.removeEventListener('keydown', pulsarTecla)
  }, [alCerrar])

  // Evita que un clic dentro de la ventana llegue al fondo y la cierre
  function pararClic(evento) {
    evento.stopPropagation()
  }

  return (
    <div className="fondo-modal" onClick={alCerrar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        onClick={pararClic}
      >
        <img className="imagen-modal" src={proyecto.imagen} alt={proyecto.textoImagen} />
        <h2 id="titulo-modal">{proyecto.titulo}</h2>
        <p className="etiqueta">{proyecto.categoria} · {proyecto.anio}</p>
        <p>{proyecto.detalle}</p>

        <h3>Tecnologías utilizadas</h3>
        <ul className="tecnologias">
          {proyecto.tecnologias.map((tecnologia) => (
            <li key={tecnologia}>{tecnologia}</li>
          ))}
        </ul>

        <button type="button" className="boton" onClick={alCerrar}>
          Cerrar
        </button>
      </div>
    </div>
  )
}

export default DetalleProyecto

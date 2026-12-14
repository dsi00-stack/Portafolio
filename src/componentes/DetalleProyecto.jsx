// Ventana (modal) con la información completa de un proyecto.
// Se cierra con el botón "Cerrar", pulsando fuera de la ventana o con la tecla Escape.
import { useEffect } from 'react'

function DetalleProyecto({ proyecto, alCerrar }) {
  // useEffect: mientras la ventana está abierta, escucha la tecla Escape para cerrarla.
  // Al cerrarse, la función de limpieza quita el "escuchador" del teclado.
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

  // El fondo oscuro cierra la ventana si se pulsa sobre él (y no sobre la ventana)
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

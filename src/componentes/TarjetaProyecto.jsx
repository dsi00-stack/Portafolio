// Tarjeta que muestra un proyecto. Recibe los datos por "props" y dos funciones:
//  - alMarcarFavorito: marca o desmarca el proyecto como favorito.
//  - alVerDetalle: abre la ventana con la información completa.
// El estado vive en la página Proyectos; la tarjeta solo avisa de lo que se ha pulsado.
function TarjetaProyecto({ proyecto, alMarcarFavorito, alVerDetalle }) {
  return (
    <article className="tarjeta">
      {/* Foto del proyecto: "alt" describe la imagen (obligatorio en HTML) */}
      <img className="imagen-tarjeta" src={proyecto.imagen} alt={proyecto.textoImagen} />
      <h3>{proyecto.titulo}</h3>
      <p className="etiqueta">{proyecto.categoria}</p>
      <p>{proyecto.descripcion}</p>

      <ul className="tecnologias">
        {proyecto.tecnologias.map((tecnologia) => (
          <li key={tecnologia}>{tecnologia}</li>
        ))}
      </ul>

      <div className="botones-tarjeta">
        <button
          type="button"
          className="boton"
          onClick={() => alVerDetalle(proyecto.id)}
        >
          Ver más
        </button>

        <button
          type="button"
          className="boton boton-secundario"
          aria-pressed={proyecto.favorito}
          onClick={() => alMarcarFavorito(proyecto.id)}
        >
          {proyecto.favorito ? '★ Favorito' : '☆ Favorito'}
        </button>
      </div>
    </article>
  )
}

export default TarjetaProyecto

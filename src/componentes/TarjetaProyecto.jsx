// Tarjeta de un proyecto. El estado vive en la página Proyectos;
// la tarjeta solo avisa de lo que se ha pulsado mediante las funciones que recibe.
function TarjetaProyecto({ proyecto, alMarcarFavorito, alVerDetalle }) {
  return (
    <article className="tarjeta">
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

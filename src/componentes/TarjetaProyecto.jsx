// Tarjeta que muestra un proyecto. Recibe los datos por "props"
// y una función para marcarlo como favorito (el estado vive en la página Proyectos).
function TarjetaProyecto({ proyecto, alMarcarFavorito }) {
  return (
    <article className="tarjeta">
      <h3>{proyecto.titulo}</h3>
      <p className="etiqueta">{proyecto.categoria}</p>
      <p>{proyecto.descripcion}</p>

      <ul className="tecnologias">
        {proyecto.tecnologias.map((tecnologia) => (
          <li key={tecnologia}>{tecnologia}</li>
        ))}
      </ul>

      <button
        type="button"
        className="boton"
        onClick={() => alMarcarFavorito(proyecto.id)}
      >
        {proyecto.favorito ? '★ Favorito' : '☆ Marcar favorito'}
      </button>
    </article>
  )
}

export default TarjetaProyecto

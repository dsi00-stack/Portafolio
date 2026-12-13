// Pie de página común a todas las páginas.
function PiePagina() {
  // Año actual calculado automáticamente
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <p>&copy; {anio} DigitalEvolution S.A. - Portafolio personal</p>
    </footer>
  )
}

export default PiePagina

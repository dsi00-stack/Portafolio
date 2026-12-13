// Pie de página común a todas las páginas.
function PiePagina() {
  // Año actual calculado automáticamente
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <p>&copy; {anio} Deivisom - DigitalEvolution S.A.</p>
      <p>
        <a href="https://github.com/dsi00-stack" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </footer>
  )
}

export default PiePagina

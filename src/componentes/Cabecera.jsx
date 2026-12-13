// Cabecera con el nombre de la empresa y el menú de navegación.
// Se usa <NavLink> (y no <a>) para que React Router cambie de página sin recargar.
import { NavLink } from 'react-router-dom'

function Cabecera() {
  // Añade la clase "activo" al enlace de la página en la que estamos
  const claseEnlace = ({ isActive }) => (isActive ? 'enlace activo' : 'enlace')

  return (
    <header className="cabecera">
      <p className="logo">DigitalEvolution S.A.</p>

      <nav aria-label="Menú principal">
        <ul className="menu">
          <li><NavLink to="/" end className={claseEnlace}>Inicio</NavLink></li>
          <li><NavLink to="/proyectos" className={claseEnlace}>Proyectos</NavLink></li>
          <li><NavLink to="/contacto" className={claseEnlace}>Contacto</NavLink></li>
          <li><NavLink to="/newsletter" className={claseEnlace}>Newsletter</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Cabecera

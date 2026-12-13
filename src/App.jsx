// Componente principal: define la estructura común (cabecera, contenido y pie)
// y las rutas de la aplicación con React Router.
import { Routes, Route } from 'react-router-dom'
import Cabecera from './componentes/Cabecera.jsx'
import PiePagina from './componentes/PiePagina.jsx'
import Inicio from './paginas/Inicio.jsx'
import Proyectos from './paginas/Proyectos.jsx'
import Contacto from './paginas/Contacto.jsx'
import Newsletter from './paginas/Newsletter.jsx'

function App() {
  return (
    <>
      <Cabecera />

      {/* <main> contiene la página que toque según la URL */}
      <main className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/newsletter" element={<Newsletter />} />
        </Routes>
      </main>

      <PiePagina />
    </>
  )
}

export default App

// LANDING PAGE: presentación profesional.
// Hooks usados:
//  - useState  -> índice de la frase que rota en la portada y mostrar/ocultar "Sobre mí".
//  - useImmer  -> lista de habilidades (objetos) que se pueden destacar.
//  - useEffect -> título de la pestaña y temporizador que cambia la frase cada 3 segundos.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'
import { Link } from 'react-router-dom'

// Frases que irán apareciendo una detrás de otra
const frases = [
  'Técnico en Ciberseguridad',
  'Especialista en sistemas y redes',
  'Auditorías de seguridad en DigitalEvolution S.A.'
]

function Inicio() {
  // useState: número de la frase que se muestra (0, 1, 2...)
  const [indiceFrase, setIndiceFrase] = useState(0)

  // useState: si el bloque "Sobre mí" está desplegado o no
  const [mostrarSobreMi, setMostrarSobreMi] = useState(false)

  // useImmer: lista de habilidades. Con Immer podemos "modificar" el objeto
  // directamente dentro de la función y la librería crea la copia por nosotros.
  const [habilidades, actualizarHabilidades] = useImmer([
    { id: 1, nombre: 'Sistemas', destacada: false },
    { id: 2, nombre: 'Redes', destacada: false },
    { id: 3, nombre: 'Nmap', destacada: false },
    { id: 4, nombre: 'Wireshark', destacada: false },
    { id: 5, nombre: 'Linux', destacada: false },
    { id: 6, nombre: 'Firewalls', destacada: false }
  ])

  // useEffect: se ejecuta una vez al cargar la página para cambiar el título
  useEffect(() => {
    document.title = 'Inicio | DigitalEvolution S.A.'
  }, [])

  // useEffect: temporizador que cambia la frase cada 3 segundos
  useEffect(() => {
    const temporizador = setInterval(() => {
      setIndiceFrase((anterior) => (anterior + 1) % frases.length)
    }, 3000)

    // Limpieza: al salir de la página se para el temporizador
    return () => clearInterval(temporizador)
  }, [])

  // Marca o desmarca una habilidad como destacada (usando Immer)
  function alternarDestacada(id) {
    actualizarHabilidades((borrador) => {
      const habilidad = borrador.find((h) => h.id === id)
      habilidad.destacada = !habilidad.destacada
    })
  }

  return (
    <section className="seccion">
      <h1>Hola, soy Deivisom</h1>
      <p className="frase-rotativa">{frases[indiceFrase]}</p>

      <p>
        Formo parte del equipo de DigitalEvolution S.A., donde me encargo de que la
        infraestructura de nuestros clientes sea segura. Aquí puedes ver mi trabajo
        y ponerte en contacto conmigo.
      </p>

      <p>
        <Link to="/proyectos" className="boton">Ver mis proyectos</Link>
      </p>

      <h2>Sobre mí</h2>
      <button
        type="button"
        className="boton"
        onClick={() => setMostrarSobreMi(!mostrarSobreMi)}
      >
        {mostrarSobreMi ? 'Ocultar' : 'Leer más'}
      </button>

      {/* Renderizado condicional: solo se muestra si mostrarSobreMi es true */}
      {mostrarSobreMi && (
        <p>
          Estudio 2.º de ASIX y me he especializado en ciberseguridad. Me gusta
          entender cómo funcionan las redes por dentro: analizo el tráfico con
          Wireshark, busco puertos y servicios expuestos con Nmap y configuro
          servidores Linux siguiendo buenas prácticas de seguridad. Mi objetivo es
          ayudar a las pequeñas empresas a detectar sus vulnerabilidades antes de
          que lo haga otra persona.
        </p>
      )}

      <h2>Habilidades</h2>
      <p>Haz clic en una habilidad para destacarla.</p>
      <ul className="lista-habilidades">
        {habilidades.map((habilidad) => (
          <li key={habilidad.id}>
            <button
              type="button"
              className={habilidad.destacada ? 'habilidad destacada' : 'habilidad'}
              onClick={() => alternarDestacada(habilidad.id)}
            >
              {habilidad.nombre}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Inicio

// LANDING PAGE: presentación profesional.
// Hooks usados:
//  - useState  -> índice de la frase que rota en la portada y mostrar/ocultar "Sobre mí".
//  - useImmer  -> lista de habilidades (objetos); al pulsar una se abre su detalle.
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

  // useImmer: lista de habilidades. Cada una tiene una descripción, un nivel (1 a 5)
  // y "abierta", que indica si se está mostrando su detalle.
  // Con Immer podemos "modificar" el objeto directamente dentro de la función
  // y la librería crea la copia por nosotros.
  const [habilidades, actualizarHabilidades] = useImmer([
    {
      id: 1,
      nombre: 'Sistemas',
      descripcion: 'Instalación y administración de servidores Windows Server y Linux, usuarios, permisos y servicios.',
      nivel: 4,
      abierta: false
    },
    {
      id: 2,
      nombre: 'Redes',
      descripcion: 'Diseño de redes con subredes y VLAN, configuración de routers y switches y resolución de incidencias.',
      nivel: 4,
      abierta: false
    },
    {
      id: 3,
      nombre: 'Nmap',
      descripcion: 'Escaneo de equipos, puertos abiertos y versiones de servicios para encontrar posibles vulnerabilidades.',
      nivel: 4,
      abierta: false
    },
    {
      id: 4,
      nombre: 'Wireshark',
      descripcion: 'Captura y análisis de tráfico de red para detectar datos sin cifrar y comportamientos sospechosos.',
      nivel: 3,
      abierta: false
    },
    {
      id: 5,
      nombre: 'Linux',
      descripcion: 'Uso diario de la terminal, scripts en Bash y bastionado de servidores Ubuntu y Debian.',
      nivel: 4,
      abierta: false
    },
    {
      id: 6,
      nombre: 'Firewalls',
      descripcion: 'Creación de reglas de filtrado con UFW, iptables y pfSense para proteger una red.',
      nivel: 3,
      abierta: false
    }
  ])

  // Habilidades que tienen el detalle abierto (se muestran debajo de la lista)
  const habilidadesAbiertas = habilidades.filter((h) => h.abierta)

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

  // Abre o cierra el detalle de una habilidad (usando Immer)
  function alternarDetalle(id) {
    actualizarHabilidades((borrador) => {
      const habilidad = borrador.find((h) => h.id === id)
      habilidad.abierta = !habilidad.abierta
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
      <p>Haz clic en una habilidad para ver en qué consiste y mi nivel.</p>
      <ul className="lista-habilidades">
        {habilidades.map((habilidad) => (
          <li key={habilidad.id}>
            <button
              type="button"
              className={habilidad.abierta ? 'habilidad destacada' : 'habilidad'}
              aria-expanded={habilidad.abierta}
              onClick={() => alternarDetalle(habilidad.id)}
            >
              {habilidad.nombre}
            </button>
          </li>
        ))}
      </ul>

      {/* Detalle de las habilidades abiertas: descripción y barra de nivel */}
      {habilidadesAbiertas.length > 0 && (
        <div className="detalles-habilidades">
          {habilidadesAbiertas.map((habilidad) => (
            <article key={habilidad.id} className="detalle-habilidad">
              <h3>{habilidad.nombre}</h3>
              <p>{habilidad.descripcion}</p>
              <label htmlFor={'nivel-' + habilidad.id}>
                Nivel: {habilidad.nivel} de 5
              </label>
              {/* <meter> es la etiqueta HTML para mostrar un valor dentro de un rango */}
              <meter id={'nivel-' + habilidad.id} min="0" max="5" value={habilidad.nivel}>
                {habilidad.nivel} de 5
              </meter>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Inicio

// LANDING PAGE: presentación profesional.
// Hooks usados:
//  - useState  -> índice de la frase que rota en la portada y mostrar/ocultar "Sobre mí".
//  - useImmer  -> lista de habilidades (objetos); al pulsar una se abre su detalle.
//  - useEffect -> título de la pestaña y temporizador que cambia la frase cada 3 segundos.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'
import { Link } from 'react-router-dom'

const frases = [
  'Técnico en Ciberseguridad',
  'Especialista en sistemas y redes',
  'Auditorías de seguridad en DigitalEvolution S.A.'
]

const servicios = [
  {
    id: 1,
    imagen: '/img/auditoria-red.jpg',
    textoImagen: 'Persona trabajando con varios portátiles',
    titulo: 'Auditoría de redes',
    descripcion: 'Reviso tu red para encontrar equipos expuestos, puertos abiertos y servicios vulnerables.'
  },
  {
    id: 2,
    imagen: '/img/servidor-linux.jpg',
    textoImagen: 'Terminal de Ubuntu con el comando sudo',
    titulo: 'Bastionado de servidores',
    descripcion: 'Configuro tus servidores Linux y Windows para que sean más difíciles de atacar.'
  },
  {
    id: 3,
    imagen: '/img/cortafuegos.jpg',
    textoImagen: 'Candado rojo sobre el teclado de un ordenador',
    titulo: 'Cortafuegos y VPN',
    descripcion: 'Instalo cortafuegos y accesos remotos seguros para proteger tu red y a tu equipo.'
  },
  {
    id: 4,
    imagen: '/img/analisis-trafico.jpg',
    textoImagen: 'Panel de luces LED de color verde azulado',
    titulo: 'Formación en seguridad',
    descripcion: 'Enseño a tu plantilla a reconocer el phishing y a usar contraseñas seguras.'
  }
]

const trayectoria = [
  {
    id: 1,
    periodo: '2026 - actualidad',
    titulo: 'Técnico de ciberseguridad',
    lugar: 'DigitalEvolution S.A.',
    descripcion: 'Auditorías de red y bastionado de sistemas para pequeñas empresas.'
  },
  {
    id: 2,
    periodo: '2025 - 2027',
    titulo: 'CFGS Administración de Sistemas Informáticos en Red (ASIX)',
    lugar: 'Ciclo formativo de grado superior',
    descripcion: 'Sistemas operativos, redes, bases de datos, servicios de red y seguridad.'
  },
  {
    id: 3,
    periodo: '2025',
    titulo: 'Curso de introducción a la ciberseguridad',
    lugar: 'Formación online',
    descripcion: 'Fundamentos de seguridad, análisis de vulnerabilidades y uso de Nmap y Wireshark.'
  }
]

// Convierte un nivel (1 a 5) en estrellas: 4 -> ★★★★☆
function mostrarEstrellas(nivel) {
  return '★'.repeat(nivel) + '☆'.repeat(5 - nivel)
}

function Inicio() {
  const [indiceFrase, setIndiceFrase] = useState(0)
  const [mostrarSobreMi, setMostrarSobreMi] = useState(false)

  // useImmer: con Immer se puede "modificar" el objeto directamente
  // y la librería crea la copia nueva por nosotros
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

  const habilidadesAbiertas = habilidades.filter((h) => h.abierta)

  useEffect(() => {
    document.title = 'Inicio | DigitalEvolution S.A.'
  }, [])

  // Cambia la frase cada 3 segundos; al salir de la página se para el temporizador
  useEffect(() => {
    const temporizador = setInterval(() => {
      setIndiceFrase((anterior) => (anterior + 1) % frases.length)
    }, 3000)
    return () => clearInterval(temporizador)
  }, [])

  function alternarDetalle(id) {
    actualizarHabilidades((borrador) => {
      const habilidad = borrador.find((h) => h.id === id)
      habilidad.abierta = !habilidad.abierta
    })
  }

  return (
    <section className="seccion">
      <div className="portada">
        <div className="portada-texto">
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
        </div>

        <img className="foto-perfil" src="/img/perfil.jpg" alt="Foto de Deivisom" />
      </div>

      <h2>Sobre mí</h2>
      <button
        type="button"
        className="boton"
        onClick={() => setMostrarSobreMi(!mostrarSobreMi)}
      >
        {mostrarSobreMi ? 'Ocultar' : 'Leer más'}
      </button>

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

      <h2>Qué ofrezco</h2>
      <div className="servicios">
        {servicios.map((servicio) => (
          <article key={servicio.id} className="servicio">
            <img className="imagen-servicio" src={servicio.imagen} alt={servicio.textoImagen} />
            <h3>{servicio.titulo}</h3>
            <p>{servicio.descripcion}</p>
          </article>
        ))}
      </div>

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

      {habilidadesAbiertas.length > 0 && (
        <div className="detalles-habilidades">
          {habilidadesAbiertas.map((habilidad) => (
            <article key={habilidad.id} className="detalle-habilidad">
              <h3>{habilidad.nombre}</h3>
              <p>{habilidad.descripcion}</p>
              <p className="nivel">
                Nivel:{' '}
                <span className="estrellas" role="img" aria-label={habilidad.nivel + ' de 5'}>
                  {mostrarEstrellas(habilidad.nivel)}
                </span>
              </p>
            </article>
          ))}
        </div>
      )}

      <h2>Formación y experiencia</h2>
      <ol className="linea-tiempo">
        {trayectoria.map((etapa) => (
          <li key={etapa.id} className="etapa">
            <p className="periodo">{etapa.periodo}</p>
            <h3>{etapa.titulo}</h3>
            <p className="lugar">{etapa.lugar}</p>
            <p>{etapa.descripcion}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Inicio

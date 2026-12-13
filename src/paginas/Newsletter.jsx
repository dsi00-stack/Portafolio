// PÁGINA DE NEWSLETTER: registro para recibir el boletín mensual.
// Hooks usados:
//  - useImmer  -> datos del suscriptor (nombre, correo y lista de intereses).
//  - useState  -> si el usuario ya está registrado y qué boletín anterior se está leyendo.
//  - useEffect -> título de la pestaña, leer el registro guardado en localStorage
//                 y guardarlo cuando el usuario se registra.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

// Temas que el usuario puede elegir
const temasDisponibles = ['Ciberseguridad', 'Redes', 'Sistemas', 'Alertas de vulnerabilidades']

// Boletines de meses anteriores
const boletines = [
  { id: 1, mes: 'Octubre', resumen: 'Cómo detectar puertos abiertos en tu red con Nmap y por qué cerrarlos.' },
  { id: 2, mes: 'Noviembre', resumen: 'Phishing: cinco señales para reconocer un correo falso antes de hacer clic.' },
  { id: 3, mes: 'Diciembre', resumen: 'Lista de comprobación de seguridad para empezar el año: contraseñas, copias y actualizaciones.' }
]

// Nombre de la clave donde se guarda el registro en el navegador
const CLAVE_GUARDADO = 'suscriptorNewsletter'

function Newsletter() {
  // useImmer: datos del suscriptor; "intereses" es un array que modificamos con Immer
  const [suscriptor, actualizarSuscriptor] = useImmer({
    nombre: '',
    correo: '',
    intereses: []
  })

  // useState: true cuando el usuario ya se ha registrado
  const [registrado, setRegistrado] = useState(false)

  // useState: id del boletín anterior que se está mostrando (null = ninguno)
  const [boletinAbierto, setBoletinAbierto] = useState(null)

  // useEffect: al entrar en la página, cambia el título y comprueba
  // si ya había un registro guardado en el navegador (localStorage)
  useEffect(() => {
    document.title = 'Newsletter | DigitalEvolution S.A.'

    const guardado = localStorage.getItem(CLAVE_GUARDADO)
    if (guardado) {
      actualizarSuscriptor(() => JSON.parse(guardado))
      setRegistrado(true)
    }
  }, [actualizarSuscriptor])

  // useEffect: cuando el usuario se registra, guarda sus datos en localStorage
  useEffect(() => {
    if (registrado) {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(suscriptor))
    }
  }, [registrado, suscriptor])

  // Cambia nombre o correo
  function cambiarCampo(evento) {
    const { name, value } = evento.target
    actualizarSuscriptor((borrador) => {
      borrador[name] = value
    })
  }

  // Añade o quita un interés de la lista (push / splice gracias a Immer)
  function alternarInteres(tema) {
    actualizarSuscriptor((borrador) => {
      const posicion = borrador.intereses.indexOf(tema)
      if (posicion === -1) {
        borrador.intereses.push(tema)
      } else {
        borrador.intereses.splice(posicion, 1)
      }
    })
  }

  function registrarse(evento) {
    evento.preventDefault()
    if (suscriptor.nombre.trim() !== '' && suscriptor.correo.includes('@')) {
      setRegistrado(true)
    }
  }

  // Borra el registro para poder probar de nuevo
  function darseDeBaja() {
    localStorage.removeItem(CLAVE_GUARDADO)
    actualizarSuscriptor(() => ({ nombre: '', correo: '', intereses: [] }))
    setRegistrado(false)
  }

  return (
    <section className="seccion">
      <h1>Newsletter mensual</h1>
      <p>
        Regístrate y recibe cada mes consejos de ciberseguridad, avisos de nuevas
        vulnerabilidades y las novedades de mis proyectos.
      </p>

      {registrado ? (
        <div className="aviso exito">
          <p>¡Gracias, {suscriptor.nombre}! Recibirás el boletín en {suscriptor.correo}.</p>
          <p>
            Temas elegidos:{' '}
            {suscriptor.intereses.length > 0 ? suscriptor.intereses.join(', ') : 'todos'}
          </p>
          <button type="button" className="boton" onClick={darseDeBaja}>Darme de baja</button>
        </div>
      ) : (
        <form className="formulario" onSubmit={registrarse}>
          <label htmlFor="nombre-suscriptor">Nombre</label>
          <input
            id="nombre-suscriptor"
            name="nombre"
            type="text"
            required
            value={suscriptor.nombre}
            onChange={cambiarCampo}
          />

          <label htmlFor="correo-suscriptor">Correo electrónico</label>
          <input
            id="correo-suscriptor"
            name="correo"
            type="email"
            required
            value={suscriptor.correo}
            onChange={cambiarCampo}
          />

          <fieldset>
            <legend>Temas que te interesan</legend>
            {temasDisponibles.map((tema) => (
              <label key={tema} className="casilla">
                <input
                  type="checkbox"
                  checked={suscriptor.intereses.includes(tema)}
                  onChange={() => alternarInteres(tema)}
                />
                {tema}
              </label>
            ))}
          </fieldset>

          <button type="submit" className="boton">Registrarme</button>
        </form>
      )}

      <h2>Boletines anteriores</h2>
      <ul className="lista-boletines">
        {boletines.map((boletin) => (
          <li key={boletin.id}>
            <button
              type="button"
              className="enlace-boton"
              onClick={() => setBoletinAbierto(boletinAbierto === boletin.id ? null : boletin.id)}
            >
              {boletin.mes}
            </button>
            {boletinAbierto === boletin.id && <p>{boletin.resumen}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Newsletter

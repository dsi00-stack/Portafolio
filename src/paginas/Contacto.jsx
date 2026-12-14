// PÁGINA DE CONTACTO: formulario para enviar un mensaje y datos de contacto.
// Hooks usados:
//  - useImmer  -> datos del formulario (un objeto con varios campos).
//  - useState  -> mensaje de error y si el formulario se ha enviado.
//  - useEffect -> título de la pestaña, guardar el borrador en localStorage
//                 y ocultar el aviso de "enviado" a los 4 segundos.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

// Valores iniciales del formulario (se reutilizan para vaciarlo)
const formularioVacio = {
  nombre: '',
  correo: '',
  asunto: 'Presupuesto',
  mensaje: ''
}

// Número máximo de caracteres del mensaje
const MAXIMO_CARACTERES = 500

// Nombre de la clave donde se guarda el borrador en el navegador
const CLAVE_BORRADOR = 'borradorContacto'

// Lee el borrador guardado; si no hay ninguno, devuelve el formulario vacío
function leerBorrador() {
  const guardado = localStorage.getItem(CLAVE_BORRADOR)
  return guardado ? JSON.parse(guardado) : formularioVacio
}

function Contacto() {
  // useImmer: guarda todos los campos del formulario en un solo objeto.
  // Se le pasa la función leerBorrador para que empiece con el borrador guardado.
  const [formulario, actualizarFormulario] = useImmer(leerBorrador)

  // useState: texto del error de validación ('' = sin error)
  const [error, setError] = useState('')

  // useState: true cuando el mensaje se ha enviado correctamente
  const [enviado, setEnviado] = useState(false)

  // useEffect: título de la pestaña
  useEffect(() => {
    document.title = 'Contacto | DigitalEvolution S.A.'
  }, [])

  // useEffect: cada vez que cambia el formulario se guarda como borrador.
  // Si está vacío, se borra el borrador guardado.
  useEffect(() => {
    if (JSON.stringify(formulario) === JSON.stringify(formularioVacio)) {
      localStorage.removeItem(CLAVE_BORRADOR)
    } else {
      localStorage.setItem(CLAVE_BORRADOR, JSON.stringify(formulario))
    }
  }, [formulario])

  // useEffect: cuando "enviado" pasa a true, se oculta el aviso a los 4 segundos
  useEffect(() => {
    if (!enviado) return
    const espera = setTimeout(() => setEnviado(false), 4000)
    return () => clearTimeout(espera)
  }, [enviado])

  // Una sola función para todos los campos: usa el atributo "name" del input
  function cambiarCampo(evento) {
    const { name, value } = evento.target
    actualizarFormulario((borrador) => {
      borrador[name] = value
    })
  }

  // Vacía el formulario (y con él, el borrador guardado)
  function vaciarFormulario() {
    actualizarFormulario(() => formularioVacio)
    setError('')
  }

  // Validación y "envío" del formulario
  function enviarFormulario(evento) {
    evento.preventDefault() // evita que la página se recargue

    if (formulario.nombre.trim() === '' || formulario.mensaje.trim() === '') {
      setError('El nombre y el mensaje son obligatorios.')
      return
    }
    if (!formulario.correo.includes('@')) {
      setError('Introduce un correo electrónico válido.')
      return
    }

    setError('')
    setEnviado(true)
    actualizarFormulario(() => formularioVacio) // vacía el formulario
  }

  // Caracteres escritos en el mensaje y si se está acercando al límite
  const caracteresEscritos = formulario.mensaje.length
  const cercaDelLimite = caracteresEscritos > MAXIMO_CARACTERES - 50

  return (
    <section className="seccion">
      <h1>Contacto</h1>
      <p>
        ¿Quieres revisar la seguridad de tu red o de tus servidores? Escríbeme y te
        responderé lo antes posible.
      </p>

      <div className="contacto">
        <form className="formulario" onSubmit={enviarFormulario} noValidate>
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" type="text" value={formulario.nombre} onChange={cambiarCampo} />

          <label htmlFor="correo">Correo electrónico</label>
          <input id="correo" name="correo" type="email" value={formulario.correo} onChange={cambiarCampo} />

          <label htmlFor="asunto">Asunto</label>
          <select id="asunto" name="asunto" value={formulario.asunto} onChange={cambiarCampo}>
            <option value="Presupuesto">Presupuesto</option>
            <option value="Auditoría de seguridad">Auditoría de seguridad</option>
            <option value="Colaboración">Colaboración</option>
            <option value="Otro">Otro</option>
          </select>

          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows="6"
            maxLength={MAXIMO_CARACTERES}
            aria-describedby="contador-mensaje"
            value={formulario.mensaje}
            onChange={cambiarCampo}
          ></textarea>

          {/* Contador de caracteres: cambia de color cerca del límite */}
          <p id="contador-mensaje" className={cercaDelLimite ? 'contador limite' : 'contador'}>
            {caracteresEscritos} / {MAXIMO_CARACTERES} caracteres
          </p>

          <p className="nota">Tu mensaje se guarda como borrador mientras escribes.</p>

          <div className="botones-formulario">
            <button type="submit" className="boton">Enviar</button>
            <button type="button" className="boton boton-secundario" onClick={vaciarFormulario}>
              Vaciar
            </button>
          </div>
        </form>

        {/* Datos de contacto al lado del formulario */}
        <aside className="datos-contacto" aria-label="Datos de contacto">
          <h2>Datos de contacto</h2>
          <dl>
            <dt>Correo</dt>
            <dd>deivisom@digitalevolution.es</dd>

            <dt>Empresa</dt>
            <dd>DigitalEvolution S.A.</dd>

            <dt>Horario</dt>
            <dd>Lunes a viernes, de 9:00 a 18:00</dd>

            <dt>Modalidad</dt>
            <dd>Presencial y en remoto</dd>

            <dt>Tiempo de respuesta</dt>
            <dd>Menos de 48 horas</dd>
          </dl>
        </aside>
      </div>

      {/* Mensajes que aparecen solo cuando corresponde */}
      {error !== '' && <p className="aviso error">{error}</p>}
      {enviado && <p className="aviso exito">¡Mensaje enviado! Gracias por contactar.</p>}
    </section>
  )
}

export default Contacto

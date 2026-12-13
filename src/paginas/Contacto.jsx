// PÁGINA DE CONTACTO: formulario para enviar un mensaje.
// Hooks usados:
//  - useImmer  -> datos del formulario (un objeto con varios campos).
//  - useState  -> mensaje de error y si el formulario se ha enviado.
//  - useEffect -> título de la pestaña y ocultar el aviso de "enviado" a los 4 segundos.
import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

// Valores iniciales del formulario (se reutilizan para vaciarlo)
const formularioVacio = {
  nombre: '',
  correo: '',
  asunto: 'Presupuesto',
  mensaje: ''
}

function Contacto() {
  // useImmer: guarda todos los campos del formulario en un solo objeto
  const [formulario, actualizarFormulario] = useImmer(formularioVacio)

  // useState: texto del error de validación ('' = sin error)
  const [error, setError] = useState('')

  // useState: true cuando el mensaje se ha enviado correctamente
  const [enviado, setEnviado] = useState(false)

  // useEffect: título de la pestaña
  useEffect(() => {
    document.title = 'Contacto | DigitalEvolution S.A.'
  }, [])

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

  return (
    <section className="seccion">
      <h1>Contacto</h1>
      <p>
        ¿Quieres revisar la seguridad de tu red o de tus servidores? Escríbeme y te
        responderé lo antes posible.
      </p>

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
        <textarea id="mensaje" name="mensaje" rows="5" value={formulario.mensaje} onChange={cambiarCampo}></textarea>

        <button type="submit" className="boton">Enviar</button>
      </form>

      {/* Mensajes que aparecen solo cuando corresponde */}
      {error !== '' && <p className="aviso error">{error}</p>}
      {enviado && <p className="aviso exito">¡Mensaje enviado! Gracias por contactar.</p>}
    </section>
  )
}

export default Contacto

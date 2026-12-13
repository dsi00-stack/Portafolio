// Punto de entrada de la aplicación.
// Aquí se "monta" React dentro del <div id="raiz"> del index.html.
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './estilos.css'

ReactDOM.createRoot(document.getElementById('raiz')).render(
  <React.StrictMode>
    {/* BrowserRouter permite navegar entre páginas sin recargar la web */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

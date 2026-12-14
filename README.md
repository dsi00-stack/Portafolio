# Portafolio personal - DigitalEvolution S.A.

Proyecto de la asignatura **Implantación de Aplicaciones Web (2.º ASIX)**, hecho con React + Vite.

## Páginas y hooks

| Página | Ruta | useState | useImmer | useEffect |
|---|---|---|---|---|
| Inicio (Landing) | `/` | frase rotativa, mostrar "Sobre mí" | habilidades (abrir detalle y nivel) | título + temporizador |
| Proyectos | `/proyectos` | filtro, buscador, cargando, proyecto abierto | lista de proyectos (favoritos) | título + carga simulada + guardar favoritos; tecla Escape en el detalle |
| Contacto | `/contacto` | error, enviado | datos del formulario | título + guardar borrador + ocultar aviso |
| Newsletter | `/newsletter` | registrado, boletín abierto | datos del suscriptor | título + localStorage |

## Estructura

```
src/
├── main.jsx            Punto de entrada (BrowserRouter)
├── App.jsx             Rutas y estructura común
├── estilos.css         Estilos globales
├── componentes/        Cabecera, PiePagina, TarjetaProyecto, DetalleProyecto
├── paginas/            Inicio, Proyectos, Contacto, Newsletter
└── datos/              proyectos.js (datos de los proyectos)
public/
└── img/                Fotos de los proyectos
```

## Uso

```
npm install      # instala las dependencias
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la carpeta dist para publicar
```

## Despliegue

El archivo `netlify.toml` configura Netlify: comando `npm run build`, carpeta `dist`
y redirección a `index.html` para que React Router funcione al recargar.

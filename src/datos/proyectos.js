// Datos de los proyectos realizados.
// Están separados del código de las páginas para que sea fácil editarlos.
// - descripcion: texto corto que se ve en la tarjeta.
// - detalle: texto largo que se ve al pulsar "Ver más".
// - imagen: ruta de la foto dentro de la carpeta public (fotos de Unsplash).
// - textoImagen: descripción de la foto para el atributo alt.
const proyectos = [
  {
    id: 1,
    titulo: 'Auditoría de red de una pyme',
    imagen: '/img/auditoria-red.jpg',
    textoImagen: 'Persona trabajando con varios portátiles',
    categoria: 'Ciberseguridad',
    anio: 2026,
    descripcion: 'Escaneo de la red de una oficina con Nmap para detectar equipos, puertos abiertos y servicios desactualizados.',
    detalle: 'Analicé una red de 25 equipos. Con Nmap localicé todos los dispositivos conectados, sus puertos abiertos y las versiones de sus servicios. Encontré una impresora con acceso web sin contraseña y un servidor FTP antiguo. Entregué un informe con los riesgos ordenados por gravedad y los pasos para solucionarlos.',
    tecnologias: ['Nmap', 'Linux', 'Informe técnico'],
    favorito: false
  },
  {
    id: 2,
    titulo: 'Análisis de tráfico sospechoso',
    imagen: '/img/analisis-trafico.jpg',
    textoImagen: 'Panel de luces LED de color verde azulado',
    categoria: 'Ciberseguridad',
    anio: 2026,
    descripcion: 'Captura y análisis de tráfico con Wireshark para localizar datos sin cifrar y conexiones extrañas.',
    detalle: 'Capturé el tráfico de un laboratorio durante una jornada y lo filtré con Wireshark. Detecté credenciales que viajaban sin cifrar por HTTP y un equipo que se conectaba a una dirección desconocida cada pocos minutos. Propuse forzar HTTPS y aislar el equipo afectado.',
    tecnologias: ['Wireshark', 'TCP/IP', 'HTTP/HTTPS'],
    favorito: false
  },
  {
    id: 3,
    titulo: 'Bastionado de un servidor Linux',
    imagen: '/img/servidor-linux.jpg',
    textoImagen: 'Terminal de Ubuntu con el comando sudo',
    categoria: 'Sistemas',
    anio: 2025,
    descripcion: 'Configuración segura de un servidor Ubuntu: SSH con claves, cortafuegos y protección contra ataques.',
    detalle: 'Partí de una instalación limpia de Ubuntu Server. Desactivé el acceso por contraseña en SSH y lo sustituí por claves, configuré el cortafuegos UFW para dejar abiertos solo los puertos necesarios, instalé Fail2ban para bloquear intentos de acceso repetidos y activé las actualizaciones automáticas de seguridad.',
    tecnologias: ['Ubuntu Server', 'SSH', 'UFW', 'Fail2ban'],
    favorito: false
  },
  {
    id: 4,
    titulo: 'Red segmentada con VLAN',
    imagen: '/img/red-vlan.jpg',
    textoImagen: 'Cables de red azules conectados a un switch',
    categoria: 'Redes',
    anio: 2025,
    descripcion: 'Diseño de una red con VLAN separadas para administración, empleados e invitados.',
    detalle: 'Diseñé en Cisco Packet Tracer la red de una empresa con tres VLAN. La red de invitados solo tiene salida a Internet y no puede ver los equipos internos. La red de administración solo es accesible desde equipos autorizados. Incluí el enrutamiento entre VLAN y las listas de control de acceso.',
    tecnologias: ['Cisco Packet Tracer', 'VLAN', 'Enrutamiento'],
    favorito: false
  },
  {
    id: 5,
    titulo: 'Cortafuegos perimetral con pfSense',
    imagen: '/img/cortafuegos.jpg',
    textoImagen: 'Candado rojo sobre el teclado de un ordenador',
    categoria: 'Redes',
    anio: 2026,
    descripcion: 'Instalación de pfSense como cortafuegos de una red de laboratorio, con acceso remoto por VPN.',
    detalle: 'Monté pfSense en una máquina virtual entre la red interna y la salida a Internet. Creé reglas para bloquear todo lo que no estuviera permitido expresamente y configuré OpenVPN para que los trabajadores pudieran conectarse desde casa de forma segura.',
    tecnologias: ['pfSense', 'OpenVPN', 'Virtualización'],
    favorito: false
  },
  {
    id: 6,
    titulo: 'Copias de seguridad automatizadas',
    imagen: '/img/copias-seguridad.jpg',
    textoImagen: 'Pasillo de una sala de servidores',
    categoria: 'Sistemas',
    anio: 2025,
    descripcion: 'Script que realiza copias diarias de un servidor y las guarda cifradas en otro equipo.',
    detalle: 'Escribí un script en Bash que cada noche copia los datos importantes del servidor con rsync, los comprime y los cifra antes de enviarlos a otro equipo de la red. Se ejecuta automáticamente con cron y guarda un registro para comprobar que todo ha ido bien.',
    tecnologias: ['Bash', 'rsync', 'cron'],
    favorito: false
  }
]

export default proyectos

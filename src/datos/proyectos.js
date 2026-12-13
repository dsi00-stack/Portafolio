// Datos de los proyectos realizados.
// Están separados del código de las páginas para que sea fácil editarlos.
const proyectos = [
  {
    id: 1,
    titulo: 'Auditoría de red de una pyme',
    categoria: 'Ciberseguridad',
    descripcion: 'Escaneo de la red de una oficina con Nmap para detectar equipos, puertos abiertos y servicios desactualizados, con un informe de mejoras.',
    tecnologias: ['Nmap', 'Linux', 'Informe técnico'],
    favorito: false
  },
  {
    id: 2,
    titulo: 'Análisis de tráfico sospechoso',
    categoria: 'Ciberseguridad',
    descripcion: 'Captura y análisis de tráfico con Wireshark para localizar contraseñas enviadas sin cifrar y conexiones a direcciones desconocidas.',
    tecnologias: ['Wireshark', 'TCP/IP', 'HTTP/HTTPS'],
    favorito: false
  },
  {
    id: 3,
    titulo: 'Bastionado de un servidor Linux',
    categoria: 'Sistemas',
    descripcion: 'Configuración segura de un servidor Ubuntu: acceso SSH con claves, cortafuegos UFW, Fail2ban y actualizaciones automáticas.',
    tecnologias: ['Ubuntu Server', 'SSH', 'UFW', 'Fail2ban'],
    favorito: false
  },
  {
    id: 4,
    titulo: 'Red segmentada con VLAN',
    categoria: 'Redes',
    descripcion: 'Diseño de una red con VLAN separadas para administración, empleados e invitados, simulada en Packet Tracer.',
    tecnologias: ['Cisco Packet Tracer', 'VLAN', 'Enrutamiento'],
    favorito: false
  },
  {
    id: 5,
    titulo: 'Cortafuegos perimetral con pfSense',
    categoria: 'Redes',
    descripcion: 'Instalación de pfSense como cortafuegos de una red de laboratorio, con reglas de filtrado y acceso remoto por VPN.',
    tecnologias: ['pfSense', 'OpenVPN', 'Virtualización'],
    favorito: false
  },
  {
    id: 6,
    titulo: 'Copias de seguridad automatizadas',
    categoria: 'Sistemas',
    descripcion: 'Script que realiza copias diarias de un servidor y las guarda cifradas en otro equipo de la red.',
    tecnologias: ['Bash', 'rsync', 'cron'],
    favorito: false
  }
]

export default proyectos

import restobarSmall from '../assets/images/restobar-720.webp';
import restobarLarge from '../assets/images/restobar-1440.webp';
import misterySmall from '../assets/images/mistery-720.webp';
import misteryLarge from '../assets/images/mistery-1440.webp';
import sonixAudioSmall from '../assets/images/sonix-audio-720.webp';
import sonixAudioLarge from '../assets/images/sonix-audio-1440.webp';
import { projectLinks } from '../config/links';

export const projects = [
  {
    id: 'restobar',
    title: 'Restobar',
    description:
      'Peruvian Restobar es una aplicación web que gestiona los pedidos de un restobar y conecta a los mozos con la cocina. Reemplaza la comanda en papel, muestra el estado de cada pedido y calcula el total automáticamente. Su tecnología más resaltante es Socket.IO, que actualiza los pedidos en tiempo real, sin recargar la página. Usa React, Node.js, Express y MongoDB.',
    image: {
      small: restobarSmall,
      large: restobarLarge,
      alt: 'Pantalla de inicio de sesión de Peruvian Restobar',
    },
    links: projectLinks.restobar,
    credentials: {
      columns: ['Rol', 'Usuario', 'Contraseña'],
      rows: [
        ['Mozo', 'cramirez', 'prueba4321'],
        ['Mozo', 'lgarcia', 'prueba8765'],
        ['Cocinero', 'mtorres', 'prueba1234'],
      ],
    },
  },
  {
    id: 'mistery',
    title: 'Mistery',
    description:
      'MYSTERY es una aplicación web de gestión de inventario que permite administrar productos, registrar entradas y salidas, y consultar el historial de movimientos. Su tecnología más destacada es Socket.IO, que actualiza el stock en tiempo real para los usuarios conectados. Fue desarrollada con React en el frontend, Node.js, Express y Sequelize en el backend, y PostgreSQL como base de datos.',
    image: {
      small: misterySmall,
      large: misteryLarge,
      alt: 'Pantalla de inicio de sesión de Mystery, gestión de inventario',
    },
    links: projectLinks.mistery,
    credentials: {
      columns: ['Correo', 'Contraseña'],
      rows: [['usuario@hotmail.com', 'hola123456']],
    },
  },
  {
    id: 'sonix-audio',
    title: 'Sonix Audio',
    description:
      'SONIX AUDIO es una aplicación web SPA para una empresa de producción de eventos que presenta sus servicios de sonido, iluminación y equipamiento audiovisual, sus clientes y un catálogo de parlantes. Su tecnología más destacada es React, que mediante componentes reutilizables y Props muestra cada equipo dinámicamente. Fue desarrollada con Vite, JavaScript, React Router DOM y CSS, con diseño responsive.',
    image: {
      small: sonixAudioSmall,
      large: sonixAudioLarge,
      alt: 'Portada de Sonix Audio con un escenario iluminado en un estadio',
    },
    links: projectLinks.sonixAudio,
    credentials: null,
  },
];

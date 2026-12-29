# Portafolio web · Sebastian Rodríguez Puppi

React + JavaScript + CSS Modules, con Vite. Reproduce el diseño de Figma del portafolio.

## Comandos

| Comando           | Uso                                         |
| ----------------- | ------------------------------------------- |
| `npm install`     | Instala las dependencias                    |
| `npm run dev`     | Entorno de desarrollo (http://localhost:5173) |
| `npm run build`   | Genera la versión publicable en `dist/`     |
| `npm run preview` | Sirve `dist/` para comprobarla              |

## Enlaces

Todos están en `src/config/links.js`. Un valor `null` se muestra como "Enlace pendiente".

Pendiente de configurar:

- **CV**: copia el PDF en `public/` y escribe `'./nombre.pdf'` en `resumeFile`. Aparecerá el botón "Descargar CV" en Inicio.

## Dónde cambiar cada cosa

- `src/config/` enlaces externos e identificadores de sección
- `src/data/` textos, proyectos, tecnologías, pasos y habilidades
- `src/styles/tokens.css` paleta, tipografías, espaciados y duraciones
- `src/components/` piezas reutilizables · `src/sections/` secciones de la página
- `Sin título/` recursos originales exportados de Figma (no se publican)

## Movimiento reducido

Si el sistema tiene desactivadas las animaciones, las secciones
aparecen solo con un fundido. El fondo de estrellas, el efecto de los botones y el
desplazamiento suave entre secciones se mantienen siempre. En Windows se cambia en
Configuración > Accesibilidad > Efectos visuales > Efectos de animación.

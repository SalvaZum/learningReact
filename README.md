# learningReact

Pequeños proyectos para aprender React, desarrollados paso a paso. Cada carpeta es una aplicación independiente que practica un concepto distinto de React: estado, efectos, referencias, consumo de APIs y más.

## Tabla de contenidos

- [Proyectos](#proyectos)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Conceptos practicados](#conceptos-practicados)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)
- [Autor](#autor)

## Proyectos

| Carpeta | Proyecto | Qué practica |
| --- | --- | --- |
| `01-tateti` | Tres en raya (Tateti) | Estado en componentes, renderizado condicional y lógica de juego |
| `02-mousefollower` | Seguidor del mouse | `useEffect` y `useRef` para escuchar eventos y manipular el DOM |
| `03-fething` | Fetching de datos | Llamadas a APIs, manejo de estados de carga y error, separación de llamadas a la API |
| `04-fetchingAgain` | Fetching (repaso) | Repaso de consumo de APIs con una estructura más organizada |
| `05-movileSearcher` | Buscador de películas | Búsqueda con un input controlado, consumo de API y render de listas |
| `06-e-commerce` | E-commerce | Crear y manejar contextos (`createContext` y `useContext`), separar logica con `useReducer`, crear Id's con `useId` |

> Los proyectos `02` y `03` surgieron como resolución de una prueba técnica de React Junior.

## Tecnologías

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/) como herramienta de desarrollo y build
- [Tailwind CSS](https://tailwindcss.com/) para los estilos
- JavaScript (ES6+), HTML y CSS

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- npm (incluido con Node.js)
- Git (opcional, para clonar el repositorio)

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/SalvaZum/learningReact.git
   cd learningReact
   ```

2. Entra en el proyecto que quieras probar, por ejemplo `01-tateti`:

   ```bash
   cd 01-tateti
   ```

3. Instala las dependencias y levanta el servidor de desarrollo:

   ```bash
   npm install
   npm run dev
   ```

4. Abre en el navegador la URL que muestra la terminal (normalmente `http://localhost:5173`).

Repite los pasos 2 a 4 para cada proyecto. Cada carpeta se ejecuta por separado.

## Estructura del repositorio

```text
learningReact/
├── 01-tateti/             # Tres en raya
├── 02-mousefollower/      # Seguidor del mouse (useEffect y useRef)
├── 03-fething/            # Fetching de datos
├── 04-fetchingAgain/      # Repaso de fetching
├── 05-movileSearcher/     # Buscador de películas
├── 06-e-commerce/     # E-commerce
├── .gitignore
├── package.json
├── package-lock.json
```

## Conceptos practicados

- Componentes funcionales y props
- Estado con `useState`
- Efectos secundarios con `useEffect`
- Referencias con `useRef`
- Generar id's con `useId`
- Crear y manejar contextos con `createContext` y `useContext`
- Manejar logica con `useReducer`

### Repaso de JavaScript

- Consumo de APIs con `fetch`
- Manejo de formularios
- Filtrado de datos

### Extras

- Estilos con Tailwind CSS

## Contribuciones

Este repositorio es un espacio de aprendizaje, pero las sugerencias son bienvenidas:

1. Haz un fork del proyecto.
2. Crea una rama para tu cambio: `git checkout -b feature/mi-mejora`.
3. Realiza tus cambios y haz commit: `git commit -m "Descripción del cambio"`.
4. Sube la rama: `git push origin feature/mi-mejora`.
5. Abre un Pull Request.

Si encuentras un error o tienes una idea, también puedes abrir un [Issue](https://github.com/SalvaZum/learningReact/issues).

## Autor

**Salvador Zumstein** ([@SalvaZum](https://github.com/SalvaZum))

---

⭐ Si este repositorio te resulta útil para aprender React, considera darle una estrella.
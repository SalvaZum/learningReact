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
| `07-salva-router` | Router desde cero | Crear un React Router propio: navegación SPA con la History API (`pushState` y `popstate`), componentes `Router`, `Route` y `Link`, ruta 404, lazy loading con `lazy` y `Suspense`, y tests con Vitest |
| `08-googleTranslateClone` | Clon de Google Translate | Primer proyecto con TypeScript: estado tipado con `useReducer`, hook genérico `useDebounce<T>` y traducción con IA (API de Groq compatible con OpenAI) |
| `09-techinicalTest` | Prueba técnica: tabla de usuarios | TypeScript con datos de la API de randomuser.me: tabla con colores, filtro y orden por columnas, borrar y restaurar filas, optimizado con `useMemo` y `useRef` |

> Los proyectos `02`, `03` y `09` surgieron como resolución de pruebas técnicas de React Junior.

## Tecnologías

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/) como herramienta de desarrollo y build
- [Tailwind CSS](https://tailwindcss.com/) para los estilos
- [TypeScript](https://www.typescriptlang.org/) (proyectos `08` y `09`)
- [Vitest](https://vitest.dev/) y [Testing Library](https://testing-library.com/) para los tests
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

> **Nota:** `08-googleTranslateClone` necesita una API key de [Groq](https://console.groq.com/). Crea un archivo `.env` dentro de la carpeta con `VITE_GROQ_API=tu_api_key`.
>
> Para correr los tests de `07-salva-router`, usa `npx vitest` dentro de la carpeta.

## Estructura del repositorio

```text
learningReact/
├── 01-tateti/                # Tres en raya
├── 02-mousefollower/         # Seguidor del mouse (useEffect y useRef)
├── 03-fething/               # Fetching de datos
├── 04-fetchingAgain/         # Repaso de fetching
├── 05-movileSearcher/        # Buscador de películas
├── 06-e-commerce/            # E-commerce (useContext y useReducer)
├── 07-salva-router/          # Router desde cero
├── 08-googleTranslateClone/  # Clon de Google Translate (TypeScript)
├── 09-techinicalTest/        # Prueba técnica: tabla de usuarios (TypeScript)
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
- Memorizar cálculos con `useMemo`
- Lazy loading de componentes con `lazy` y `Suspense`
- Recorrer `children` con `Children.map` para crear componentes declarativos
- Hooks personalizados (`useChangePath`, `useDebounce`, `useFilters`, etc.)

### Repaso de JavaScript

- Consumo de APIs con `fetch`
- Manejo de formularios
- Filtrado de datos
- Ordenar arrays sin mutarlos con `toSorted` y `localeCompare`
- Navegación con la History API (`pushState`, `popstate` y eventos personalizados)
- Debounce de búsquedas con `setTimeout` y `clearTimeout`

### Repaso de TypeScript

- Tipos e interfaces (`type` e `interface`) para el estado, las props y las respuestas de APIs
- Uniones de tipos (`|`) para las acciones de un `useReducer`
- Tipos derivados con `keyof typeof` a partir de constantes
- Genéricos en hooks personalizados (`useDebounce<T>`) y en `useState<T>` / `useRef<T>`
- Tipado de eventos de React (`React.ChangeEvent<HTMLInputElement>`)
- Importación de solo tipos con `import type`
- Archivos de declaración de tipos (`.d.ts`)

### Extras

- Estilos con Tailwind CSS
- Testing con Vitest y Testing Library
- Uso de IA para traducir textos (API de Groq con el SDK de OpenAI)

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

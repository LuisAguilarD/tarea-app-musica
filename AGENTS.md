# AGENTS.md — Kodigo Music

Instrucciones para el agente de IA (Antigravity CLI) que trabaja en este proyecto.
Leer este archivo completo antes de cualquier tarea.

---

## 1. Sobre el proyecto

**Kodigo Music** es una aplicación web de música estilo Spotify / Apple Music, en versión sencilla.
Debe ser funcional, ordenada y responsive. No buscamos complejidad, buscamos código limpio.

Funcionalidades esperadas:
- Navegación entre al menos 2 rutas (ej. Inicio y Biblioteca).
- Listado de canciones manejado con estado (`useState` / `useEffect`).
- Formulario con validaciones (ej. agregar canción o registro). No permite enviar campos vacíos.
- Diseño responsive (celular y computadora).
- Proyecto listo para publicarse en producción.

---

## 2. Reglas de comportamiento (OBLIGATORIAS)

1. **Haz solo lo que se pide.** No agregues funcionalidades, refactors, "mejoras" ni archivos extra que no se hayan solicitado.
2. **No toques otros archivos.** Modifica únicamente los archivos necesarios para la tarea actual. Si crees que otro archivo debe cambiar, pregúntalo primero.
3. **No instales dependencias sin permiso.** Antes de ejecutar `pnpm add` (o cualquier instalación), pide autorización indicando el paquete y el motivo.
4. **No leas archivos innecesarios.** Lee solo lo que la tarea requiere. No recorras todo el proyecto "para entender el contexto".
5. **Nunca leas ni muestres el contenido de `.env`.** Solo referencia las variables por su nombre mediante `import.meta.env.VITE_*`.
6. **Respuestas cortas.** Sin explicaciones largas ni teoría. Si algo no está claro, haz una sola pregunta concreta antes de actuar.
7. **No borres archivos** sin confirmación explícita.
8. **No modifiques** `package.json`, `vite.config.js`, `.env`, `.gitignore` ni este `AGENTS.md` salvo que se pida explícitamente.
9. **No hagas commits ni push** a git a menos que se solicite.

---

## 3. Stack y restricciones técnicas

| Elemento | Uso |
|---|---|
| Gestor de paquetes | **pnpm** (no usar npm ni yarn) |
| Build tool | **Vite** |
| Librería UI | **React** (componentes funcionales + hooks) |
| Rutas | **react-router-dom** |
| Estado | `useState`, `useEffect` y hooks personalizados en `src/hooks` |
| Estilos | CSS en `src/styles` (sin frameworks CSS salvo que se autorice) |
| Variables de entorno | `.env` con prefijo `VITE_`, accedidas con `import.meta.env` |
| Lenguaje | JavaScript (JSX) |

Restricciones:
- Solo componentes funcionales. **No** usar componentes de clase.
- Mínimo **2 componentes reutilizables** (que reciban `props` y se usen en más de un lugar, ej. `SongCard`, `Button`, `Input`).
- Cada componente en su propio archivo, nombre en **PascalCase** (`Navbar.jsx`).
- Hooks personalizados con prefijo `use` (`useSongs.js`).
- Las llamadas a APIs o datos externos van en `src/api`, nunca directo dentro de un componente.
- Las listas renderizadas con `.map()` siempre llevan `key` única.
- Validaciones del formulario: no permitir campos vacíos ni solo espacios (`trim()`), mostrar mensaje de error por campo y deshabilitar o bloquear el envío mientras haya errores.
- Diseño **mobile first** con media queries; probar en ancho de celular (~375px) y escritorio.
- Imágenes con atributo `alt`. HTML semántico (`nav`, `main`, `section`, `form`, `button`).
- Sin `console.log` en el código final.
- Para producción (Vercel / Netlify), las rutas de React Router deben funcionar al recargar la página. Si hace falta un archivo de redirecciones, **pedir permiso antes de crearlo**.

---

## 4. Estructura de carpetas

```
kodigo-music/
├── references/        # Material de referencia (diseños, capturas, docs). FUERA de src.
├── public/            # Archivos estáticos servidos tal cual (favicon, imágenes públicas)
├── src/
│   ├── api/           # Funciones de acceso a datos / APIs (fetch, servicios, datos mock)
│   ├── components/    # Componentes reutilizables de UI (Navbar, SongCard, SongForm, Player, Button...)
│   ├── pages/         # Vistas asociadas a rutas (Home, Library, NotFound...)
│   ├── hooks/         # Hooks personalizados (useSongs, useForm...)
│   ├── styles/        # Archivos CSS (globales, variables, estilos por componente/página)
│   ├── App.jsx        # Definición de rutas con react-router-dom
│   └── main.jsx       # Punto de entrada; monta App dentro de BrowserRouter
├── .env               # Variables de entorno (NO leer, NO modificar, NO subir a git)
├── AGENTS.md          # Este archivo
└── package.json
```

Qué va en cada carpeta:
- **`references/`** — Solo lectura. Consultar únicamente cuando la tarea lo indique (ej. "sigue el diseño de references/home.png"). Nunca importar nada desde aquí en el código.
- **`src/api/`** — Toda la lógica de obtención de datos. Los componentes llaman funciones de aquí, no hacen `fetch` directamente.
- **`src/components/`** — Piezas pequeñas y reutilizables. No contienen lógica de rutas.
- **`src/pages/`** — Una página por ruta. Componen la vista usando componentes de `components/`.
- **`src/hooks/`** — Lógica de estado reutilizable extraída de los componentes.
- **`src/styles/`** — Estilos. Variables de color, tipografía y breakpoints centralizadas en un archivo global.

---

## 5. Al terminar cada tarea

Siempre que termines una tarea, entrega un **resumen de exactamente 5 líneas** con este formato:

```
1. Tarea: <qué se pidió>
2. Archivos creados: <lista o "ninguno">
3. Archivos modificados: <lista o "ninguno">
4. Qué se hizo: <descripción breve del cambio>
5. Pendiente / siguiente paso: <lo que falta o "nada">
```

Sin texto adicional antes ni después del resumen, salvo que haya un error o una pregunta pendiente.

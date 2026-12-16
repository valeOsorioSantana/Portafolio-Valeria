# Portafolio 3D interactivo — Ficha técnica para la hoja de vida

**Autora:** Valeria Andrea Osorio Santana
**Sitio en producción:** https://valeriaosorio.com
**Repositorio:** https://github.com/valeOsorioSantana/Portafolio-Valeria
**Rol:** Desarrolladora única (diseño de la interfaz, desarrollo frontend, escena 3D, pruebas y despliegue)

---

## 1. Descripción breve

Portafolio profesional con una experiencia de entrada en 3D: un escritorio de trabajo renderizado en tiempo real en el navegador. Al pulsar el monitor, la cámara se acerca y se abre el sitio del portafolio (sobre mí, proyectos, habilidades, experiencia, FAQ y contacto). Es responsive (móvil, tablet y escritorio), accesible y está desplegado con dominio propio y HTTPS.

## 2. Stack tecnológico

| Área | Tecnologías |
|---|---|
| Lenguaje y UI | TypeScript, React 18 |
| Build | Vite 5 |
| 3D | three.js, @react-three/fiber, @react-three/drei |
| Enrutado | React Router 6 |
| Estado global | Zustand |
| Estilos | Tailwind CSS 3, componentes estilo shadcn/ui sobre Radix UI (accordion, dialog, tooltip), class-variance-authority |
| Animación | Framer Motion, GSAP |
| Internacionalización | i18next + react-i18next (español listo; selector de idioma preparado tras un flag) |
| Iconos | lucide-react |
| Calidad | ESLint (0 warnings), Prettier, Vitest + Testing Library (26 pruebas) |
| CI/CD | GitHub Actions (lint, `tsc -b`, tests, build en Node 22) |
| Hosting | Cloudflare (Workers con assets estáticos), dominio y DNS en Cloudflare |

## 3. Arquitectura

- **Component Composition:** las páginas solo componen; cada componente tiene una sola responsabilidad. Presentación, lógica, estado y servicios están separados.
- **Estructura por funcionalidad** (`features/`): `scene3d` (escena, cámara, HUD, vistas) y `site` (navbar, hero, sobre mí, proyectos, stack, soft skills, experiencia, FAQ, contacto, footer).
- **Fuentes únicas de verdad:**
  - `config/sections.ts`: navegación, scroll-spy y hotspots 3D salen de la misma lista de secciones.
  - `config/site.ts`: datos de contacto y enlaces reutilizados en toda la app.
- **Estado global** con Zustand: modo (escritorio 3D / sitio), vista de cámara y preferencias de accesibilidad.
- **Textos en archivos de traducción** (`locales/es/*.json`), sin cadenas fijas en los componentes.
- **Rutas:** `/` (escritorio 3D) y `/portafolio` (sitio con scroll interno).

## 4. Funcionalidades principales

### Escena 3D
- Escritorio modelado por código con geometrías de three.js (builders por objeto): monitor, estantería, objetos de escritorio, pared con textura y fondo espacial.
- Controlador de cámara con vistas predefinidas (general, monitor, estantería, etc.), transiciones animadas y órbita con el mouse.
- Hotspots («pines») proyectados de 3D a pantalla que enlazan a las secciones del sitio.
- HUD con selector de vistas, panel de ayuda y aviso de controles.
- Cielo con cúpula de gradiente y 700 estrellas como `THREE.Points` (sin costuras ni pixelado).
- Pared con bordes difuminados mediante alfa horneado en la textura, para que se vea igual en todos los navegadores.
- Niebla que se escala con la distancia de la cámara para no «tragarse» la escena en pantallas verticales.
- Encuadre adaptativo según el aspect ratio (móvil vertical, tablet, escritorio ancho).
- Zoom por pellizco en móvil y pines que no bloquean los toques.

### Sitio del portafolio
- Navbar con scroll-spy, enlace de nombre y foto a «Sobre mí» y botón de volver al escritorio 3D.
- Hero con terminal animada y chips de tecnologías flotantes.
- Secciones: sobre mí (tarjeta de perfil + datos), proyectos (tarjeta destacada + galería), stack tecnológico, soft skills (gráfico radar en SVG), experiencia, preguntas frecuentes (acordeón) y contacto.
- Formulario de contacto que abre WhatsApp con el mensaje armado; enlaces a correo (con alternativa a Gmail), teléfono, GitHub y LinkedIn.
- Botón flotante de WhatsApp, botón de subir y descarga del CV en PDF.
- Footer adaptado a móvil.

### Responsive y accesibilidad
- Diseño probado en anchos de 320, 375, 425, 768, 1280 y 1900 px.
- En móvil se mantienen solo los enlaces esenciales de navegación.
- Sin desbordes horizontales en pantallas de 320 px (grillas con `min-w-0`, textos que se parten, filas que se apilan).
- Controles de accesibilidad guardados en el estado global.

## 5. Problemas técnicos resueltos (útiles para entrevistas)

| Problema | Causa | Solución |
|---|---|---|
| Los números de los pines temblaban al mover la cámara | La proyección usaba la matriz de la cámara del frame anterior | Llamar a `camera.updateMatrixWorld()` antes de proyectar y posicionar con `translate3d` |
| Escena en blanco en móvil vertical | La niebla era fija y la cámara quedaba más lejos que su alcance | Escalar `near/far` de la niebla en proporción a la distancia de la cámara |
| Se veía un vacío al alejar la cámara y el monitor se cortaba en móvil | El encuadre adaptativo crecía sin límite | Limitar la distancia final (`min(r*fit, HOME.r*2)`) y fijar la distancia en la vista de escritorio |
| Fondo con líneas visibles y estrellas pixeladas | Plano de fondo con bordes y textura equirectangular | Cúpula con gradiente suave + estrellas como `Points` |
| Bordes duros en la pared en algunos navegadores | `shadowBlur` con alphaMap se renderiza distinto según navegador | Hornear el difuminado en el canal alfa de la textura con `ImageData` |
| Etiquetas del radar de soft skills cortadas en móvil | El SVG excedía el contenedor | Volver a `w-full` y ajustar padding en pantallas pequeñas |
| Tarjetas de contacto desbordadas en 320 px | Hijos de grilla sin `min-w-0` | `grid-cols-1`, `min-w-0`, filas apiladas y `break-all` |
| Falló el despliegue en Cloudflare | `wrangler deploy` intentó autoconfigurar y exige Vite 6+ | Añadir `wrangler.jsonc` explícito (assets en `dist`, modo SPA) |

## 6. Calidad y automatización

- **Pruebas:** 26 pruebas unitarias y de componentes con Vitest y Testing Library (incluye el controlador de cámara de la escena).
- **Análisis estático:** TypeScript estricto (`tsc -b`) y ESLint sin warnings, con Prettier.
- **CI en GitHub Actions:** lint, tipos, pruebas y build en cada cambio.
- **Control de versiones:** historial de commits descriptivos en la rama `main`.

## 7. Despliegue y operación

- Despliegue continuo: cada `git push` a `main` compila (`npm run build`) y publica en Cloudflare.
- Enrutado SPA configurado con `not_found_handling: single-page-application`, para que `/portafolio` funcione al recargar.
- `public/_headers`: caché inmutable de un año para `/assets/*` (archivos con hash), caché de un día para imágenes y CV, y cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).
- SEO básico: `robots.txt`, metaetiquetas Open Graph y Twitter Card, favicon SVG/PNG diseñado a medida.
- **Dominio propio:** compra y registro en Cloudflare Registrar, conexión al proyecto (raíz y `www`), HTTPS automático.
- Demo previa de pruebas en Render (static site con blueprint `render.yaml`).

## 8. Textos listos para la hoja de vida

### Versión corta (una línea)
**Portafolio 3D interactivo** — React, TypeScript, three.js, Tailwind. Escritorio 3D en tiempo real que da acceso al sitio; desplegado en Cloudflare con dominio propio: valeriaosorio.com.

### Versión en viñetas (experiencia / proyectos)
**Portafolio web 3D interactivo** | Proyecto personal | valeriaosorio.com
- Diseñé y desarrollé un portafolio con escena 3D en tiempo real (three.js y React Three Fiber), con cámara animada, hotspots proyectados a pantalla y adaptación a móvil, tablet y escritorio.
- Estructuré la aplicación con React 18, TypeScript y arquitectura por composición de componentes, con estado global en Zustand e internacionalización con i18next.
- Resolví problemas de rendimiento y renderizado 3D: jitter en la proyección de elementos HTML sobre el canvas, niebla y encuadre adaptativos, y fondos sin artefactos entre navegadores.
- Aseguré la calidad con 26 pruebas (Vitest y Testing Library), ESLint sin warnings y un pipeline de CI en GitHub Actions.
- Desplegué el sitio en Cloudflare con despliegue continuo, cabeceras de caché y seguridad, enrutado SPA y dominio propio con HTTPS.

### Habilidades que demuestra este proyecto
React · TypeScript · three.js / React Three Fiber · Vite · Tailwind CSS · Zustand · React Router · i18next · Framer Motion · GSAP · Vitest · Testing Library · ESLint · GitHub Actions · Cloudflare (hosting, DNS, dominios) · Diseño responsive · Accesibilidad · SEO básico · Git.

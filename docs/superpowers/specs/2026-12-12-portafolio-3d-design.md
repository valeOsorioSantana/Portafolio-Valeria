# Portafolio 3D — Valeria Osorio · Diseño aprobado (2026-12-12)

Fuente de verdad visual: `Hoja de vida Valeria/portafolio-boceto/` (BOCETO.md, index.html, capturas/). Datos: CV v1.3 + Entendimiento_Perfil_Laboral.md.

## Decisiones
1. Contenido real (AquíCreamos, Xisti, TicketLite, DarkHusky, MAD Soluciones Eléctricas), no el de ejemplo del boceto.
2. Solo cifras confirmadas por Valeria. MAD = proyecto sin pago, Claude Code declarado. Sin resultados de negocio inventados.
3. Foto real (IMAGEN DE LA HOJA DE VIDA) reemplaza el avatar "TN" (cuadro 3D y Sobre mí).
4. Contacto: correo y GitHub del CV. Teléfono y LinkedIn solo si ella confirma. Formulario con EmailJS/Formspree vía variable de entorno.
5. i18n: react-i18next, todos los textos en `locales/es/*.json`; selector ES/EN oculto tras flag en `config/site.ts`.
6. Valores del radar de soft skills: ejemplo del boceto, en un único archivo de datos.

## Stack
React 18 + TS, Vite, React Router, three + @react-three/fiber + drei (+ postprocessing opcional), Tailwind, shadcn/Radix, lucide-react, Framer Motion, GSAP (cámara), Zustand, react-i18next, SVG propio (radar), ESLint/Prettier/Vitest/Testing Library, GitHub Actions.

## Arquitectura (composición de componentes)
```
src/app · config · data · locales/es · services · store · hooks
components/ui · components/common
features/scene3d · features/site/<seccion>/{Componente,hook,datos}
pages/DeskPage · pages/PortfolioPage
```
Reglas: responsabilidad única, reutilización por props, páginas = composición, separación presentación/lógica/estado/servicios, escalabilidad vía `sections.ts` (menú, scroll-spy y hotspots salen de ahí).

## Flujo
Modos `loading → desk → moving → site` en Zustand. `/` = escritorio 3D (lazy), `/portafolio#seccion` = sitio. Clic en hotspot → GSAP (~1 s, cubic in-out) → navega. Esc/Volver regresa. Sin WebGL o móvil flojo → entra directo al sitio.

## Fidelidad
Escena 3D con coordenadas, luces, niebla, tone mapping, vistas e hotspots exactos del BOCETO.md §3–4; Blueprint, pines, HUD, fondo espacial, gatos, ventiladores. Página con paleta/tipografías/bento/galería/radar/timeline/FAQ/contacto/accesibilidad/responsive del §5–6. Galería con marcadores hasta tener capturas reales (`<img>` + lightbox).

## Etapas
1 scaffold+tokens+i18n+store+rutas+UI base · 2 sitio completo · 3 escena 3D+cámara · 4 hotspots/HUD/Blueprint · 5 pulido, pruebas, CI, comparación con capturas.

Nota: el directorio no es repo git, por lo que el spec no se commitea.

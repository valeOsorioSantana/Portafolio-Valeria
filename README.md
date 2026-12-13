# Portafolio 3D · Valeria Osorio

Escritorio 3D interactivo (React Three Fiber) que, al hacer clic en el monitor, abre el portafolio.
Basado 1:1 en `portafolio-boceto/` (BOCETO.md, index.html y capturas).

## Scripts

`npm run dev` · `npm run build` · `npm test` · `npm run lint` · `npm run format`

## Estructura (composición de componentes)

- `src/pages/` solo componen: `DeskPage` (3D) y `PortfolioPage` (sitio).
- `src/features/site/<seccion>/` componente + hook + datos de cada sección.
- `src/features/scene3d/` builders de la escena, controlador de cámara, HUD y loader.
- `src/components/ui|common/` piezas reutilizables (Button, Card, Chip, Modal, Accordion, Terminal…).
- `src/data/` datos tipados · `src/locales/es/` textos · `src/services/` I/O · `src/store/` Zustand.

## Tareas comunes

- **Agregar una sección:** crear `features/site/<x>/XSection.tsx`, registrarla en `config/sections.ts` y en `PortfolioPage`.
- **Capturas de un proyecto:** copiar las imágenes a `public/images/gallery/`, añadirlas a `shots` en `data/projects.ts` y su texto en `locales/es/projects.json` → `items.<id>.shots` (mismo orden).
- **Activar inglés:** crear `src/locales/en/*.json`, registrarlo en `src/i18n/index.ts` y poner `flags.showLanguageSwitcher` en `true` (`config/site.ts`).
- **Formulario de contacto:** al enviarlo abre el chat de WhatsApp de `siteConfig.phone` con el mensaje ya escrito (no necesita servidor ni claves).
- **Datos de contacto** (correo, teléfono, GitHub, LinkedIn): se editan en `config/site.ts`.
- **Valores del radar de soft skills:** `src/data/softSkills.ts`.
- **Sin WebGL o móvil limitado:** se entra directo a `/portafolio`; el sitio no depende del 3D.


## Despliegue de prueba en Render

El proyecto es un sitio estático (no necesita servidor ni variables de entorno).

1. Sube el proyecto a un repositorio de GitHub (`git init`, `git add .`, `git commit`, `git push`).
   `dist/` y `node_modules/` ya están en `.gitignore`.
2. En [render.com](https://render.com): **New → Blueprint** → elige el repositorio. Render lee `render.yaml`.
   - Alternativa manual: **New → Static Site**, *Build command* `npm ci && npm run build`,
     *Publish directory* `dist`, y una regla *Rewrite* `/*` → `/index.html`.
3. Al terminar el build tendrás una URL `https://portafolio-valeria.onrender.com` (el nombre puede variar).

Notas:
- La regla de *rewrite* es necesaria para que `/portafolio` funcione al recargar o abrir el enlace directo.
- La versión de prueba envía `X-Robots-Tag: noindex`; quítalo en `render.yaml` cuando pase a producción.
- Cada `git push` a la rama principal vuelve a desplegar automáticamente.

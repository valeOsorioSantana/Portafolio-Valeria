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


## Despliegue público en Cloudflare Pages

Sitio estático: sin servidor ni variables de entorno. Las rutas (`/portafolio`) funcionan solas
porque Cloudflare Pages devuelve `index.html` para cualquier ruta sin archivo (modo SPA).

1. Sube los cambios: `git push` (el repositorio ya está en GitHub).
2. En [dash.cloudflare.com](https://dash.cloudflare.com): **Workers & Pages → Create → Pages →
   Connect to Git** → elige el repositorio `Portafolio-Valeria` → **Begin setup**.
3. Configuración del build:
   - **Production branch:** `main`
   - **Framework preset:** `None` (o Vite)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION` = `22` (también lo fija `.node-version`)
4. **Save and Deploy**. Queda en `https://<nombre>.pages.dev`.
5. Dominio propio: proyecto → **Custom domains → Set up a domain**.

Incluido en `public/` (se publica tal cual): `_headers` (cache y seguridad), `robots.txt`
(permite indexar) y `favicon.svg`/`favicon.png`.

Pendiente cuando tengas el dominio final: añadir en `index.html` las etiquetas `og:url` y
`og:image` con URL absoluta (ej. `https://tudominio.com/images/valeria.png`) para que la vista
previa al compartir el enlace muestre tu foto.

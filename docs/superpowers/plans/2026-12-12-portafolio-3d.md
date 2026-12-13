# Portafolio 3D Valeria Osorio — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (inline). Steps use checkbox syntax.

**Goal:** Portafolio 3D (escritorio interactivo → sitio) idéntico al boceto, con contenido real de Valeria e i18n listo.

**Architecture:** Vite SPA. `/` = escena R3F (lazy) ; `/portafolio` = sitio compuesto por secciones. Escena = builders TS puros (`buildX(ctx): THREE.Group`, portados del boceto `index.html` L403–L795) montados con `<primitive>` dentro de componentes R3F; animación en `useFrame`; cámara orbital + tween GSAP sobre un objeto `CamState {th,ph,r,x,y,z}` en un ref. Estado compartido en Zustand. Textos en `locales/es`.

**Tech Stack:** React 18, TS, Vite, react-router-dom 6, three 0.160 + @react-three/fiber 8 + drei 9 (modo `legacy` + `useLegacyLights` para reproducir r128 del boceto), Tailwind 3, Radix (dialog/accordion/tooltip, estilo shadcn), lucide-react, framer-motion, gsap, zustand, react-i18next, Vitest + Testing Library, ESLint, Prettier, GitHub Actions.

## Global Constraints
- Paleta del sitio: `--bg:#0a0615 --tx:#efe9fb --mu:#a79bc4 --ac:#b78bfa --ac2:#8b5cf6 --ac3:#e879f9`; fuentes Space Grotesk, JetBrains Mono, Inter.
- Escena: fog `0x070b1c` 16–34, cámara 38°, tone mapping ACES exposure .85, sombras PCFSoft, vistas/hotspots exactos de BOCETO.md §3.
- Ningún texto visible hardcodeado en componentes: todo vía `t('ns:key')` o `data/`.
- Solo cifras confirmadas (ver Entendimiento_Perfil_Laboral.md). MAD = proyecto sin pago + Claude Code declarado.
- Sin WebGL / móvil flojo → ir directo a `/portafolio`. Respeta `prefers-reduced-motion`.
- Esc cierra modal primero, luego vuelve al escritorio.

## File Map
```
public/images/valeria.png            foto (copiada del CV)
public/cv/Valeria_Osorio_CV.pdf      CV descargable
src/main.tsx, app/App.tsx, app/router.tsx, app/providers.tsx
src/config/site.ts                   contacto, flags (showLanguageSwitcher=false), cvUrl
src/config/sections.ts               SECTIONS[{id,labelKey,hotspotId?}] fuente única
src/i18n/index.ts                    init react-i18next (es)
src/locales/es/{common,hero,about,projects,gallery,stack,softSkills,experience,faq,contact,scene}.json
src/data/{projects,experience,stack,softSkills,faq,gallery}.ts   datos tipados (claves i18n)
src/store/useAppStore.ts             mode, cameraView, blueprint, a11y
src/services/{contactService,clipboard}.ts
src/hooks/{useScrollSpy,useReveal,useTypewriter,useWebGL,useCounter}.ts
src/components/ui/{Button,Card,Chip,Modal,Accordion,Tooltip}.tsx
src/components/common/{SectionHeading,Reveal,Terminal,Stat}.tsx
src/features/site/{SiteShell,Navbar,AccessibilityPanel}.tsx
src/features/site/{hero,about,projects,gallery,stack,softSkills,experience,faq,contact}/*
src/features/scene3d/{SceneCanvas,Loader,Hud,Pins,CameraRig,Hotspots}.tsx
src/features/scene3d/builders/{canvasTex,materials,room,desk,monitor,peripherals,tower,props,headphones,shelf,frames,decor,cats,backdrop}.ts
src/features/scene3d/{screens/mainScreen.ts,screens/terminalScreen.ts,animations.ts,views.ts}
src/pages/{DeskPage,PortfolioPage,NotFound}.tsx
tests/*.test.tsx
.github/workflows/ci.yml
```

### Task 1: Scaffold, tooling, tokens, i18n, store, router
**Produces:** `useAppStore` {mode:'loading'|'desk'|'moving'|'site', setMode, view, setView, blueprint, setBlueprint, a11y:{zoom,contrast,reducedMotion}}; `SECTIONS`; `siteConfig`; `t()` namespaces.
- [ ] Scaffold Vite react-ts, instalar deps, Tailwind (tokens como CSS vars en `index.css`), ESLint+Prettier, Vitest.
- [ ] Test `store.test.ts` (setMode/setBlueprint) → fail → implementar → pass.
- [ ] Verificar: `npm run build` OK.

### Task 2: UI base + common + datos + locales
**Produces:** `Button({variant:'primary'|'outline', asChild})`, `Card`, `Chip`, `Modal({open,onClose,children})` (Radix Dialog), `Accordion`, `SectionHeading({eyebrow,title})`, `Reveal`, `Terminal({title,children})`, `Stat`; tipos `Project{id,category,stack,viz}`, `Experience`, `SoftSkill{id,value}`.
- [ ] Tests de render para Button/Chip/Modal/SectionHeading.
- [ ] Datos reales + JSON de textos es.

### Task 3: Sitio completo (secciones)
**Interfaces:** cada sección exporta `<XSection />` sin props, usa su hook y `data/`. `PortfolioPage` = `<SiteShell>{SECTIONS.map(...)}</SiteShell>`.
- [ ] Hero(+typewriter, terminal tipeada, stats con contador), About(foto), Projects(filtros+bento+modal), Gallery, Stack(3 cards), SoftSkills(Radar SVG + lista enlazada), Experience(timeline), FAQ(accordion), Contact(links, copiar correo, form vía `contactService`).
- [ ] Navbar con scroll-spy y progreso; AccessibilityPanel (A−/A+, contraste, sin animaciones); botón ↑.
- [ ] Tests: filtro de proyectos, abrir modal, radar resalta, contactService valida.
- [ ] Captura y comparar con capturas 10–20.

### Task 4: Escena 3D — builders
Portar fielmente (coordenadas/materiales/texturas canvas) del boceto, por archivo:
backdrop/room L427–475 y L433–470 · desk+mat L481–500 · monitor curvo+portrait L502–541 · teclado/ratón L543–560 · torre L562–578 · taza/teléfono/cuaderno L580–604 · audífonos L606–631 · estantería+libros L633–671 · cuadro (foto real) + neón L673–684 · lámpara/planta/silla L686–700 · gatos+juguete L702–780 · estrella fugaz/polvo L787–795.
**Produces:** `buildScene(): SceneBundle {root:Group, hot:Record<HotspotId,Object3D>, anim:{fans,keys,steam,cats,...}, screens:{main,term}}`.
- [ ] Implementar builders; test `buildScene` devuelve 6 hotspots y no lanza (jsdom sin WebGL: solo geometría).

### Task 5: Cámara, hotspots, HUD, modos
**Produces:** `VIEWS`, `HOME`, `HOTSPOTS[{id,n,label,sec,cam,anchor,sc}]` (BOCETO §3); `CameraRig` (orbit drag/rueda/parallax + `tweenTo(to,dur,done)` GSAP); `Hotspots` raycast hover/click; `Pins` (proyecta anchors → DOM); `Hud` (título, modo Blueprint/Estudio, mapa del sitio, vistas, hint); `Loader` (progreso + START); `BlueprintMode`.
- [ ] Click hotspot → tween 1.05 s → `navigate('/portafolio#sec')`; volver → tween HOME 1.1 s.
- [ ] Screens ~12 fps; animaciones fans/RGB/gatos/steam/neón/estrella.

### Task 6: Pulido y entrega
- [ ] Responsive (320–1440), reduced motion, fallback WebGL, lazy del 3D.
- [ ] CI `.github/workflows/ci.yml` (lint, tsc, test, build).
- [ ] Verificación: `npm run lint && npm test && npm run build`; arrancar dev server, capturar con navegador y comparar con capturas 00–21 del boceto.
- [ ] README con cómo reemplazar capturas, activar inglés, variables de entorno.

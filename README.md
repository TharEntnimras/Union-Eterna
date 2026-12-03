# Unión Eterna — Invitación de boda · Kevin & Sandra

Sitio web de una sola página que funciona como **invitación de boda completa**:
portada cinematográfica, cuenta regresiva, historia de amor, detalles del evento,
código de vestimenta, itinerario, galería, confirmación por WhatsApp, mapa,
preguntas frecuentes y calendario.

**Diseño:** estética simétrica y pastel con aire de cine independiente (bloques de
color, tipografía geométrica retro, marcos y ornamentos) + animaciones de scroll.

---

## ✨ Stack

- **Angular 22** — standalone components, Signals, sin Zone.js (zoneless).
- **SCSS** con sistema de diseño propio (variables de color y tipografía).
- **GSAP + ScrollTrigger** — animaciones de entrada, parallax y galería horizontal “pinned”.
- **Lenis** — scroll suave.
- **sharp** — optimización de fotos a WebP responsive.

## 🚀 Desarrollo

```bash
npm install
npm start            # http://localhost:4200
```

## ✏️ Editar el contenido

Todo el contenido (nombres, fecha, lugares, textos, itinerario, FAQ, paleta,
teléfonos de RSVP, etc.) vive en **`src/app/core/wedding-data.ts`**. Es el único
archivo que necesitas tocar para adaptar la invitación a otra boda.

## 🖼️ Imágenes

Las fotos originales están en la carpeta `../assets` (un nivel arriba del proyecto).
Para regenerar las versiones optimizadas (WebP en varios tamaños):

```bash
npm run optimize
```

Salida: `public/images/` (con `manifest.json` y la imagen Open Graph).

## 🏗️ Build de producción

```bash
npm run build        # → dist/union-eterna
```

Puedes publicar `dist/union-eterna` en Netlify, Vercel, Firebase Hosting,
GitHub Pages o cualquier hosting estático.

## 🧩 Estructura

```
src/app/
├── core/
│   ├── wedding-data.ts      # ← todo el contenido editable
│   ├── scroll.service.ts    # Lenis + GSAP ScrollTrigger
│   └── confetti.ts          # confeti del RSVP
├── layout/nav/              # navegación fija + menú móvil
└── sections/
    ├── hero/                # portada
    ├── countdown/           # cuenta regresiva
    ├── invitation/          # invitación + cita bíblica
    ├── story/               # historia de amor (timeline)
    ├── details/             # cuándo/dónde + vestimenta + itinerario
    ├── gallery/             # galería con scroll horizontal + lightbox
    ├── rsvp/                # formulario → WhatsApp + regalos
    ├── location/            # mapa + QR + calendario
    ├── faq/                 # preguntas frecuentes
    └── footer/              # cierre + compartir
```

## 📅 Datos del evento

- **Pareja:** Kevin & Sandra
- **Fecha:** sábado 19 de diciembre de 2026 · 11:00 A.M.
- **Lugar:** Restaurante Kawsay — Calle 16-B, esq. Av. Obando Candia, Zona Irpavi, La Paz, Bolivia
- **RSVP:** antes del 10/12/2026 · 76218876 / 76235670

---

Hecho con ♥ para Kevin & Sandra · **Unión Eterna**.

# Eros Restaurant

Landing page + menú digital interactivo con carrito y pedidos por WhatsApp.

## Cómo correrlo

```bash
npm install
npm run dev
```

Para producción:

```bash
npm run build
npm run preview
```

## Lo primero que debes reemplazar

Todo está centralizado en **`src/data/config.js`**:

- `whatsappNumber` — número real en formato internacional sin `+` (ej. `573001234567`)
- `phone`, `address`, `googleMapsUrl`
- `social.instagram`, `social.facebook`

También revisa **`SCHEDULE`** en el mismo archivo para ajustar los horarios reales de desayunos, almuerzos y comidas rápidas — el estado abierto/cerrado y la disponibilidad de cada categoría se calculan automáticamente a partir de esto.

## Productos del menú

Están en **`src/data/products.js`**. Cada producto tiene `id`, `category` (`breakfast` | `lunch` | `fastFood`), `name`, `description`, `price`, `image`, `available`. Las imágenes actuales son de Unsplash (temporales) — reemplázalas por fotos reales del restaurante cuando las tengas.

## Logo / Emblema

`src/components/Emblem.jsx` es un emblema en SVG (corona de laurel + alas doradas) inspirado en tu logo real. Tu foto original del logo quedó guardada en `public/brand-reference/logo-original.jpg` como referencia — si más adelante consigues el archivo vectorial u oficial del logo, puedes reemplazar el uso de `<Emblem />` por una etiqueta `<img>` apuntando a ese archivo en Navbar.jsx, Hero.jsx y Footer.jsx.

## Estructura

```
src/
  components/   → UI reutilizable (Navbar, ProductCard, CartDrawer, etc.)
  sections/     → Secciones de la página (Hero, Menú, Sobre nosotros, Contacto)
  context/      → Estado global del carrito
  hooks/        → Lógica de horarios (useSchedule)
  data/         → config.js y products.js — todo lo editable vive aquí
  lib/          → Helpers (formato de moneda, mensaje de WhatsApp)
```

## Stack

React 19 + Vite + Tailwind CSS v4 + Framer Motion + Lucide Icons.

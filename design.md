# El Paisa Marisquerías — Sistema de diseño

Sitio de una sola página (landing) para una marisquería en Tapachula, Chiapas. Objetivo: dar hambre y llevar al pedido por WhatsApp.

## Voz y tono
Español de México, cálido, cercano, antojable. Sin frases genéricas de plantilla. Se habla de producto del día, familia, calor de la costa.

## Paleta

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#062A3C` | Fondo dominante de hero, footer y bloques oscuros |
| `--navy-deep` | `#04202E` | Capas de profundidad, overlays |
| `--teal` | `#12A7A0` | Color de marca costero: acentos, bordes, iconos |
| `--sand` | `#F6EBD8` | Fondo claro principal (secciones de contenido) |
| `--sand-2` | `#FBF5EA` | Fondo claro alterno / tarjetas |
| `--coral` | `#FF5C3E` | CTA primario, precios destacados, badges |
| `--lemon` | `#F5D33F` | Estrellas, detalles decorativos, subrayados |
| `--ink` | `#1B2A32` | Texto sobre fondos claros |

Contraste: texto sobre navy siempre `#F6EBD8` o blanco; coral solo sobre navy o sand (nunca sobre teal).

## Tipografía
- **Display:** `Bebas Neue` — títulos de sección, nombre del negocio, precios grandes. Tracking amplio, mayúsculas.
- **Sub-display serif:** `Playfair Display` (italic) — frases de sabor, tagline, comillas de testimonios.
- **Cuerpo:** `Outfit` — párrafos, menú, UI. 400/500/600. Line-height 1.65 en párrafos.

## Layout
- Mobile-first. Contenedor máx. `1200px`, padding lateral `20px` (móvil) / `40px` (desktop).
- Ritmo vertical: secciones `py-20` móvil, `py-28/32` desktop.
- Composición asimétrica: hero con imagen a sangre + tarjeta de contenido desplazada; grid del menú a 2 columnas en desktop con precios alineados por línea punteada.
- Bordes: `--radius-card: 22px`, imágenes `18px`. Sombras suaves y difusas (`0 18px 40px -18px rgba(6,42,60,.35)`).

## Componentes
- **Botones:** primario coral relleno con sombra; secundario contorno arena/teal translúcido. Alto 48–54px, radio pill.
- **Tarjetas de platillo:** foto 4:3, título display, descripción corta, precio en píldora coral. Hover: elevación + zoom suave de la foto.
- **Pestañas del menú:** chips horizontales scrolleables en móvil, centradas en desktop; activa en coral.
- **Barra de info rápida:** franja teal oscura con 4 items + iconos lucide.
- **Botón flotante WhatsApp:** siempre visible en móvil (bottom-right), verde WhatsApp, con pulso sutil.

## Motion
- Reveal al scroll con IntersectionObserver: `opacity 0→1`, `translateY 24px→0`, `600ms cubic-bezier(.22,.61,.36,1)`, stagger de 80ms por item.
- Hover en tarjetas: `transform: translateY(-6px)` + `scale(1.04)` en la imagen.
- Sin animaciones que bloqueen la lectura; respeta `prefers-reduced-motion`.

## Decorativos
Ondas SVG suaves entre secciones oscuras/claras, rodajas de limón y conchas como iconos discretos al 10–15% de opacidad. Nunca compiten con la foto.

## Accesibilidad e SEO
- Contraste AA mínimo, `alt` descriptivo en todas las fotos, teléfono y WhatsApp como enlaces reales.
- `title` y `meta description` con "Marisquería en Tapachula, Chiapas".
- JSON-LD `Restaurant` con dirección, teléfono, rango de precios, horario y rating agregado.

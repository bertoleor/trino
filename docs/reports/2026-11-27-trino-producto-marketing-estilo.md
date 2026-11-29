# Reporte trino. — Producto · Marketing · Estilo

> **Fecha:** 2026-11-27 · **Autor:** 00-telegram-gateway · **Motivo:** regenerar el doc de producto de TRINO según el manual de marca oficial vigente (2026-11-23), después de que el doc de 2026-09-12 fuera borrado en `045935c`.
> **Búsqueda:** keywords: `trino, producto, marketing, estilo, manual de marca, tokens` · clasificación: `product` · estado: `borrador`
> **Resumen:** síntesis de producto, marketing y estilo para la tienda de belleza trino. Define el modelo de catálogo verificado en código, la narrativa y el sistema visual vigente. No restaura la identidad esotérica cancelada en 2026-11-23.
> **Parte de:** [[README]] · Relacionados: [[manual-marca]], [[identidad-visual]], [[catalog/README]], [[g0-coordination-2026-11-27]], [[trino-plan-2026-11-27]]

> **Regenerado, no restaurado.** Este doc reemplaza al eliminado `docs/reports/2026-09-12-trino-producto-marketing-estilo.md`, que describía tarot, velas y espiritualidad con paleta Neo-Bauhaus/mística. Esa identidad quedó cancelada el 2026-11-23. La fuente de verdad es `docs/brand/` y, para catálogo, `docs/catalog/README.md`.
> **Límite G0:** este doc es trabajo de producto, no verificación. Está en `borrador` hasta la firma de @25-pm-delivery; la columna `Verificado` del índice es competencia exclusiva de @34-auditor.

---

## 0. Ficha de marca

| Elemento | Definición vigente | Fuente |
|---|---|---|
| Nombre oficial | **trino.** — siempre minúsculo, con punto final. El punto es la "chispa" del sistema | `docs/brand/manual-marca.md` §2, `docs/brand/README.md` |
| Rubro | Belleza: maquillaje, skincare e insumos (ojos, labios, rostro, manicure, pestañas) | `README.md`, `docs/catalog/README.md` |
| Concepto rector | **"Belleza que hace ruido."** | `docs/brand/manual-marca.md` §2 |
| Frase de apoyo | **"Todo para crear tu versión más vos."** | `docs/brand/manual-marca.md` §2 |
| Audiencia principal | Consumidoras Gen Z interesadas en belleza y cultura digital | `docs/brand/manual-marca.md` §2 |
| Audiencia secundaria | Maquilladoras, manicuristas, lashistas y otras profesionales que compran insumos | `docs/brand/manual-marca.md` §2 |
| Propuesta | Hacer que descubrir, probar y comprar belleza se sienta simple, expresivo y divertido | `docs/brand/manual-marca.md` §2 |
| Personalidad | Cómplice, curiosa, atrevida, clara y optimista. Nunca infantil, elitista ni excesivamente técnica | `docs/brand/README.md` |
| Voz | Directa, cómplice, expresiva y útil; segunda persona. El nombre de marca va minúsculo; el resto del copy usa mayúscula inicial oracional | `docs/brand/README.md` §Voz |
| Canales y dominio | **No definidos por el manual vigente.** No se heredan `@holatrino`, `holatrino@gmail.com` ni `trino.com.ar` del doc cancelado sin confirmación del owner | Brecha deliberada, ver §4 |

---

## 1. Producto

### 1.1 Modelo de catálogo (verificado en código y docs)

Trino usa **una categoría principal + atributos combinables**. Un producto puede ser "labios" + "labiales" + `trino.` + `8A2E4B` + "mate" a la vez. El hex es el **tono del producto**, nunca un color de marca (`docs/catalog/README.md`).

| Dimensión | Valores | Regla |
|---|---|---|
| `category` | `ojos`, `labios`, `rostro`, `manicure`, `pestañas` | Exactamente una. Es el filtro principal de la PLP |
| `subcategory` | `sombras`, `delineadores`, `máscaras`, `labiales`, `gloss`, `esmaltes`, `herramientas` | Exactamente una; las secundarias van a `tags` |
| `brand` | Texto 2–50, normalizado | `trino.` identifica marca propia |
| `shade` | Hex de 6 caracteres sin `#` | Obligatorio para maquillaje; es el tono, no identidad visual |
| `finish` | `mate`, `satin`, `gloss`, `shimmer`, `metálico` | Uno o más separados por coma |

Reglas de negocio que condicionan el producto: precio en **enteros de centavos ARS** (`price_cents`, nunca float), ventana de oferta `sale_price_cents` con `sale_start`/`sale_end` en UTC, `stock` con control de concurrencia optimista por `updated_at`, `sku` único, imágenes en Storage, un row por `locale` (`es-AR` default, `en`, `fr`, `pt-BR`) y visibilidad pública solo con `status=published` + `deleted_at IS NULL` (RLS).

La PLP filtra en runtime por `category`, `subcategory`, `finish`, `brand` y `shade` sobre `public.products` (`src/lib/db/facets.ts`, migración `0028`). `public.makeup_products` (0027) es staging de importación.

**Retirado, no reintroducir:** `tipo`, `tradicion`, `intencion` y cualquier faceta esotérica. La PLP ya no las consulta (`docs/catalog/README.md`).

### 1.2 Superficies del producto

- **Home y manifiesto**: entrada editorial a la propuesta de valor, con el wordmark protagonista y el marquee de categorías previsto en el manual.
- **PLP / catálogo**: filtros combinables y tarjetas de producto; el color del producto se muestra como tono, no como color de marca.
- **PDP**: ficha con precio, variantes, stock, envío y contenido de reviews.
- **Carrito, checkout y cuenta**: precio en centavos, impuestos e envío calculados desde el servidor; cuenta con historial, seguimiento y preferencias.
- **HQ/backoffice**: acceso de staff por `/staff/login`, con `redirect` interno restringido a `/admin*` o `/account*`, Turnstile y headers privados. Verificado en producción el 2026-11-27 (`docs/audits/g0-coordination-2026-11-27.md`).
- **4 locales**: `es-AR`, `en`, `fr`, `pt-BR`, con `es-AR` por defecto.

### 1.3 Restricciones que no se negocian

Mobile-first con zonas de pulgar y objetivos táctiles de 44×44; WCAG 2.2 AA con teclado completo; cero strings literales en UI (`t('ns.key')`) e `Intl.NumberFormat` para moneda; stock con OCC; RLS por rol; cambios versionados con changesets. Estas reglas viven en `AGENTS.md`, `ARCHITECTURE.md` y `openspec/specs/`; este doc las referencia, no las redefine.

---

## 2. Marketing

### 2.1 Narrativa

Los textos de marca son **fundamentos del sistema**, no afirmaciones comerciales verificables: "Belleza que hace ruido." y "Todo para crear tu versión más vos." Toda pieza debe sentirse cómplice y expresiva sin caer en infantilismo, elitismo ni tecnicismo.

### 2.2 Piezas y contenido

El manual §8 define las aplicaciones propias: caja/envío, etiqueta de producto, tarjeta, post/story social y bolsa, resueltas con HTML/CSS/SVG en lugar de fotografías de terceros. La misma identidad debe adaptarse entre consumidoras y profesionales sin perder unidad.

No hay calendario editorial, handle ni cronograma de publicaciones en el manual vigente: cualquier plan de adquisición debe definirse aparte y apoyarse en estas aplicaciones, no inventar formatos nuevos.

### 2.3 Ofertas y prueba social

Las promociones salen del modelo de datos: `sale_price_cents` más ventana UTC activa. No se crean precios ni descuentos en el copy. La señalización visual usa `lemon`/`ink` dentro del sistema de tokens; se evitan badges genéricos en rojo/verde. La prueba social, si se usa, debe ser real (reseñas y datos verificables), sin claims de marca inventados.

### 2.4 Lo que NO se hereda del doc cancelado

- Glosario esotérico, calendario lunar, quiz "elegí tu camino" ni caja ritual mensual.
- Copy en minúscula global mediante `text-transform: lowercase`: la regla vigente es mayúscula inicial oracional salvo el nombre de marca.
- Disclaimers de tarot/sanación, contextualización de tradiciones ni lenguaje new-age.
- Paleta terracota/verde/mostaza y tipografías Poppins/Clash Display/Inter del manual retirado.

---

## 3. Estilo

### 3.1 Principio rector

El sistema vigente es **editorial Neo-Pop**, no el Neo-Bauhaus místico del doc cancelado. Conserva geometría, color blocking y formas orgánicas, pero las pone al servicio de la belleza y la cultura digital: **"Belleza que hace ruido."**

### 3.2 Paleta (tokens canónicos)

Fuente: `docs/brand/trino-tokens.css` y `docs/brand/trino-tokens.json`. **No inventar colores nuevos.**

| Token | HEX | Rol |
|---|---|---|
| `--ink` | `#17141B` | Texto, contraste, versión monocroma |
| `--cream` | `#FFF8E8` | Base cálida, respiro |
| `--pink` | `#FF75AE` | Actitud, foco, pop protagonista |
| `--orange` | `#FF5A36` | Energía, acción |
| `--lilac` | `#A98AF5` | Expresión, editorial |
| `--aqua` | `#21BFA6` | Frescura, skincare |
| `--lemon` | `#FFD84A` | Señal, descubrimiento |
| `--cobalt` | `#3155F5` | Impacto digital, foco de foco |

Proporción recomendada: **Cream 55% · Ink 25% · pop 15% · acento 5%**. Un solo pop protagonista y como máximo un acento. Patrones: máximo dos por composición con zonas de descanso en Cream.

Pares AA aprobados para texto: `Ink/Cream` 17.22:1 · `Ink/Pop Pink` 7.30:1 · `Ink/Tangerine` 5.87:1 · `Ink/Lilac` 6.63:1 · `Ink/Aqua` 7.87:1 · `Ink/Lemon` 13.17:1 · `Cream/Cobalt` 5.29:1. Prohibido para texto e información funcional: `Cream/Tangerine`, `Cream/Pop Pink` y cualquier dupla entre colores pop.

### 3.3 Tipografía

- **Display**: Fredoka Semibold/Bold, de Google Fonts. Titulares fluidos muy grandes.
- **Texto y UI**: DM Sans Regular/Medium/Bold, de Google Fonts. Subtítulos compactos en mayúsculas y cuerpo legible.
- Importar ambas al inicio de `src/index.css` (según el manual). `src/styles/tokens.css` todavía conserva valores anteriores: portarlos a Tailwind v4 es trabajo pendiente, no hacerlo "de paso" en este doc.

### 3.4 Formas, patrones y controles

Damas de dos colores, rayas anchas verticales y diagonales, ondas orgánicas y puntos sobredimensionados, construidos con CSS/SVG. Marcos y bloques con esquinas redondeadas. Regla de densidad: máximo dos patrones por composición y descanso en Cream. Radios: control `999px`, card `0px`, grosor `2px`. Espaciado: 4 / 8 / 16 / 24 / 40px; sección `clamp(80px, 10vw, 150px)`.

### 3.5 Movimiento

Feedback `160ms`, entrada `280ms`, escena `420ms`, con `cubic-bezier(0.2, 0.8, 0.2, 1)`. Microinteracciones con desplazamiento y sombra, no escalado excesivo. Respetar `prefers-reduced-motion` desactivando animaciones no esenciales.

### 3.6 Voz y copy

Principios: directa, cómplice, expresiva y útil, en segunda persona. El punto del logo no obliga a cerrar cada frase con punto. Evitar emojis e iconos improvisados: usar SVG simples. Microcopys del manual: **"Lo nuevo ya hizo ruido"**, **"Tu rutina, tus reglas"**, **"Sumalo a tu mood"**. Los textos de interfaz siguen la convención del repo: mayúscula inicial oracional, salvo `trino.`

---

## 4. Decisiones abiertas (owner / PM)

1. Confirmar canales y dominio vigentes: el manual no los define y el doc cancelado no es fuente.
2. Portar `src/styles/tokens.css` a los tokens de `docs/brand/` y Tailwind v4 como trabajo explícito, con sus tests.
3. Completar el mapeo pantalla → ruta de `src/app/[locale]/` cuando lleguen las pantallas HTML de Stitch (ZIP).
4. Firma de @25-pm-delivery sobre este doc; la columna `Verificado` del índice la completa @34-auditor, no este documento.

---

## 5. Trazabilidad

- **Fuentes leídas:** `docs/brand/manual-marca.md`, `docs/brand/README.md`, `docs/brand/trino-tokens.css`, `docs/catalog/README.md`, `README.md`, `docs/README.md`, `AGENTS.md`, `docs/audits/g0-coordination-2026-11-27.md`.
- **Historial verificado:** `git show b5c8800:docs/reports/2026-09-12-trino-producto-marketing-estilo.md` (doc viejo) y `git log --diff-filter=D` → borrado en `045935c` (`chore: align brand docs and tokens, unblock test gates`).
- **Base:** `HEAD = 36d5024` (`origin/main` al 2026-11-27), verso worktree limpio `E:/Hermes/TRINO-worktrees/security-upgrade`, rama local `docs/trino-producto-manual-marca-2026-11-27`. No se tocó el checkout canónico `E:/Hermes/projects/TRINO`, que tiene trabajo sin commitear.
- **Generado por:** 00-telegram-gateway, corrida 2026-11-27, bajo la arquitectura G0 Direccion.

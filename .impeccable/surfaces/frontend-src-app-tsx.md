---
version: 1
slug: "frontend-src-app-tsx"
primary_target: "frontend/src/App.tsx"
related_targets: ["frontend/src/components/ItemList.tsx"]
---

## Scope
Página principal de La Navaja (frontend/src/App.tsx y componentes). Mode: Operate. El cliente, desde el celular, elige un servicio sabiendo precio y duración; el barbero agrega o quita servicios; Lua recomienda.

## Constraints
- Dirección fijada por el usuario: "oscuro premium" (negro carbón #1F1F1F + detalles dorados).
- No existe todavía el flujo real de reserva: ningún botón debe fingir que reserva.
- Sin datos inventados (año de fundación, reseñas, dirección).

## Direction contract
THESIS: La duración es tan visible como el precio. Rechaza la grilla de tarjetas iguales con hero de landing; es una carta de servicios que se escanea en segundos.
OWN-WORLD: Fondo carbón #161616, superficie #1F1F1F, dorado #C9A227 solo para lo que importa (precio, selección, foco, la barra de tiempo). Display Gloock (brillo de letra dorada en vitrina), UI Manrope, numerales tabulares.
STORY: El cliente entiende qué ofrece la barbería, compara servicios por tiempo y precio, filtra por categoría y le pregunta a Lua.
FIRST VIEWPORT: Barra superior con marca y enlace al asistente; título corto con el eslogan; filtros por categoría; la lista de servicios empieza dentro del primer viewport en móvil (390px).
FORM: Carta de servicios en filas con regla de agenda. Signature move: cada fila dibuja su duración como un bloque dorado sobre una regla de 60 minutos (la agenda). Posición 1 en la lista. seed: none (direction pinned by user)
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

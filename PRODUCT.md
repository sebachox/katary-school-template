# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Clientes** de la barbería, sobre todo desde el celular, que quieren elegir un servicio y reservar un turno sin llamar.
- **Barberos**, que consultan y gestionan su agenda del día.

## Product Purpose
Plataforma de gestión de citas de la barbería La Navaja: muestra los servicios disponibles y permite reservar un turno. Éxito = el cliente sabe qué servicio quiere, cuánto cuesta y cuánto dura, y llega a reservar en pocos pasos.

## Positioning
Reserva rápida y transparente: cada servicio muestra de forma explícita su precio y su duración en minutos (`durationMinutes`), así el cliente decide y reserva sin llamar ni preguntar.

## Operating Context
- Uso principal desde el celular (pantalla pequeña primero).
- Agenda organizada por la duración de cada servicio.
- Proyecto de práctica de la clase Katary School: backend .NET 9 Minimal API (`/api/items`, `/api/agent`) y frontend React + Vite + TypeScript.

## Capabilities and Constraints
- Servicios con nombre, descripción, categoría (Corte, Barba, Combo, Tratamiento), precio en COP y `durationMinutes`.
- Se pueden listar, agregar y eliminar servicios.
- Chat con un asistente (Lua) que recomienda servicios según estilo, tiempo y presupuesto.
- **Pendiente / no existe aún:** el flujo real de reserva de citas (elegir fecha, hora y barbero) y la vista de agenda para barberos.

## Brand Commitments
- Nombre: La Navaja.
- Eslogan: "Cortes clásicos, estilo moderno."
- Color principal: `#1F1F1F` (negro carbón).

## Evidence on Hand
- Proyecto de práctica: La Navaja es ficticia.
- No hay fotos, dirección, horarios, barberos reales, reseñas ni testimonios. No se deben inventar.
- Los 5 servicios de ejemplo están en `backend/Data/ItemStore.cs`.

## Product Principles
1. Precio y duración siempre visibles: nunca esconder lo que el cliente necesita para decidir.
2. Pocos pasos hasta reservar.
3. El celular es la pantalla principal.
4. Honestidad: sin datos ni pruebas sociales inventadas.

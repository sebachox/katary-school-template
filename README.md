# La Navaja · Gestión de citas para barbería

> *Cortes clásicos, estilo moderno.*

Plataforma para la barbería **La Navaja**: los clientes consultan los servicios sabiendo **cuánto cuestan y cuánto duran**, y **Lua**, la asistente con IA, les recomienda el servicio ideal según su estilo, su tiempo y su presupuesto. Los barberos pueden agregar o quitar servicios desde un panel.

Proyecto de práctica de **Katary School** (API .NET 9 + React), construido dirigiendo a un asistente de código. La Navaja es una barbería ficticia.

![Vista de escritorio](.impeccable/review/desktop.png)

<p align="center"><img src=".impeccable/review/mobile.png" alt="Vista en celular" width="300"></p>

## Qué implementamos

### Backend (.NET 9 Minimal API)
- **Modelo de servicio** (`backend/Models/Item.cs`): nombre, descripción, categoría, precio y el dato extra **`DurationMinutes`** (duración en minutos, para organizar la agenda).
- **Catálogo de ejemplo** (`backend/Data/ItemStore.cs`) con 5 servicios:

  | Servicio | Categoría | Precio (COP) | Duración |
  |---|---|---|---|
  | Corte clásico | Corte | 25.000 | 30 min |
  | Fade moderno | Corte | 30.000 | 45 min |
  | Perfilado de barba | Barba | 18.000 | 20 min |
  | Combo corte + barba | Combo | 40.000 | 60 min |
  | Tratamiento capilar | Tratamiento | 35.000 | 40 min |

- **Endpoints:** `GET/POST/DELETE /api/items` para los servicios y `POST /api/agent` para el chat con Lua.

### Frontend (React + Vite + TypeScript)
Estilo **oscuro premium**: fondo negro carbón (`#1F1F1F`), detalles dorados, títulos en *Gloock* y texto en *Manrope*. Pensado primero para el celular.
- **Carta de servicios** con categoría, precio y duración visibles en cada fila.
- **Barra de agenda:** cada servicio dibuja su duración como un bloque dorado sobre una regla de 60 minutos, para comparar de un vistazo cuánto tiempo ocupa.
- **Filtros por categoría** (Corte, Barba, Combo, Tratamiento).
- **Panel del barbero** desplegable para agregar servicios (con validación y mensajes de error).
- **Estados de carga, vacío y error**, iconos SVG propios, foco visible para teclado y respeto por "reducir movimiento".

## Lua, la asistente de La Navaja

Lua es un chat dentro de la página que funciona con **Google Gemini** (`gemini-3.5-flash-lite`).

**Qué hace:**
- Recomienda servicios según el estilo, el tiempo disponible y el presupuesto del cliente.
- Siempre menciona el precio y la duración del servicio que recomienda.
- Responde en español, con amabilidad y en máximo 3 frases.
- **Nunca inventa** servicios, precios, duraciones, barberos ni horarios: si algo no está en el catálogo, lo dice.

**Cómo funciona** (`POST /api/agent` → `backend/Agent/AgentService.cs`):
1. Toma la personalidad de Lua (`Agent:SystemPrompt` en `backend/appsettings.json`).
2. Le agrega el **catálogo real** de servicios en JSON, así responde solo con datos verdaderos (*grounding*).
3. Envía la conversación a Gemini por su endpoint compatible con OpenAI y devuelve la respuesta al chat.

Ejemplo de pregunta: *"Tengo 30 minutos y $30.000, ¿qué me recomiendas?"*

## Cómo correrlo

Requisitos: Git, Node.js 20+, .NET SDK 9.

```bash
# Terminal 1: API → http://localhost:5080
cd backend
dotnet run

# Terminal 2: Frontend → http://localhost:5173
cd frontend
npm install
npm run dev
```

### Activar a Lua (API key de Gemini)
1. Crea tu key gratis en https://aistudio.google.com/apikey
2. Guárdala con user-secrets, **dentro de `backend/`**:
   ```bash
   dotnet user-secrets set "Agent:ApiKey" "TU_KEY"
   ```
3. Reinicia la API.

**Nunca** pongas la key en `appsettings.json` ni la subas al repositorio.

**Errores comunes:**
- `404 ... model is no longer available`: el modelo fue retirado; cambia `Agent:Model` en `appsettings.json`.
- `503 ... high demand`: Gemini está saturado en ese momento; espera un minuto y vuelve a intentar.

## Estructura

```
IDEA.md      La idea del proyecto (contexto para el asistente de código)
PRODUCT.md   Usuarios, propósito y principios del producto
AGENTS.md    Reglas para el asistente de código (CLAUDE.md lo importa)
backend/     Minimal API en C#
frontend/    React + TypeScript
.claude/     Skills del asistente (impeccable, frontend-design, api-design-principles, find-skills)
.impeccable/ Contrato de diseño y capturas de la interfaz
```

## Próximos pasos
- **Reserva real de citas:** elegir fecha, hora y barbero (hoy la página muestra y gestiona servicios, pero todavía no reserva).
- **Agenda para barberos** organizada por la duración de cada servicio.
- Guardar los datos en una base de datos (hoy viven en memoria y se reinician con la API).
- Reintento automático cuando Gemini responde 503.

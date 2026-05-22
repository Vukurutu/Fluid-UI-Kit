# Fluid Design System

> **Source of truth** for the Fluid iPaaS console — extracted from Figma Style Guide (file: "Fluid - Painel.fig"), the `fluid-web-panel` React/TypeScript codebase, and the DESIGN.md reference document.
> Last revised: 2026-04-20.

---

## What is Fluid?

**Fluid** is a B2B iPaaS (Integration Platform as a Service) platform operating at `console.fluidapi.io`. It is an operational control panel for technical teams orchestrating data integrations in production. Think of it as a **technical control room**: dense data, system states always visible, actions always accessible.

The product is a single primary surface — a **React web console** — with these core modules:

| Module | Description |
|---|---|
| **Flows / Projetos** | Visual flow builder (canvas) + list management |
| **Flowkits** | Reusable integration packages |
| **Connections / Conectores** | External system connectors (APIs, DBs, SaaS) |
| **Executions / Ativações** | Live and historical execution monitoring |
| **Members / Usuários** | User & permission management |
| **Groups / Grupos** | RBAC group management |
| **Settings / Configurações** | Workspace and canvas settings |
| **Super Admin** | Multi-workspace super-admin panel |

---

## Sources

| Resource | Location / Note |
|---|---|
| Figma file | "Fluid - Painel.fig" (mounted as VFS) — focus pages: `/Drafts-2`, `/Style-Guide`, `/Componentes` |
| Design doc | `uploads/DESIGN.md` — exhaustive reference for all tokens, components, patterns |
| Codebase | `fluid-web-panel` React/TypeScript repo (Stack: React 18 + Vite + TailwindCSS v3.4 + styled-components v5 + twin.macro) |

---

## CONTENT FUNDAMENTALS

### Language & Tone
- **Primary language:** Brazilian Portuguese (PT-BR) — all UI labels, toasts, empty states, error messages
- **Tone:** Professional, technical, direct. Confiável mas acessível — never cold or overly formal, never casual or playful
- **Voice:** Operational and efficient — like a senior engineer talking to peers. No filler. No marketing fluff.
- **Person:** Second person ("você") implied but often omitted — labels use imperatives: "Buscar", "Filtrar", "Novo Fluxo", "Salvar"
- **Casing:** Sentence case for labels, titles, and messages. Title case avoided. ALL CAPS never used
- **Emoji:** Not used in the product UI. Never in labels, toasts, or tables
- **Numbers/IDs:** Always rendered in Roboto Mono — UUIDs, execution IDs, timestamps, JSON keys
- **Dates:** Brazilian format — `DD/MM/YYYY HH:mm`

### Copywriting Examples (from Figma)
- Page titles: "Fluxos", "Flowkits", "Grupos", "Usuários", "Conexões"
- CTA buttons: "Novo Fluxo", "Novo Flowkit", "Adicionar membro", "Criar grupo"
- Cancel: "Cancelar" (never red)
- Destructive confirm: "Excluir", "Desativar", "Remover"
- Status labels: "Ativo", "Inativo", "Rascunho", "Publicado", "Processando", "Falha", "Sucesso"
- Empty states: "Nenhum resultado encontrado", "Nenhum fluxo criado ainda"
- Search placeholders: "Buscar por nome", "Filtrar por status"
- Toast success: "Fluxo criado com sucesso"
- Toast error: "Erro ao salvar as alterações"

---

## VISUAL FOUNDATIONS

### Two Visual Anchors
The entire UI is built on two opposing poles:
1. **Dark teal-steel sidebar** (`#114B6B`) — institutional presence, navigation anchor, always 220px fixed
2. **White/near-white content area** (`#FFFFFF` / `#F9FAFB`) — data breathes here, dense tables and cards

### Color System
- **Primary `#114B6B`** — only action color: buttons, links, active nav, focus rings, sidebar bg
- **Secondary `#E26C09`** — orange; appears in ≤10% of visible surface; exclusively for creation CTAs ("Novo Fluxo")
- **Gray scale** = Tailwind Gray (50→900), exact values documented in `colors_and_type.css`
- **Status colors** are inviolable: green `#059669` = success, red `#DC2626` = error, orange `#F97316` = warning/processing
- No decorative gradients. No hero images. No large color blocks.
- See: `colors_and_type.css` for all tokens

### Typography
- **Inter** for all UI (Google Fonts, 9 weights — 400/500/600/700 in active use)
- **Roboto Mono** for all technical content: IDs, JSON, URLs, timestamps, code
- **Base size: 14px** — dense data tool; never inflate to 16px for regular UI
- Weights: Regular (400), Medium (500), SemiBold (600), Bold (700) — no 300 or below
- See: `colors_and_type.css` for the full type scale

### Spacing & Layout
- Base unit: 4px — scale: 4, 8, 12, 16, 24, 32px
- Page padding: 24px
- Card padding: 16px
- Sidebar: 220px fixed width
- Top bar: 48px height, sticky
- Page bg: `#F9FAFB` (gray-50)

### Border Radius
- **`6px` (rounded-md)** is the dominant radius — buttons, inputs, cards, dropdowns, nav items
- `8px` for modals, canvas nodes, drawers
- `9999px` for badges, pills, avatars, toggles
- Never use very large radii (>12px) except toasts (16px)

### Shadows / Elevation
- No shadows on sidebar or flat table elements
- `shadow-low` (cards, inputs): `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`
- `shadow-mid` (drawers, tooltips): `0 4px 8px 3px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2)`
- `shadow-high` (modals): `0 25px 50px -12px rgba(0,0,0,0.25)`

### Cards
- White bg, `1px solid #E5E7EB`, `border-radius: 6px`, `shadow-low`, `padding: 16px`

### Tables
- Container: white bg, border `#E5E7EB`, `border-radius: 6px`, overflow hidden
- Header: bg `#F3F4F6`, 12px semibold `#4B5563`
- Row: 14px regular, border-bottom `#F3F4F6`, hover bg `#F9FAFB`

### Backgrounds / Textures
- No images, no patterns, no gradients in the main UI
- Canvas (flow editor): `#F3F4F6` with `radial-gradient(circle, #D1D5DB 1px, transparent 1px)` dot grid at 20px
- Dark surfaces (`#181A20`) only in code/JSON viewers

### Animations
- Micro-interactions (hover, focus): `0.1–0.15s ease`
- Enter/exit transitions: `0.2–0.5s ease-in-out`
- Skeleton: `animate-pulse` — `bg-gray-300`, 2s cubic-bezier
- Spinner: `animate-spin` — `CircleNotch` or `SpinnerGap` (Phosphor Icons)
- No bounce, no spring, no decorative motion

### Hover & Press States
- **Buttons:** hover = lighter shade (`#1D83B9`), pressed = darker (`#0E4260`)
- **Nav items:** hover = `rgba(255,255,255,0.1)` bg, active = `rgba(255,255,255,0.18)` bg
- **Table rows:** hover = `#F9FAFB`
- **Links/text buttons:** hover = `rgba(17,75,107,0.08)` bg tint
- No scale/shrink transforms on press

### Borders
- Default input border: `#D1D5DB` (gray-300)
- Card/container border: `#E5E7EB` (gray-200)
- Focus: `#114B6B` border + `box-shadow: 0 0 0 3px rgba(17,75,107,0.15)`
- Error: `#DC2626` border

### Transparency & Blur
- No backdrop-filter blur effects in the main UI
- Overlay for modals: `rgba(0,0,0,0.4)`
- Sidebar workspace switcher: `rgba(0,0,0,0.15)` bg
- Nav hover: `rgba(255,255,255,0.1)` — only on the dark sidebar surface

### Imagery
- No decorative imagery, no illustrations
- Integration connector icons are PNG/SVG logos of external services (Bling, Omie, AWS, etc.)
- User avatars: initials on gray-100 circle (`#F1F5F9` bg, `#334155` text)

---

## ICONOGRAPHY

**Library:** `@phosphor-icons/react` v2.1.5 — **only** icon library used. Never Heroicons, Lucide, or others.

**Usage:**
- Icons always use `currentColor` — never set color directly on icon, set it on the parent element
- Weight: `regular` by default; `bold` for emphasis
- Sizes: 16px (buttons, nav), 20px (topbar, card headers), 24px (canvas nodes), 28–32px (empty states)

**Loading icons:** `CircleNotch` or `SpinnerGap` with `className="animate-spin"`

**Key icons used in navigation:**
- Dashboard: `ChartPieSlice`
- Flows: `ArrowsLeftRight` or `FlowArrow`
- Settings: `Gear` or `GearFine`
- Users: `Users`
- Bell/Alarm: `Alarm`
- Search: `MagnifyingGlass`
- Filter: `FunnelSimple`
- Add: `PlusCircle`
- Delete: `Trash`
- Caret: `CaretDown` / `CaretUp`
- Chevron: `ChevronRight`

**Connector icons:** External PNG/SVG brand logos stored in the codebase (not Phosphor). These are the "Others" palette items — used only for integration connectors, never for internal UI chrome.

**Assets available in this design system:**
- `assets/logo-icon.svg` — Fluid icon mark (blue circle variant)
- `assets/logo-icon-white.svg` — Fluid icon mark (white variant)
- `assets/logo-wordmark.svg` — Fluid wordmark vectors
- `assets/logo-mini.svg` — Mini logo for compact use

---

## Files Index

| File | Description |
|---|---|
| `README.md` | This file — full design system documentation |
| `colors_and_type.css` | All CSS custom properties: colors, typography, spacing, shadow, radius tokens |
| `assets/` | Logo files and brand assets |
| `preview/` | Design System tab cards (colors, type, components, spacing) |
| `ui_kits/console/` | Hi-fi UI kit for the Fluid console app |
| `ui_kits/console/index.html` | Interactive console prototype |
| `SKILL.md` | Agent skill definition for Claude Code |

---

## Quick Reference

```
Fluid — iPaaS B2B — React 18 + TypeScript + Vite + TailwindCSS v3
Primary: #114B6B (teal-steel)  |  Secondary/CTA: #E26C09 (orange)
Font: Inter (400/500/600/700)  |  Code: Roboto Mono
Base font size: 14px           |  Dominant radius: 6px (rounded-md)
Gray: Tailwind gray-50→900     |  Status: ✓#059669 ✗#DC2626 ⚠#F97316
Sidebar: #114B6B bg, 220px     |  Top bar: 48px, white, sticky
Button/Input height: 38px      |  Icons: Phosphor @phosphor-icons/react
Toast: react-hot-toast, 418px w, 16px radius, top-center
Skeleton: animate-pulse bg-gray-300  |  Spinner: animate-spin CircleNotch
```

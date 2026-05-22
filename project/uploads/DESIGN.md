# Fluid — DESIGN.md

> Fonte de verdade extraída do Figma (Style Guide `63:2387`), HTML de produção (`console.fluidapi.io`), código-fonte React/Tailwind do repositório `fluid-web-panel` e documentação oficial. Última revisão: 2026-04-02.

---

## 0. Stack Técnico

| Camada          | Tecnologia                                                               |
|-----------------|--------------------------------------------------------------------------|
| Framework       | React 18 + TypeScript                                                    |
| Build           | Vite                                                                     |
| Estilização     | TailwindCSS v3.4 + styled-components v5 + twin.macro                     |
| Ícones          | `@phosphor-icons/react` v2.1.5                                           |
| Formulários     | React Hook Form                                                          |
| Estado global   | Zustand + React Query                                                    |
| Roteamento      | React Router DOM v6                                                      |
| Permissões      | `@casl/ability` (RBAC)                                                   |
| Notificações    | `react-hot-toast` v2.6                                                   |
| Gráficos        | Recharts                                                                 |
| Markdown editor | `@uiw/react-md-editor`                                                   |

**Tailwind config relevante:**
- `darkMode: 'media'` — dark mode via preferência do sistema (sem classe `.dark`)
- `borderRadius.DEFAULT: '6px'` — border-radius padrão de todos os elementos
- `fontSize.xxs: '0.625rem'` — tamanho extra-small (10px) além da escala padrão
- Plugin `not-disabled` — variante `not-disabled:hover:...` para estados hover condicionais
- Plugins: `@tailwindcss/forms`, `@tailwindcss/typography`

---

## 1. Visual Theme & Atmosphere

Fluid é uma plataforma iPaaS B2B de nível operacional — um painel de controle para equipes técnicas que orquestram integrações de dados em produção. O design reflete isso: denso em informação, direto ao ponto, sem ornamentos. A atmosfera é de **sala de controle técnica** — dados sempre visíveis, estados de sistema sempre legíveis, ações sempre acessíveis.

O sistema usa dois centros de gravidade visuais: um **sidebar escuro em teal-steel** (`#155D84` em fundo dark) que ancora a navegação com presença institucional, e um **conteúdo principal em branco/cinza muito claro** onde os dados respiram. O acento de CTA é **laranja** (`#E26C09`) — aparece em ações secundárias de destaque. O primary azul-teal é a cor de ação principal: botões, links, estados ativos.

A identidade da marca é construída sobre dois pilares cromáticos: **teal-steel azul** (confiança, tecnologia, profundidade) + **laranja** (energia, ação, urgência). O logo "fluid." usa exatamente essa combinação: tipografia em primary teal + ponto laranja.

Não há gradientes decorativos, imagens hero ou grandes blocos de cor. A riqueza visual vem de tabelas limpas, badges de status coloridos semanticamente, gráficos de linha minimalistas (Recharts) e espaçamento bem calibrado.

**Tom:** Profissional, técnico, confiável. Em português, acessível para times de operações e integradores sem background de dev. Nunca frio — mas nunca ornamental.

---

## 2. Paleta de Cores & Papéis Semânticos

### Cores Principais (fonte: Figma Style Guide)

| Nome        | Hex       | HSL aprox.        | Papel                                                    |
|-------------|-----------|-------------------|----------------------------------------------------------|
| **Primary** | `#155D84` | 201° 72% 30%      | Cor de marca. Botões primários, links, sidebar, headings |
| **Secondary**| `#E26C09`| 26° 93% 46%       | Accent/CTA laranja. Botões de destaque, tags, badges     |

### Primary — Tints & Shades (para uso em superfícies e interações)

| Variante          | Hex       | Uso                                            |
|-------------------|-----------|------------------------------------------------|
| Primary Dark      | `#0E4260` | Pressed, sidebar ativo, hover profundo         |
| Primary (base)    | `#155D84` | Botão primário, links, ícones ativos           |
| Primary Light     | `#1D83B9` | Hover do sidebar, link hover (`--secondary`)   |
| Primary Tint 20%  | `#cce3ef` | Surface de fundo sutil (input focus bg)        |
| Primary Tint 10%  | `#e6f1f7` | Hover de row, chip background                  |

### Secondary (Orange) — Tints & Shades

| Variante          | Hex       | Uso                                            |
|-------------------|-----------|------------------------------------------------|
| Secondary Dark    | `#b85507` | Pressed do botão secundário                    |
| Secondary (base)  | `#E26C09` | Botão CTA laranja, badges de ação              |
| Secondary Light   | `#f5a05c` | Hover estado                                   |
| Secondary Tint    | `#fdecd8` | Surface de fundo laranja sutil                 |

### Alert & Status (fonte: Figma — valores exatos)

| Nome      | Hex       | Papel                                               |
|-----------|-----------|-----------------------------------------------------|
| Success   | `#059669` | Execução bem-sucedida, badge verde, ícone check     |
| Warning   | `#F97316` | Aviso, divergência, estado processando              |
| Error     | `#DC2626` | Falha de execução, borda de input com erro          |
| Disabled  | `#E9E9E9` | Estado desabilitado (bg); texto: gray-400           |

### Greyscale (fonte: Figma — valores exatos, idênticos ao Tailwind Gray)

| Step | Hex       | Uso principal                                   |
|------|-----------|-------------------------------------------------|
| 900  | `#111827` | Headings principais, near-black text            |
| 800  | `#1F2937` | Texto de corpo escuro                           |
| 700  | `#374151` | Labels, texto secundário forte                  |
| 600  | `#4B5563` | Labels e captions                               |
| 500  | `#6B7280` | Texto secundário, ícone inativo                 |
| 400  | `#9CA3AF` | Placeholder text                                |
| 300  | `#D1D5DB` | Borda de tabela, divisor                        |
| 200  | `#E5E7EB` | Borda de card, input border padrão              |
| 100  | `#F3F4F6` | Table header background, superfície dim         |
| 50   | `#F9FAFB` | Page background                                 |

### Dark Colors (canvas / dark mode surfaces)

| Nome   | Hex       | Uso                            |
|--------|-----------|--------------------------------|
| Dark 1 | `#181A20` | Canvas background, dark modals |
| Dark 2 | `#1F222A` | Dark surface dim               |
| Dark 3 | `#35383F` | Dark card, dark sidebar hover  |

### Tokens Semânticos CSS (produção)

```css
/* Light mode */
--text-default:           hsl(230 20% 6%);          /* gray-950 near-black */
--text-dim:               hsl(230 20% 6% / .6);
--text-placeholder:       hsl(230 20% 6% / .4);
--text-primary:           #155D84;                  /* brand primary */
--text-error:             #DC2626;
--text-warning:           #F97316;
--text-success:           #059669;
--text-on-element:        rgba(255,255,255,0.95);    /* texto sobre bg colorido */

--bg-surface-default:     #FFFFFF;
--bg-surface-dim:         #F3F4F6;                  /* gray-100 */
--bg-surface-primary:     rgba(21,93,132,0.08);     /* primary tint */
--bg-surface-error:       rgba(220,38,38,0.08);
--bg-surface-warning:     rgba(249,115,22,0.1);
--bg-surface-success:     rgba(5,150,105,0.1);

--bg-element-primary:         #155D84;
--bg-element-primary-hover:   #1D83B9;
--bg-element-primary-pressed: #0E4260;

--border-default:  rgba(31,41,55,0.2);              /* gray-800/20 */
--border-dim:      rgba(31,41,55,0.15);
--border-emphasis: rgba(31,41,55,0.4);
--border-error:    #DC2626;
--border-focus:    rgba(21,93,132,0.75);            /* primary/75 */
```

### Regras de Cor

- **Primary (`#155D84`) é a única cor de ação principal.** Use em botões primários, links e estados ativos. Nunca como fundo decorativo.
- **Secondary (`#E26C09`) é o acento laranja.** Use em CTAs de destaque visual, botões secundários importantes, tags de status especial. Não use em mais de 10% da interface visível.
- O sidebar sempre usa `#155D84` como fundo base — nunca substitua por outra cor.
- Status semânticos são invioláveis: verde = sucesso, vermelho = falha, laranja = aviso/processando.
- Nunca use preto puro `#000` — use `#111827` (gray-900) como máximo.
- A paleta "Others" (red, pink, purple, etc.) é um conjunto de utilidade para conectores e ícones de integrações externas — **não use para UI interna da plataforma**.

---

## 3. Tipografia

### Família Principal

**Inter** — FREE GOOGLE FONT — 9 pesos disponíveis.
Stack: `Inter, ui-sans-serif, system-ui, -apple-system, sans-serif`

**Roboto Mono** — para código, JSON, payloads, UUIDs.
Stack: `'Roboto Mono', monospace`

### Escala de Headings (Marketing / Display — fonte: Figma)

Usados em páginas de onboarding, landing, documentação e modais introdutórios.

| Nível | Peso     | Size / Line-height | Uso                              |
|-------|----------|--------------------|----------------------------------|
| H1    | Bold     | 60px / 72px        | Hero principal de página         |
| H2    | Bold     | 48px / 58px        | Seção de destaque                |
| H3    | Bold     | 40px / 48px        | Sub-seção de marketing           |
| H4    | Bold     | 30px / 38px        | Título de card de destaque       |
| H5    | SemiBold | 28px / 40px        | Heading de módulo                |
| H6    | SemiBold | 24px / 32px        | Heading de sub-módulo            |

### Escala de Corpo (UI do Painel — fonte: Figma + HTML de produção)

| Token                     | Size | Pesos disponíveis              | Uso no painel                       |
|---------------------------|------|--------------------------------|-------------------------------------|
| `body/xlarge/[peso]`      | 18px | Bold, SemiBold, Medium, Regular | Headings de seção dentro do painel  |
| `body/large/[peso]`       | 16px | Bold, SemiBold, Medium, Regular | Títulos de card, rótulos de grupo   |
| **`body/medium/[peso]`**  | **14px** | **Bold, SemiBold, Medium, Regular** | **Padrão da UI — cells, labels, buttons** |
| `body/small/[peso]`       | 12px | Bold, SemiBold, Medium, Regular | Captions, badges, tags, meta        |
| `body/xsmall/[peso]`      | 10px | Medium, Regular                | Tooltips, timestamps compactos      |

**Nota de densidade:** A UI é dominantemente `body/medium` (14px). Isso é intencional — a plataforma é densa em dados. Não "melhore legibilidade" aumentando para 16px em elementos que já usam 14px.

### Hierarquia de Pesos em Contexto de UI

| Peso         | Valor | Uso                                                  |
|--------------|-------|------------------------------------------------------|
| Bold         | 700   | Títulos de página, valores de métrica, CTAs          |
| SemiBold     | 600   | Headings de seção, nomes de entidade, tabela header  |
| Medium       | 500   | Labels, itens de nav, botões                         |
| Regular      | 400   | Corpo de texto, células de tabela, descrições        |

Pesos 300 (Light) e 100/200 (Thin/ExtraLight) **não são usados** na UI do painel.

### Tipografia de Código

```css
font-family: 'Roboto Mono', monospace;
font-size: 12px;
font-weight: 400;
line-height: 1.6;
color: #374151;  /* gray-700 */
```

Usada em: visualizador de JSON/payload, campo de URL, IDs de execução, blocos de código no canvas.

---

## 4. Componentes

### Botões

**Primary (Ação principal):**
```css
background: #155D84;
color: white;
padding: 8px 16px;
border-radius: 6px;          /* rounded-md */
font: 500 14px/1 Inter;
border: none;
```
- Hover: `#1D83B9`
- Pressed: `#0E4260`
- Focus: `outline: none; box-shadow: 0 0 0 3px rgba(21,93,132,0.4)`
- Disabled: `opacity: 0.5; cursor: not-allowed`

**Secondary CTA (Destaque laranja):**
```css
background: #E26C09;
color: white;
padding: 8px 16px;
border-radius: 6px;
font: 500 14px/1 Inter;
```
- Hover: `#b85507`
- Usado para: "Novo Fluxo", "Nova Execução", "Novo Flowkit" — ações de criação primária

**Outline / Ghost:**
```css
background: transparent;
border: 1px solid #E5E7EB;   /* gray-200 */
color: #1F2937;              /* gray-800 */
padding: 8px 16px;
border-radius: 6px;
font: 500 14px/1 Inter;
```
- Hover: `background: #F9FAFB`

**Link / Texto:**
```css
background: transparent;
color: #155D84;
font: 500 14px Inter;
padding: 4px 8px;
```
- Hover: `background: rgba(21,93,132,0.08)`

**Danger:**
```css
background: #DC2626;
color: white;
```

**Success:**
```css
background: #059669;
color: white;
padding: 8px 16px;
border-radius: 6px;
font: 500 14px/1 Inter;
```
- Hover: `opacity: 0.9`

**Light / Outline padrão (equivale ao Ghost):**
```css
background: transparent;
border: 1px solid #374151;   /* slate-700 */
color: #374151;
padding: 8px 16px;
border-radius: 6px;
font: 500 14px/1 Inter;
```
- Hover: `background: #F1F5F9`  /* slate-100 */

#### Estado Loading do Botão

Quando `loading={true}`, o botão exibe um spinner animado e mantém suas dimensões:

```css
/* Spinner dentro do botão */
/* Ícone: Phosphor CircleNotch, size 16px */
animation: spin 1s linear infinite;   /* animate-spin */
opacity: 0.9;
cursor: not-allowed;
```

- O texto do botão pode ser substituído por "Carregando..." ou suprimido durante o loading
- O botão permanece desabilitado durante o loading (`pointer-events: none`)
- Dimensões não mudam — o spinner ocupa o espaço do ícone ou fica à esquerda do label

#### Dimensões e Props do Botão (implementação real)

| Prop         | Valores                                          |
|--------------|--------------------------------------------------|
| `variant`    | `primary` \| `light` \| `danger` \| `success` \| `ghost` |
| `outlined`   | `boolean` — versão outline da variante           |
| `loading`    | `boolean` — exibe spinner, bloqueia interação    |
| `disabled`   | `boolean` — opacity 0.9, cursor not-allowed      |
| `icon`       | Componente Phosphor Icon (renderizado à esquerda) |
| `iconSize`   | `number` — padrão 16px                           |
| `tooltip`    | `string` — tooltip ao hover                      |

**Altura real (código):** `h-[38px]` — ligeiramente maior que os 36px do Figma.

### Badges de Status de Execução

| Status       | Background                    | Texto       | Uso                              |
|--------------|-------------------------------|-------------|----------------------------------|
| Sucesso ✓    | `rgba(5,150,105,0.1)`         | `#059669`   | Execução concluída com sucesso   |
| Falha ✗      | `rgba(220,38,38,0.08)`        | `#DC2626`   | Execução com erro                |
| Processando  | `rgba(249,115,22,0.1)`        | `#F97316`   | Em andamento                     |
| Rascunho     | `rgba(107,114,128,0.1)`       | `#6B7280`   | Fluxo não publicado              |
| Publicado    | `rgba(5,150,105,0.1)`         | `#059669`   | Publicado e ativo                |
| Inativo      | `#F3F4F6`                     | `#9CA3AF`   | Desativado                       |

```css
/* Badge base */
display: inline-flex;
align-items: center;
gap: 4px;
padding: 2px 8px;
border-radius: 9999px;    /* rounded-full */
font: 500 12px Inter;
```

### Chip / Badge — Variantes Completas

O componente `Chip` (usado internamente como badge) suporta as seguintes variantes de cor além das de status de execução:

```css
/* Base */
display: inline-flex;
align-items: center;
padding: 2px 10px;       /* px-[10px] py-[2px] */
border-radius: 9999px;   /* rounded-full */
font: 600 12px Inter;    /* font-semibold text-xs */
```

| Variante      | Background                | Texto          | Uso                                      |
|---------------|---------------------------|----------------|------------------------------------------|
| `green`       | `#DCFCE7` (green-100)     | `#166534` (green-800) | Sucesso, ativo, publicado          |
| `red`         | `#FEF2F2` (red-50)        | `#DC2626` (red-600)   | Erro, falha                        |
| `blue`        | `#DBEAFE` (blue-100)      | `#1E40AF` (blue-800)  | Info, tipo de conector             |
| `dark-blue`   | `rgba(21,93,132,0.2)`     | `#155D84`             | Primary tint — versão suave        |
| `orange`      | `#FFEDD5` (orange-100)    | `#F97316` (orange-500)| Warning, processando               |
| `default`     | `#E5E7EB` (gray-200)      | `#4B5563` (gray-600)  | Neutro, rascunho                   |
| `gray`        | `#E5E7EB` (gray-200)      | `#6B7280` (gray-500)  | Inativo, desabilitado              |
| `light-blue`  | `#BFDBFE` (blue-200)      | `#3B82F6` (blue-500)  | Destaque sutil de info             |
| `primary`     | `#155D84`                 | `white`               | Chip com fundo primary sólido      |

**Chips de Status (mapeamento de tipo para variante de cor):**

| Status        | Variante     |
|---------------|--------------|
| `active`      | `green`      |
| `inactive`    | `gray`       |
| `success`     | `green`      |
| `published`   | `green`      |
| `error`       | `red`        |
| `warning`     | `orange`     |
| `disabled`    | `default`    |

### Inputs / Formulários

```css
/* Input base (implementação real — BaseInput) */
height: 38px;            /* py-[9px] + border */
padding: 0 16px;         /* px-4 */
border: 1px solid #D1D5DB;      /* gray-300 */
border-radius: 6px;
background: white;
font: 400 14px Inter;    /* text-sm text-gray-800 */
color: #1F2937;
transition: border-color 0.15s, box-shadow 0.15s;
```

```css
/* States */
:focus    { border-color: #155D84; box-shadow: 0 0 0 3px rgba(21,93,132,0.15); outline: none; }
:error    { border-color: #DC2626; color: #DC2626; }
:disabled { background: #F3F4F6; color: #9CA3AF; cursor: not-allowed; }
::placeholder { color: #9CA3AF; }   /* gray-400 */
```

```css
/* Label */
font: 500 12px Inter;
color: #4B5563;     /* gray-600 */
margin-bottom: 4px;
display: block;
```

**Recursos adicionais do BaseInput:**
- Suporte a ícone prefixo (esquerda) com separador vertical `border-r border-gray-300`
- Suporte a ícone/action sufixo (direita)
- Suporte a spinner de loading no lado direito
- Botão de limpar (clear) quando há valor digitado

### Select / Dropdown

```css
/* Trigger (campo fechado) */
/* Mesmo estilo do BaseInput: h-[38px], px-4, border gray-300, rounded-md */
/* Ícone: Phosphor CaretDown 16px — alterna para CaretUp quando aberto */
```

```css
/* Lista de opções (dropdown aberto) */
position: absolute;
width: 100%;
max-height: 200px;
overflow-y: auto;
background: white;
border: 1px solid #D1D5DB;
border-radius: 6px;
box-shadow: 0 1px 3px rgba(0,0,0,0.1);
z-index: 50;
/* Abre para baixo por padrão; inverte para cima se não há espaço no viewport */
```

```css
/* Opção */
padding: 8px 16px;
font: 400 14px Inter;
color: #111827;
cursor: pointer;
transition: filter 0.1s;

/* Opção hover */
filter: brightness(90%);

/* Opção selecionada */
/* Destaque via cor de fundo primary/10 */
background: rgba(21,93,132,0.08);
color: #155D84;
```

**Estados do Select:**

| Estado      | Visual                                                          |
|-------------|-----------------------------------------------------------------|
| Fechado     | Campo igual ao BaseInput com CaretDown no sufixo               |
| Aberto      | CaretUp + dropdown visível com lista de opções                 |
| Loading     | Spinner animado no lugar da lista enquanto carrega opções      |
| Disabled    | `background: #F3F4F6; cursor: not-allowed; opacity: 0.6`       |
| Com valor   | Texto da opção selecionada + CaretDown                         |

### Checkbox

```css
/* Input */
width: 16px;
height: 16px;
border-radius: 4px;        /* rounded-[4px] */
border: 1px solid #D1D5DB; /* gray-300 */
color: #155D84;            /* checked: fill primary */
cursor: pointer;
/* focus/ring: outline-none ring-0 (sem ring visual — usa border em vez disso) */

/* Disabled */
cursor: not-allowed;
background: #F3F4F6;       /* gray-100 */
```

```css
/* Label */
font: 400 14px Inter;      /* text-sm text-gray-900 */
color: #111827;
gap: 8px;                  /* gap-2 entre checkbox e label */
```

| Estado          | Visual                                          |
|-----------------|-------------------------------------------------|
| `unchecked`     | Borda gray-300, fundo branco                    |
| `checked`       | Fundo `#155D84` (primary), ícone check branco   |
| `indeterminate` | Fundo primary, traço horizontal branco          |
| `disabled`      | `background: #F3F4F6; cursor: not-allowed`      |

### Switch / Toggle

```css
/* Track (trilho) */
width: 36px;               /* w-9 */
height: 16px;              /* h-[16px] */
border-radius: 9999px;     /* rounded-full */
background: #E5E7EB;       /* off: gray-200 */
transition: background 0.15s;

/* Track — on */
background: #155D84;       /* primary */

/* Dot (bolinha) */
width: 20px;               /* h-5 w-5 */
height: 20px;
border-radius: 9999px;
border: 1px solid #E5E7EB;
background: white;
box-shadow: 0 1px 3px rgba(0,0,0,0.1);
transition: transform 0.15s;

/* Dot — off */
transform: translateX(-2px);

/* Dot — on */
transform: translateX(18px);
```

| Estado       | Track                    | Dot                  |
|--------------|--------------------------|----------------------|
| `off`        | `#E5E7EB` (gray-200)     | Posição esquerda     |
| `on`         | `#155D84` (primary)      | Posição direita      |
| `disabled`   | `opacity: 0.5; cursor: not-allowed` | —          |

O componente pode exibir chips de status "Ativo" / "Inativo" ao lado do toggle.

### Tooltip

```css
/* Container */
position: absolute;
z-index: 50;
padding: 6px 10px;
border-radius: 6px;
font: 400 12px Inter;
border: 1px solid;
box-shadow: 0 4px 8px rgba(0,0,0,0.1);
transition: opacity 0.3s;
/* Offset do trigger: 16px */
```

| Variante   | Background       | Texto         | Borda           | Uso                            |
|------------|------------------|---------------|-----------------|--------------------------------|
| `info`     | `white`          | `#111827`     | `#E5E7EB`       | Tooltip padrão — ajuda e info  |
| `success`  | `#059669`        | `white`       | `#059669`       | Confirmações, estados ok       |
| `danger`   | `#EF4444`        | `white`       | `#EF4444`       | Alertas, avisos críticos       |

**Posicionamento:** `top` \| `bottom` \| `left` \| `right` — com auto-flip se ultrapassar o viewport.

### Toast / Notificação

Implementado com `react-hot-toast`. Posicionado no topo central da tela.

```css
/* Container do toast */
border-radius: 16px;       /* rounded-2xl */
width: 418px;
padding: 16px;             /* p-4 */
background: white;
box-shadow: 0 4px 16px rgba(0,0,0,0.12);
transition: all 0.5s ease-in-out;
```

| Tipo      | Cor do ícone / indicador  | Uso                              |
|-----------|---------------------------|----------------------------------|
| `success` | `#10B981` (emerald-500)   | Operação concluída com sucesso   |
| `error`   | `#F87171` (red-400)       | Falha de operação                |
| `warning` | `#FBBF24` (yellow-400)    | Alerta / ação necessária         |

### Skeleton / Loading

Usado para estados de carregamento de conteúdo antes dos dados chegarem.

```css
/* Skeleton base */
background: #D1D5DB;       /* gray-300 */
border-radius: 4px;
animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite;  /* animate-pulse */
```

**Variantes de skeleton disponíveis:**

| Variante           | Dimensões                      | Uso                        |
|--------------------|--------------------------------|----------------------------|
| `SkeletonField`    | `h-4 w-16` + `h-4 w-60 mt-2`  | Label + valor de campo     |
| `SkeletonText`     | `h-4 w-full`                   | Linha de texto             |
| `SkeletonRowField` | Row completa de formulário     | Campo em formulário        |
| `SkeletonBreadcrumb` | Breadcrumb de navegação      | Topo de página             |
| `SkeletonFieldHeader` | Header de seção             | Títulos de seção           |

**Spinner (loading inline):**

```css
/* Phosphor CircleNotch ou SpinnerGap, size 16–20px */
animation: spin 1s linear infinite;   /* animate-spin */
color: currentColor;                  /* herda a cor do contexto */
```

### Cards

```css
background: white;
border: 1px solid #E5E7EB;     /* gray-200 */
border-radius: 6px;
box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1);
padding: 16px;
```

### Tabelas

```css
/* Container */
width: 100%;
border: 1px solid #E5E7EB;
border-radius: 6px;
overflow: hidden;
background: white;

/* Header */
background: #F3F4F6;
font: 600 12px Inter;
color: #4B5563;
padding: 10px 16px;
border-bottom: 1px solid #E5E7EB;
text-transform: none;

/* Row */
font: 400 14px Inter;
color: #111827;
padding: 12px 16px;
border-bottom: 1px solid #F3F4F6;
transition: background 0.1s;

/* Row hover */
background: #F9FAFB;

/* Sub-row (passo expandido) */
padding-left: 48px;
font: 400 13px Inter;
color: #4B5563;
background: #FAFAFA;
```

### Sidebar de Navegação

```css
/* Container */
width: 220px;
min-height: 100vh;
background: #155D84;       /* Primary */
position: fixed;
left: 0; top: 0;
display: flex;
flex-direction: column;
padding: 8px 0;
```

```css
/* Logo area */
padding: 12px 16px 8px;
font: 600 16px Inter;
color: white;
letter-spacing: -0.3px;

/* "fluid." wordmark: text #FFFFFF + orange dot via ::after content '.' color #E26C09 */
```

```css
/* Nav item */
display: flex;
align-items: center;
gap: 8px;
padding: 8px 12px;
margin: 2px 8px;
border-radius: 6px;
font: 400 14px Inter;
color: rgba(255,255,255,0.85);
cursor: pointer;
transition: background 0.15s;

/* Icon: 16px, color rgba(255,255,255,0.7) */
```

```css
/* Nav item — hover */
background: rgba(255,255,255,0.1);
color: white;

/* Nav item — active/selected */
background: rgba(255,255,255,0.18);
color: white;
font-weight: 500;
/* Icon: rgba(255,255,255,1) */
```

```css
/* Workspace switcher */
background: rgba(0,0,0,0.15);
border-radius: 6px;
padding: 6px 12px;
margin: 8px;
font: 500 13px Inter;
color: white;
display: flex;
align-items: center;
justify-content: space-between;
```

### Top Bar

```css
height: 48px;
background: white;
border-bottom: 1px solid #E5E7EB;
padding: 0 24px;
display: flex;
align-items: center;
gap: 12px;
position: sticky;
top: 0;
z-index: 10;
```

### Modais

```css
/* Overlay */
position: fixed; inset: 0;
background: rgba(0,0,0,0.4);
z-index: 50;

/* Panel */
background: white;
border-radius: 8px;
padding: 24px;
box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
max-width: 520px;
width: 90vw;
```

```css
/* Modal header */
font: 600 16px Inter;
color: #111827;
margin-bottom: 16px;
padding-bottom: 16px;
border-bottom: 1px solid #E5E7EB;
```

### Drawer (painel lateral de configuração)

```css
width: 360px;
height: 100vh;
background: white;
border-left: 1px solid #E5E7EB;
box-shadow: -4px 0 16px rgba(0,0,0,0.08);
position: fixed;
right: 0; top: 0;
overflow-y: auto;
padding: 16px;
```

### Tabs

```css
/* Tab bar */
display: flex;
border-bottom: 1px solid #E5E7EB;
margin-bottom: 16px;

/* Tab item */
padding: 10px 16px;
font: 400 14px Inter;
color: #6B7280;
border-bottom: 2px solid transparent;
margin-bottom: -1px;
cursor: pointer;
transition: color 0.15s, border-color 0.15s;

/* Tab item — active */
color: #111827;
font-weight: 500;
border-bottom-color: #155D84;

/* Tab item — hover */
color: #374151;
```

### Code Blocks / JSON Viewer

```css
background: #181A20;          /* Dark 1 */
color: #F9FAFB;               /* gray-50 */
font: 400 12px/1.6 'Roboto Mono', monospace;
padding: 16px;
border-radius: 6px;
overflow-x: auto;

/* Syntax tokens */
/* strings  */ color: #34D399;    /* green */
/* keys     */ color: #93C5FD;    /* blue */
/* numbers  */ color: #FCA5A5;    /* red-light */
/* booleans */ color: #F97316;    /* orange */
```

### Ícones

**Biblioteca:** `@phosphor-icons/react` v2.1.5

**Importação:**
```typescript
import { IconName } from '@phosphor-icons/react'
// Exemplo:
import { CircleNotch, CaretDown, Trash, FunnelSimple } from '@phosphor-icons/react'
```

**Tamanhos padrão:**

| Contexto                         | Tamanho |
|----------------------------------|---------|
| Sidebar nav (inline com texto)   | 16px    |
| Botões com ícone                 | 16px    |
| Top bar actions                  | 20px    |
| Card headers                     | 20px    |
| Nodes do canvas                  | 24px    |
| Empty state / ilustrações        | 28–32px |

**Cor:** sempre via `currentColor` — herda a cor do elemento pai via `className`.

**Ícones de loading:** `CircleNotch` ou `SpinnerGap` com `className="animate-spin"`.

**Pesos (weight):** usar `regular` como padrão; `bold` em contextos de ênfase.

### Animações & Transições

| Contexto                    | Classe Tailwind                         | Valor CSS                         |
|-----------------------------|-----------------------------------------|-----------------------------------|
| Hover de botão/input/nav    | `transition-colors duration-150`       | `color, background 0.15s ease`    |
| Hover genérico (tudo)       | `transition-all duration-300`          | `all 0.3s ease-in-out`            |
| Dropdown open/close (rápido)| `transition-all duration-75`           | `all 0.075s`                      |
| Dropdown open/close (suave) | `transition-all duration-500`          | `all 0.5s`                        |
| Tooltip fade                | `transition-opacity duration-300`      | `opacity 0.3s`                    |
| Toast slide                 | `transition-all duration-500 ease-in-out` | `all 0.5s ease-in-out`         |
| Skeleton pulse              | `animate-pulse`                        | `pulse 2s cubic-bezier(0.4,0,0.6,1) infinite` |
| Spinner                     | `animate-spin`                         | `spin 1s linear infinite`         |
| Toggle dot                  | `transition duration-150`              | `transform 0.15s`                 |

**Regra geral:** micro-interações (hover, focus) usam `0.1–0.15s`; elementos que entram/saem da tela usam `0.2–0.5s`.

### Canvas (Editor de Fluxos)

```css
/* Canvas background */
background: #F3F4F6;
background-image: radial-gradient(circle, #D1D5DB 1px, transparent 1px);
background-size: 20px 20px;

/* Node card (Passo) */
background: white;
border: 1px solid #E5E7EB;
border-radius: 8px;
min-width: 160px;
padding: 12px;
box-shadow: 0 1px 3px rgba(0,0,0,0.1);

/* Node selecionado */
border-color: #155D84;
box-shadow: 0 0 0 3px rgba(21,93,132,0.2);

/* Linha de conexão */
stroke: #155D84;
stroke-width: 2;
fill: none;
```

---

## 5. Layout & Espaçamento

### Shell da Aplicação

```
┌──────────────────────────────────────────────────┐
│  Sidebar (220px, fixed, full-height)             │
│  ┌────────────────────────────────────────────┐  │
│  │  Top Bar (48px, sticky)                    │  │
│  │  Page Content (fluid, scroll)              │  │
│  │    padding: 24px                           │  │
│  └────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

- Sidebar: `width: 220px` — fixo
- Conteúdo: `margin-left: 220px`
- Top bar: `height: 48px` — sticky
- Page padding: `24px`
- Background de página: `#F9FAFB` (gray-50)

### Spacing Scale (Tailwind / base 4px)

| Token    | px  | Uso                                            |
|----------|-----|------------------------------------------------|
| `space-1` | 4px | Ícone + label inline, gap dentro de chip      |
| `space-2` | 8px | Elementos dentro de componente                 |
| `space-3` | 12px | Gap entre nav items, padding de badge         |
| `space-4` | 16px | Padding de card, gap entre cards               |
| `space-6` | 24px | Padding de página, gap entre seções            |
| `space-8` | 32px | Separação entre grupos de seção                |

### Border Radius Scale

| Tailwind       | px      | Uso                                             |
|----------------|---------|-------------------------------------------------|
| `rounded-sm`   | 2px     | Tags inline, micro-elementos                    |
| `rounded`      | 4px     | Elementos pequenos, tooltips                    |
| `rounded-md`   | 6px     | **Padrão dominante** — botões, cards, inputs    |
| `rounded-lg`   | 8px     | Modais, nodes do canvas, drawers                |
| `rounded-xl`   | 12px    | Containers maiores                              |
| `rounded-full` | 9999px  | Badges de status, avatars, pills, workspace icon|

### Grid de Dashboard

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 16px;
```

### Page Templates

Templates de layout recorrentes nas páginas do painel.

#### Template: Lista com Header

Usado em: Flows, Connectors, Connections, API Keys, Users, Schedulers, Flowkits, etc.

```
┌─────────────────────────────────────────────┐
│  Page Header                                │
│  [Título da página bold 18-20px]   [+ CTA]  │
│  [Subtítulo / breadcrumb 14px gray-500]      │
├─────────────────────────────────────────────┤
│  Filtros / busca (opcional)                 │
├─────────────────────────────────────────────┤
│  Tabela (100% width)                        │
│  ┌──────┬──────────┬──────────┬──────────┐  │
│  │ Head │ Head     │ Head     │ Head     │  │
│  ├──────┼──────────┼──────────┼──────────┤  │
│  │ row  │ cell     │ badge    │ actions  │  │
│  └──────┴──────────┴──────────┴──────────┘  │
│  Paginação (direita)                        │
└─────────────────────────────────────────────┘
```

- CTA de criação: botão laranja `#E26C09` com ícone Phosphor PlusCircle
- Filtros: BaseInput com ícone FunnelSimple, Select para filtros de status

#### Template: Dashboard com Métricas

Usado em: Dashboard principal, Consume Dashboard, Finops Dashboard.

```
┌────────────────────────────────────────────────┐
│  Grid de métricas — 3 colunas                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │ Métrica  │  │ Métrica  │  │ Métrica  │      │
│  └──────────┘  └──────────┘  └──────────┘      │
├────────────────────────────────────────────────┤
│  Gráfico (Recharts) — largura total            │
├────────────────────────────────────────────────┤
│  Tabela de atividades recentes                 │
└────────────────────────────────────────────────┘
```

#### Template: Detalhes com Tabs

Usado em: Detalhes de execução, detalhes de fluxo, detalhes de conector.

```
┌─────────────────────────────────────────────┐
│  Header da entidade (nome + status badge)   │
├─────────────────────────────────────────────┤
│  [Tab 1]  [Tab 2]  [Tab 3]  [Tab 4]         │
│  ─────────────────────────────────────────  │
│  Conteúdo da tab ativa                      │
└─────────────────────────────────────────────┘
```

#### Template: Canvas Fullscreen

Usado em: Editor de Fluxos.

```
┌──────────────────────────────────────────────┐
│  Sidebar colapsada (ícones apenas, 56px)     │
│  ┌──────────────────────────────────────┐    │
│  │  Canvas fundo pontilhado #F3F4F6     │    │
│  │  Nodes (cards brancos com sombra)    │    │
│  │  Linhas de conexão (stroke primary)  │    │
│  │                   [Controles zoom]   │    │
│  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────┘
```

- Sem top bar; sidebar reduzida para ícones
- Fundo: `#F3F4F6` com grid de pontos `radial-gradient(circle, #D1D5DB 1px, transparent 1px)` espaçados 20px

#### Template: Configurações de 2 Colunas

Usado em: Perfil do usuário, configurações de workspace.

```
┌─────────────────────────────────────────────┐
│  ┌──────────────┐  ┌─────────────────────┐  │
│  │ Nav vertical │  │ Conteúdo da seção   │  │
│  │ (links list) │  │ (formulário / info) │  │
│  └──────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 6. Elevação & Sombras

| Nível   | Shadow CSS                                                                    | Uso                           |
|---------|-------------------------------------------------------------------------------|-------------------------------|
| Nenhuma | `none`                                                                        | Tabelas, sidebar, elementos planos |
| Baixa   | `0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)`               | Cards, inputs, dropdowns      |
| Média   | `0 4px 8px 3px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2)`                   | Popovers, tooltips, drawer    |
| Alta    | `0 25px 50px -12px rgba(0,0,0,0.25)`                                          | Modais, dialogs               |

**Tokens customizados (tailwind.config.js):**

| Token Tailwind     | Shadow CSS                                                                    | Uso                           |
|--------------------|-------------------------------------------------------------------------------|-------------------------------|
| `shadow-base`      | `0px 1px 3px rgba(0,0,0,0.1), 0px 1px 2px rgba(0,0,0,0.06)`                 | Cards e elementos padrão      |
| `shadow-conector`  | `4px 4px 8px rgba(0,0,0,0.1)`                                                | Cards de connector no canvas  |
| `shadow-dash-card` | `0px 4px 8px 3px rgba(0,0,0,0.15), 0px 1px 3px rgba(0,0,0,0.3)`             | Cards de dashboard com mais destaque |
| `shadow-modal`     | `0px 20px 25px -5px rgba(0,0,0,0.1), 0px 10px 10px -5px rgba(0,0,0,0.04)`   | Modais e dialogs              |

**Regra:** Nunca aplique sombra em elementos dentro do sidebar. Sombras são para elementos que flutuam sobre o conteúdo.

---

## 7. Do's & Don'ts

### Faça

- Use `#155D84` (Primary) como cor de ação principal: botões, links, estados ativos, sidebar
- Use `#E26C09` (Secondary/Orange) com parcimônia: somente em CTAs de criação (Novo Fluxo, Nova Execução)
- Use `body/medium` (14px) como tamanho base — a UI é densa em dados por design
- Use `rounded-md` (6px) como border-radius padrão
- Use a escala de gray exata do Figma (`#111827`, `#1F2937`, etc.)
- Use `Roboto Mono` para qualquer conteúdo técnico: JSON, URLs, IDs, código
- Status de execução sempre mapeiam: verde `#059669` = sucesso, vermelho `#DC2626` = falha, laranja `#F97316` = aviso/processando
- Mantenha o sidebar sempre em `#155D84` — é a âncora visual da identidade
- Use ícones da biblioteca **Phosphor Icons** (`@phosphor-icons/react`) — única biblioteca de ícones do projeto
- Ícones herdam cor via `currentColor` — defina a cor no elemento pai, não no ícone diretamente
- Use `animate-spin` em ícones `CircleNotch` ou `SpinnerGap` para estados de loading inline
- Use `animate-pulse bg-gray-300` para skeletons de carregamento de conteúdo

### Não faça

- Não use a paleta "Others" (red, pink, purple, indigo, blue...) para UI interna — ela é para ícones de conectores externos (Bling, Omie, AWS, etc.)
- Não "infle" tamanhos de texto para parecer mais legível — `body/medium` 14px é a decisão de produto
- Não use gradientes decorativos
- Não use `font-weight: 300` ou inferior — mínimo é 400 (Regular)
- Não crie novas cores fora da paleta documentada
- Não aplique `box-shadow` em elementos dentro do sidebar
- Não substitua badges de status por texto puro — cor é informação funcional aqui
- Não use `#E26C09` (laranja) como cor de erro — laranja é aviso/processando; erro é `#DC2626` (vermelho)
- Não use bibliotecas de ícones alternativas (Heroicons, Lucide, etc.) — o projeto usa exclusivamente Phosphor Icons
- Não use `transition: all` em elementos complexos — prefira `transition-colors` ou `transition-opacity` para evitar repaints desnecessários

---

## 8. Comportamento Responsivo

A plataforma é **desktop-first** — ferramenta operacional usada em monitores de trabalho. Suporte mobile existe, mas não é o caso de uso primário.

### Breakpoints (Tailwind)

| Breakpoint | Width    | Comportamento                                              |
|------------|----------|------------------------------------------------------------|
| `md`       | 768px    | Sidebar colapsa para ícones only (56px de largura)         |
| `lg`       | 1024px   | Desktop compacto — layout padrão                           |
| `xl`       | 1280px   | Desktop — layout otimizado, grids expandem                 |
| `2xl`      | 1536px   | Wide — dashboard grid 3 cols com mais breathing room       |

### Comportamentos por Contexto

- **Sidebar < 768px:** Transforma em drawer overlay com hamburger trigger
- **Sidebar 768–1024px:** Ícones apenas, sem label, width 56px
- **Tabelas:** Scroll horizontal abaixo de 1024px; nunca quebra células de dados
- **Canvas:** Fullscreen com controles de zoom; nunca colapsa
- **Modais < 640px:** `border-radius` apenas no topo, comportamento de bottom sheet

### Touch Targets

Mínimo 36px de altura em todos os elementos interativos.

---

## 9. Guia de Prompt para Agentes

### Quick Reference Card

```
Fluid — iPaaS B2B — React 18 + TypeScript + Vite + TailwindCSS v3
Primary: #155D84 (teal-steel blue)
Secondary/CTA: #E26C09 (orange)
Font: Inter (9 weights) | Code: Roboto Mono
Gray scale: Tailwind gray (50→900)
Status: success #059669 | error #DC2626 | warning #F97316
Base font size: 14px (body/medium) | rounded-md (6px) dominante
Sidebar: #155D84 bg, white text, 220px fixed
Icons: Phosphor Icons (@phosphor-icons/react) — currentColor, size 16/20/24/32px
Button height: 38px | Input height: 38px
Toast: react-hot-toast, border-radius 16px, width 418px, top-center
Skeleton: animate-pulse bg-gray-300 | Spinner: animate-spin CircleNotch/SpinnerGap
```

### Prompts Prontos para Uso

**Tabela de execuções de fluxo:**
> "Tabela de execuções Fluid. Container: border rounded-md overflow-hidden. Header: bg #F3F4F6, font 600 12px gray-600, padding 10px 16px. Colunas: Status (badge rounded-full 12px medium), Data/hora (14px gray-700), Duração (14px tabular-nums), ID (Roboto Mono 12px gray-500), Fluxo (14px medium gray-900). Rows: border-bottom #F3F4F6, hover bg #F9FAFB. Status badge cores: sucesso rgba(5,150,105,0.1) + text #059669, falha rgba(220,38,38,0.08) + text #DC2626, processando rgba(249,115,22,0.1) + text #F97316."

**Card de métrica do dashboard:**
> "Card métrica Fluid: bg white, border 1px #E5E7EB, rounded-md, shadow-sm, padding 16px. Título: 12px semibold #4B5563 uppercase tracking-wide. Valor: 28px bold #111827. Sub-label: 12px #6B7280. Rodapé: tiny badge com variação percentual, bg rgba(21,93,132,0.08) text #155D84 rounded-full."

**Botão primário Fluid:**
> "Botão primário: bg #155D84, text white, rounded-md, padding 8px 16px, font 500 14px Inter. Hover: #1D83B9. Pressed: #0E4260. Focus: box-shadow 0 0 0 3px rgba(21,93,132,0.4). Disabled: opacity 0.5 cursor-not-allowed."

**Botão CTA laranja:**
> "Botão CTA Fluid: bg #E26C09, text white, rounded-md, padding 8px 16px, font 500 14px Inter. Hover: #b85507. Use para ações de criação: Novo Fluxo, Nova Execução, Adicionar."

**Sidebar de navegação Fluid:**
> "Sidebar: width 220px, bg #155D84, fixed full-height. Logo: 'fluid.' Inter 600 16px white + ponto laranja #E26C09. Nav items: padding 8px 12px, margin 2px 8px, rounded-md, text rgba(255,255,255,0.85) 14px. Ícones 16px rgba(255,255,255,0.7). Hover: bg rgba(255,255,255,0.1). Active: bg rgba(255,255,255,0.18) font-medium."

**Input com label e estados:**
> "Input Fluid: label 12px medium #4B5563 mb-1. Input h-9 px-3 border 1px #E5E7EB rounded-md font 400 14px #111827. Focus: border-color #155D84 ring 3px rgba(21,93,132,0.15). Error: border #DC2626 bg rgba(220,38,38,0.04). Helper text: 12px #DC2626."

**Badge de status:**
> "Badge Fluid: rounded-full px-2 py-0.5 font 500 12px. Sucesso: bg rgba(5,150,105,0.1) text #059669. Falha: bg rgba(220,38,38,0.08) text #DC2626. Processando: bg rgba(249,115,22,0.1) text #F97316. Rascunho: bg #F3F4F6 text #6B7280."

**Node do canvas (Passo de fluxo):**
> "Node Fluid: bg white, border 1px #E5E7EB, rounded-lg, min-w 160px, padding 12px, shadow-sm. Header: ícone do conector 24px + nome 13px semibold #111827. Tipo/método: badge 11px rounded-full (GET: bg rgba(21,93,132,0.08) text #155D84, POST: bg rgba(5,150,105,0.1) text #059669). Selecionado: border #155D84 ring 3px rgba(21,93,132,0.2)."

**Botão com estado loading:**
> "Botão Fluid loading: mesmas dimensões do estado normal (h-[38px] px-4 rounded-md). Exibe Phosphor CircleNotch 16px com animate-spin à esquerda do label. opacity-90, cursor-not-allowed, pointer-events-none. Cor: herda da variante do botão (white em primary/danger/success)."

**Switch / Toggle:**
> "Toggle Fluid: track w-9 h-[16px] rounded-full. Off: bg #E5E7EB. On: bg #155D84. Dot: h-5 w-5 rounded-full bg-white border border-gray-200 shadow-sm. Transition: transform 0.15s. Off: translateX(-2px). On: translateX(18px). Chip de status ao lado: 'Ativo' (green) / 'Inativo' (gray), rounded-full text-xs font-semibold."

**Skeleton de linha de tabela:**
> "Skeleton Fluid: cada célula uma div animate-pulse bg-gray-300 rounded. Linha: flex gap-4 py-3 px-4 border-b border-gray-100. Células com larguras variáveis (w-16, w-32, w-48, w-full) para simular colunas. Altura de célula: h-4."

**Tooltip Fluid:**
> "Tooltip Fluid info: bg white border 1px #E5E7EB rounded-md px-[10px] py-[6px] text-xs text-gray-900 shadow-md z-50. Transition: opacity 0.3s. Offset do trigger: 16px. Variante danger: bg #EF4444 text white border-red-500. Variante success: bg #059669 text white border-emerald-600."

**Select / Dropdown:**
> "Select Fluid: trigger igual ao BaseInput (h-[38px] px-4 border gray-300 rounded-md text-sm). Ícone sufixo: Phosphor CaretDown 16px gray-500 — inverte para CaretUp quando aberto. Dropdown: bg white border gray-300 rounded-md shadow-sm max-h-[200px] overflow-y-auto z-50. Opção: px-4 py-2 text-sm text-gray-900. Opção hover: filter brightness(90%). Opção selecionada: bg rgba(21,93,132,0.08) text #155D84."

**Template de página de lista:**
> "Página de lista Fluid: bg #F9FAFB min-h-screen. Header: flex justify-between items-center mb-6. Título: 20px bold #111827. CTA: botão bg #E26C09 text white rounded-md px-4 h-[38px] font-medium text-sm com Phosphor PlusCircle 16px. Área de filtros: flex gap-3 mb-4. Tabela: bg white border #E5E7EB rounded-md overflow-hidden. Paginação: flex justify-end mt-4 gap-2."

# AGENTS.md — GuideAut Frontend

Diretrizes para agentes de coding (Claude Code, Copilot etc.) trabalhando neste repositório.

## Visão geral

**GuideAut** é o suporte tecnológico ao **ProAut** — processo para apoiar o desenvolvimento de interfaces de aplicativos para pessoas autistas. Este repositório é o **frontend**.

- **React 18 + TypeScript + Vite 5** (`@vitejs/plugin-react-swc`)
- **Tailwind CSS 3** (dark mode via `class`) + **shadcn/ui** (Radix UI)
- **React Router 6** (rotas definidas centralmente em `src/App.tsx`)
- **React Query** (@tanstack/react-query) para dados assíncronos
- **Backend**: API Spring Boot via **axios** (`src/api/client.ts`) + **Supabase** (`src/integrations/supabase/`)
- **Gerenciador de pacotes**: **Yarn 1 (classic)** — use `yarn`, não `npm`

## Comandos

```bash
yarn install            # instalar dependências
yarn dev                # dev server em http://localhost:5173
yarn build              # build de produção (vite build)
yarn build:dev          # build de desenvolvimento
yarn preview            # servir o build localmente
yarn lint               # ESLint
yarn format:check       # verificar formatação (Prettier)
yarn format:fix         # corrigir formatação
```

**Não há testes configurados** (nenhum runner de teste no projeto). Validação = `yarn lint` + `yarn build`.

## Variáveis de ambiente

Definidas em `.env` (não versionado). Exemplo mínimo:

```
VITE_API_BASE_URL=http://localhost:8080   # backend Spring Boot
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

Acesse via `import.meta.env.VITE_*`. Nunca comite o `.env`.

## Arquitetura real (siga o código, não o README)

> ⚠️ O `README.md` descreve uma estrutura aspiracional (`src/app`, `src/shared`, react-intl, rotas modulares com lazy load) que **não corresponde ao código atual**: React 18 (não 19), Vite 5 (não 7), i18n próprio (não react-intl) e rotas estáticas em `src/App.tsx`. Diante de conflito, **siga o código**.

### Estrutura

```bash
src/
├─ main.tsx / App.tsx        # raiz: providers globais + TODAS as rotas
├─ api/                      # camada HTTP (axios) e tipos
│  ├─ client.ts              # instância axios, interceptor Bearer, baseURL do .env
│  ├─ *.Service(s).ts        # authService, recomendacaoService, profile, ...
│  └─ types/                 # DTOs por domínio
├─ core/                     # contexts globais
│  ├─ auth/AuthContext.tsx   # autenticação (usa @/api/authService)
│  ├─ i18n/I18nContext.tsx   # i18n customizado
│  ├─ i18n/translations.ts   # dicionário pt-BR / en-US
│  └─ theme/ThemeContext.tsx # tema claro/escuro
├─ integrations/supabase/    # client Supabase (gerado — NÃO editar à mão)
├─ modules/                  # features por domínio
│  ├─ Adm+Base/              # login, signup, perfil, admin (Users, Audit, Reports, Categories)
│  ├─ Artifacts/             # Persona, Canvas, Script, Empathy, Design Patterns
│  ├─ Recommendations/       # recomendações + comentários + denúncias
│  └─ Tutorial/              # páginas do processo ProAut (fases)
├─ components/
│  ├─ ui/                    # componentes shadcn/ui (NÃO editar à mão)
│  ├─ layout/                # Header, AppSidebar, Footer
│  └─ guards/AuthGuard.tsx   # proteção de rota por papel (requiredRole="ADMIN")
├─ hooks/                    # hooks globais (use-toast, use-mobile, ...)
└─ lib/utils.ts              # cn() e helpers
```

Cada módulo segue o padrão `pages/`, `components/`, `hooks/`, `services/`, `types/` (e `utils/`, `constants/` quando aplicável). Rotas de módulo ficam em `src/App.tsx`; layout autenticado (`AppLayout`) renderiza `AppSidebar` + `Header` + `Footer` ao redor.

### Padrões importantes

- **Rotas**: todas em `src/App.tsx`. Rotas públicas: `/login`, `/signup`, `/forbidden`, `/forgot-password`. Rotas admin: envolvidas em `<AuthGuard requiredRole="ADMIN">`.
- **Chamadas de API**: sempre via `src/api/client.ts` (`import api from "@/api/client"`), nunca `axios` direto. O interceptor injeta o token de `localStorage("guideaut_access_token")`.
- **i18n**: use `t("chave.do.texto")` do `I18nContext`. Todo texto exibido novo deve ser adicionado em **ambos** os idiomas em `src/core/i18n/translations.ts` (`pt-BR` e `en-US`). Não hardcode strings de UI.
- **UI**: prefira componentes de `src/components/ui/` (shadcn). Para adicionar novos: `npx shadcn@latest add <componente>`. Estilize com Tailwind (classes utilitárias), sem CSS inline quando houver equivalente.
- **Toasts**: use o hook `use-toast` (`@/hooks/use-toast`) ou `sonner` conforme o contexto.
- **Estados de servidor**: use React Query (`useQuery`/`useMutation`) para dados da API; hooks de módulo em `<Modulo>/hooks/`.
- **Importe pelo alias** `@/...` (mapeado para `src/` no `vite.config.ts` e `tsconfig`).

## TypeScript

- `strict: false` no `tsconfig.app.json` — mantenha, mas não piorar: escreva tipos explícitos, evite `any`.
- Build não roda `tsc` (apenas `vite build`), então erros de tipo não quebram o build — rode `yarn lint` e revise os tipos manualmente.
- ESLint: `@typescript-eslint/no-unused-vars` está desligado; mesmo assim, remova código morto antes de commitar.

## Git e colaboração

### Commits — Conventional Commits (em português)

```
<tipo>(<escopo>): <descrição curta>
```

- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Escopos comuns: `tutorial`, `artifacts`, `recommendations`, `adm`, `base`, `auth`, `i18n`, `ui`, `router`.
- Exemplos reais do histórico: `feat: adiciona responsividade e traducao corretas no front`, `chore: .env ignorado`, `fix: ensure diagram modals overlay the sidebar toc`.

### Hooks (Husky + lint-staged)

O `pre-commit` roda Prettier automaticamente nos arquivos staged. Não desative os hooks; se o commit falhar, rode `yarn format:fix` e tente de novo.

### Branches e PRs

- `main` — estável, protegida (merge **apenas via PR**)
- `develop` — integração do time
- `feature/*`, `feat/*`, `fix/*`, `improvement/*` — trabalho (ex.: `feature/tutorial-pages`, `fix/ui-button-loading`)
- PRs usam o template `.github/pull_request_template.md` (descrição em tópicos + tipo de mudança); título em Conventional Commits; preferir **squash merge**.

## Atenção

- `src/integrations/supabase/client.ts` e `types.ts` são gerados — não edite manualmente.
- `supabase/migrations/` contém migrações SQL — novas migrações seguem o formato de timestamp já existente.
- `netlify.toml` mantém o redirect SPA (`/*` → `/index.html`) — necessário para o React Router funcionar em deploy.
- O projeto tem foco em **acessibilidade** (produto para pessoas autistas): preserve landmarks, `aria-*` e navegação por teclado ao alterar UI.

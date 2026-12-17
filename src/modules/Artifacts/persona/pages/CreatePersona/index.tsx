// index.tsx — Rota /persona/create: seletor de variação da página.
// ---------------------------------------------------------------------------
// A variação renderizada é definida pela variável de ambiente
// VITE_PERSONA_CREATE_VARIANT (v1|v2|v3|v4, alias descritivos aceitos).
// Sem a variável, usa a V1 (baseline da medição). As quatro variações
// compartilham o mesmo formulário, rascunho e regras de bloqueio
// (usePersonaWizard.ts); diferem só na estratégia de navegação:
//   v1 = stepper agrupado por fases (implementação original, código intacto)
//   v2 = página única em acordeão
//   v3 = navegação lateral (sidebar com mapa dos passos)
//   v4 = progresso mínimo (passo X de Y + barra, sem stepper)
import { lazy, Suspense } from "react";
import useAuthGuard from "@/modules/Artifacts/hooks/useAuthGuard";

const variations = {
  v1: lazy(() => import("./variations/CreatePersonaV1Stepper")),
  v2: lazy(() => import("./variations/CreatePersonaV2SinglePage")),
  v3: lazy(() => import("./variations/CreatePersonaV3Sidebar")),
  v4: lazy(() => import("./variations/CreatePersonaV4ProgressOnly")),
};

const ALIASES: Record<string, keyof typeof variations> = {
  v1: "v1",
  v2: "v2",
  v3: "v3",
  v4: "v4",
  stepper: "v1",
  "single-page": "v2",
  sidebar: "v3",
  progress: "v4",
};

// Ordem de precedência: override em runtime (localStorage, para o harness de
// medição trocar de variação sem rebuild) > env de build (Vite) > default v1.
const runtimeOverride = (() => {
  if (typeof window === "undefined") return undefined;
  const raw = window.localStorage.getItem("guideaut:persona-create-variant");
  return raw ? raw.toLowerCase() : undefined;
})();

const requested = (
  runtimeOverride ??
  import.meta.env.VITE_PERSONA_CREATE_VARIANT ??
  "v1"
).toLowerCase();
const variant = ALIASES[requested] ?? "v1";
const Variant = variations[variant];

const CreatePersona = () => {
  useAuthGuard();
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center">
          <span
            className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent"
            aria-hidden="true"
          />
        </div>
      }
    >
      <Variant />
    </Suspense>
  );
};

export default CreatePersona;

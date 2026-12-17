// CreatePersonaV3Sidebar.tsx — Variação 3 da rota /persona/create
// Estratégia: navegação lateral — mapa completo dos passos sempre visível
// em uma coluna à esquerda (lg+) com grupos e estado ✓, reduzindo o custo
// de se situar no fluxo (o stepper da V1 some quando o espaço é curto).
// Compartilha o mesmo formulário/draft e o mesmo bloqueio de avanço da V1.
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FormProvider } from "react-hook-form";
import BackToArtifactsPageButton from "@/modules/Artifacts/components/BackToArtifactsPageButton";
import type { StepConfig } from "@/modules/Artifacts/components/StepsPagination";
import SubmitButton from "@/modules/Artifacts/components/SubmitButton";
import useStepsBlocking from "@/modules/Artifacts/hooks/useStepsBlocking";
import useAuthGuard from "@/modules/Artifacts/hooks/useAuthGuard";
import useDefault from "@/modules/Artifacts/hooks/useDefault";
import {
  buildNextDisabledReason,
  buildSteps,
  useFrameHeight,
  usePersonaCreateForm,
} from "./usePersonaWizard";

const CreatePersonaV3Sidebar = () => {
  useAuthGuard();
  const { exibirTexto } = useDefault();
  const [step, setStep] = useState(0);
  const { errors, onCreateSubmit, formMethods } = usePersonaCreateForm();
  const model = formMethods.watch("model");
  const steps = buildSteps(model);

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  // Mesmo bloqueio de avanço/pulo da V1
  const { isStepComplete, hasMissingItems, handleSelect } = useStepsBlocking({
    steps,
    current: step,
    model,
    formMethods,
    goTo: setStep,
  });

  const nextDisabledReason = buildNextDisabledReason({
    steps,
    step,
    isStepComplete,
    model,
    exibirTexto,
  });

  // P-24: foco/scroll no container do passo na troca (sem animação com
  // reduced motion), igual à V1
  const contentRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    contentRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    contentRef.current?.focus({ preventScroll: true });
  }, [step]);

  // Agrupamento por fases (consecutivos com mesmo grupo) para a navegação
  const groups: { label: StepConfig["group"]; indices: number[] }[] = [];
  steps.forEach((s, index) => {
    const last = groups[groups.length - 1];
    if (last && (last.label?.en ?? "") === (s.group?.en ?? "")) {
      last.indices.push(index);
    } else {
      groups.push({ label: s.group, indices: [index] });
    }
  });

  const labelOf = (s: StepConfig) => exibirTexto(s.label.pt, s.label.en);

  // P-04: foco no resumo de erros quando a validação falha
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (errors.length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  const { frameRef, frameHeight } = useFrameHeight();

  return (
    <div
      ref={frameRef}
      className="mx-auto flex w-full flex-col p-2 sm:p-4 max-w-6xl 2xl:max-w-7xl 3xl:max-w-[90rem] 4xl:max-w-[110rem]"
      style={frameHeight ? { height: frameHeight } : undefined}
    >
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onCreateSubmit)}
          className="flex min-h-0 w-full flex-1 flex-col p-2 sm:p-4"
        >
          {/* gap maior entre Voltar e o título: 12px liam como colado.
              self-center: o BackToArtifactsPageButton traz self-start fixo
              (para containers flex-col, P-34) — em linha flex isso alinharia
              o botão ao topo se o título ficar mais alto (zoom/fonte maior) */}
          <div className="flex items-center gap-6 pb-8">
            <BackToArtifactsPageButton
              path="persona"
              compact
              className="self-center"
            />
            <h2 className="font-bold text-2xl text-foreground lg:text-3xl 3xl:text-4xl">
              {exibirTexto("Criar Persona", "Create Persona")}
            </h2>
          </div>

          <div className="flex min-h-0 flex-1 gap-6">
            {/* Sidebar: mapa dos passos sempre visível (lg+). Bloqueio de
                pulo idêntico ao handleSelect da V1 (toast da página incompleta) */}
            <nav
              aria-label={exibirTexto(
                "Navegação dos passos",
                "Step navigation",
              )}
              className="hidden w-72 shrink-0 flex-col border-r lg:flex"
            >
              <ScrollArea className="min-h-0 flex-1 pb-4">
                <div className="flex flex-col gap-4 pr-4">
                  {groups.map((group, groupIndex) => (
                    <div key={group.label?.en ?? `ungrouped-${groupIndex}`}>
                      {group.label && (
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[hsl(var(--muted-strong-foreground))]">
                          {exibirTexto(group.label.pt, group.label.en)}
                        </span>
                      )}
                      <div className="flex flex-col gap-1">
                        {group.indices.map((index) => {
                          const isCurrent = index === step;
                          const complete = isStepComplete(index);
                          return (
                            <Button
                              key={index}
                              type="button"
                              variant={isCurrent ? "default" : "ghost"}
                              size="sm"
                              aria-current={isCurrent ? "step" : undefined}
                              className={
                                "justify-start gap-2 font-normal " +
                                (isCurrent
                                  ? "bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))]"
                                  : "text-[hsl(var(--muted-strong-foreground))]")
                              }
                              onClick={() => handleSelect(index)}
                            >
                              {complete && !isCurrent ? (
                                <Check
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <span className="w-4 shrink-0 text-center text-xs tabular-nums">
                                  {index + 1}
                                </span>
                              )}
                              <span className="truncate">
                                {labelOf(steps[index])}
                              </span>
                              {complete && !isCurrent && (
                                <span className="sr-only">
                                  {exibirTexto("(completo)", "(complete)")}
                                </span>
                              )}
                            </Button>
                          );
                        })}
                      </div>
                      {groupIndex < groups.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="mt-4 border-t border-border"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </nav>

            {/* Coluna do passo atual */}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              {/* Compacto (<lg): o mapa vira menu acessível, como no stepper
                  compacto da V1 (mesma localização + progresso) */}
              <div className="pb-3 lg:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-between gap-2 font-normal"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="shrink-0 text-xs tabular-nums text-[hsl(var(--muted-strong-foreground))]">
                          {exibirTexto(
                            `Passo ${step + 1} de ${steps.length}`,
                            `Step ${step + 1} of ${steps.length}`,
                          )}
                        </span>
                        <span className="truncate font-medium text-foreground">
                          {labelOf(steps[step])}
                        </span>
                      </span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="max-h-[21rem] w-72 overflow-y-auto"
                  >
                    {groups.map((group, groupIndex) => (
                      <div key={group.label?.en ?? `ungrouped-${groupIndex}`}>
                        <DropdownMenuLabel>
                          {group.label
                            ? exibirTexto(group.label.pt, group.label.en)
                            : exibirTexto("Passos", "Steps")}
                        </DropdownMenuLabel>
                        {group.indices.map((index) => (
                          <DropdownMenuItem
                            key={index}
                            onSelect={() => handleSelect(index)}
                            aria-current={index === step ? "step" : undefined}
                          >
                            {isStepComplete(index) ? (
                              <Check className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <span className="w-4 text-center text-xs tabular-nums">
                                {index + 1}
                              </span>
                            )}
                            <span
                              className={index === step ? "font-semibold" : ""}
                            >
                              {labelOf(steps[index])}
                            </span>
                          </DropdownMenuItem>
                        ))}
                        {groupIndex < groups.length - 1 && (
                          <DropdownMenuSeparator />
                        )}
                      </div>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <ScrollArea className="min-h-0 flex-1 pr-3">
                <div
                  ref={contentRef}
                  tabIndex={-1}
                  role="group"
                  aria-label={labelOf(steps[step])}
                  className="focus:outline-none mb-4 rounded-lg border p-4"
                >
                  {steps[step].content}
                </div>
                {/* Passos pendentes listados na confirmação (P-28 da V1) */}
                {step === steps.length - 1 && hasMissingItems && (
                  <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-4">
                    <p className="font-bold text-destructive">
                      {exibirTexto(
                        "Complete os passos pendentes:",
                        "Complete the pending steps:",
                      )}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {steps.map((pending, index) =>
                        !isStepComplete(index) ? (
                          <li key={index}>
                            <Button
                              type="button"
                              variant="link"
                              className="h-auto p-0"
                              onClick={() => handleSelect(index)}
                            >
                              {labelOf(pending)}
                            </Button>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </div>
                )}
                {errors.length > 0 && (
                  <div
                    ref={errorSummaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="mt-4 rounded-md border border-destructive bg-destructive/10 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring text-destructive"
                  >
                    <p className="font-bold">
                      {exibirTexto(
                        "Corrija os itens abaixo:",
                        "Please fix the items below:",
                      )}
                    </p>
                    <ul className="mt-2 list-disc pl-5 space-y-1">
                      {errors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Rodapé segue o passo: sticky bottom-0 dentro da área de
                    rolagem — colado logo abaixo do cartão quando o conteúdo é
                    curto (sem vãos grandes), e grudado no fundo visível quando
                    o passo é mais alto que a área (P-35 continua garantido) */}
                <div className="sticky bottom-0 bg-background">
                  {/* P-26: motivo do Next desabilitado VISÍVEL — agora na
                      própria barra de ações, ao lado do botão que ele explica
                      (antes: segunda linha abaixo, longe do contexto) */}
                  <div className="flex flex-wrap items-center gap-3 border-t pb-2 pt-3 sm:gap-5">
                    {step !== 0 && (
                      <Button onClick={back} type="button" variant="outline">
                        {exibirTexto("Voltar", "Back")}
                      </Button>
                    )}
                    {nextDisabledReason && (
                      <p
                        id="next-disabled-reason-v3"
                        className="min-w-0 flex-1 text-sm font-medium text-foreground"
                      >
                        {nextDisabledReason}
                      </p>
                    )}
                    {step !== steps.length - 1 && (
                      <Button
                        onClick={next}
                        disabled={!isStepComplete(step)}
                        type="button"
                        className="step-cta ml-auto"
                        title={nextDisabledReason}
                        aria-describedby={
                          nextDisabledReason
                            ? "next-disabled-reason-v3"
                            : undefined
                        }
                      >
                        {exibirTexto("Próximo", "Next")}
                      </Button>
                    )}
                    {step === steps.length - 1 && (
                      <SubmitButton
                        disabled={hasMissingItems}
                        className="step-cta ml-auto"
                      />
                    )}
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default CreatePersonaV3Sidebar;

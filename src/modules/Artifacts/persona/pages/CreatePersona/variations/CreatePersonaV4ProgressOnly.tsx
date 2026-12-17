// CreatePersonaV4ProgressOnly.tsx — Variação 4 da rota /persona/create
// Estratégia: progresso mínimo — sem lista de passos nem stepper. A única
// sinalização de posição é "Passo X de Y" + barra de progresso, com o passo
// atual em um cartão focado na largura total. Menos elementos = menos carga
// de decisão; a lista de pendências só aparece na confirmação.
// Compartilha o mesmo formulário/draft e o mesmo bloqueio de avanço da V1.
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef, useState } from "react";
import { FormProvider } from "react-hook-form";
import BackToArtifactsPageButton from "@/modules/Artifacts/components/BackToArtifactsPageButton";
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

const CreatePersonaV4ProgressOnly = () => {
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

  // P-24: foco/scroll no container do passo na troca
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

  // P-04: foco no resumo de erros quando a validação falha
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (errors.length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  const { frameRef, frameHeight } = useFrameHeight();
  const progress = Math.round(((step + 1) / steps.length) * 100);
  const labelOf = steps[step].label;

  return (
    <div
      ref={frameRef}
      className="mx-auto flex w-full flex-col p-2 sm:p-4 max-w-4xl 2xl:max-w-5xl 3xl:max-w-6xl 4xl:max-w-7xl"
      style={frameHeight ? { height: frameHeight } : undefined}
    >
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onCreateSubmit)}
          className="flex min-h-0 w-full flex-1 flex-col p-2 sm:p-4"
        >
          <div className="flex items-center gap-3 pb-3">
            <BackToArtifactsPageButton path="persona" compact />
            <h2 className="font-bold text-2xl text-foreground lg:text-3xl 3xl:text-4xl">
              {exibirTexto("Criar Persona", "Create Persona")}
            </h2>
          </div>

          {/* Única sinalização de posição: contador + barra de progresso.
              O rótulo do passo atual é o heading da página (h3 anunciável) */}
          <div className="pb-4">
            <div className="flex items-center justify-between gap-3 pb-2">
              <span className="text-sm font-medium tabular-nums text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(
                  `Passo ${step + 1} de ${steps.length}`,
                  `Step ${step + 1} of ${steps.length}`,
                )}
              </span>
              <span className="text-sm tabular-nums text-[hsl(var(--muted-strong-foreground))]">
                {progress}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label={exibirTexto(
                "Progresso do assistente",
                "Assistant progress",
              )}
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-[hsl(var(--step-active))] transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Passo atual em cartão único, sem caixa interna do stepper */}
          <ScrollArea className="min-h-0 flex-1 pr-3">
            <div
              ref={contentRef}
              tabIndex={-1}
              role="group"
              aria-label={exibirTexto(labelOf.pt, labelOf.en)}
              className="focus:outline-none mb-4 rounded-xl border bg-background p-4 shadow-sm sm:p-6"
            >
              <h3 className="font-semibold text-xl lg:text-2xl">
                {exibirTexto(labelOf.pt, labelOf.en)}
              </h3>
              <div className="mt-3">{steps[step].content}</div>
            </div>

            {/* Passos pendentes listados na confirmação (P-28 da V1) */}
            {step === steps.length - 1 && hasMissingItems && (
              <div className="mb-4 rounded-md border border-destructive bg-destructive/10 p-4">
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
                          {exibirTexto(pending.label.pt, pending.label.en)}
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
                className="mb-4 rounded-md border border-destructive bg-destructive/10 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring text-destructive"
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
          </ScrollArea>

          {/* Rodapé fixo: Voltar/Próximo/Submit + motivo do bloqueio visível
              na própria barra de ações, ao lado do botão que ele explica */}
          <div className="flex shrink-0 items-center flex-wrap gap-3 border-t pb-2 pt-3 sm:gap-5">
            {step !== 0 && (
              <Button onClick={back} type="button" variant="outline">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {nextDisabledReason && (
              <p
                id="next-disabled-reason-v4"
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
                  nextDisabledReason ? "next-disabled-reason-v4" : undefined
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
        </form>
      </FormProvider>
    </div>
  );
};

export default CreatePersonaV4ProgressOnly;

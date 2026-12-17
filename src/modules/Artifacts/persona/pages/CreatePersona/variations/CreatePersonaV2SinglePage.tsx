// CreatePersonaV2SinglePage.tsx — Variação 2 da rota /persona/create
// Estratégia: página única — todas as seções visíveis como acordeão, sem
// navegação por passos. Remove o custo de navegação do wizard (o usuário
// localiza e preenche em qualquer ordem; o envio é bloqueado até tudo
// estar completo). Compartilha o mesmo formulário/draft das demais variações.
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, CircleAlert } from "lucide-react";
import { FormProvider } from "react-hook-form";
import BackToArtifactsPageButton from "@/modules/Artifacts/components/BackToArtifactsPageButton";
import SubmitButton from "@/modules/Artifacts/components/SubmitButton";
import useStepsBlocking from "@/modules/Artifacts/hooks/useStepsBlocking";
import useAuthGuard from "@/modules/Artifacts/hooks/useAuthGuard";
import useDefault from "@/modules/Artifacts/hooks/useDefault";
import { buildSteps, usePersonaCreateForm } from "./usePersonaWizard";

const CreatePersonaV2SinglePage = () => {
  useAuthGuard();
  const { exibirTexto } = useDefault();
  const { errors, onCreateSubmit, formMethods } = usePersonaCreateForm();
  const model = formMethods.watch("model");
  // Assina todos os campos: os ✓ das seções atualizam em tempo real
  formMethods.watch();

  const steps = buildSteps(model);

  // Bloqueio reaproveitado: "current" não é usado aqui — só completação
  const { isStepComplete, hasMissingItems } = useStepsBlocking({
    steps,
    current: 0,
    model,
    formMethods,
    goTo: () => {},
  });

  const completedCount = steps.filter((_, i) => isStepComplete(i)).length;
  const progress = Math.round((completedCount / steps.length) * 100);

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={formMethods.handleSubmit(onCreateSubmit)}
        className="mx-auto flex w-full max-w-6xl 2xl:max-w-7xl 3xl:max-w-[90rem] 4xl:max-w-[110rem] flex-col p-2 sm:p-4"
      >
        <div className="flex items-center gap-3 pb-3">
          <BackToArtifactsPageButton path="persona" compact />
          <h2 className="font-bold text-2xl text-foreground lg:text-3xl 3xl:text-4xl">
            {exibirTexto("Criar Persona", "Create Persona")}
          </h2>
        </div>

        {/* Resumo do progresso em vez do stepper — a página inteira é o fluxo */}
        <div className="mb-4 rounded-lg border bg-muted/30 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">
              {exibirTexto(
                `${completedCount} de ${steps.length} seções completas`,
                `${completedCount} of ${steps.length} sections complete`,
              )}
            </p>
            {hasMissingItems ? (
              <span className="flex items-center gap-1.5 text-sm text-[hsl(var(--muted-strong-foreground))]">
                <CircleAlert className="h-4 w-4" aria-hidden="true" />
                {exibirTexto(
                  "Preencha todas as seções para enviar.",
                  "Fill in all sections to submit.",
                )}
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-medium text-[hsl(var(--step-active-foreground))]">
                <Check
                  className="h-4 w-4 text-[hsl(var(--step-active))]"
                  aria-hidden="true"
                />
                {exibirTexto(
                  "Tudo pronto para enviar!",
                  "All ready to submit!",
                )}
              </span>
            )}
          </div>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            aria-label={exibirTexto("Progresso do formulário", "Form progress")}
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-[hsl(var(--step-active))] transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Sem ScrollArea de propósito: nesta variação a própria página
            rola (estratégia single-page). Um ScrollArea com apenas max-h
            recorta o conteúdo em overflow-hidden sem disponibilizar
            rolagem — o viewport interno height:100% não se resolve contra
            um root sem altura definida */}
        {/* type=multiple: o usuário mantém várias seções abertas e navega
            livremente entre elas sem perder contexto */}
        <Accordion type="multiple" className="mb-4">
          {steps.map((step, index) => {
            const complete = isStepComplete(index);
            return (
              <AccordionItem
                key={step.label.en}
                value={step.label.en}
                className={complete ? "border-success/40" : undefined}
              >
                <AccordionTrigger className="gap-3 px-4 hover:no-underline">
                  <span className="flex items-center gap-3">
                    {complete ? (
                      <Badge
                        variant="outline"
                        className="gap-1 border-[hsl(var(--step-active))] font-normal text-[hsl(var(--step-active-foreground))]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {exibirTexto("Completo", "Complete")}
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="font-normal tabular-nums"
                      >
                        {index + 1}
                      </Badge>
                    )}
                    <span
                      aria-current={complete ? undefined : "step"}
                      className="font-medium"
                    >
                      {exibirTexto(step.label.pt, step.label.en)}
                    </span>
                    {step.group && (
                      <span className="hidden text-[11px] uppercase tracking-wide text-[hsl(var(--muted-strong-foreground))] sm:inline">
                        {exibirTexto(step.group.pt, step.group.en)}
                      </span>
                    )}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  {step.content}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {/* P-04: resumo completo de erros com role=alert, como na V1 */}
        {errors.length > 0 && (
          <div
            role="alert"
            className="mb-4 rounded-md border border-destructive bg-destructive/10 p-4 text-destructive"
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

        {/* Rodapé fixo: só o envio — sem Back/Next, pois não há passos.
            O nome da(s) seção(ões) pendente(s) fica visível (mesma regra
            da V1: motivo do bloqueio visível, não só no title) */}
        <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t bg-background pb-2 pt-3">
          {hasMissingItems && (
            <p className="min-w-0 flex-1 text-sm font-medium text-foreground">
              {exibirTexto("Seções pendentes: ", "Pending sections: ")}
              {steps
                .map((pending, index) => ({ ...pending, index }))
                .filter((pending) => !isStepComplete(pending.index))
                .map((pending, pendingIndex, pendingList) => (
                  <span key={pending.index} className="text-destructive">
                    {exibirTexto(pending.label.pt, pending.label.en)}
                    {pendingIndex < pendingList.length - 1 && ", "}
                  </span>
                ))}
            </p>
          )}
          <SubmitButton
            disabled={hasMissingItems}
            className="shrink-0 ml-auto"
          />
        </div>
      </form>
    </FormProvider>
  );
};

export default CreatePersonaV2SinglePage;

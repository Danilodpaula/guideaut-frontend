import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { FormProvider } from "react-hook-form";
import BackToArtifactsPageButton from "@/modules/Artifacts/components/BackToArtifactsPageButton";
import StepsPagination, {
  type StepConfig,
} from "@/modules/Artifacts/components/StepsPagination";
import Behavior from "@/modules/Artifacts/components/Behavior";
import Cognition from "@/modules/Artifacts/components/Cognition";
import Communication from "@/modules/Artifacts/components/Communication";
import Interaction from "@/modules/Artifacts/components/Interaction";
import PersonaAbout from "@/modules/Artifacts/persona/components/PersonaAbout";
import PersonaCalmingActivities from "@/modules/Artifacts/persona/components/PersonaCalmingActivities";
import PersonaChooseModel from "@/modules/Artifacts/persona/components/PersonaChooseModel";
import PersonaConfirmation from "@/modules/Artifacts/persona/components/PersonaConfirmation";
import PersonaDemographicData from "@/modules/Artifacts/persona/components/PersonaDemographicData";
import PersonaSocialAspects from "@/modules/Artifacts/persona/components/PersonaSocialAspects";
import PersonaSoftwareAspects from "@/modules/Artifacts/persona/components/PersonaSoftwareAspects";
import PersonaStereotypesHabits from "@/modules/Artifacts/persona/components/PersonaStereotypesHabits";
import PersonaStressfulActivities from "@/modules/Artifacts/persona/components/PersonaStressfulActivities";
import SubmitButton from "@/modules/Artifacts/components/SubmitButton";
import useAuthGuard from "@/modules/Artifacts/hooks/useAuthGuard";
import useDefault from "@/modules/Artifacts/hooks/useDefault";
import useDraftPersistence from "@/modules/Artifacts/persona/hooks/useDraftPersistence";
import usePersonaForm from "@/modules/Artifacts/persona/hooks/usePersonaForm";
import useStepsBlocking from "@/modules/Artifacts/hooks/useStepsBlocking";

const CreatePersona = () => {
  useAuthGuard();
  const [step, setStep] = useState(0);
  const { exibirTexto } = useDefault();
  // P-13: limpar o rascunho após criado com sucesso (via ref, para não criar
  // dependência circular entre usePersonaForm e useDraftPersistence)
  const clearDraftRef = useRef<() => void>(() => {});
  const hasMounted = useRef(false);
  useEffect(() => {
    // P-24 (iter. 2): na troca de passo, o conteúdo volta ao topo e o label
    // do passo é anunciável (foco no container; sem animação com reduced motion)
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

  const { errors, onCreateSubmit, formMethods } = usePersonaForm({
    onSaved: () => clearDraftRef.current(),
  });
  const { clearDraft } = useDraftPersistence({
    watch: formMethods.watch,
    reset: formMethods.reset,
  });
  clearDraftRef.current = clearDraft;

  // P-17 (iter. 2): fases do wizard — reduzem a carga do stepper (Hick:
  // 5 grupos < 13 passos de mesmo peso)
  const groupStart = { pt: "Início", en: "Start" };
  const groupData = { pt: "Dados", en: "Data" };
  const groupCharacteristics = { pt: "Características", en: "Characteristics" };
  const groupRoutine = { pt: "Rotina", en: "Routine" };
  const groupDetails = {
    pt: "Mais sobre a persona",
    en: "More about the persona",
  };
  const groupReview = { pt: "Revisão", en: "Review" };

  const baseSteps: StepConfig[] = [
    {
      // P-18 (iter. 2): "Bem-vindo" + "Escolher modelo" viram um passo só,
      // com a decisão na forma de radio-cards com prévia
      label: { pt: "Escolher modelo", en: "Choose Model" },
      content: <PersonaChooseModel />,
      group: groupStart,
    },
    {
      label: { pt: "Escolher modelo", en: "Choose Model" },
      content: <PersonaChooseModel />,
    },
    {
      label: { pt: "Dados demográficos", en: "Demographic Data" },
      content: <PersonaDemographicData />,
      fields: ["name", "age", "gender", "language", "supportLevel"],
      group: groupData,
    },
    {
      label: { pt: "Interação social", en: "Social Interaction" },
      content: <Interaction />,
      field: "interaction",
      group: groupCharacteristics,
    },
    {
      label: { pt: "Comunicação", en: "Communication" },
      content: <Communication />,
      field: "communication",
      group: groupCharacteristics,
    },
    {
      label: { pt: "Comportamento", en: "Behavior" },
      content: <Behavior />,
      field: "behavior",
      group: groupCharacteristics,
    },
    {
      label: { pt: "Cognição", en: "Cognition" },
      content: <Cognition />,
      field: "cognition",
      group: groupCharacteristics,
    },
  ];

  const model1Steps: StepConfig[] = [
    {
      label: { pt: "Atividades que estressam", en: "Stressful Activities" },
      content: <PersonaStressfulActivities />,
      field: "stressfulActivities",
      group: groupRoutine,
    },
    {
      label: { pt: "Atividades que acalmam", en: "Calming Activities" },
      content: <PersonaCalmingActivities />,
      field: "calmingActivities",
      group: groupRoutine,
    },
    {
      label: { pt: "Esteriotipias e manias", en: "Stereotypies and Habits" },
      content: <PersonaStereotypesHabits />,
      field: "stereotypes",
      group: groupRoutine,
    },
    {
      label: {
        pt: "Aspectos sociais e familiares",
        en: "Social and Family Aspects",
      },
      content: <PersonaSocialAspects />,
      field: "socialAspects",
      group: groupRoutine,
    },
    {
      label: { pt: "Aspectos tecnológicos", en: "Technological Aspects" },
      content: <PersonaSoftwareAspects />,
      field: "softwareAspects",
      group: groupRoutine,
    },
  ];

  const model2Steps: StepConfig[] = [
    {
      label: { pt: "Sobre", en: "About" },
      content: <PersonaAbout />,
      group: groupDetails,
    },
  ];

  const confirmationSteps: StepConfig[] = [
    {
      label: { pt: "Confirmação", en: "Confirmation" },
      content: <PersonaConfirmation />,
      group: groupReview,
    },
  ];

  const model = formMethods.watch("model");

  const steps =
    model === "1"
      ? [...baseSteps, ...model1Steps, ...confirmationSteps]
      : model === "2"
        ? [...baseSteps, ...model2Steps, ...confirmationSteps]
        : [...baseSteps, ...confirmationSteps];

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  // P-24: container do passo recebe foco na transição
  const contentRef = useRef<HTMLDivElement>(null);

  // Bloqueio de avanço/pulo: página atual e páginas do fluxo precisam estar completas
  const { isStepComplete, hasMissingItems, handleSelect } = useStepsBlocking({
    steps,
    current: step,
    model,
    formMethods,
    goTo: setStep,
  });

  // P-04: foco vai para o resumo de erros quando a validação falha
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (errors.length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  // P-05: motivo visível do Next desabilitado (como o SubmitButton já faz)
  const nextDisabledReason = (() => {
    if (isStepComplete(step)) return undefined;
    if (step === steps.findIndex((s) => s.label.en === "Choose Model"))
      return exibirTexto(
        "Escolha o modelo para avançar.",
        "Choose the model to continue.",
      );
    const current = steps[step];
    if (current?.fields)
      return exibirTexto(
        "Preencha todos os campos desta página para avançar.",
        "Fill in all fields on this page to continue.",
      );
    if (current?.field)
      return exibirTexto(
        "Selecione ao menos uma opção para avançar.",
        "Select at least one option to continue.",
      );
    return undefined;
  })();

  return (
    <div className="mx-auto w-full p-2 sm:p-4 max-w-6xl 2xl:max-w-7xl 3xl:max-w-[90rem] 4xl:max-w-[110rem]">
      <BackToArtifactsPageButton path="persona" />
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onCreateSubmit)}
          className="mx-auto p-4"
        >
          {/* P-01: título com token de alto contraste em vez do azul hardcoded (2,24:1) */}
          <h2 className="font-bold text-3xl text-foreground pb-[25px]">
            {exibirTexto("Criar Persona", "Create Persona")}
          </h2>
          {/* P-06: passos com estado completo (✓) e aria-current="step" */}
          <StepsPagination
            steps={steps}
            current={step}
            onSelect={handleSelect}
            isStepComplete={(index) => isStepComplete(index)}
          />
          {/* P-24: container do passo é alvo de foco e scroll na transição */}
          <div
            ref={contentRef}
            tabIndex={-1}
            role="group"
            aria-label={exibirTexto(steps[step].label.pt, steps[step].label.en)}
            className="p-4 border rounded mb-4 focus:outline-none"
          >
            {steps[step].content}
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-5">
            {/* P-25 (iter. 2): Back seguro em weight secundário; CTA primário à direita */}
            {step !== 0 && (
              <Button onClick={back} type="button" variant="outline">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {step !== steps.length - 1 && (
              <Button
                onClick={next}
                disabled={!isStepComplete(step)}
                type="button"
                // P-01: CTA com azul AA (o branco sobre bg-primary falha 2,34:1)
                className="ml-auto bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))] hover:brightness-95"
                title={nextDisabledReason}
                aria-describedby={
                  nextDisabledReason ? "next-disabled-reason" : undefined
                }
              >
                {exibirTexto("Próximo", "Next")}
              </Button>
            )}
            {step === steps.length - 1 && (
              <SubmitButton
                disabled={hasMissingItems}
                className="ml-auto bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))] hover:brightness-95"
              />
            )}
          </div>
          {/* P-26 (iter. 2): o motivo do Next desabilitado fica VISÍVEL
              (antes era só title + sr-only — invisível para o usuário comum) */}
          {nextDisabledReason && (
            <p
              id="next-disabled-reason"
              className="mt-2 text-sm font-medium text-destructive"
            >
              {nextDisabledReason}
            </p>
          )}
        </form>
      </FormProvider>
      {/* P-28 (iter. 2): na confirmação, em vez de só bloquear o Submit,
          listar os passos pendentes com atalho direto */}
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
                    {exibirTexto(pending.label.pt, pending.label.en)}
                  </Button>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      )}
      {/* P-04: resumo completo de erros com role=alert e foco, em vez de um único <p> */}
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
    </div>
  );
};

export default CreatePersona;

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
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

const CreatePersonaV1Stepper = () => {
  useAuthGuard();
  const [step, setStep] = useState(0);
  // P-34 (iter. 3): altura do frame = viewport − (topo do main) − Footer,
  // medida em runtime e reavaliada em resize/quebra de linha do Footer
  // (calc com rem quebrava: o Footer tem 73px no desktop e 121px no tablet,
  // porque o texto institucional quebra)
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameHeight, setFrameHeight] = useState<number>();
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => {
      const main = el.closest("main");
      const footer = document.querySelector("footer");
      const top = main?.getBoundingClientRect().top ?? 0;
      const footerH = footer?.getBoundingClientRect().height ?? 0;
      setFrameHeight(window.innerHeight - top - footerH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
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
    <div
      ref={frameRef}
      className="mx-auto flex w-full flex-col p-2 sm:p-4 max-w-6xl 2xl:max-w-7xl 3xl:max-w-[90rem] 4xl:max-w-[110rem]"
      style={frameHeight ? { height: frameHeight } : undefined}
    >
      {/* P-34 (iter. 3): tela fixa — o frame tem a altura exata do espaço que o
          <main> sobra após Header e Footer (medida em runtime, porque o Footer
          varia com a largura ao quebrar linha). Tudo da paginação para cima
          fica fixo; o ScrollArea ocupa só o restante, abaixo da paginação */}
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onCreateSubmit)}
          className="mx-auto flex min-h-0 w-full flex-1 flex-col p-2 sm:p-4"
        >
          {/* P-35 (iter. 3): em HD, Voltar + título na mesma linha para não
              gastar altura; título em 2xl no desktop compacto (P-01: token de
              alto contraste em vez do azul hardcoded) */}
          <div className="flex items-center gap-3 pb-3">
            <BackToArtifactsPageButton path="persona" compact />
            <h2 className="font-bold text-2xl text-foreground lg:text-3xl 3xl:text-4xl">
              {exibirTexto("Criar Persona", "Create Persona")}
            </h2>
          </div>
          {/* P-06: passos com estado completo (✓) e aria-current="step" */}
          <StepsPagination
            steps={steps}
            current={step}
            onSelect={handleSelect}
            isStepComplete={(index) => isStepComplete(index)}
          />
          <ScrollArea className="min-h-0 flex-1 pr-3">
            {/* P-24: container do passo é alvo de foco e scroll na transição */}
            <div
              ref={contentRef}
              tabIndex={-1}
              role="group"
              aria-label={exibirTexto(
                steps[step].label.pt,
                steps[step].label.en,
              )}
              className="p-4 border rounded mb-4 focus:outline-none"
            >
              {steps[step].content}
            </div>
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
          </ScrollArea>
          {/* P-35 (iter. 3): rodapé fixo — Voltar/Próximo/Submit e o motivo do
              Next desabilitado ficam FORA do ScrollArea, sempre visíveis.
              P-26: o motivo fica na própria barra de ações, ao lado do botão
              que ele explica (antes em segunda linha abaixo) */}
          <div className="flex shrink-0 items-center pb-2 pt-3 border-t flex-wrap gap-3 sm:gap-5">
            {/* P-25 (iter. 2): Back seguro em weight secundário; CTA primário à direita */}
            {step !== 0 && (
              <Button onClick={back} type="button" variant="outline">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {nextDisabledReason && (
              <p
                id="next-disabled-reason"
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
                // P-01: CTA com azul AA (o branco sobre bg-primary falha 2,34:1)
                className="step-cta ml-auto"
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
                className="step-cta ml-auto"
              />
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default CreatePersonaV1Stepper;

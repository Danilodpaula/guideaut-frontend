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
import usePersonaApi from "@/modules/Artifacts/persona/hooks/usePersonaApi";
import usePersonaForm from "@/modules/Artifacts/persona/hooks/usePersonaForm";
import useStepsBlocking from "@/modules/Artifacts/hooks/useStepsBlocking";

const EditPersona = () => {
  useAuthGuard();
  const { id, exibirTexto } = useDefault();
  const { findOnePersona } = usePersonaApi({ id: id });
  const { isFetching, data, isError, refetch } = findOnePersona;
  const [step, setStep] = useState(0);
  const { onUpdateSubmit, errors, formMethods } = usePersonaForm({ id: id });

  // P-17 (iter. 2): mesmas fases do CreatePersona (Nielsen #4 — consistência)
  const groupData = { pt: "Dados", en: "Data" };
  const groupCharacteristics = { pt: "Características", en: "Characteristics" };
  const groupModel = { pt: "Modelo", en: "Model" };
  const groupRoutine = { pt: "Rotina", en: "Routine" };
  const groupDetails = {
    pt: "Mais sobre a persona",
    en: "More about the persona",
  };
  const groupReview = { pt: "Revisão", en: "Review" };

  const baseSteps: StepConfig[] = [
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
    {
      label: { pt: "Escolher modelo", en: "Choose Model" },
      content: <PersonaChooseModel />,
      group: groupModel,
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

  useEffect(() => {
    refetch();
  }, [refetch]);

  const reset = formMethods.reset;
  const model = formMethods.watch("model");

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data]);

  // P-24 (iter. 2): transição de passo igual ao CreatePersona
  const hasMounted = useRef(false);
  const contentRef = useRef<HTMLDivElement>(null);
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

  const steps =
    model === "1"
      ? [...baseSteps, ...model1Steps, ...confirmationSteps]
      : model === "2"
        ? [...baseSteps, ...model2Steps, ...confirmationSteps]
        : [...baseSteps, ...confirmationSteps];

  // Bloqueio de avanço/pulo: página atual e páginas do fluxo precisam estar completas
  const { isStepComplete, hasMissingItems, handleSelect } = useStepsBlocking({
    steps,
    current: step,
    model,
    formMethods,
    goTo: setStep,
  });

  if (isFetching) {
    return <p>{exibirTexto("Carregando...", "Loading...")}</p>;
  }

  if (isError) {
    return <p>{exibirTexto("Algo deu errado!", "Something went wrong!")}</p>;
  }

  if (!data) {
    return (
      <p>{exibirTexto("Nenhuma persona encontrada!", "No persona found!")}</p>
    );
  }

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="mx-auto w-full p-2 sm:p-4 max-w-[1000px] 2xl:max-w-[1200px] 3xl:max-w-[80rem]">
      <BackToArtifactsPageButton path="persona" />
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onUpdateSubmit)}
          className="mx-auto p-4"
        >
          {/* P-01: título com token de alto contraste (espelha CreatePersona) */}
          <h2 className="font-bold text-3xl text-foreground pb-[25px]">
            {exibirTexto("Editar Persona", "Edit Persona")}
          </h2>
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
            {/* P-25 (iter. 2): hierarquia Back/Next igual ao CreatePersona */}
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
                className="ml-auto bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))] hover:brightness-95"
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
        </form>
      </FormProvider>
      {errors.length > 0 && (
        <p className="font-bold text-red-600">{errors[0]}</p>
      )}
    </div>
  );
};

export default EditPersona;

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useEffect, useMemo, useRef, useState } from "react";
import { FormProvider } from "react-hook-form";
import BackToArtifactsPageButton from "../components/BackToArtifactsPageButton";
import Behavior from "../components/Behavior";
import Cognition from "../components/Cognition";
import Communication from "../components/Communication";
import Interaction from "../components/Interaction";
import PersonaAbout from "../components/PersonaAbout";
import PersonaCalmingActivities from "../components/PersonaCalmingActivities";
import PersonaChooseModel from "../components/PersonaChooseModel";
import PersonaConfirmation from "../components/PersonaConfirmation";
import PersonaGeneralCharacteristics from "../components/PersonaGeneralCharacteristics";
import PersonalData from "../components/PersonalData";
import PersonaSocialAspects from "../components/PersonaSocialAspects";
import PersonaSoftwareAspects from "../components/PersonaSoftwareAspects";
import PersonaStereotypesHabits from "../components/PersonaStereotypesHabits";
import PersonaStressfulActivities from "../components/PersonaStressfulActivities";
import SubmitButton from "../components/SubmitButton";
import useAuthGuard from "../hooks/useAuthGuard";
import useDefault from "../hooks/useDefault";
import usePersonaApi from "../hooks/usePersonaApi";
import usePersonaForm from "../hooks/usePersonaForm";

interface WizardStep {
  /** Identificador estável da etapa — evita índice hardcoded (issue #40) */
  key: string;
  /** Campos validados ao avançar da etapa (issue #35) */
  fields: string[];
  content: JSX.Element;
}

const PersonaEditForm = () => {
  useAuthGuard();
  const { id, exibirTexto } = useDefault();
  const { findOnePersona } = usePersonaApi({ id: id });
  const { isFetching, data, isError, refetch } = findOnePersona;
  const [step, setStep] = useState(0);
  const [stepErrors, setStepErrors] = useState<string[]>([]);
  const errorRegionRef = useRef<HTMLDivElement>(null);
  const { onUpdateSubmit, errors, validateStep, formMethods } = usePersonaForm({
    id: id,
  });

  const baseSteps: WizardStep[] = useMemo(
    () => [
      {
        key: "personal-data",
        fields: ["name", "age", "gender"],
        content: <PersonalData />,
      },
      {
        key: "general-characteristics",
        fields: ["language", "supportLevel"],
        content: <PersonaGeneralCharacteristics />,
      },
      { key: "behavior", fields: ["behavior"], content: <Behavior /> },
      { key: "cognition", fields: ["cognition"], content: <Cognition /> },
      {
        key: "communication",
        fields: ["communication"],
        content: <Communication />,
      },
      { key: "interaction", fields: ["interaction"], content: <Interaction /> },
      {
        key: "choose-model",
        fields: ["model"],
        content: <PersonaChooseModel />,
      },
    ],
    [],
  );

  const model1Steps: WizardStep[] = useMemo(
    () => [
      {
        key: "stressful-activities",
        fields: ["stressfulActivities"],
        content: <PersonaStressfulActivities />,
      },
      {
        key: "calming-activities",
        fields: ["calmingActivities"],
        content: <PersonaCalmingActivities />,
      },
      {
        key: "stereotypes",
        fields: ["stereotypes"],
        content: <PersonaStereotypesHabits />,
      },
      {
        key: "social-aspects",
        fields: ["socialAspects"],
        content: <PersonaSocialAspects />,
      },
      {
        key: "software-aspects",
        fields: ["softwareAspects"],
        content: <PersonaSoftwareAspects />,
      },
    ],
    [],
  );

  const model2Steps: WizardStep[] = useMemo(
    () => [{ key: "about", fields: ["about"], content: <PersonaAbout /> }],
    [],
  );

  const confirmationSteps: WizardStep[] = useMemo(
    () => [
      { key: "confirmation", fields: [], content: <PersonaConfirmation /> },
    ],
    [],
  );

  const [steps, setSteps] = useState<WizardStep[]>([
    ...baseSteps,
    ...confirmationSteps,
  ]);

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

  useEffect(() => {
    if (model === "1") {
      setSteps([...baseSteps, ...model1Steps, ...confirmationSteps]);
    } else if (model === "2") {
      setSteps([...baseSteps, ...model2Steps, ...confirmationSteps]);
    } else {
      setSteps([...baseSteps, ...confirmationSteps]);
    }
  }, [model, baseSteps, confirmationSteps, model1Steps, model2Steps]);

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

  const next = async () => {
    const fields = steps[step]?.fields ?? [];
    if (fields.length > 0) {
      const found = await validateStep(fields);
      setStepErrors(found);
      if (found.length > 0) {
        requestAnimationFrame(() => errorRegionRef.current?.focus());
        return;
      }
    }
    setStepErrors([]);
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const back = () => {
    setStepErrors([]);
    setStep((s) => Math.max(s - 1, 0));
  };

  const isLastStep = step === steps.length - 1;
  const onModelStep = steps[step]?.key === "choose-model";

  return (
    <div className="mx-auto w-full p-2 sm:p-4 max-w-[1000px] 2xl:max-w-[1200px] 3xl:max-w-[80rem]">
      <BackToArtifactsPageButton value="1" />
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onUpdateSubmit)}
          onKeyDown={(e) => {
            const target = e.target as HTMLElement;
            if (
              e.key === "Enter" &&
              step !== steps.length - 1 &&
              target.tagName !== "TEXTAREA" &&
              target.tagName !== "BUTTON" &&
              !target.closest("[role='dialog']")
            ) {
              e.preventDefault();
            }
          }}
          className="mx-auto p-4"
        >
          <h1 className="font-bold text-[30px] text-heading pb-[25px]">
            {exibirTexto("Editar Persona", "Edit Persona")}
          </h1>
          <div className="flex items-center gap-3 pb-4">
            <span className="whitespace-nowrap text-sm font-medium">
              {exibirTexto(
                `Passo ${step + 1} de ${steps.length}`,
                `Step ${step + 1} of ${steps.length}`,
              )}
            </span>
            <div className="flex-1" aria-hidden="true">
              <Progress
                value={
                  steps.length > 1 ? (step / (steps.length - 1)) * 100 : 100
                }
              />
            </div>
          </div>
          <div className="p-4 border rounded mb-4">
            {steps[step]?.content}
            {(stepErrors.length > 0 || errors.length > 0) && (
              <div
                ref={errorRegionRef}
                tabIndex={-1}
                role="alert"
                aria-live="assertive"
                className="mt-4 rounded border border-destructive bg-destructive/10 p-3 text-destructive"
              >
                {[...new Set([...stepErrors, ...errors])].map((message) => (
                  <p key={message} className="font-bold">
                    {message}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-5">
            {step !== 0 && (
              <Button onClick={back} type="button">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {!isLastStep && (
              <Button
                onClick={next}
                disabled={onModelStep && !model}
                type="button"
              >
                {exibirTexto("Próximo", "Next")}
              </Button>
            )}
            {isLastStep && <SubmitButton />}
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default PersonaEditForm;

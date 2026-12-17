import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "sonner";
import BackToArtifactsPageButton from "../components/BackToArtifactsPageButton";
import StepsPagination, {
  type StepConfig,
} from "../components/StepsPagination";
import Behavior from "../components/Behavior";
import Cognition from "../components/Cognition";
import Communication from "../components/Communication";
import Interaction from "../components/Interaction";
import PersonaAbout from "../components/PersonaAbout";
import PersonaCalmingActivities from "../components/PersonaCalmingActivities";
import PersonaChooseModel from "../components/PersonaChooseModel";
import PersonaConfirmation from "../components/PersonaConfirmation";
import PersonaDemographicData from "../components/PersonaDemographicData";
import PersonaSocialAspects from "../components/PersonaSocialAspects";
import PersonaSoftwareAspects from "../components/PersonaSoftwareAspects";
import PersonaStereotypesHabits from "../components/PersonaStereotypesHabits";
import PersonaStressfulActivities from "../components/PersonaStressfulActivities";
import SubmitButton from "../components/SubmitButton";
import useAuthGuard from "../hooks/useAuthGuard";
import useDefault from "../hooks/useDefault";
import usePersonaApi from "../hooks/usePersonaApi";
import usePersonaForm from "../hooks/usePersonaForm";

const PersonaEditForm = () => {
  useAuthGuard();
  const { id, exibirTexto } = useDefault();
  const { findOnePersona } = usePersonaApi({ id: id });
  const { isFetching, data, isError, refetch } = findOnePersona;
  const [step, setStep] = useState(0);
  const { onUpdateSubmit, errors, formMethods } = usePersonaForm({ id: id });

  const baseSteps: StepConfig[] = [
    {
      label: { pt: "Dados demográficos", en: "Demographic Data" },
      content: <PersonaDemographicData />,
    },
    {
      label: { pt: "Interação social", en: "Social Interaction" },
      content: <Interaction />,
      field: "interaction",
    },
    {
      label: { pt: "Comunicação", en: "Communication" },
      content: <Communication />,
      field: "communication",
    },
    {
      label: { pt: "Comportamento", en: "Behavior" },
      content: <Behavior />,
      field: "behavior",
    },
    {
      label: { pt: "Cognição", en: "Cognition" },
      content: <Cognition />,
      field: "cognition",
    },
    {
      label: { pt: "Escolher modelo", en: "Choose Model" },
      content: <PersonaChooseModel />,
    },
  ];

  const model1Steps: StepConfig[] = [
    {
      label: { pt: "Atividades que estressam", en: "Stressful Activities" },
      content: <PersonaStressfulActivities />,
      field: "stressfulActivities",
    },
    {
      label: { pt: "Atividades que acalmam", en: "Calming Activities" },
      content: <PersonaCalmingActivities />,
      field: "calmingActivities",
    },
    {
      label: { pt: "Esteriotipias e manias", en: "Stereotypies and Habits" },
      content: <PersonaStereotypesHabits />,
      field: "stereotypes",
    },
    {
      label: {
        pt: "Aspectos sociais e familiares",
        en: "Social and Family Aspects",
      },
      content: <PersonaSocialAspects />,
      field: "socialAspects",
    },
    {
      label: { pt: "Aspectos tecnológicos", en: "Technological Aspects" },
      content: <PersonaSoftwareAspects />,
      field: "softwareAspects",
    },
  ];

  const model2Steps: StepConfig[] = [
    {
      label: { pt: "Sobre", en: "About" },
      content: <PersonaAbout />,
    },
  ];

  const confirmationSteps: StepConfig[] = [
    {
      label: { pt: "Confirmação", en: "Confirmation" },
      content: <PersonaConfirmation />,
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

  const steps =
    model === "1"
      ? [...baseSteps, ...model1Steps, ...confirmationSteps]
      : model === "2"
        ? [...baseSteps, ...model2Steps, ...confirmationSteps]
        : [...baseSteps, ...confirmationSteps];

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

  // Página atual exige ao menos 1 item selecionado para avançar?
  const currentField = steps[step].field;
  const currentValues = currentField
    ? formMethods.watch(currentField as never)
    : undefined;
  const currentEmpty =
    Array.isArray(currentValues) && currentValues.length === 0;

  // Alguma página do fluxo (pelo modelo escolhido) está sem item marcado?
  const hasMissingItems = steps.some((s) => {
    if (!s.field) return false;
    const values = formMethods.getValues(s.field as never);
    return !Array.isArray(values) || values.length === 0;
  });

  // Navegação pela paginação: impede pular páginas incompletas
  const modelIndex = steps.findIndex((s) => s.label.en === "Choose Model");
  const blockJump = () =>
    toast.error(
      exibirTexto(
        "Complete esta página antes de avançar!",
        "Complete this page before moving on!",
      ),
    );

  const handleSelect = (index: number) => {
    if (index <= step) {
      setStep(index);
      return;
    }
    for (let i = step; i < index; i++) {
      if (i === modelIndex && model === "") {
        blockJump();
        return;
      }
      const field = steps[i].field;
      if (field) {
        const values = formMethods.getValues(field as never);
        if (!Array.isArray(values) || values.length === 0) {
          blockJump();
          return;
        }
      }
    }
    setStep(index);
  };

  return (
    <div className="mx-auto w-full p-2 sm:p-4 max-w-[1000px] 2xl:max-w-[1200px] 3xl:max-w-[80rem]">
      <BackToArtifactsPageButton path="persona" />
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onUpdateSubmit)}
          className="mx-auto p-4"
        >
          <h2 className="font-bold text-[30px] text-[#20B4F8] pb-[25px]">
            {exibirTexto("Editar Persona", "Edit Persona")}
          </h2>
          <StepsPagination
            steps={steps}
            current={step}
            onSelect={handleSelect}
          />
          <div className="p-4 border rounded mb-4">{steps[step].content}</div>
          <div className="flex flex-wrap gap-3 sm:gap-5">
            {step !== 0 && (
              <Button onClick={back} type="button">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {step !== steps.length - 1 && (
              <Button onClick={next} disabled={currentEmpty} type="button">
                {exibirTexto("Próximo", "Next")}
              </Button>
            )}
            {step === steps.length - 1 && (
              <SubmitButton disabled={hasMissingItems} />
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

export default PersonaEditForm;

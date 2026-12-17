// usePersonaWizard.ts — lógica compartilhada entre as variações da página
// /persona/create (V2, V3, V4). A V1 (baseline da medição IHC) mantém o
// código original inline para garantir zero regressão.
// ---------------------------------------------------------------------------
import { useEffect, useRef, useState } from "react";
import type { StepConfig } from "@/modules/Artifacts/components/StepsPagination";
import Behavior from "@/modules/Artifacts/components/Behavior";
import Cognition from "@/modules/Artifacts/components/Cognition";
import Communication from "@/modules/Artifacts/components/Communication";
import Interaction from "@/modules/Artifacts/components/Interaction";
import useDefault from "@/modules/Artifacts/hooks/useDefault";
import usePersonaForm from "@/modules/Artifacts/persona/hooks/usePersonaForm";
import useDraftPersistence from "@/modules/Artifacts/persona/hooks/useDraftPersistence";
import PersonaAbout from "@/modules/Artifacts/persona/components/PersonaAbout";
import PersonaCalmingActivities from "@/modules/Artifacts/persona/components/PersonaCalmingActivities";
import PersonaChooseModel from "@/modules/Artifacts/persona/components/PersonaChooseModel";
import PersonaConfirmation from "@/modules/Artifacts/persona/components/PersonaConfirmation";
import PersonaDemographicData from "@/modules/Artifacts/persona/components/PersonaDemographicData";
import PersonaSocialAspects from "@/modules/Artifacts/persona/components/PersonaSocialAspects";
import PersonaSoftwareAspects from "@/modules/Artifacts/persona/components/PersonaSoftwareAspects";
import PersonaStereotypesHabits from "@/modules/Artifacts/persona/components/PersonaStereotypesHabits";
import PersonaStressfulActivities from "@/modules/Artifacts/persona/components/PersonaStressfulActivities";

// Mesmas fases da V1 (P-17: grupos reduzem a carga do stepper)
export const groupStart = { pt: "Início", en: "Start" };
export const groupData = { pt: "Dados", en: "Data" };
export const groupCharacteristics = {
  pt: "Características",
  en: "Characteristics",
};
export const groupRoutine = { pt: "Rotina", en: "Routine" };
export const groupDetails = {
  pt: "Mais sobre a persona",
  en: "More about the persona",
};
export const groupReview = { pt: "Revisão", en: "Review" };

export const buildBaseSteps = (): StepConfig[] => [
  {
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

export const buildModel1Steps = (): StepConfig[] => [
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

export const buildModel2Steps = (): StepConfig[] => [
  {
    label: { pt: "Sobre", en: "About" },
    content: <PersonaAbout />,
    group: groupDetails,
  },
];

export const buildConfirmationSteps = (): StepConfig[] => [
  {
    label: { pt: "Confirmação", en: "Confirmation" },
    content: <PersonaConfirmation />,
    group: groupReview,
  },
];

// Ordem dos passos conforme o modelo escolhido (igual à V1)
export const buildSteps = (model: string): StepConfig[] =>
  model === "1"
    ? [...buildBaseSteps(), ...buildModel1Steps(), ...buildConfirmationSteps()]
    : model === "2"
      ? [
          ...buildBaseSteps(),
          ...buildModel2Steps(),
          ...buildConfirmationSteps(),
        ]
      : [...buildBaseSteps(), ...buildConfirmationSteps()];

// Formulário + rascunho (mesma fiação da V1: clear via ref para evitar
// dependência circular entre usePersonaForm e useDraftPersistence)
export const usePersonaCreateForm = () => {
  const clearDraftRef = useRef<() => void>(() => {});
  const { errors, onCreateSubmit, formMethods } = usePersonaForm({
    onSaved: () => clearDraftRef.current(),
  });
  const { clearDraft } = useDraftPersistence({
    watch: formMethods.watch,
    reset: formMethods.reset,
  });
  clearDraftRef.current = clearDraft;
  return { errors, onCreateSubmit, formMethods };
};

// P-34: altura do frame = viewport − (topo do main) − Footer, medida em
// runtime e reavaliada em resize/quebra de linha do Footer
export const useFrameHeight = () => {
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
  return { frameRef, frameHeight };
};

// P-05: motivo visível do Next desabilitado (mesma semântica da V1)
export const buildNextDisabledReason = ({
  steps,
  step,
  isStepComplete,
  model,
  exibirTexto,
}: {
  steps: StepConfig[];
  step: number;
  isStepComplete: (index: number) => boolean;
  model: string;
  exibirTexto: (pt: string, en: string) => string;
}): string | undefined => {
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
};

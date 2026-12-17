import { toast } from "sonner";
import useDefault from "./useDefault";
import type { StepConfig } from "../components/StepsPagination";

/** Campos que a página de dados demográficos exige para avançar */
export const demographicFields = [
  "name",
  "age",
  "gender",
  "language",
  "supportLevel",
];

const isValueFilled = (value: unknown): boolean => {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return false;
};

interface Props {
  steps: StepConfig[];
  current: number;
  model: string;
  formMethods: {
    watch: (...args: never[]) => unknown;
    getValues: (...args: never[]) => unknown;
  };
  goTo: (index: number) => void;
}

const useStepsBlocking = ({
  steps,
  current,
  model,
  formMethods,
  goTo,
}: Props) => {
  const { exibirTexto } = useDefault();

  // Assina os campos demográficos (inputs de texto): re-render quando mudam
  formMethods.watch(demographicFields as never);

  // Assina o campo da página atual: re-render ao marcar/desmarcar categorias
  const currentStepField = steps[current]?.field;
  if (currentStepField) {
    formMethods.watch(currentStepField as never);
  }

  const modelIndex = steps.findIndex((s) => s.label.en === "Choose Model");

  const isStepComplete = (index: number): boolean => {
    const step = steps[index];
    if (!step) return true;
    if (index === modelIndex) return model !== "";
    if (step.field) {
      const values = formMethods.getValues(step.field as never);
      return Array.isArray(values) && values.length > 0;
    }
    if (step.fields) {
      return step.fields.every((name) =>
        isValueFilled(formMethods.getValues(name as never)),
      );
    }
    // Confirmação: só é "completa" quando todos os passos anteriores estiverem
    // (o pill não exibe ✓ enquanto houver pendência)
    if (step.label.en === "Confirmation") {
      return steps.every(
        (other, otherIndex) =>
          otherIndex === index || isStepComplete(otherIndex),
      );
    }
    return true;
  };

  const hasMissingItems = steps.some((_, index) => !isStepComplete(index));

  const handleSelect = (index: number) => {
    if (index <= current) {
      goTo(index);
      return;
    }
    for (let i = current; i < index; i++) {
      if (!isStepComplete(i)) {
        // P-12: identifica qual página está incompleta, em vez de mensagem genérica
        const blockedStep = steps[i];
        toast.error(
          exibirTexto(
            "Complete antes de avançar: ",
            "Complete before moving on: ",
          ) + exibirTexto(blockedStep.label.pt, blockedStep.label.en),
        );
        return;
      }
    }
    goTo(index);
  };

  return {
    isStepComplete,
    hasMissingItems,
    handleSelect,
  };
};

export default useStepsBlocking;

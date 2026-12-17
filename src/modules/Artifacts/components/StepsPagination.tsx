import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import useDefault from "../hooks/useDefault";

interface StepConfig {
  label: {
    pt: string;
    en: string;
  };
  content: React.ReactNode;
  /** Campo do formulário que deve ter ao menos 1 item para avançar (opcional) */
  field?: string;
  /** Campos do formulário que devem estar preenchidos para avançar (opcional) */
  fields?: string[];
}

interface Props {
  steps: StepConfig[];
  current: number;
  onSelect: (index: number) => void;
  /** P-06: indicador visual e semântico de passo completo (opcional) */
  isStepComplete?: (index: number) => boolean;
}

const StepsPagination = ({
  steps,
  current,
  onSelect,
  isStepComplete,
}: Props) => {
  const { exibirTexto } = useDefault();

  return (
    <nav
      aria-label={exibirTexto(
        "Paginação das categorias",
        "Category pagination",
      )}
      className="flex flex-wrap items-center gap-2 pt-1 pb-4"
    >
      {steps.map((step, index) => {
        const isCurrent = index === current;
        // P-06: passo completo vira ✓; passo pendente mantém o número
        const isComplete = isStepComplete ? isStepComplete(index) : false;
        return (
          <Button
            key={step.label.en}
            type="button"
            size="sm"
            variant={isCurrent ? "default" : "outline"}
            aria-current={isCurrent ? "step" : undefined}
            className={
              isCurrent
                ? "bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))]"
                : "text-[hsl(var(--muted-strong-foreground))]"
            }
            onClick={() => onSelect(index)}
          >
            {isComplete && !isCurrent ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <span className="tabular-nums">{index + 1}</span>
            )}
            <span className={isCurrent ? "" : "hidden lg:inline"}>
              {exibirTexto(step.label.pt, step.label.en)}
            </span>
            {/* P-06: estado "completo" anunciável sem aria-label (o nome
                acessível sai do conteúdo; evita label-content-name-mismatch) */}
            {isComplete && !isCurrent && (
              <span className="sr-only">
                {exibirTexto("(completo)", "(complete)")}
              </span>
            )}
          </Button>
        );
      })}
    </nav>
  );
};

export default StepsPagination;
export type { StepConfig };

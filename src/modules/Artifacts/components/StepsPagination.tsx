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
}

const StepsPagination = ({ steps, current, onSelect }: Props) => {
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
        return (
          <Button
            key={step.label.en}
            type="button"
            size="sm"
            variant={isCurrent ? "default" : "outline"}
            aria-current={isCurrent ? "page" : undefined}
            className={isCurrent ? "" : "text-muted-foreground"}
            onClick={() => onSelect(index)}
          >
            <span className="tabular-nums opacity-60">{index + 1}</span>
            <span className={isCurrent ? "" : "hidden lg:inline"}>
              {exibirTexto(step.label.pt, step.label.en)}
            </span>
          </Button>
        );
      })}
    </nav>
  );
};

export default StepsPagination;
export type { StepConfig };

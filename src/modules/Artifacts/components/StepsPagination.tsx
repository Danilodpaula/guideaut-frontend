import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  /** P-17 (iter. 2): fase do wizard à qual o passo pertence; passos consecutivos
   * com a mesma fase formam um grupo no stepper. Passos sem fase ficam sem grupo */
  group?: {
    pt: string;
    en: string;
  };
}

interface Props {
  steps: StepConfig[];
  current: number;
  onSelect: (index: number) => void;
  /** P-06: indicador visual e semântico de passo completo (opcional) */
  isStepComplete?: (index: number) => boolean;
}

interface StepGroup {
  /** null = passos consecutivos sem fase declarada */
  label: StepConfig["group"] | null;
  indices: number[];
}

// P-17: mescla apenas passos CONSECUTIVOS de mesma fase (a ordem dos grupos
// é a ordem dos passos; grupos podem se repetir em rotas não lineares)
const buildGroups = (steps: StepConfig[]): StepGroup[] => {
  const groups: StepGroup[] = [];
  steps.forEach((step, index) => {
    const key = step.group?.en ?? "";
    const last = groups[groups.length - 1];
    if (last && (last.label?.en ?? "") === key) {
      last.indices.push(index);
    } else {
      groups.push({ label: step.group ?? null, indices: [index] });
    }
  });
  return groups;
};

const StepsPagination = ({
  steps,
  current,
  onSelect,
  isStepComplete,
}: Props) => {
  const { exibirTexto } = useDefault();
  const groups = buildGroups(steps);
  const isComplete = (index: number): boolean =>
    isStepComplete ? isStepComplete(index) : false;
  const labelOf = (step: StepConfig) =>
    exibirTexto(step.label.pt, step.label.en);
  const progress = Math.round(((current + 1) / steps.length) * 100);

  return (
    <>
      {/* P-17: no <lg o stepper compacto substitui os 13 botões — localização
          ("Passo X de Y" + fase) + progresso + acesso por menu de fases */}
      <nav
        aria-label={exibirTexto(
          "Progresso do assistente",
          "Assistant progress",
        )}
        className="lg:hidden pb-4"
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between gap-2 font-normal"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 text-xs tabular-nums text-[hsl(var(--muted-strong-foreground))]">
                  {exibirTexto(
                    `Passo ${current + 1} de ${steps.length}`,
                    `Step ${current + 1} of ${steps.length}`,
                  )}
                </span>
                <span className="truncate font-medium text-foreground">
                  {labelOf(steps[current])}
                </span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-h-[21rem] w-72 overflow-y-auto"
          >
            {groups.map((group, groupIndex) => (
              <div key={group.label?.en ?? `ungrouped-${groupIndex}`}>
                <DropdownMenuLabel>
                  {group.label
                    ? exibirTexto(group.label.pt, group.label.en)
                    : exibirTexto("Passos", "Steps")}
                </DropdownMenuLabel>
                {group.indices.map((index) => (
                  <DropdownMenuItem
                    key={index}
                    onSelect={() => onSelect(index)}
                    aria-current={index === current ? "step" : undefined}
                  >
                    {isComplete(index) ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <span className="w-4 text-center text-xs tabular-nums">
                        {index + 1}
                      </span>
                    )}
                    <span className={index === current ? "font-semibold" : ""}>
                      {labelOf(steps[index])}
                    </span>
                  </DropdownMenuItem>
                ))}
                {groupIndex < groups.length - 1 && <DropdownMenuSeparator />}
              </div>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* P-17: barra de progresso (anunciável) no lugar de 12 quadrados */}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={exibirTexto(
            "Progresso do assistente",
            "Assistant progress",
          )}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-[hsl(var(--step-active))] transition-[width]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </nav>

      {/* P-17: no lg+ os passos aparecem agrupados por fase, com conector */}
      <nav
        aria-label={exibirTexto(
          "Paginação das categorias",
          "Category pagination",
        )}
        className="hidden lg:flex flex-wrap items-start gap-x-6 gap-y-2 pb-4"
      >
        {groups.map((group, groupIndex) => (
          <div key={group.label?.en ?? `ungrouped-${groupIndex}`}>
            {group.label && (
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(group.label.pt, group.label.en)}
              </span>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {group.indices.map((index, position) => {
                const step = steps[index];
                const isCurrent = index === current;
                const complete = isComplete(index);
                return (
                  <span key={index} className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={isCurrent ? "default" : "outline"}
                      aria-current={isCurrent ? "step" : undefined}
                      // P-35 (iter. 3): rótulos só quando há largura de sobra
                      // (3xl+); abaixo disso, número com tooltip com o nome
                      title={labelOf(step)}
                      className={
                        isCurrent
                          ? "bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))]"
                          : "text-[hsl(var(--muted-strong-foreground))]"
                      }
                      onClick={() => onSelect(index)}
                    >
                      {complete && !isCurrent ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <span className="tabular-nums">{index + 1}</span>
                      )}
                      <span className={isCurrent ? "" : "hidden 3xl:inline"}>
                        {labelOf(step)}
                      </span>
                      {complete && !isCurrent && (
                        <span className="sr-only">
                          {exibirTexto("(completo)", "(complete)")}
                        </span>
                      )}
                    </Button>
                    {position < group.indices.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="h-px w-3 shrink-0 bg-border"
                      />
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </>
  );
};

export default StepsPagination;
export type { StepConfig };

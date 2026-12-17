import { useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";

interface Props {
  /** Campo (array) do formulário que mede o requisito do passo */
  field: string;
  /** Instrução exibida enquanto o requisito não é satisfeito (vermelho) */
  pt: string;
  en: string;
}

/** P-21 (iter. 2): o aviso vermelho permanente virou indicador com estado —
 * vermelho apenas enquanto o requisito está incompleto; depois, contador
 * discreto (a cor passa a significar estado, não decoração) */
const StepRequirement = ({ field, pt, en }: Props) => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();
  const value = watch(field) as unknown[] | undefined;
  const count = Array.isArray(value) ? value.length : 0;

  if (count > 0) {
    return (
      <small
        className="ml-2 font-semibold tabular-nums text-[hsl(var(--muted-strong-foreground))]"
        aria-hidden="true"
      >
        ({count})
      </small>
    );
  }

  return (
    <small className="ml-2 font-semibold text-destructive">
      {exibirTexto(pt, en)}
    </small>
  );
};

export default StepRequirement;

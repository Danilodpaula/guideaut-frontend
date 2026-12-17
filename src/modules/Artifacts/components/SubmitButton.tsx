import { Button } from "@/components/ui/button";
import useDefault from "../hooks/useDefault";

interface Props {
  disabled?: boolean;
  /** P-01: override opcional de estilo (tokens AA) sem afetar outros módulos */
  className?: string;
}

const SubmitButton = ({ disabled, className }: Props) => {
  const { exibirTexto } = useDefault();

  return (
    <Button
      type="submit"
      disabled={disabled}
      className={className}
      title={
        disabled
          ? exibirTexto(
              "Complete as categorias pendentes para confirmar",
              "Complete the pending categories to submit",
            )
          : undefined
      }
    >
      {exibirTexto("Confirmar", "Submit")}
    </Button>
  );
};

export default SubmitButton;

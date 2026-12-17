import { Button } from "@/components/ui/button";
import useDefault from "../hooks/useDefault";

interface Props {
  disabled?: boolean;
}

const SubmitButton = ({ disabled }: Props) => {
  const { exibirTexto } = useDefault();

  return (
    <Button
      type="submit"
      disabled={disabled}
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

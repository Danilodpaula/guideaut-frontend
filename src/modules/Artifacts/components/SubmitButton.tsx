import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";

const SubmitButton = () => {
  const { exibirTexto } = useDefault();
  const { formState } = useFormContext();

  // Estado pending desabilita o botão e impede duplo submit (issue #45)
  return (
    <Button type="submit" disabled={formState.isSubmitting}>
      {formState.isSubmitting
        ? exibirTexto("Confirmando...", "Submitting...")
        : exibirTexto("Confirmar", "Submit")}
    </Button>
  );
};

export default SubmitButton;

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import useDefault from "../hooks/useDefault";

const BackToArtifactsPageButton = ({
  path,
  className,
  compact,
}: {
  path: string;
  // P-34: páginas em container flex-col (ex.: CreatePersona) precisam de
  // self-start para o botão não esticar na largura toda
  className?: string;
  // P-35 (iter. 3): compacto para caber na mesma linha do título
  compact?: boolean;
}) => {
  const { navigate, exibirTexto } = useDefault();
  const backFn = () => {
    navigate(`/artifacts/${path}`);
  };

  return (
    <Button
      onClick={backFn}
      type="button"
      // P-35 (iter. 3): destaque maior que o ghost — caixa com borda e sombra
      variant="outline"
      className={cn(
        "self-start shadow-sm",
        compact ? "my-0 shrink-0" : "my-[25px]",
        className,
      )}
    >
      <ArrowLeft
        aria-hidden="true"
        className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
      />
      <span>{exibirTexto("Voltar", "Back")}</span>
    </Button>
  );
};

export default BackToArtifactsPageButton;

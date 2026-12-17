import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import useDefault from "../hooks/useDefault";

const BackToArtifactsPageButton = ({ path }: { path: string }) => {
  const { navigate, exibirTexto } = useDefault();
  const backFn = () => {
    navigate(`/artifacts/${path}`);
  };

  return (
    <Button
      onClick={backFn}
      type="button"
      variant="ghost"
      className="my-[25px]"
    >
      <ArrowLeft className="h-4 w-4" />
      {/* P-07: texto via i18n (era hardcoded em pt-BR) */}
      <span>{exibirTexto("Voltar", "Back")}</span>
    </Button>
  );
};

export default BackToArtifactsPageButton;

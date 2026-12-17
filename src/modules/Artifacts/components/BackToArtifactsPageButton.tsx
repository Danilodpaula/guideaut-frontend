import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import useDefault from "../hooks/useDefault";

const BackToArtifactsPageButton = ({ path }: { path: string }) => {
  const { navigate } = useDefault();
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
      <span>Voltar</span>
    </Button>
  );
};

export default BackToArtifactsPageButton;

import { Button } from "@/components/ui/button";
import { Navigate, useParams } from "react-router-dom";
import useDefault from "../hooks/useDefault";
import useAuthGuard from "../hooks/useAuthGuard";
import { artifacts } from "../i18n/artifacts";

const Artifacts = () => {
  useAuthGuard();
  const { navigate, exibirTexto } = useDefault();
  const { artifactId } = useParams<{ artifactId: string }>();
  const artifact = artifacts.find((item) => item.path === artifactId);

  if (!artifact) {
    return <Navigate to={`/artifacts/${artifacts[0].path}`} replace />;
  }

  const ComponentHome = artifact.home;

  return (
    <div className="flex-1 w-full min-w-0 mx-auto max-w-[96rem] 3xl:max-w-[110rem] 4xl:max-w-[140rem] space-y-4 p-4 sm:space-y-6 sm:p-6 lg:p-8 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {exibirTexto("Artefatos do ProAut", "ProAut Artifacts")}
        </h1>
        <p className="text-muted-foreground mt-2">
          {exibirTexto(
            "Templates e modelos para conduzir o processo de prototipação",
            "Templates and models to conduct the prototyping process",
          )}
        </p>
      </div>
      <div className="w-full max-w-3xl 2xl:max-w-4xl 3xl:max-w-5xl 4xl:max-w-6xl mx-auto mt-4 sm:mt-6">
        {artifact.id < 3 && (
          <Button
            onClick={() => navigate(`/${artifact.path}/create`)}
            className="mb-[20px] mt-[10px]"
          >
            {exibirTexto(artifact.title.pt, artifact.title.en)}
          </Button>
        )}
        <ComponentHome
          goToScripts={() => navigate(`/artifacts/${artifacts[3].path}`)}
        />
      </div>
    </div>
  );
};

export default Artifacts;

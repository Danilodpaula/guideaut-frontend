import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CircleUserRound } from "lucide-react";
import { useFormContext } from "react-hook-form";
import useDefault from "../../hooks/useDefault";
import { languages } from "../../i18n/autistic-languages";
import { genders } from "../../i18n/genders";
import ExportPDFButton from "../../components/ExportPDFButton";
import VGA from "./VGA";

// P-27 (iter. 2): cartões responsivos com altura por conteúdo (grid auto-flow)
// no lugar do grid fixo grid-rows-6/grid-cols-6 que deixava 60-80% vazio
const PersonaCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded border-2 border-primary p-4 h-fit">
    <h2 className="font-bold mb-2">{title}:</h2>
    <ul className="list-disc pl-5 space-y-1">{children}</ul>
  </div>
);

// P-27: header compacto da persona (avatar + dados em linha)
const PersonaHeader = () => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();

  const gender = genders.find((gender) => gender.id === watch("gender"));
  const lang = languages.find((l) => l.id === watch("language"));

  return (
    <div className="rounded border-2 border-primary p-4 flex flex-col sm:flex-row items-center gap-4 h-fit">
      <CircleUserRound className="h-24 w-24 shrink-0" aria-hidden="true" />
      <div className="grid w-full gap-x-6 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-5">
        <p>
          <span className="font-bold">{exibirTexto("Nome: ", "Name: ")}</span>
          <span className="break-all">{watch("name")}</span>
        </p>
        <p>
          <span className="font-bold">{exibirTexto("Idade: ", "Age: ")}</span>
          {watch("age")}
        </p>
        <p>
          <span className="font-bold">
            {exibirTexto("Gênero: ", "Gender: ")}
          </span>
          {exibirTexto(gender.pt, gender.en)}
        </p>
        <p>
          <span className="font-bold">
            {exibirTexto("Linguagem: ", "Language: ")}
          </span>
          {exibirTexto(lang.pt, lang.en)}
        </p>
        <p>
          <span className="font-bold">
            {exibirTexto("Nível de Suporte: ", "Support Level: ")}
          </span>
          {watch("supportLevel")}
        </p>
      </div>
    </div>
  );
};

const FirstModel = () => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();

  return (
    <div className="flex flex-col gap-4">
      <PersonaHeader />
      <div className="grid gap-4 items-start lg:grid-cols-3">
        <PersonaCard
          title={exibirTexto("Atividades que Acalmam", "Calming Activities")}
        >
          {watch("calmingActivities").map((activity: string) => (
            <li key={activity} className="break-all">
              {activity}
            </li>
          ))}
        </PersonaCard>
        <PersonaCard
          title={exibirTexto(
            "Atividades que Estressam",
            "Stressful Activities",
          )}
        >
          {watch("stressfulActivities").map((activity: string) => (
            <li key={activity} className="break-all">
              {activity}
            </li>
          ))}
        </PersonaCard>
        <div className="rounded border-2 border-primary p-4 h-fit">
          <h2 className="font-bold mb-2">
            {exibirTexto("Características Gerais", "General Characteristics")}:
          </h2>
          <div className="h-3" />
          <VGA
            interactionList={watch("interaction")}
            cognitionList={watch("cognition")}
            communicationList={watch("communication")}
            behaviorList={watch("behavior")}
          />
        </div>
        <PersonaCard title={exibirTexto("Aspectos Sociais", "Social Aspects")}>
          {watch("socialAspects").map((aspect: string) => (
            <li key={aspect} className="break-all">
              {aspect}
            </li>
          ))}
        </PersonaCard>
        <PersonaCard
          title={exibirTexto("Estereótipos ou Manias", "Stereotypes or Quirks")}
        >
          {watch("stereotypes").map((stereotype: string) => (
            <li key={stereotype} className="break-all">
              {stereotype}
            </li>
          ))}
        </PersonaCard>
        <PersonaCard
          title={exibirTexto("Aspectos de Software", "Software Aspects")}
        >
          {watch("softwareAspects").map((aspect: string) => (
            <li key={aspect} className="break-all">
              {aspect}
            </li>
          ))}
        </PersonaCard>
      </div>
    </div>
  );
};

const SecondModel = () => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();

  return (
    <div className="flex flex-col gap-4">
      <PersonaHeader />
      <div className="grid gap-4 items-start md:grid-cols-2">
        <div className="rounded border-2 border-primary p-4 h-fit">
          <h2 className="font-bold mb-2">
            {exibirTexto("Características Gerais", "General Characteristics")}:
          </h2>
          <div className="h-3" />
          <VGA
            interactionList={watch("interaction")}
            cognitionList={watch("cognition")}
            communicationList={watch("communication")}
            behaviorList={watch("behavior")}
          />
        </div>
        <div className="rounded border-2 border-primary p-4 h-fit">
          <h2 className="font-bold mb-2">{exibirTexto("Sobre", "About")}:</h2>
          <p className="break-all whitespace-pre-line">{watch("about")}</p>
        </div>
      </div>
    </div>
  );
};

const PersonaConfirmation = () => {
  const { contentRef } = useDefault();
  const { watch } = useFormContext();

  return (
    <div className="mx-auto mt-[30px]">
      <Card className="flex flex-col" ref={contentRef}>
        <CardHeader></CardHeader>
        <CardContent>
          {watch("model") === "1" && <FirstModel />}
          {watch("model") === "2" && <SecondModel />}
        </CardContent>
      </Card>
      <div className="mt-[25px]">
        <ExportPDFButton
          filename={`persona_${watch("name")}_${Date.now()}`}
          pageRef={contentRef}
        />
      </div>
    </div>
  );
};

export default PersonaConfirmation;

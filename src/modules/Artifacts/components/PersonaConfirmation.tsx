import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CircleUserRound } from "lucide-react";
import { useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";
import { languages } from "../i18n/autistic-languages";
import { genders } from "../i18n/genders";
import { findPersonaOption, findSupportLevel } from "../i18n/persona";
import ExportPDFButton from "./ExportPDFButton";
import VGA from "./VGA";

const FirstModel = () => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();

  const gender = genders.find((gender) => gender.id === watch("gender"));
  const lang = languages.find((l) => l.id === watch("language"));
  const supportLevel = findSupportLevel(watch("supportLevel"));

  // Opções fixas são gravadas como id; traduz o rótulo na exibição
  const labelOf = (value: string) => {
    const option = findPersonaOption(value);
    return option ? (exibirTexto(option.pt, option.en) ?? option.pt) : value;
  };

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-rows-6 md:grid-cols-6 md:gap-5">
      <div className="border-2 border-primary p-5 rounded md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-4">
        <h2 className="font-bold">
          {exibirTexto("Atividades que Acalmam", "Calming Activities")}:
        </h2>
        {watch("calmingActivities").map((activity) => {
          return (
            <p key={activity} className="break-all">
              - {labelOf(activity)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-3 md:col-end-5 md:row-start-1 md:row-end-3">
        <h2 className="font-bold">
          {exibirTexto("Aspectos Sociais", "Social Aspects")}:
        </h2>
        {watch("socialAspects").map((aspect) => {
          return (
            <p key={aspect} className="break-all">
              - {labelOf(aspect)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-5 md:col-end-7 md:row-start-1 md:row-end-4">
        <h2 className="font-bold mb-5">
          {exibirTexto("Características Gerais", "General Characteristics")}:
        </h2>
        <h2 className="font-bold">
          {exibirTexto("Linguagem: ", "Language: ")}
        </h2>
        <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
        <h2 className="font-bold">
          {exibirTexto("Nível de Suporte: ", "Support Level: ")}
        </h2>
        <p className="break-all">
          {supportLevel
            ? exibirTexto(supportLevel.pt, supportLevel.en)
            : watch("supportLevel")}
        </p>
        <div className="h-3" />
        <VGA
          interactionList={watch("interaction")}
          cognitionList={watch("cognition")}
          communicationList={watch("communication")}
          behaviorList={watch("behavior")}
        />
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-3 md:col-end-5 md:row-start-3 md:row-end-5">
        <div className="flex flex-col items-center justify-center gap-3">
          <CircleUserRound className="w-52 h-52" />
          <div className="flex flex-col items-center justify-center">
            <h2 className="font-bold">{exibirTexto("Nome: ", "Name: ")}</h2>
            <p className="break-all">{watch("name")}</p>
            <h2 className="font-bold">{exibirTexto("Idade: ", "Age: ")}</h2>
            <p className="break-all">{watch("age")}</p>
            <h2 className="font-bold">{exibirTexto("Gênero: ", "Gender: ")}</h2>
            <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
          </div>
        </div>
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-7">
        <h2 className="font-bold">
          {exibirTexto("Atividades que Estressam", "Stressful Activities")}:
        </h2>
        {watch("stressfulActivities").map((activity) => {
          return (
            <p key={activity} className="break-all">
              - {labelOf(activity)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-3 md:col-end-5 md:row-start-5 md:row-end-7">
        <h2 className="font-bold">
          {exibirTexto("Estereótipos ou Manias", "Stereotypes or Quirks")}:
        </h2>
        {watch("stereotypes").map((stereotype) => {
          return (
            <p key={stereotype} className="break-all">
              - {labelOf(stereotype)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-5 md:col-end-7 md:row-start-4 md:row-end-7">
        <h2 className="font-bold">
          {exibirTexto("Aspectos de Software", "Software Aspects")}:
        </h2>
        {watch("softwareAspects").map((aspect) => {
          return (
            <p key={aspect} className="break-all">
              - {labelOf(aspect)}
            </p>
          );
        })}
      </div>
    </div>
  );
};

const SecondModel = () => {
  const { exibirTexto } = useDefault();
  const { watch } = useFormContext();

  const gender = genders.find((gender) => gender.id === watch("gender"));
  const lang = languages.find((l) => l.id === watch("language"));
  const supportLevel = findSupportLevel(watch("supportLevel"));

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-rows-1 md:grid-cols-3 md:gap-5">
      <div className="border-2 border-primary p-5 rounded">
        <h2 className="font-bold mb-5">
          {exibirTexto("Características Gerais", "General Characteristics")}:
        </h2>
        <h2 className="font-bold">
          {exibirTexto("Linguagem: ", "Language: ")}
        </h2>
        <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
        <h2 className="font-bold">
          {exibirTexto("Nível de Suporte: ", "Support Level: ")}
        </h2>
        <p className="break-all">
          {supportLevel
            ? exibirTexto(supportLevel.pt, supportLevel.en)
            : watch("supportLevel")}
        </p>
        <div className="h-3" />
        <VGA
          interactionList={watch("interaction")}
          cognitionList={watch("cognition")}
          communicationList={watch("communication")}
          behaviorList={watch("behavior")}
        />
      </div>
      <div className="border-2 border-primary p-5 rounded">
        <div className="flex flex-col items-center justify-center gap-3">
          <CircleUserRound className="w-52 h-52" />
          <div className="flex flex-col items-center justify-center">
            <h2 className="font-bold">{exibirTexto("Nome: ", "Name: ")}</h2>
            <p className="break-all">{watch("name")}</p>
            <h2 className="font-bold">{exibirTexto("Idade: ", "Age: ")}</h2>
            <p className="break-all">{watch("age")}</p>
            <h2 className="font-bold">{exibirTexto("Gênero: ", "Gender: ")}</h2>
            <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
          </div>
        </div>
      </div>
      <div className="border-2 border-primary p-5 rounded">
        <h2 className="font-bold">{exibirTexto("Sobre", "About")}:</h2>
        <p className="break-all">{watch("about")}</p>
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

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CircleUserRound } from "lucide-react";
import { useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";
import { languages } from "../i18n/autistic-languages";
import { genders } from "../i18n/genders";
import { findPersonaOption, findSupportLevel } from "../i18n/persona";
import { useI18n } from "@/core/i18n/I18nContext";
import ExportPDFButton from "./ExportPDFButton";
import VGA from "./VGA";

const FirstModel = () => {
  const { exibirTexto } = useDefault();
  const { t } = useI18n();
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
        <h2 className="font-bold">{t("persona.calmingActivities")}:</h2>
        {watch("calmingActivities").map((activity) => {
          return (
            <p key={activity} className="break-all">
              - {labelOf(activity)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-3 md:col-end-5 md:row-start-1 md:row-end-3">
        <h2 className="font-bold">{t("persona.socialAspects")}:</h2>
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
          {t("persona.generalCharacteristics")}:
        </h2>
        <h2 className="font-bold">{t("persona.languageField")}</h2>
        <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
        <h2 className="font-bold">{t("persona.supportLevelField")}</h2>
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
          <CircleUserRound className="w-24 h-24 md:w-52 md:h-52" />
          <div className="flex flex-col items-center justify-center">
            <h2 className="font-bold">{t("persona.nameField")}</h2>
            <p className="break-all">{watch("name")}</p>
            <h2 className="font-bold">{t("persona.ageField")}</h2>
            <p className="break-all">{watch("age")}</p>
            <h2 className="font-bold">{t("persona.genderField")}</h2>
            <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
          </div>
        </div>
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-7">
        <h2 className="font-bold">{t("persona.stressfulActivities")}:</h2>
        {watch("stressfulActivities").map((activity) => {
          return (
            <p key={activity} className="break-all">
              - {labelOf(activity)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-3 md:col-end-5 md:row-start-5 md:row-end-7">
        <h2 className="font-bold">{t("persona.stereotypes")}:</h2>
        {watch("stereotypes").map((stereotype) => {
          return (
            <p key={stereotype} className="break-all">
              - {labelOf(stereotype)}
            </p>
          );
        })}
      </div>
      <div className="border-2 border-primary p-5 rounded md:col-start-5 md:col-end-7 md:row-start-4 md:row-end-7">
        <h2 className="font-bold">{t("persona.softwareAspects")}:</h2>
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
  const { t } = useI18n();
  const { watch } = useFormContext();

  const gender = genders.find((gender) => gender.id === watch("gender"));
  const lang = languages.find((l) => l.id === watch("language"));
  const supportLevel = findSupportLevel(watch("supportLevel"));

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-rows-1 md:grid-cols-3 md:gap-5">
      <div className="border-2 border-primary p-5 rounded">
        <h2 className="font-bold mb-5">
          {t("persona.generalCharacteristics")}:
        </h2>
        <h2 className="font-bold">{t("persona.languageField")}</h2>
        <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
        <h2 className="font-bold">{t("persona.supportLevelField")}</h2>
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
          <CircleUserRound className="w-24 h-24 md:w-52 md:h-52" />
          <div className="flex flex-col items-center justify-center">
            <h2 className="font-bold">{t("persona.nameField")}</h2>
            <p className="break-all">{watch("name")}</p>
            <h2 className="font-bold">{t("persona.ageField")}</h2>
            <p className="break-all">{watch("age")}</p>
            <h2 className="font-bold">{t("persona.genderField")}</h2>
            <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
          </div>
        </div>
      </div>
      <div className="border-2 border-primary p-5 rounded">
        <h2 className="font-bold">{t("persona.about")}:</h2>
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

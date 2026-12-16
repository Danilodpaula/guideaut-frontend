import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CircleUserRound } from "lucide-react";
import { useEffect } from "react";
import { useI18n } from "@/core/i18n/I18nContext";
import BackToArtifactsPageButton from "../components/BackToArtifactsPageButton";
import ExportPersonaPdfButton from "../components/ExportPersonaPdfButton";
import VGA from "../components/VGA";
import useAuthGuard from "../hooks/useAuthGuard";
import useDefault from "../hooks/useDefault";
import usePersonaApi from "../hooks/usePersonaApi";
import { languages } from "../i18n/autistic-languages";
import { genders } from "../i18n/genders";
import { findPersonaOption, findSupportLevel } from "../i18n/persona";

const Persona = () => {
  useAuthGuard();
  const { id, exibirTexto } = useDefault();
  const { t } = useI18n();
  const { findOnePersona } = usePersonaApi({ id: id });
  const { isFetching, data, isError, refetch } = findOnePersona;

  useEffect(() => {
    refetch();
  }, [refetch]);

  if (isFetching) {
    return <p>{t("common.loading")}</p>;
  }

  if (isError) {
    return <p>{t("persona.somethingWentWrong")}</p>;
  }

  if (!data) {
    return <p>{t("persona.noPersonaFound")}</p>;
  }

  const gender = genders.find((gender) => gender.id === data.gender);
  const lang = languages.find((l) => l.id === data.language);

  const FirstModel = () => {
    const gender = genders.find((gender) => gender.id === data.gender);
    const lang = languages.find((l) => l.id === data.language);

    // Opções fixas são gravadas como id; traduz o rótulo na exibição
    const labelOf = (value: string) => {
      const option = findPersonaOption(value);
      return option ? (exibirTexto(option.pt, option.en) ?? option.pt) : value;
    };

    return (
      <div className="grid grid-cols-1 gap-3 md:grid-rows-6 md:grid-cols-6 md:gap-5">
        <div className="md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-4 border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.calmingActivities")}:</h2>
          {data.calmingActivities.map((activity) => {
            return (
              <p key={activity} className="break-all">
                - {labelOf(activity)}
              </p>
            );
          })}
        </div>
        <div className="md:col-start-3 md:col-end-5 md:row-start-1 md:row-end-3 border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.socialAspects")}:</h2>
          {data.socialAspects.map((aspect) => {
            return (
              <p key={aspect} className="break-all">
                - {labelOf(aspect)}
              </p>
            );
          })}
        </div>
        <div className="md:col-start-5 md:col-end-7 md:row-start-1 md:row-end-4 border-2 border-primary p-5 rounded">
          <h2 className="font-bold mb-5">
            {t("persona.generalCharacteristics")}:
          </h2>
          <h2 className="font-bold">{t("persona.languageField")}</h2>
          <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
          <h2 className="font-bold">{t("persona.supportLevelField")}</h2>
          <p className="break-all">
            {(() => {
              const level = findSupportLevel(data.supportLevel);
              return level
                ? exibirTexto(level.pt, level.en)
                : data.supportLevel;
            })()}
          </p>
          <div className="h-3" />
          <VGA
            interactionList={data.interaction}
            cognitionList={data.cognition}
            communicationList={data.communication}
            behaviorList={data.behavior}
          />
        </div>
        <div className="md:col-start-3 md:col-end-5 md:row-start-3 md:row-end-5 border-2 border-primary p-5 rounded">
          <div className="flex flex-col items-center justify-center gap-3">
            <CircleUserRound className="w-24 h-24 md:w-52 md:h-52" />
            <div className="flex flex-col items-center justify-center">
              <h2 className="font-bold">{t("persona.nameField")}</h2>
              <p className="break-all">{data.name}</p>
              <h2 className="font-bold">{t("persona.ageField")}</h2>
              <p className="break-all">{data.age}</p>
              <h2 className="font-bold">{t("persona.genderField")}</h2>
              <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
            </div>
          </div>
        </div>
        <div className="md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-7 border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.stressfulActivities")}:</h2>
          {data.stressfulActivities.map((activity) => {
            return (
              <p key={activity} className="break-all">
                - {labelOf(activity)}
              </p>
            );
          })}
        </div>
        <div className="md:col-start-3 md:col-end-5 md:row-start-5 md:row-end-7 border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.stereotypes")}:</h2>
          {data.stereotypes.map((stereotype) => {
            return (
              <p key={stereotype} className="break-all">
                - {labelOf(stereotype)}
              </p>
            );
          })}
        </div>
        <div className="md:col-start-5 md:col-end-7 md:row-start-4 md:row-end-7 border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.softwareAspects")}:</h2>
          {data.softwareAspects.map((aspect) => {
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
    const gender = genders.find((gender) => gender.id === data.gender);
    const lang = languages.find((l) => l.id === data.language);
    const level = findSupportLevel(data.supportLevel);

    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
        <div className="border-2 border-primary p-5 rounded">
          <h2 className="font-bold mb-5">
            {t("persona.generalCharacteristics")}:
          </h2>
          <h2 className="font-bold">{t("persona.languageField")}</h2>
          <p className="break-all">{exibirTexto(lang.pt, lang.en)}</p>
          <h2 className="font-bold">{t("persona.supportLevelField")}</h2>
          <p className="break-all">
            {level ? exibirTexto(level.pt, level.en) : data.supportLevel}
          </p>
          <div className="h-3" />
          <VGA
            interactionList={data.interaction}
            cognitionList={data.cognition}
            communicationList={data.communication}
            behaviorList={data.behavior}
          />
        </div>
        <div className="border-2 border-primary p-5 rounded">
          <div className="flex flex-col items-center justify-center gap-3">
            <CircleUserRound className="w-24 h-24 md:w-52 md:h-52" />
            <div className="flex flex-col items-center justify-center">
              <h2 className="font-bold">{t("persona.nameField")}</h2>
              <p className="break-all">{data.name}</p>
              <h2 className="font-bold">{t("persona.ageField")}</h2>
              <p className="break-all">{data.age}</p>
              <h2 className="font-bold">{t("persona.genderField")}</h2>
              <p className="break-all">{exibirTexto(gender.pt, gender.en)}</p>
            </div>
          </div>
        </div>
        <div className="border-2 border-primary p-5 rounded">
          <h2 className="font-bold">{t("persona.about")}:</h2>
          <p className="break-all">{data.about}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl 2xl:max-w-7xl 3xl:max-w-[90rem] 4xl:max-w-[110rem] p-3 sm:p-6">
      <BackToArtifactsPageButton value="1" />
      <Card className="flex flex-col mt-[20px]">
        {/* h1 da página: o nome da persona (sr-only para não alterar o layout do PDF) (issue #41) */}
        <h1 className="sr-only">{data.name}</h1>
        <CardHeader></CardHeader>
        <CardContent>
          {data && data.model === "1" && <FirstModel />}
          {data && data.model === "2" && <SecondModel />}
        </CardContent>
      </Card>
      <div className="mt-[25px]">
        {/* PDF server-side: texto real e acessível. No preview (não salvo,
           na confirmação do wizard) segue o html2pdf client-side. */}
        <ExportPersonaPdfButton
          id={id ?? ""}
          filename={`persona_${data.name}`}
        />
      </div>
    </div>
  );
};

export default Persona;

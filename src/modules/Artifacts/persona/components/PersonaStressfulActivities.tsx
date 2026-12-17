import { Controller, useFormContext } from "react-hook-form";
import useDefault from "../../hooks/useDefault";
import StepRequirement from "../../components/StepRequirement";
import { defaultStressfulActivities } from "../../i18n/persona";
import PersonaAddOption from "./PersonaAddOption";

const PersonaStressfulActivities = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-[10px]">
      <h2 className="flex-1 font-bold">
        {/* P-29 (iter. 2): remove espaço inicial da string */}
        {exibirTexto("Atividades que estressam", "Stressful Activities")}
        <StepRequirement
          field="stressfulActivities"
          pt="Inclua ao menos 1 opção! Ou apenas escreva: Nada"
          en="Include at least 1 option! Or just write: Nothing"
        />
      </h2>
      {/* P-29 (iter. 2): instrução é texto de apoio, não heading <h2> */}
      <p className="text-[hsl(var(--muted-strong-foreground))]">
        {exibirTexto(
          "Informe as atividades que estressam a persona",
          "Report the activities that stress the persona",
        )}
      </p>
      <Controller
        name="stressfulActivities"
        control={control}
        render={({ field: { value: values, onChange } }) => {
          return (
            <PersonaAddOption
              fieldName="stressfulActivities"
              fieldOptions={defaultStressfulActivities}
              fixedValuesText={exibirTexto(
                "Atividades do GuideAut",
                "Activities from GuideAut",
              )}
              inputPlaceholder={exibirTexto(
                "Escreva uma atividade que estressa",
                "Write a stressful activity",
              )}
              includedValues={values}
              setIncludedValues={onChange}
              includedValuesText={exibirTexto(
                "Atividades Selecionadas",
                "Selected Activities",
              )}
            />
          );
        }}
      />
    </div>
  );
};

export default PersonaStressfulActivities;

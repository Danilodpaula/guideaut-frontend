import { Controller, useFormContext } from "react-hook-form";
import useDefault from "../../hooks/useDefault";
import StepRequirement from "../../components/StepRequirement";
import { defaultSoftwareAspects } from "../../i18n/persona";
import PersonaAddOption from "./PersonaAddOption";

const PersonaSoftwareAspects = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-[10px]">
      <h2 className="flex-1 font-bold">
        {/* P-29 (iter. 2): remove espaço inicial da string */}
        {exibirTexto("Aspectos de Software", "Software Aspects")}
        <StepRequirement
          field="softwareAspects"
          pt="Inclua ao menos 1 opção! Ou apenas escreva: Nada"
          en="Include at least 1 option! Or just write: Nothing"
        />
      </h2>
      {/* P-29 (iter. 2): instrução é texto de apoio, não heading <h2> */}
      <p className="text-[hsl(var(--muted-strong-foreground))]">
        {exibirTexto(
          "Informe os aspectos de software da persona",
          "Report the persona's software aspects",
        )}
      </p>
      <Controller
        name="softwareAspects"
        control={control}
        render={({ field: { value: values, onChange } }) => {
          return (
            <PersonaAddOption
              fieldName="softwareAspects"
              fieldOptions={defaultSoftwareAspects}
              fixedValuesText={exibirTexto(
                "Aspectos tecnológicos de software do GuideAut",
                "Technological software aspects from GuideAut",
              )}
              inputPlaceholder={exibirTexto(
                "Escreva um aspecto tecnológico ou de software",
                "Describe a technological or software-related aspect",
              )}
              includedValues={values}
              setIncludedValues={onChange}
              includedValuesText={exibirTexto(
                "Aspectos Selecionados",
                "Selected Aspects",
              )}
            />
          );
        }}
      />
    </div>
  );
};

export default PersonaSoftwareAspects;

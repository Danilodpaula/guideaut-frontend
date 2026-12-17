import PersonalData from "../components/PersonalData";
import PersonaGeneralCharacteristics from "../components/PersonaGeneralCharacteristics";
import useDefault from "../hooks/useDefault";

const PersonaDemographicData = () => {
  const { exibirTexto } = useDefault();

  return (
    <div className="flex flex-col gap-[10px]">
      <PersonalData />
      <h2 className="flex-1 mt-6 mb-[10px] font-bold">
        {exibirTexto("Características Gerais", "General Characteristics")}
      </h2>
      <PersonaGeneralCharacteristics />
    </div>
  );
};

export default PersonaDemographicData;

import useDefault from "../../hooks/useDefault";
import { welcome, modelDescriptions } from "../../i18n/persona";

const PersonaCreateWelcome = () => {
  const { exibirTexto } = useDefault();
  return (
    <div className="space-y-4">
      {/* P-11: instruções com hierarquia (títulos por modelo) e parágrafos curtos */}
      <p>{exibirTexto(welcome[0].pt, welcome[0].en)}</p>
      <div className="space-y-3">
        {modelDescriptions.map((model) => (
          <section key={model.id}>
            <h3 className="font-bold">
              {exibirTexto(model.label.pt, model.label.en)}
            </h3>
            <p className="mt-2 text-justify">
              {exibirTexto(model.pt, model.en)}
            </p>
          </section>
        ))}
      </div>
      <p>{exibirTexto(welcome[1].pt, welcome[1].en)}</p>
    </div>
  );
};

export default PersonaCreateWelcome;

import { useState } from "react";
import { PersonaOption } from "../i18n/persona";

const usePersonaDefaultValues = ({
  defaultOptions,
}: {
  defaultOptions: PersonaOption[];
}) => {
  const [defaultValues, setDefaultValues] = useState(defaultOptions);

  const filterValues = (selectedOptions: string[]) => {
    const filtered = defaultOptions.filter((o) => {
      // pt/en permanecem na checagem para dados legados gravados
      // antes das opções terem id (texto traduzido salvo direto)
      return (
        !selectedOptions.includes(o.id) &&
        !selectedOptions.includes(o.en) &&
        !selectedOptions.includes(o.pt)
      );
    });
    setDefaultValues(filtered);
  };

  return {
    defaultValues,
    filterValues,
  };
};

export default usePersonaDefaultValues;

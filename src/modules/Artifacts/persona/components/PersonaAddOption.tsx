import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import useDefault from "../../hooks/useDefault";
import usePersonaDefaultValues from "../hooks/usePersonaDefaultValues";
import RemoveOptionAlertDialog from "../../components/RemoveOptionAlertDialog";

interface Props {
  fieldName: string;
  fieldOptions: { en: string; pt: string }[];
  fixedValuesText: string;
  inputPlaceholder: string;
  includedValues: string[];
  setIncludedValues: (value: string[]) => void;
  includedValuesText: string;
}

const PersonaAddOption = ({
  fieldName,
  fieldOptions,
  includedValues,
  setIncludedValues,
  fixedValuesText,
  includedValuesText,
  inputPlaceholder,
}: Props) => {
  const { exibirTexto } = useDefault();
  const [inputValue, setInputValue] = useState("");

  const { watch } = useFormContext();

  const watchValue = watch(fieldName);

  const { defaultValues: fixedValues, filterValues } = usePersonaDefaultValues({
    defaultOptions: fieldOptions,
  });

  useEffect(() => {
    filterValues(watchValue);
  }, [watchValue]);

  const add = () => {
    const input = inputValue.trim();

    const validSize = input.length >= 3 && input.length <= 200;

    const notWritten = !includedValues.includes(input);

    const valid = validSize && notWritten;

    if (valid) {
      setIncludedValues([...includedValues, input]);
      setInputValue("");
    } else if (!validSize) {
      toast.error(
        exibirTexto(
          "Mínimo: 3 caracteres / Máximo: 200 caracteres",
          "Minimum: 3 characters / Maximum: 200 characters",
        ),
      );
    } else if (!notWritten) {
      toast.error(
        exibirTexto(
          "Esse item já está na lista!",
          "This item is already in the list!",
        ),
      );
    }
  };

  return (
    <div>
      {/* P-20 (iter. 2): Enter no input também adiciona (convenção de web forms) */}
      <div className="flex flex-row gap-[15px]">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={inputPlaceholder}
        />
        <Button
          onClick={add}
          type="button"
          className="bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))] hover:brightness-95"
        >
          {exibirTexto("Adiciona", "Add")}
        </Button>
      </div>
      {/* P-08: grid responsiva (1 coluna em mobile) em vez de colunas fixas w-[300px] */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-[20px] items-start">
        <div className="flex flex-col items-center gap-2">
          <h2 className="flex-1 font-bold">{fixedValuesText}</h2>
          <div className="flex flex-col w-full p-4 border rounded mb-4 gap-[20px] min-h-40">
            {fixedValues.map((value, i) => (
              <div key={i} className="flex justify-between items-center gap-3">
                <p className="text-left">{exibirTexto(value.pt, value.en)}</p>
                {/* P-19 (iter. 2): adicionar em 1 clique (sem AlertDialog);
                    item sai da lista e aparece na coluna de selecionados */}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIncludedValues([
                      ...includedValues,
                      exibirTexto(value.pt, value.en),
                    ]);
                  }}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">
                    {exibirTexto("Adicionar ", "Add ") +
                      exibirTexto(value.pt, value.en)}
                  </span>
                </Button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <h2 className="flex-1 font-bold">
            {includedValuesText}{" "}
            {/* P-21 (iter. 2): contador do passo no lugar do aviso vermelho permanente */}
            <span className="text-sm font-semibold tabular-nums text-[hsl(var(--muted-strong-foreground))]">
              ({includedValues.length})
            </span>
          </h2>
          <div className="flex flex-col w-full p-4 border rounded mb-4 gap-[20px] min-h-40">
            {/* P-22 (iter. 2): empty state orientado (sem referência a direção) */}
            {includedValues.length === 0 && (
              <p className="text-sm text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(
                  "Nenhum item selecionado ainda. Escolha um item sugerido ou digite um novo no campo acima.",
                  "No items selected yet. Choose a suggested item or type a new one in the field above.",
                )}
              </p>
            )}
            {includedValues.map((value, i) => (
              <div key={i} className="flex justify-between items-center gap-3">
                <p className="text-left break-all">{value}</p>
                <RemoveOptionAlertDialog
                  onClick={() => {
                    setIncludedValues(
                      includedValues.filter((val) => val !== value),
                    );
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaAddOption;

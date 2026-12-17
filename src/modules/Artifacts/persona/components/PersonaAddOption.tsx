import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import useDefault from "../../hooks/useDefault";
import usePersonaDefaultValues from "../hooks/usePersonaDefaultValues";
import AddOptionAlertDialog from "../../components/AddOptionAlertDialog";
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
      <div className="flex flex-row gap-[15px]">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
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
            {fixedValues.map((value, i) => {
              return (
                <div key={i} className="flex justify-between">
                  <p className="text-left">{exibirTexto(value.pt, value.en)}</p>
                  <AddOptionAlertDialog
                    onClick={() => {
                      setIncludedValues([
                        ...includedValues,
                        exibirTexto(value.pt, value.en),
                      ]);
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <h2 className="flex-1 font-bold">{includedValuesText}</h2>
          <div className="flex flex-col w-full p-4 border rounded mb-4 gap-[20px] min-h-40">
            {includedValues.map((value, i) => {
              return (
                <div key={i} className="flex justify-between">
                  <p className="text-left break-all">{value}</p>
                  <RemoveOptionAlertDialog
                    onClick={() => {
                      setIncludedValues(
                        includedValues.filter((val) => val !== value),
                      );
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaAddOption;

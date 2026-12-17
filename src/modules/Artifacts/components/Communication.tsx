import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Controller, useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";
import StepRequirement from "./StepRequirement";
import { communicationOptions } from "../i18n/communication-options";

const Communication = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();
  return (
    <div>
      <h2 className="flex-1 mb-[10px] font-bold">
        {/* P-29 (iter. 2): remove espaço inicial da string */}
        {exibirTexto("Comunicação", "Communication")}
        <StepRequirement
          field="communication"
          pt="Inclua ao menos 1 opção!"
          en="Include at least 1 option!"
        />
      </h2>
      <Controller
        name={"communication"}
        control={control}
        render={({ field: { value, onChange } }) => (
          <div className="flex flex-col gap-[10px]">
            {communicationOptions.map((option) => {
              const checked = value.includes(option.id);
              return (
                <Label
                  key={option.id}
                  className="flex items-start gap-2 font-normal leading-snug"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        onChange([...value, option.id]);
                      } else {
                        onChange(value.filter((v: string) => v !== option.id));
                      }
                    }}
                  />
                  <span>{exibirTexto(option.pt, option.en)}</span>
                </Label>
              );
            })}
          </div>
        )}
      />
    </div>
  );
};

export default Communication;

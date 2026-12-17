import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";
import { useState } from "react";
import useDefault from "../hooks/useDefault";
import { genders } from "../i18n/genders";

const PersonalData = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();

  // P-23 (iter. 2): validação inline em blur — o erro dos campos demográficos
  // é descoberto no passo 3, não no submit final (mesmas regras do zod)
  const [nameError, setNameError] = useState<string | null>(null);
  const [ageError, setAgeError] = useState<string | null>(null);

  const validateName = (value: string) => {
    if (value.trim().length < 3) {
      setNameError(
        exibirTexto(
          "O nome deve ter pelo menos 3 caracteres!",
          "Name must be at least 3 characters long!",
        ),
      );
    } else if (value.length > 200) {
      setNameError(
        exibirTexto("Texto muito longo! (nome)", "Text is too long! (name)"),
      );
    } else {
      setNameError(null);
    }
  };

  const validateAge = (value: string) => {
    if (!value) {
      setAgeError(
        exibirTexto("Digite uma idade válida!", "Enter a valid age!"),
      );
      return;
    }
    const age = Number(value);
    if (!Number.isInteger(age) || age < 0 || age > 120) {
      setAgeError(
        exibirTexto(
          "A idade deve ser um número inteiro entre 0 e 120!",
          "Age must be an integer between 0 and 120!",
        ),
      );
    } else {
      setAgeError(null);
    }
  };

  return (
    <div className="flex flex-col gap-[10px]">
      <h2 className="flex-1 mb-[10px] font-bold">
        {/* P-29 (iter. 2): remove espaço inicial da string */}
        {exibirTexto("Dados Demográficos", "Demographic Data")}
      </h2>
      <Label htmlFor="name">
        {exibirTexto(
          "Qual é o nome da persona autista?",
          "What is the name of the autistic persona?",
        )}
      </Label>
      <Controller
        name={"name"}
        control={control}
        render={({ field: { onChange, value } }) => (
          <>
            <Input
              id="name"
              type="text"
              value={value}
              // P-23: aria-invalid + mensagem por campo anunciável
              aria-invalid={nameError ? true : undefined}
              aria-describedby={nameError ? "name-error" : undefined}
              onChange={(e) => {
                onChange(e.target.value);
                // P-23: erro já exibido é limpo assim que o valor fica válido
                if (nameError) validateName(e.target.value);
              }}
              onBlur={(e) => validateName(e.target.value)}
            />
            {nameError && (
              <p
                id="name-error"
                className="text-sm font-medium text-destructive"
              >
                {nameError}
              </p>
            )}
          </>
        )}
      />
      <Label htmlFor="age">
        {exibirTexto("E qual é a idade?", "And what is their age?")}
      </Label>
      <Controller
        name={"age"}
        control={control}
        render={({ field: { onChange, value } }) => (
          <>
            <Input
              // P-30 (iter. 2): inputMode mobile, limites explícitos e
              // sem type=number (o scroll do mouse alterava o valor)
              id="age"
              type="text"
              inputMode="numeric"
              value={value}
              aria-invalid={ageError ? true : undefined}
              aria-describedby={ageError ? "age-error" : undefined}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                onChange(digits);
                if (ageError) validateAge(digits);
              }}
              onBlur={(e) => validateAge(e.target.value)}
            />
            {ageError && (
              <p
                id="age-error"
                className="text-sm font-medium text-destructive"
              >
                {ageError}
              </p>
            )}
          </>
        )}
      />
      <Label htmlFor="gender">
        {exibirTexto("E qual é o gênero?", "And what is their gender?")}
      </Label>
      <Controller
        name={"gender"}
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} value={value}>
            {/* P-03: id do trigger casa com o htmlFor do Label */}
            <SelectTrigger
              id="gender"
              className="placeholder:text-[hsl(var(--muted-strong-foreground))]"
            >
              <SelectValue
                placeholder={exibirTexto(
                  "Selecione o gênero",
                  "Select the gender",
                )}
              />
            </SelectTrigger>
            <SelectContent>
              {genders.map((gender) => {
                return (
                  <SelectItem key={gender.id} value={gender.id}>
                    {exibirTexto(gender.pt, gender.en)}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
};

export default PersonalData;

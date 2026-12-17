import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Controller, useFormContext } from "react-hook-form";
import { useState } from "react";
import useDefault from "../../hooks/useDefault";

const ABOUT_MIN = 20;
const ABOUT_MAX = 200;

const PersonaAbout = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();

  // P-23: o limite (20-200 caracteres) do zod era invisível e descoberto
  // só no submit final — contador com estado + validação inline em blur
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const validate = (value: string) => {
    const length = value.trim().length;
    if (!touched) return;
    if (length < ABOUT_MIN) {
      setError(
        exibirTexto(
          `O sobre deve ter pelo menos ${ABOUT_MIN} caracteres!`,
          `About must be at least ${ABOUT_MIN} characters long!`,
        ),
      );
    } else if (length > ABOUT_MAX) {
      setError(
        exibirTexto("Texto muito longo! (sobre)", "Text is too long! (about)"),
      );
    } else {
      setError(null);
    }
  };

  return (
    <div className="flex flex-col gap-[10px]">
      <Label htmlFor="about" className="font-bold">
        {exibirTexto("Sobre", "About")}
      </Label>
      {/* P-29: a longa instrução é texto de apoio, não heading <h2> */}
      <p className="text-sm text-[hsl(var(--muted-strong-foreground))]">
        {exibirTexto(
          "Esta persona representa uma pessoa autista. Descreva suas características, particularidades, pontos fortes e desafios, considerando que cada pessoa autista é única.",
          "This persona represents an autistic person. Describe their traits, strengths, and challenges in a way that reflects the diversity and uniqueness of autistic individuals.",
        )}
      </p>
      <Controller
        name="about"
        control={control}
        render={({ field: { value, onChange } }) => {
          const length = (value ?? "").length;
          const outOfRange =
            touched && (length < ABOUT_MIN || length > ABOUT_MAX);
          return (
            <>
              <Textarea
                id="about"
                aria-invalid={
                  outOfRange || (touched && error) ? true : undefined
                }
                aria-describedby="about-hint about-error"
                className="resize-none min-h-[300px]"
                value={value}
                placeholder={exibirTexto(
                  "Escreva a história da persona...",
                  "Write the persona's story...",
                )}
                onChange={(e) => {
                  setTouched(true);
                  onChange(e.target.value);
                  // erro já exibido some assim que o valor volta ao intervalo
                  if (error) {
                    const lengthNow = e.target.value.trim().length;
                    if (lengthNow >= ABOUT_MIN && lengthNow <= ABOUT_MAX)
                      setError(null);
                  }
                }}
                onBlur={(e) => {
                  setTouched(true);
                  validate(e.target.value);
                }}
              />
              {/* contador com estado, anunciável (status message) */}
              <p
                id="about-hint"
                aria-live="polite"
                className={`text-sm tabular-nums ${
                  outOfRange
                    ? "font-semibold text-destructive"
                    : "text-[hsl(var(--muted-strong-foreground))]"
                }`}
              >
                {exibirTexto(
                  `${length} / ${ABOUT_MAX} caracteres (mínimo ${ABOUT_MIN})`,
                  `${length} / ${ABOUT_MAX} characters (at least ${ABOUT_MIN})`,
                )}
              </p>
              {error && (
                <p
                  id="about-error"
                  role="alert"
                  className="text-sm font-medium text-foreground"
                >
                  {error}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
};

export default PersonaAbout;

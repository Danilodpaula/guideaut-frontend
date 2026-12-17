import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { toast } from "sonner";
import useDefault from "../../hooks/useDefault";
import usePersonaDefaultValues from "../hooks/usePersonaDefaultValues";

interface Props {
  fieldName: string;
  fieldOptions: { en: string; pt: string }[];
  fixedValuesText: string;
  inputPlaceholder: string;
  includedValues: string[];
  setIncludedValues: (value: string[]) => void;
  includedValuesText: string;
}

// Versão compacta (iter. 2): listas enxutas — px-3/py-1.5, botões h-7,
// rótulos pequenos à esquerda, sem caixas min-h-40 vazias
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

  // P-31 (iter. 3): remover em 1 clique, sem diálogo de confirmação —
  // reversão via toast "Desfazer" (6s), melhor UX que modal bloqueante
  const removeItem = (index: number) => {
    const remaining = includedValues.filter((_, idx) => idx !== index);
    const removed = includedValues[index];
    setIncludedValues(remaining);
    toast.success(exibirTexto("Item removido.", "Item removed."), {
      duration: 6000,
      action: {
        label: exibirTexto("Desfazer", "Undo"),
        onClick: () => {
          // restaura o item na posição original do snapshot
          const restored = [...remaining];
          restored.splice(Math.min(index, restored.length), 0, removed);
          setIncludedValues(restored);
        },
      },
    });
  };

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

  // CTA só habilita no intervalo válido (sem toast para erro "mudo" de clique)
  const canAdd =
    inputValue.trim().length >= 3 && inputValue.trim().length <= 200;

  return (
    <div>
      {/* P-08: grid responsiva (1 coluna em mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
        <section className="flex flex-col gap-1.5">
          {/* P-33: cabeçalho leve — sem caixa-alta/negrito pesado */}
          <h3 className="flex items-center justify-between text-xs font-medium text-[hsl(var(--muted-strong-foreground))]">
            {fixedValuesText}
            <span className="tabular-nums" aria-hidden="true">
              ({fixedValues.length})
            </span>
          </h3>
          {/* P-32 (iter. 3): composer integrado — Input + Adiciona na primeira
              linha da mesma caixa das opções do sistema */}
          <ul className="flex flex-col w-full border rounded-md divide-y divide-border">
            <li className="flex items-center gap-1.5 px-1.5 py-1.5">
              <Input
                className="h-8 text-sm border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 px-3 bg-transparent"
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
                size="sm"
                className="step-cta h-8 px-3 text-xs"
                disabled={!canAdd}
                aria-disabled={!canAdd}
              >
                {exibirTexto("Adiciona", "Add")}
              </Button>
            </li>
            {fixedValues.length === 0 && (
              <li className="px-3 py-2.5 text-sm text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(
                  "Todas as sugestões foram incluídas.",
                  "All suggestions are added.",
                )}
              </li>
            )}
            {fixedValues.map((value, i) => (
              <li
                key={i}
                className="flex items-center justify-between gap-2 px-3 py-1.5"
              >
                <span className="text-sm">
                  {exibirTexto(value.pt, value.en)}
                </span>
                {/* P-19 + P-33: adicionar em 1 clique, botão ghost (sem borda) */}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 shrink-0 p-0 text-primary"
                  onClick={() => {
                    setIncludedValues([
                      ...includedValues,
                      exibirTexto(value.pt, value.en),
                    ]);
                  }}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">
                    {exibirTexto("Adicionar ", "Add ") +
                      exibirTexto(value.pt, value.en)}
                  </span>
                </Button>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-1.5">
          <h3 className="flex items-center justify-between text-xs font-medium text-[hsl(var(--muted-strong-foreground))]">
            {includedValuesText}
            {/* P-21 (iter. 2): contador no lugar do aviso vermelho permanente */}
            <span className="tabular-nums" aria-hidden="true">
              ({includedValues.length})
            </span>
          </h3>
          <div className="flex flex-col w-full border rounded-md divide-y divide-border">
            {/* P-22 (iter. 2): empty state orientado (sem referência a direção) */}
            {includedValues.length === 0 && (
              <p className="px-3 py-2.5 text-sm text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(
                  "Nenhum item selecionado ainda. Escolha um item sugerido ou digite um novo no campo acima.",
                  "No items selected yet. Choose a suggested item or type a new one in the field above.",
                )}
              </p>
            )}
            {includedValues.map((value, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 px-3 py-1.5"
              >
                <span className="text-sm break-all">{value}</span>
                {/* P-19/P-21 + P-33: remoção direta com desfaço, botão ghost neutro que pinta de destrutivo no hover */}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={exibirTexto("Remover", "Remove")}
                  className="h-7 w-7 shrink-0 p-0 text-muted-foreground hover:text-destructive"
                  onClick={() => removeItem(i)}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PersonaAddOption;

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CircleHelp, Check } from "lucide-react";
import { useFormContext } from "react-hook-form";
import useDefault from "../../hooks/useDefault";
import {
  modelCardDescriptions,
  modelSections,
  modelSectionsLabel,
  welcome,
} from "../../i18n/persona";

// Ajuda a decidir: "quando escolher" cada modelo (a prévia nos cards mostra
// a estrutura; aqui orienta a escolha)
const modelWhen = {
  "1": {
    pt: "Para organizar a persona ponto a ponto, com um tópico por aspecto da rotina.",
    en: "To organize the persona point by point, with one topic per routine aspect.",
  },
  "2": {
    pt: "Para descrever a pessoa com suas palavras, em uma história resumida.",
    en: "To describe the person in your own words, as a short story.",
  },
};

// Repaginação do antigo "Dúvidas sobre os modelos?": o Select da P-18 virou
// radio-cards com prévia, então o dialog descrever os modelos em paredão de
// texto ficou redundante. Ele agora compara lado a lado (mesma estrutura dos
// cards), marca o modelo já selecionado e é acionável — escolher ali fecha
// o dialog com o valor setado
const ModelsDialog = () => {
  const { exibirTexto } = useDefault();
  const { setValue, watch } = useFormContext();
  const value = watch("model");

  return (
    <Dialog>
      {/* P-02: trigger acessível (focável, role de botão) em vez de <i> */}
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-fit justify-start px-1">
          <CircleHelp className="h-4 w-4" />
          {exibirTexto("Comparar os modelos", "Compare the models")}
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent className="max-w-2xl">
          <DialogTitle>
            {exibirTexto("Modelo 1 ou Modelo 2?", "Model 1 or Model 2?")}
          </DialogTitle>
          <DialogDescription>
            {exibirTexto(
              "Os dois descrevem a mesma persona; o que muda é o formato de apresentação.",
              "Both describe the same persona; only the presentation format changes.",
            )}
          </DialogDescription>
          <div className="grid gap-4 sm:grid-cols-2">
            {["1", "2"].map((id) => {
              const selected = value === id;
              return (
                <div
                  key={id}
                  className={
                    "flex flex-col rounded-md border p-4 " +
                    (selected
                      ? "border-[hsl(var(--step-active))] bg-[hsl(var(--step-active))]/10"
                      : "bg-background")
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">
                      {exibirTexto(`Modelo ${id}`, `Model ${id}`)}
                    </span>
                    {selected && (
                      // Par sólido step-active/step-active-foreground (tokens
                      // desenhados juntos): o variant outline anterior deixava
                      // o texto no token de "foreground", que no tema escuro é
                      // navy sobre fundo navy — invisível
                      <Badge className="gap-1 border-transparent font-normal bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {exibirTexto("Selecionado", "Selected")}
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-foreground">
                    {exibirTexto(modelWhen[id].pt, modelWhen[id].en)}
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[hsl(var(--muted-strong-foreground))]">
                    {exibirTexto(modelSectionsLabel.pt, modelSectionsLabel.en)}
                  </p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {modelSections[id].map((section, index) => (
                      <li
                        key={index}
                        className="rounded-full border bg-muted px-2 py-0.5 text-xs text-foreground"
                      >
                        {exibirTexto(section.pt, section.en)}
                      </li>
                    ))}
                  </ul>
                  <DialogClose asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4 self-start"
                      onClick={() => setValue("model", id)}
                    >
                      {selected
                        ? exibirTexto("Mantido", "Kept")
                        : exibirTexto(`Usar o Modelo ${id}`, `Use Model ${id}`)}
                    </Button>
                  </DialogClose>
                </div>
              );
            })}
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

// P-18 (iter. 2): a escolha do modelo vira radio-cards com prévia das seções
// de saída — mapeamento direto (ver o que se recebe) em vez de Select indireto
const PersonaChooseModel = () => {
  const { exibirTexto } = useDefault();
  const { watch, setValue } = useFormContext();

  const value = watch("model");

  const models: { id: string; label: { pt: string; en: string } }[] = [
    { id: "1", label: { pt: "Modelo 1", en: "Model 1" } },
    { id: "2", label: { pt: "Modelo 2", en: "Model 2" } },
  ];

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="space-y-2">
        <h2 className="font-bold">
          {exibirTexto(
            "Escolha o modelo adequado para sua persona.",
            "Choose the appropriate model for your persona.",
          )}
        </h2>
        <p className="text-sm text-[hsl(var(--muted-strong-foreground))]">
          {exibirTexto(welcome[0].pt, welcome[0].en)}
        </p>
      </div>
      <RadioGroup
        value={value}
        onValueChange={(next: string) =>
          setValue("model", next, {
            shouldValidate: false,
          })
        }
        aria-label={exibirTexto(
          "Escolha o modelo da persona",
          "Choose the persona's model",
        )}
        className="grid gap-3 sm:grid-cols-2"
      >
        {models.map((model) => {
          const selected = value === model.id;
          return (
            <label
              key={model.id}
              htmlFor={`model-${model.id}`}
              className={`cursor-pointer rounded-md border-2 p-4 transition-colors hover:border-[hsl(var(--step-active))] focus-within:ring-2 focus-within:ring-ring ${
                selected
                  ? "border-[hsl(var(--step-active))] bg-[hsl(var(--step-active))]/10"
                  : "bg-background"
              }`}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value={model.id} id={`model-${model.id}`} />
                <span className="font-semibold">
                  {exibirTexto(model.label.pt, model.label.en)}
                </span>
              </div>
              <p className="mt-2 text-sm text-foreground">
                {exibirTexto(
                  modelCardDescriptions[model.id].pt,
                  modelCardDescriptions[model.id].en,
                )}
              </p>
              {/* P-18: prévia da estrutura de saída (reconhecimento > memorização) */}
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[hsl(var(--muted-strong-foreground))]">
                {exibirTexto(modelSectionsLabel.pt, modelSectionsLabel.en)}
              </p>
              <ul className="mt-1 flex flex-wrap gap-1.5">
                {modelSections[model.id].map((section, index) => (
                  <li
                    key={index}
                    className="rounded-full border bg-muted px-2 py-0.5 text-xs text-foreground"
                  >
                    {exibirTexto(section.pt, section.en)}
                  </li>
                ))}
              </ul>
            </label>
          );
        })}
      </RadioGroup>
      <p className="text-sm">{exibirTexto(welcome[1].pt, welcome[1].en)}</p>
      <ModelsDialog />
    </div>
  );
};

export default PersonaChooseModel;

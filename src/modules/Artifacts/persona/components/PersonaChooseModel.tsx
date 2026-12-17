import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CircleHelp } from "lucide-react";
import { useFormContext } from "react-hook-form";
import useDefault from "../../hooks/useDefault";
import {
  modelCardDescriptions,
  modelSections,
  modelSectionsLabel,
  welcome,
} from "../../i18n/persona";

const modelsText = {
  1: {
    pt: `
    O Modelo 1 do PersonAut apresenta a persona usando tópicos. Os tópicos
    incluem: Atividades que acalmam (situações ou ações que trazem calma),
    Atividades que estressam (situações ou ações que geram estresse), Aspectos
    sociais e familiares (relações com familiares, terapeutas e colegas), Aspectos
    tecnológicos (afinidade e relação com tecnologias) e Esteriotipias e manias
    (hábitos e comportamentos repetitivos).
    `,
    en: `
    Model 1 of PersonAut presents the persona using bullet points. The topics
    include: Calming activities (situations or actions that provide calm),
    Stressful activities (situations or actions that cause stress), Social
    and family aspects (relationships with family, therapists, and peers),
    Technological aspects (affinity and relationship with technologies), and
    Stereotypies and habits (repetitive behaviors and personal habits).
    `,
  },
  2: {
    pt: `
    O Modelo 2 do PersonAut apresenta a persona de forma resumida, usando: Sobre
    (informações da persona de forma mais flexível, em formato de história).
    `,
    en: `
    Model 2 of PersonAut presents the persona in a summarized form, using
    About (persona information presented flexibly, in a story-like format).
    `,
  },
};

const ModelsDialog = () => {
  const { exibirTexto } = useDefault();

  return (
    <Dialog>
      {/* P-02: trigger acessível (focável, role de botão) em vez de <i> */}
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-fit justify-start px-1">
          <CircleHelp className="h-4 w-4" />
          {exibirTexto(
            "Dúvidas sobre os modelos?",
            "Questions about the models?",
          )}
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>
            {exibirTexto("Os modelos são:", "The models are:")}
          </DialogTitle>
          <div className="flex flex-col">
            <ScrollArea className="h-72 pr-5">
              <p>
                <strong>{" 1: "}</strong>
                {exibirTexto(modelsText[1].pt, modelsText[1].en)}
              </p>
              <br />
              <p>
                <strong>{" 2: "}</strong>
                {exibirTexto(modelsText[2].pt, modelsText[2].en)}
              </p>
            </ScrollArea>
          </div>
          <DialogClose asChild>
            <Button className="bg-[hsl(var(--step-active))] text-[hsl(var(--step-active-foreground))] hover:brightness-95 mt-4">
              {exibirTexto("OK", "OK")}
            </Button>
          </DialogClose>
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
                  ? "border-[hsl(var(--step-active))] bg-accent"
                  : "bg-background"
              }`}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value={model.id} id={`model-${model.id}`} />
                <span className="font-semibold">
                  {exibirTexto(model.label.pt, model.label.en)}
                </span>
              </div>
              <p className="mt-2 text-sm text-[hsl(var(--muted-strong-foreground))]">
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

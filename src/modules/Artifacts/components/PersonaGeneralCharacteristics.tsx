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
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";
import useDefault from "../hooks/useDefault";
import { languages } from "../i18n/autistic-languages";
import { findSupportLevel, supportLevels } from "../i18n/persona";

const languagesTexts = {
  nonverbal: {
    pt: `
      dificuldade em expressar-se
      verbalmente ou oralmente, podendo não desenvolver a linguagem
      falada ou ter uma fala limitada. Se comunica por gestos ou
      expressões faciais.
        `,
    en: `
    difficulty expressing themselves
    verbally or orally, possibly not developing spoken language or
    having limited speech. Communicates through gestures or facial
    expressions.
    `,
  },
  verbal: {
    pt: `
    utiliza a comunicação verbal, porém
    com certas peculiaridades, incluindo uma tendência a ser
    literal, dificuldade em entender metáforas e sarcasmo.
    `,
    en: `
    uses verbal communication but with
    certain peculiarities, including a tendency to be literal and
    difficulty understanding metaphors and sarcasm.
    `,
  },
  echolalic: {
    pt: `
    repetição de frases ou
    palavras que ouviu de outras pessoas ou de fontes externas (TV,
    músicas, etc.), estando dentro ou fora de contexto de uma
    conversa.
    `,
    en: `
    repetition of phrases or
    words heard from other people or external sources (TV, music,
    etc.), either in or out of the context of a conversation.
    `,
  },
};

// Textos revisados com enquadramento da neurodiversidade, sem linguagem
// deficitária ("déficits", "comprometimento") (issue #46). A validação final
// dos termos com pessoas autistas (co-design) segue como ação do ProAut.
const supportLevelTexts = {
  1: {
    pt: `
Pessoas com nível 1 de suporte podem ter desafios em situações de comunicação social e de adaptação a
mudanças. Em geral, são verbais e realizam atividades do dia a dia de forma independente, mas podem
 precisar de apoio para iniciar ou manter interações sociais, compreender sutilezas sociais e lidar com
situações novas. Requerem apoio pontual, principalmente para organização, habilidades sociais e
regulação emocional.
    `,
    en: `
People with support level 1 may find social communication situations and adapting to change challenging.
They are usually verbal and can manage daily activities independently, but may need support to start or
keep up social interactions, understand social nuances, and deal with new situations. They require
occasional support, especially for organization, social skills, and emotional regulation.
    `,
  },
  2: {
    pt: `
Pessoas com nível 2 de suporte podem enfrentar desafios mais intensos na comunicação social, tanto verbal
quanto não verbal. As interações sociais costumam ser mais limitadas e os comportamentos repetitivos ou
interesses restritos são mais evidentes. Mudanças na rotina podem ser desconfortáveis ou gerar sofrimento.
Requerem apoio substancial e estruturado, incluindo acompanhamento terapêutico frequente e suporte
educacional ou funcional contínuo.
    `,
    en: `
People with support level 2 may face more intense challenges in social communication, both verbal and
nonverbal. Social interactions tend to be more limited, and repetitive behaviors or restricted interests
are more prominent. Changes in routine can be uncomfortable or distressing. They require substantial and
structured support, including frequent therapeutic follow-up and continuous educational or functional
assistance.
    `,
  },
  3: {
    pt: `
Pessoas com nível 3 de suporte frequentemente usam pouca ou nenhuma comunicação verbal e podem se
comunicar por formas alternativas. As interações sociais podem ser intensamente desafiadoras e os
comportamentos repetitivos são frequentemente marcantes, influenciando de forma significativa o dia a dia.
Requerem apoio muito substancial e contínuo para atividades básicas, adaptação ao ambiente e
participação social.
    `,
    en: `
People with support level 3 often use little or no verbal communication and may communicate through
alternative means. Social interaction can be intensely challenging, and repetitive behaviors are often
prominent, significantly shaping daily life. They require very substantial and continuous support for
basic activities, environmental adaptation, and social participation.
    `,
  },
};

const LanguageDialog = () => {
  const { exibirTexto } = useDefault();

  return (
    <Dialog>
      {/* Gatilho em <button>: focável por teclado e com nome acessível (issue #34) */}
      <DialogTrigger asChild>
        <button
          type="button"
          className="cursor-pointer text-left text-sm text-heading underline underline-offset-2 hover:no-underline"
        >
          {exibirTexto(
            "Dúvidas sobre linguagem da persona?",
            "Questions about the persona’s language?",
          )}
        </button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogTitle>
            {exibirTexto(
              "Os tipos de linguagem da persona são:",
              "The persona’s types of language are:",
            )}
          </DialogTitle>
          <DialogDescription />
          <div className="flex flex-col">
            <ScrollArea className="h-72 pr-5">
              <p>
                <strong>{exibirTexto(" Não verbal: ", " Nonverbal: ")}</strong>
                {exibirTexto(
                  languagesTexts.nonverbal.pt,
                  languagesTexts.nonverbal.en,
                )}
              </p>
              <br />
              <p>
                <strong>{exibirTexto(" Verbal: ", " Verbal: ")}</strong>
                {exibirTexto(
                  languagesTexts.verbal.pt,
                  languagesTexts.verbal.en,
                )}
              </p>
              <br />
              <p>
                <strong>
                  {exibirTexto(" Verbal Ecolálica: ", " Echolalic Verbal: ")}
                </strong>
                {exibirTexto(
                  languagesTexts.echolalic.pt,
                  languagesTexts.echolalic.en,
                )}
              </p>
            </ScrollArea>
          </div>
          <DialogClose asChild>
            <button className="mt-4 rounded bg-blue-500 px-4 py-2 text-white">
              OK
            </button>
          </DialogClose>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

const SupportLevelDialog = () => {
  const { exibirTexto } = useDefault();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="cursor-pointer text-left text-sm text-heading underline underline-offset-2 hover:no-underline"
        >
          {exibirTexto(
            "Dúvidas sobre nível de suporte?",
            "Questions about the support level?",
          )}
        </button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogTitle>
            {exibirTexto(
              "Os níveis de suporte são:",
              "The support levels are:",
            )}
          </DialogTitle>
          <DialogDescription />
          <div className="flex flex-col">
            <ScrollArea className="h-72 pr-5">
              <p>
                <strong>{" 1: "}</strong>
                {exibirTexto(supportLevelTexts[1].pt, supportLevelTexts[1].en)}
              </p>
              <br />
              <p>
                <strong>{" 2: "}</strong>
                {exibirTexto(supportLevelTexts[2].pt, supportLevelTexts[2].en)}
              </p>
              <br />
              <p>
                <strong>{" 3: "}</strong>
                {exibirTexto(supportLevelTexts[3].pt, supportLevelTexts[3].en)}
              </p>
            </ScrollArea>
          </div>
          <DialogClose asChild>
            <button className="mt-4 rounded bg-blue-500 px-4 py-2 text-white">
              OK
            </button>
          </DialogClose>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

const PersonaGeneralCharacteristics = () => {
  const { exibirTexto } = useDefault();
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-[10px]">
      <Label htmlFor="language">
        {exibirTexto("Linguagem da Persona", "Persona's language")}
      </Label>
      <Controller
        name="language"
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} value={value}>
            <SelectTrigger>
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => {
                return (
                  <SelectItem key={lang.id} value={lang.id}>
                    {exibirTexto(lang.pt, lang.en)}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        )}
      />
      <LanguageDialog />
      <div className="h-[10px]" />
      <Label htmlFor="autismLevel">
        {exibirTexto("Nível de Suporte", "Support Level")}
      </Label>
      <Controller
        name="supportLevel"
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} value={value}>
            <SelectTrigger>
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              {supportLevels.map((level) => {
                return (
                  <SelectItem key={level.id} value={level.id}>
                    {/* Rótulo traduzido em vez do dígito cru (issue #42) */}
                    {exibirTexto(level.pt, level.en)}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        )}
      />
      <SupportLevelDialog />
    </div>
  );
};

export default PersonaGeneralCharacteristics;

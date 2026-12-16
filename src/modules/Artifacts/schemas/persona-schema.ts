import { z } from "zod";

export type Translate = (pt: string, en: string) => string | undefined;

/**
 * Schema de validação da persona.
 *
 * Extrai a lógica única usada por onCreateSubmit e onUpdateSubmit —
 * os dois handlers repetiam ~280 linhas idênticas (issue #48).
 *
 * Listas são obrigatórias (mín. 1 item) no Modelo 1 e livres no Modelo 2;
 * "about" é obrigatório (mín. 20 caracteres) apenas no Modelo 2.
 */
export const createPersonaSchema = (model: string, translate: Translate) => {
  const isModel1 = model === "1";

  const selectedOptions = (labelPt: string, labelEn: string) =>
    isModel1
      ? z.array(z.string()).min(1, {
          message: translate(
            `${labelPt} - Selecione pelo menos uma opção!`,
            `${labelEn} - Select at least one option!`,
          ),
        })
      : z.array(z.string());

  return z.object({
    name: z
      .string()
      .min(3, {
        message: translate(
          "O nome deve ter pelo menos 3 caracteres!",
          "Name must be at least 3 characters long!",
        ),
      })
      .max(200, {
        message: translate(
          "Texto muito longo! (nome)",
          "Text is too long! (name)",
        ),
      }),
    age: z
      .number({
        message: translate("Digite uma idade válida!", "Enter a valid age!"),
      })
      .int({
        message: translate(
          "A idade deve ser um número inteiro!",
          "Age must be an integer!",
        ),
      })
      .min(0, {
        message: translate("Idade Mínima é 0!", "Minimum age is 0!"),
      })
      .max(120, {
        message: translate("Idade máxima é 120!", "Maximum age is 120!"),
      }),
    gender: z.enum([
      "male",
      "female",
      "prefer-not-to-say",
      "other",
      "non-binary",
    ]),
    language: z.enum(["verbal", "nonverbal", "echolalic"]),
    supportLevel: z.enum(["1", "2", "3"]),
    model: z.enum(["1", "2"]),
    stressfulActivities: selectedOptions(
      "Atividades Estressantes",
      "Stressful Activities",
    ),
    calmingActivities: selectedOptions(
      "Atividades Calmantes",
      "Calming Activities",
    ),
    stereotypes: selectedOptions("Estereótipos", "Stereotypes"),
    softwareAspects: selectedOptions(
      "Aspectos de Software",
      "Software Aspects",
    ),
    socialAspects: selectedOptions("Aspectos Sociais", "Social Aspects"),
    about: isModel1
      ? z.string()
      : z
          .string()
          .min(20, {
            message: translate(
              "O sobre deve ter pelo menos 20 caracteres!",
              "About must be at least 20 characters long!",
            ),
          })
          .max(200, {
            message: translate(
              "Texto muito longo! (sobre)",
              "Text is too long! (about)",
            ),
          }),
    interaction: z.array(z.string()).min(1, {
      message: translate(
        "Interação - Selecione pelo menos uma opção!",
        "Interaction - Select at least one option!",
      ),
    }),
    cognition: z.array(z.string()).min(1, {
      message: translate(
        "Cognição - Selecione pelo menos uma opção!",
        "Cognition - Select at least one option!",
      ),
    }),
    communication: z.array(z.string()).min(1, {
      message: translate(
        "Comunicação - Selecione pelo menos uma opção!",
        "Communication - Select at least one option!",
      ),
    }),
    behavior: z.array(z.string()).min(1, {
      message: translate(
        "Comportamento - Selecione pelo menos uma opção!",
        "Behavior - Select at least one option!",
      ),
    }),
  });
};

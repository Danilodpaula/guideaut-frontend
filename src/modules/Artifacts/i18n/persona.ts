export const welcome = [
  {
    id: "1",
    pt: `Para a criação da persona, você escolherá qual o modelo
        de persona para preencher os dados.
        O Modelo 1 do PersonAut apresenta a persona usando tópicos. Os tópicos
        incluem: Atividades que acalmam (situações ou ações que trazem calma),
        Atividades que estressam (situações ou ações que geram estresse), Aspectos
        sociais e familiares (relações com familiares, terapeutas e colegas), Aspectos
        tecnológicos (afinidade e relação com tecnologias) e Esteriotipias e manias
        (hábitos e comportamentos repetitivos).
        O Modelo 2 do PersonAut apresenta a persona de forma resumida, usando: Sobre
        (informações da persona de forma mais flexível, em formato de história).
        `,
    en: `For creating the persona, you will choose which persona model to use to fill
          in the data.
          Model 1 of PersonAut presents the persona using bullet points. The topics
          include: Calming activities (situations or actions that provide calm),
          Stressful activities (situations or actions that cause stress), Social
          and family aspects (relationships with family, therapists, and peers),
          Technological aspects (affinity and relationship with technologies), and
          Stereotypies and habits (repetitive behaviors and personal habits).
          Model 2 of PersonAut presents the persona in a summarized form, using
          About (persona information presented flexibly, in a story-like format).`,
  },
  {
    id: "2",
    pt: "Para começar, clique no botão Próximo.",
    en: "To get started, click the Next button.",
  },
];

/**
 * IDs de opções fixas são gravados na persona (não o rótulo traduzido), para que
 * os dados salvos sejam independentes do idioma da UI — o rótulo é resolvido em
 * `findPersonaOption` apenas na exibição (issue #39).
 */
export interface PersonaOption {
  id: string;
  pt: string;
  en: string;
}

export const defaultCalmingActivities: PersonaOption[] = [
  { id: "calming-1", pt: "Ler um livro", en: "Read a book" },
  { id: "calming-2", pt: "Ouvir música tranquila", en: "Listen to calm music" },
  { id: "calming-3", pt: "Fazer caminhada sozinho", en: "Take a walk alone" },
  {
    id: "calming-4",
    pt: "Praticar respiração profunda",
    en: "Practice deep breathing",
  },
  { id: "calming-5", pt: "Desenhar ou colorir", en: "Draw or color" },
];

export const defaultStereotypes: PersonaOption[] = [
  { id: "stereotypes-1", pt: "Sensível à luz", en: "Sensitive to light" },
  { id: "stereotypes-2", pt: "Sensível ao som", en: "Sensitive to noise" },
  { id: "stereotypes-3", pt: "Sensível ao toque", en: "Sensitive to touch" },
  {
    id: "stereotypes-4",
    pt: "Sensível a cheiros fortes",
    en: "Sensitive to strong smells",
  },
  {
    id: "stereotypes-5",
    pt: "Sensível a texturas",
    en: "Sensitive to textures",
  },
];

export const defaultSocialAspects: PersonaOption[] = [
  { id: "social-1", pt: "Gosta de festas", en: "Enjoys parties" },
  {
    id: "social-2",
    pt: "Prefere sair com amigos",
    en: "Likes going out with friends",
  },
  { id: "social-3", pt: "Gosta de conversar", en: "Likes to chat" },
  {
    id: "social-4",
    pt: "Gosta de ajudar os outros",
    en: "Likes helping others",
  },
  { id: "social-5", pt: "Prefere pequenos grupos", en: "Prefers small groups" },
];

export const defaultSoftwareAspects: PersonaOption[] = [
  {
    id: "software-1",
    pt: "Gosta de jogos digitais",
    en: "Likes digital games",
  },
  {
    id: "software-2",
    pt: "Usa redes sociais com frequência",
    en: "Frequently uses social media",
  },
  { id: "software-3", pt: "Usa apps de música", en: "Uses music apps" },
  { id: "software-4", pt: "Usa apps de leitura", en: "Uses reading apps" },
  {
    id: "software-5",
    pt: "Gosta de apps educativos",
    en: "Enjoys educational apps",
  },
];

export const defaultStressfulActivities: PersonaOption[] = [
  { id: "stressful-1", pt: "Luzes muito fortes", en: "Very bright lights" },
  { id: "stressful-2", pt: "Muito barulho", en: "Loud noise" },
  { id: "stressful-3", pt: "Muita gente ao redor", en: "Crowded places" },
  {
    id: "stressful-4",
    pt: "Ficar parado por muito tempo",
    en: "Standing still for long periods",
  },
  {
    id: "stressful-5",
    pt: "Ambientes desorganizados",
    en: "Disorganized environments",
  },
];

const allPersonaOptions: PersonaOption[] = [
  ...defaultCalmingActivities,
  ...defaultStereotypes,
  ...defaultSocialAspects,
  ...defaultSoftwareAspects,
  ...defaultStressfulActivities,
];

/**
 * Resolve um valor gravado numa lista da persona: se for o id de uma opção
 * fixa, devolve a opção (o rótulo é traduzido depois na exibição); se for
 * texto livre (ou dado legado gravado já traduzido), devolve undefined.
 */
export const findPersonaOption = (value: string): PersonaOption | undefined => {
  return allPersonaOptions.find((option) => option.id === value);
};

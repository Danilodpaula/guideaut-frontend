export const welcome = [
  {
    id: "1",
    // P-11: instrução sem mecanismo ("use o botão abaixo" em vez de "clique")
    pt: `Para a criação da persona, você escolherá o modelo de persona para preencher os dados.`,
    en: `To create the persona, you will choose which persona model to use to fill in the data.`,
  },
  {
    id: "2",
    pt: "Para começar, use o botão Próximo, abaixo.",
    en: "To get started, use the Next button below.",
  },
];

// P-18 (iter. 2): descrição curta de cada modelo para os radio-cards
export const modelCardDescriptions: Record<
  string,
  { id: string; pt: string; en: string }
> = {
  "1": {
    id: "1",
    pt: "Persona apresentada em tópicos.",
    en: "Persona presented as bullet points.",
  },
  "2": {
    id: "2",
    pt: "Persona apresentada em forma de história.",
    en: "Persona presented as a story.",
  },
};

// P-18 (iter. 2): prévia das seções de saída de cada modelo
export const modelSections: Record<string, { pt: string; en: string }[]> = {
  "1": [
    { pt: "Atividades que acalmam", en: "Calming activities" },
    { pt: "Atividades que estressam", en: "Stressful activities" },
    { pt: "Aspectos sociais e familiares", en: "Social and family aspects" },
    { pt: "Aspectos tecnológicos", en: "Technological aspects" },
    { pt: "Esteriotipias e manias", en: "Stereotypies and habits" },
  ],
  "2": [{ pt: "Sobre (história)", en: "About (story)" }],
};

// P-18 (iter. 2): rótulo do agrupamento de seções nos cartões
export const modelSectionsLabel = {
  pt: "Seções da saída:",
  en: "Output sections:",
};

export const defaultCalmingActivities = [
  { pt: "Ler um livro", en: "Read a book" },
  { pt: "Ouvir música tranquila", en: "Listen to calm music" },
  { pt: "Fazer caminhada sozinho", en: "Take a walk alone" },
  { pt: "Praticar respiração profunda", en: "Practice deep breathing" },
  { pt: "Desenhar ou colorir", en: "Draw or color" },
];

export const defaultStereotypes = [
  { pt: "Sensível à luz", en: "Sensitive to light" },
  { pt: "Sensível ao som", en: "Sensitive to noise" },
  { pt: "Sensível ao toque", en: "Sensitive to touch" },
  { pt: "Sensível a cheiros fortes", en: "Sensitive to strong smells" },
  { pt: "Sensível a texturas", en: "Sensitive to textures" },
];

export const defaultSocialAspects = [
  { pt: "Gosta de festas", en: "Enjoys parties" },
  { pt: "Prefere sair com amigos", en: "Likes going out with friends" },
  { pt: "Gosta de conversar", en: "Likes to chat" },
  { pt: "Gosta de ajudar os outros", en: "Likes helping others" },
  { pt: "Prefere pequenos grupos", en: "Prefers small groups" },
];

export const defaultSoftwareAspects = [
  { pt: "Gosta de jogos digitais", en: "Likes digital games" },
  {
    pt: "Usa redes sociais com frequência",
    en: "Frequently uses social media",
  },
  { pt: "Usa apps de música", en: "Uses music apps" },
  { pt: "Usa apps de leitura", en: "Uses reading apps" },
  { pt: "Gosta de apps educativos", en: "Enjoys educational apps" },
];

export const defaultStressfulActivities = [
  { pt: "Luzes muito fortes", en: "Very bright lights" },
  { pt: "Muito barulho", en: "Loud noise" },
  { pt: "Muita gente ao redor", en: "Crowded places" },
  { pt: "Ficar parado por muito tempo", en: "Standing still for long periods" },
  { pt: "Ambientes desorganizados", en: "Disorganized environments" },
];

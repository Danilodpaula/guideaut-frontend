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

// P-11: descrições dos modelos separadas e com rótulo (hierarquia visual)
export const modelDescriptions = [
  {
    id: "1",
    label: { pt: "Modelo 1", en: "Model 1" },
    pt: `Apresenta a persona usando tópicos. Os tópicos incluem: Atividades que acalmam
        (situações ou ações que trazem calma), Atividades que estressam (situações ou
        ações que geram estresse), Aspectos sociais e familiares (relações com
        familiares, terapeutas e colegas), Aspectos tecnológicos (afinidade e relação
        com tecnologias) e Esteriotipias e manias (hábitos e comportamentos
        repetitivos).`,
    en: `Presents the persona using bullet points. The topics include: Calming
        activities (situations or actions that provide calm), Stressful activities
        (situations or actions that cause stress), Social and family aspects
        (relationships with family, therapists, and peers), Technological aspects
        (affinity and relationship with technologies), and Stereotypies and habits
        (repetitive behaviors and personal habits).`,
  },
  {
    id: "2",
    label: { pt: "Modelo 2", en: "Model 2" },
    pt: `Apresenta a persona de forma resumida, usando: Sobre (informações da persona
        de forma mais flexível, em formato de história).`,
    en: `Presents the persona in a summarized form, using About (persona information
        presented flexibly, in a story-like format).`,
  },
];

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

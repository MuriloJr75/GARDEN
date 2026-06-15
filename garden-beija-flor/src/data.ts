import { Succulent, SucculentCategory, Review, ThemeConfig } from "./types";

export const INITIAL_SUCCULENTS: Succulent[] = [
  {
    id: "suc-1",
    name: "Echeveria Elegans (Rosa de Pedra)",
    scientificName: "Echeveria elegans",
    description: "Uma das suculentas mais amadas por sua simetria perfeita em formato de rosa. Possui folhas verde-azuladas cobertas de uma fina cera protetora natural (pruína), dando um toque aveludado e fosco.",
    price: 15.90,
    stock: 25,
    imageUrl: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.ECHEVERIA,
    size: "P",
    difficulty: "Fácil",
    careLight: "Sol pleno de pelo menos 4 a 6 horas por dia.",
    careWater: "Rega somente quando o solo estiver completamente seco. Evite molhar as folhas centro-roseta."
  },
  {
    id: "suc-2",
    name: "Orelha de Shrek Cores Vibrantes",
    scientificName: "Crassula ovata 'Gollum'",
    description: "Curiosa suculenta com folhas tubulares cujas pontas ficam avermelhadas quando expostas a bastante luminosidade solar. Ideal para criar mini-árvores ou bonsais de suculenta.",
    price: 18.50,
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.CRASSULA,
    size: "M",
    difficulty: "Fácil",
    careLight: "Meia sombra a Sol pleno. Prefere boa ventilação.",
    careWater: "Espaçada. Suas folhas gordinhas armazenam água por longos períodos."
  },
  {
    id: "suc-3",
    name: "Rabo de Burro (Dedo de Moça)",
    scientificName: "Sedum morganianum",
    description: "Planta pendente espetacular! Forma densas cascatas de folhas verde-azuladas sobrepostas em formato de bagos, crescendo até 1 metro de comprimento. Fica maravilhosa em vasos suspensos.",
    price: 24.00,
    stock: 12,
    imageUrl: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.SEDUM,
    size: "G",
    difficulty: "Médio",
    careLight: "Luz solar indireta forte ou sol ameno da manhã.",
    careWater: "Moderada. Cuidado redobrado para não encharcar, pois as hastes pendentes são sensíveis."
  },
  {
    id: "suc-4",
    name: "Haworthia Zebra (Planta Zebra)",
    scientificName: "Haworthia attenuata",
    description: "Suculenta de crescimento lento e de porte compacto, extremamente charmosa graças às suas faixas transversais salientes brancas em relevo no verso das folhas.",
    price: 16.00,
    stock: 30,
    imageUrl: "https://images.unsplash.com/photo-1508022057374-27ca0474bea5?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.HAWORTHIA,
    size: "P",
    difficulty: "Fácil",
    careLight: "Adapta-se muito bem a ambientes internos iluminados. Evite sol forte do meio-dia.",
    careWater: "Baixa frequência. Deixe o substrato secar por completo entre as regas."
  },
  {
    id: "suc-5",
    name: "Suculenta Negra Black Prince",
    scientificName: "Echeveria 'Black Prince'",
    description: "Suculenta rara de coloração deslumbrante! Suas rosetas começam com tons esverdeados no centro e tornam-se profundamente roxas, quase pretas, sob sol pleno. Produz belíssimas flores vermelhas no outono.",
    price: 32.00,
    stock: 8,
    imageUrl: "https://images.unsplash.com/photo-1526333651117-bfbeed1a4369?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.SPECIAL,
    size: "M",
    difficulty: "Médio",
    careLight: "Sol pleno indispensável para manter a cor escura marcante.",
    careWater: "Rega direcionada à raiz apenas quando o solo estiver seco."
  },
  {
    id: "suc-6",
    name: "Cacto Castelo de Fada",
    scientificName: "Acanthocereus tetragonus",
    description: "Este cacto cresce formando múltiplos ramos verdes verticais que lembram as torres inclinadas de um castelo medieval. Tem uma presença escultural incrível na decoração doméstica.",
    price: 19.90,
    stock: 15,
    imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.CACTUS,
    size: "M",
    difficulty: "Fácil",
    careLight: "Luminosidade abundante, aceita sol direto muito bem.",
    careWater: "Regas bem espaçadas, no inverno suspenda ou minimize drasticamente."
  },
  {
    id: "suc-7",
    name: "Echeveria Rainbow (Variegata Rara)",
    scientificName: "Echeveria 'Rainbow'",
    description: "Planta de colecionador! Apresenta folhas com faixas variegadas de rosa, verde e creme. As cores variam dependendo da estação, do sol recebido e da temperatura do ambiente. Uma obra de arte viva.",
    price: 55.00,
    stock: 5,
    imageUrl: "https://images.unsplash.com/photo-1520302630591-fd1c66ed81dd?w=600&auto=format&fit=crop&q=80",
    category: SucculentCategory.SPECIAL,
    size: "P",
    difficulty: "Difícil",
    careLight: "Muita luminosidade filtrada, sol ameno para realçar variegamento sem queimar.",
    careWater: "Muito regrada e substrato altamente drenável enriquecido com perlita."
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    clientName: "Ana Cláudia Silva",
    rating: 5,
    date: "2026-06-10",
    comment: "Minhas suculentas chegaram super bem embaladas aqui em Assis! O atendimento do Bruno é espetacular e as plantas são de uma qualidade espetacular. Recomendo muito!"
  },
  {
    id: "rev-2",
    clientName: "Marcos Oliveira",
    rating: 5,
    date: "2026-06-08",
    comment: "Comprei a Echeveria Rainbow e estou encantado com as cores. O cálculo de frete por CEP funcionou perfeitamente e chegou muito rápido por transportadora. Nota 10!"
  },
  {
    id: "rev-3",
    clientName: "Juliana Santos (Bauru/SP)",
    rating: 4,
    date: "2026-06-05",
    comment: "Plantas limpas, raízes sadias e excelente acondicionamento em caixa com proteção individual. Apenas um vasinho virou um pouco de terra no transporte, mas a planta está perfeita e linda."
  }
];

export const DEFAULT_THEME: ThemeConfig = {
  coverImageUrl: "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=1600&auto=format&fit=crop&q=80",
  coverTitle: "GARDEN BEIJA FLOR",
  coverSubtitle: "O seu paraíso das suculentas em Assis e região • Espécies Raras & Estoque Ativo",
  coverHeight: "medium",
  bodyBgImageUrl: "",
  bodyBgType: "color",
  fontSans: "Inter",
  fontMono: "JetBrains Mono",
  colorGreenDark: "#2D4739",
  colorGreen: "#4A7C59",
  colorGreenLight: "#E8F0EB",
  colorOrange: "#E67E22",
  colorYellow: "#F1C40F",
  colorBg: "#F9FBFA",
  colorText: "#1E3329",
};

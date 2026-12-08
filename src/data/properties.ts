export type TransactionType = "Venda" | "Arrendamento";

export type PropertyNature =
  | "Apartamento"
  | "Moradia"
  | "Quinta / Herdade"
  | "Empreendimento";

export type RegionSlug =
  | "Lisboa"
  | "Algarve"
  | "Alentejo & Évora"
  | "Montijo & Alcochete"
  | "Nazaré";

export type LifestyleKey =
  | "Beira-mar & Litoral"
  | "Resort"
  | "Rústico"
  | "Histórico"
  | "Campo"
  | "Urbano";

export interface Property {
  id: string;
  ref: string;
  title: string;
  shortLocation: string;
  region: RegionSlug;
  regionFilterKey: string;
  transaction: TransactionType;
  nature: PropertyNature;
  typology: string;
  typologyGroup: "T1" | "T2" | "T3" | "T4+";
  bathrooms: string;
  areaUseful: string;
  areaTotal?: string;
  priceDisplay: string;
  priceNumeric: number | null;
  energyClass: string;
  tag: string;
  hasVirtualTour?: boolean;
  isDevelopment?: boolean;
  goldenVisaEligible?: boolean;
  features: string[];
  lifestyles: LifestyleKey[];
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  sourceUrl: string;
}

export const PROPERTIES: Property[] = [
  {
    id: "infinity-tower-alc-1338",
    ref: "ALC 1338",
    title: "Apartamento T2 de Luxo na Infinity Tower, Lisboa",
    shortLocation: "Lisboa, Campolide",
    region: "Lisboa",
    regionFilterKey: "Lisboa",
    transaction: "Venda",
    nature: "Apartamento",
    typology: "T2",
    typologyGroup: "T2",
    bathrooms: "3 WC",
    areaUseful: "135 m²",
    areaTotal: "158 m²",
    priceDisplay: "Sob Consulta",
    priceNumeric: null,
    energyClass: "B",
    tag: "Novo / Edição Limitada",
    hasVirtualTour: true,
    goldenVisaEligible: false,
    features: ["Piscina", "Garagem", "Elevador", "Varanda Panorâmica", "Concierge 24h"],
    lifestyles: ["Urbano"],
    image: "/images/props/01-infinity.webp",
    gallery: [
      "/images/props/01-infinity.webp",
      "/images/spotlight/interior-1.webp",
      "/images/regions/lisboa.webp",
    ],
    description:
      "Situado numa das torres residenciais mais icónicas de Lisboa, este apartamento T2 de exceção na Infinity Tower conjuga arquitetura contemporânea de assinatura com vistas panorâmicas sobre a cidade e o Parque Florestal de Monsanto. Dispõe de duas amplas suítes com acesso direto a varanda, cozinha totalmente equipada com eletrodomésticos topo de gama e acesso exclusivo a piscina interior/exterior, spa, ginásio e serviço de concierge.",
    highlights: [
      "2 Suítes com casa de banho privativa e roupeiros embutidos",
      "3 Casas de banho com acabamentos em pedra natural",
      "Acesso a piscina panorâmica, health club e segurança 24 horas",
      "Lugar de estacionamento privativo com carregamento elétrico",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/apartamento-t2-de-luxo-para-venda-na-infinity-tower-lisboa/21302947",
  },
  {
    id: "quinta-murada-hab-2917",
    ref: "HAB_2917",
    title: "Moradia T5 com Piscina em Quinta Murada",
    shortLocation: "Beja, Santiago Maior e São João Baptista",
    region: "Alentejo & Évora",
    regionFilterKey: "Évora & Alentejo",
    transaction: "Venda",
    nature: "Moradia",
    typology: "T5",
    typologyGroup: "T4+",
    bathrooms: "7 WC",
    areaUseful: "478 m²",
    areaTotal: "5 200 m² terreno",
    priceDisplay: "1 650 000 €",
    priceNumeric: 1650000,
    energyClass: "C",
    tag: "Visita Virtual",
    hasVirtualTour: true,
    goldenVisaEligible: false,
    features: ["Piscina", "Garagem", "Quinta Murada", "3 Pisos", "Climatização"],
    lifestyles: ["Campo", "Rústico"],
    image: "/images/props/02-quinta-murada.webp",
    gallery: [
      "/images/props/02-quinta-murada.webp",
      "/images/spotlight/interior-2.webp",
      "/images/regions/evora.webp",
    ],
    description:
      "Inserida numa quinta totalmente murada que assegura privacidade absoluta, esta imponente moradia T5 desenvolve-se ao longo de três pisos num total de 478 m² de área útil. Pensada para receber com distinção, combina salões luminosos, sete casas de banho, zonas de lazer exteriores envoltas por jardins maduros e uma piscina privativa com excelente exposição solar alentejana.",
    highlights: [
      "478 m² distribuídos por 3 pisos com elevada luminosidade",
      "Propriedade integralmente murada com portão automatizado",
      "Piscina privativa, zona lounge e garagem para várias viaturas",
      "Disponível para exploração imediata em Visita Virtual 3D",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/moradia-t5-com-piscina-para-venda-em-fantastica-quinta-murada-em-beja/21119365",
  },
  {
    id: "herdade-boavista-exp-2818",
    ref: "EXP_2818",
    title: "Magnífica Herdade da Boavista",
    shortLocation: "Serpa, Vila Nova de São Bento (Alentejo)",
    region: "Alentejo & Évora",
    regionFilterKey: "Évora & Alentejo",
    transaction: "Venda",
    nature: "Quinta / Herdade",
    typology: "T3+1",
    typologyGroup: "T4+",
    bathrooms: "4 WC",
    areaUseful: "550 m²",
    areaTotal: "100 Hectares",
    priceDisplay: "1 495 000 €",
    priceNumeric: 1495000,
    energyClass: "B-",
    tag: "Visita Virtual",
    hasVirtualTour: true,
    goldenVisaEligible: true,
    features: ["100 Hectares", "Garagem", "Barragem Privada", "Olival", "Monte Alentejano"],
    lifestyles: ["Campo", "Rústico"],
    image: "/images/props/03-herdade-boavista.webp",
    gallery: [
      "/images/props/03-herdade-boavista.webp",
      "/images/lifestyle/campo.webp",
      "/images/regions/evora.webp",
    ],
    description:
      "A Herdade da Boavista estende-se por aproximadamente 100 hectares de paisagem alentejana genuína em Vila Nova de São Bento, Serpa. No coração da propriedade ergue-se uma imponente moradia térrea de traça tradicional com 550 m² de construção robusta, rodeada por olival, pastagens e espelho de água privativo. Um refúgio singular para residência privada, turismo de charme ou exploração agrícola.",
    highlights: [
      "Aproximadamente 100 hectares de terreno fértil e olival",
      "Moradia principal T3+1 com 550 m² e 4 casas de banho",
      "Albufeira/barragem privativa e infraestruturas de apoio",
      "Classe energética B- com excelente desempenho térmico",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/vende-se-magnifica-herdade-em-vila-nova-de-s-bento-serpa/21118766",
  },
  {
    id: "alcantarilha-alc-0815-2",
    ref: "ALC 0815.2",
    title: "Moradia V3 Triplex em Condomínio Fechado com Piscina",
    shortLocation: "Algarve (Silves, Alcantarilha)",
    region: "Algarve",
    regionFilterKey: "Algarve",
    transaction: "Arrendamento",
    nature: "Moradia",
    typology: "T3 Triplex",
    typologyGroup: "T3",
    bathrooms: "3 WC",
    areaUseful: "147 m²",
    areaTotal: "180 m² bruta",
    priceDisplay: "2 950 €/mês",
    priceNumeric: 2950,
    energyClass: "B",
    tag: "Arrendamento",
    hasVirtualTour: false,
    features: ["Piscina", "Garagem", "Condomínio Fechado", "Mobilada", "Barbecue"],
    lifestyles: ["Resort", "Beira-mar & Litoral"],
    image: "/images/props/04-alcantarilha.webp",
    gallery: [
      "/images/props/04-alcantarilha.webp",
      "/images/spotlight/interior-2.webp",
      "/images/regions/algarve.webp",
    ],
    description:
      "Disponível para arrendamento de longa duração no prestigiado Condomínio Orange Grove, em Alcantarilha, esta moradia V3 triplex apresenta um terraço soalheiro com zona de barbecue e acesso direto aos jardins e à piscina do condomínio. Totalmente equipada, mobilada e climatizada, situa-se a poucos minutos das praias douradas e dos melhores campos de golfe do Algarve.",
    highlights: [
      "Condomínio fechado Orange Grove com piscina e jardins cuidados",
      "Totalmente mobilada e equipada, pronta a habitar",
      "Terraço privativo com pérgola e zona de refeições exterior",
      "Garagem privativa e certificação energética B",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/moradia-v3-para-arrendamento-em-alcantarilha-em-condominio-fechado-com-piscina/26754912",
  },
  {
    id: "nazare-alc-0900-a",
    ref: "ALC 0900_A",
    title: "Apartamento T1 em Condomínio Fechado com Piscina",
    shortLocation: "Nazaré, Costa de Prata",
    region: "Nazaré",
    regionFilterKey: "Nazaré",
    transaction: "Venda",
    nature: "Apartamento",
    typology: "T1",
    typologyGroup: "T1",
    bathrooms: "1 WC",
    areaUseful: "52 m²",
    areaTotal: "84 m² total",
    priceDisplay: "233 900 €",
    priceNumeric: 233900,
    energyClass: "A",
    tag: "Em Construção",
    hasVirtualTour: false,
    features: ["Piscina", "Elevador", "Condomínio Fechado", "Terraço", "Classe A"],
    lifestyles: ["Beira-mar & Litoral", "Resort"],
    image: "/images/props/05-nazare.webp",
    gallery: [
      "/images/props/05-nazare.webp",
      "/images/regions/nazare.webp",
      "/images/spotlight/interior-1.webp",
    ],
    description:
      "Integrado num condomínio fechado contemporâneo de apenas 36 frações na Nazaré, este apartamento T1 combina linhas arquitetónicas depuradas, acabamentos com revestimento em madeira natural e uma envolvente paisagística com piscina comum e solário. Ideal para segunda habitação atlântica ou investimento de elevada rentabilidade.",
    highlights: [
      "Complexo exclusivo de baixa densidade com piscina e jardins",
      "Eficiência energética Classe A e isolamento térmico superior",
      "Acesso por elevador e parque de estacionamento subterrâneo",
      "Proximidade imediata às praias da Nazaré e miradouros",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/apartamento-t1-para-venda-em-condominio-fechado-com-piscina-na-nazare/20281965",
  },
  {
    id: "prata-riverside-village",
    ref: "EMP PRATA",
    title: "Prata Riverside Village — Apartamentos Novos no Coração de Lisboa",
    shortLocation: "Lisboa, Marvila (Frente Ribeirinha)",
    region: "Lisboa",
    regionFilterKey: "Lisboa",
    transaction: "Venda",
    nature: "Empreendimento",
    typology: "T1 a T4",
    typologyGroup: "T3",
    bathrooms: "1 a 4 WC",
    areaUseful: "68 – 240 m²",
    areaTotal: "Varandas até 60 m²",
    priceDisplay: "Desde 660 000 €",
    priceNumeric: 660000,
    energyClass: "A",
    tag: "Empreendimento",
    isDevelopment: true,
    hasVirtualTour: true,
    features: [
      "Arquitetura Renzo Piano",
      "Frente Rio Tejo",
      "Garagem",
      "Elevador",
      "Parque Ribeirinho",
    ],
    lifestyles: ["Urbano", "Beira-mar & Litoral"],
    image: "/images/props/06-prata-riverside.webp",
    gallery: [
      "/images/props/06-prata-riverside.webp",
      "/images/regions/lisboa.webp",
      "/images/spotlight/interior-1.webp",
    ],
    description:
      "Assinado pelo vencedor do Prémio Pritzker Renzo Piano, o Prata Riverside Village é um dos projetos residenciais mais emblemáticos da frente ribeirinha de Lisboa. Entre Alfama e o Parque das Nações, oferece apartamentos T1 a T4 com amplas varandas sobre o Tejo, fachadas revestidas a cerâmica artesanal e acesso direto a ciclovias, comércio boutique e espaços verdes.",
    highlights: [
      "Projeto de arquitetura assinado por Renzo Piano Building Workshop",
      "Tipologias T1 a T4 com vistas frontais sobre o estuário do Tejo",
      "Cozinhas Ernesto Meda, domótica e eficiência energética A",
      "A 5 minutos do Parque das Nações e da Baixa de Lisboa",
    ],
    sourceUrl:
      "https://www.casa10.pt/empreendimento/prata-riverside-village-apartamentos-novos-no-coracao-de-lisboa/20668877",
  },
  {
    id: "beachwalk-residences-portimao",
    ref: "EMP BEACHWALK",
    title: "Beachwalk Residences, Praia da Rocha",
    shortLocation: "Algarve, Portimão (Praia da Rocha)",
    region: "Algarve",
    regionFilterKey: "Algarve",
    transaction: "Venda",
    nature: "Empreendimento",
    typology: "T1 e T2",
    typologyGroup: "T2",
    bathrooms: "2 WC",
    areaUseful: "92 – 138 m²",
    areaTotal: "Varandas Generosas",
    priceDisplay: "Desde 630 000 €",
    priceNumeric: 630000,
    energyClass: "A",
    tag: "Empreendimento",
    isDevelopment: true,
    hasVirtualTour: false,
    features: [
      "Beira-mar",
      "Condomínio Fechado",
      "Garagem Box",
      "Piscina",
      "Arquitetura Contemporânea",
    ],
    lifestyles: ["Beira-mar & Litoral", "Resort"],
    image: "/images/props/07-beachwalk.webp",
    gallery: [
      "/images/props/07-beachwalk.webp",
      "/images/regions/algarve.webp",
      "/images/spotlight/interior-2.webp",
    ],
    description:
      "No coração da Praia da Rocha, em Portimão, o Beachwalk Residences afirma-se como um condomínio fechado de arquitetura contemporânea a escassos metros do areal. Composto por 60 apartamentos amplos de tipologias T1 e T2 com varandas generosas e jardins verticais na fachada, inclui garagem fechada em box para uma ou duas viaturas.",
    highlights: [
      "60 apartamentos T1 e T2 de arquitetura arrojada junto ao mar",
      "Condomínio privado com piscina, jardins e garagem fechada",
      "Acabamentos premium com vãos envidraçados de grande dimensão",
      "Localização privilegiada junto à marina de Portimão",
    ],
    sourceUrl:
      "https://www.casa10.pt/empreendimento/beachwalk-residences-praia-da-rocha/26747038",
  },
  {
    id: "novos-apartamentos-almancil",
    ref: "EMP ALMANCIL",
    title: "Novos Apartamentos de Luxo em Almancil",
    shortLocation: "Algarve, Loulé (Triângulo Dourado)",
    region: "Algarve",
    regionFilterKey: "Algarve",
    transaction: "Venda",
    nature: "Empreendimento",
    typology: "T2 a T4",
    typologyGroup: "T4+",
    bathrooms: "2 a 4 WC",
    areaUseful: "130 – 285 m²",
    areaTotal: "Terraços e Jardins",
    priceDisplay: "Sob Consulta",
    priceNumeric: null,
    energyClass: "A",
    tag: "Empreendimento",
    isDevelopment: true,
    goldenVisaEligible: true,
    features: [
      "Triângulo Dourado",
      "Piscina",
      "Garagem",
      "Acabamentos de Luxo",
      "Domótica",
    ],
    lifestyles: ["Resort", "Urbano"],
    image: "/images/props/08-almancil.webp",
    gallery: [
      "/images/props/08-almancil.webp",
      "/images/regions/algarve.webp",
      "/images/spotlight/interior-1.webp",
    ],
    description:
      "Situados em Almancil, em pleno Triângulo Dourado algarvio entre a Quinta do Lago e Vale do Lobo, estes apartamentos novos a estrear oferecem tipologias T2, T3 e T4 Duplex com terraços generosos, acabamentos nobres e espaços ajardinados reservados. Uma escolha irrepreensível para residência permanente ou refúgio de férias de alto padrão.",
    highlights: [
      "Tipologias T2, T3 e T4 Duplex novas a estrear",
      "Localização estratégica entre Quinta do Lago e Vale do Lobo",
      "Construção de alta eficiência térmica e acústica (Classe A)",
      "Pátio interior ajardinado e estacionamento subterrâneo",
    ],
    sourceUrl:
      "https://www.casa10.pt/empreendimento/novos-apartamentos-para-venda-em-almancil-loule/25128930",
  },
  {
    id: "quinta-nova-vale-flores-evora",
    ref: "MAS_3235",
    title: "Quinta Nova de Vale Flores — 11 Hectares com Vinha e Adega",
    shortLocation: "Évora, Canaviais (Alentejo)",
    region: "Alentejo & Évora",
    regionFilterKey: "Évora & Alentejo",
    transaction: "Venda",
    nature: "Quinta / Herdade",
    typology: "Quinta T6",
    typologyGroup: "T4+",
    bathrooms: "3 WC",
    areaUseful: "420 m²",
    areaTotal: "10,95 Hectares",
    priceDisplay: "995 000 €",
    priceNumeric: 995000,
    energyClass: "C",
    tag: "Exclusivo Évora",
    hasVirtualTour: true,
    features: [
      "10,95 Hectares",
      "Vinha & Adega",
      "Picadeiro Coberto",
      "Piscina",
      "Casa de Hóspedes",
    ],
    lifestyles: ["Rústico", "Campo", "Histórico"],
    image: "/images/props/09-evora-quinta.webp",
    gallery: [
      "/images/props/09-evora-quinta.webp",
      "/images/regions/evora.webp",
      "/images/lifestyle/historico.webp",
    ],
    description:
      "A apenas 1,5 km do centro histórico de Évora, Património Mundial da UNESCO, a Quinta Nova de Vale Flores reúne 10,95 hectares de Alentejo autêntico com vistas desafogadas sobre a cidade. Inclui casa de lavoura T6 duplex com arcadas tradicionais, piscina, casa de hóspedes independente, vinha em produção, adega equipada e picadeiro coberto.",
    highlights: [
      "10,95 hectares (109 500 m²) a 5 minutos do centro de Évora",
      "Casa senhorial T6 com alpendre em arcadas, 6 quartos e 3 WC",
      "Vinha, adega tradicional, olival, pomar e picadeiro coberto",
      "Casa de hóspedes autónoma com potencial enoturístico",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/quinta-de-11-hectares-a-15-km-de-evora-casa-de-lavoura-vinha-adega-e-picadeiro-coberto/25734842",
  },
  {
    id: "penthouse-exclusiva-alcochete",
    ref: "ALC 1115",
    title: "Penthouse Exclusiva com Solário e Vista Tejo, Alcochete",
    shortLocation: "Alcochete, Margem Sul (Vista Lisboa)",
    region: "Montijo & Alcochete",
    regionFilterKey: "Montijo & Alcochete",
    transaction: "Venda",
    nature: "Apartamento",
    typology: "Penthouse T4",
    typologyGroup: "T4+",
    bathrooms: "5 WC",
    areaUseful: "337 m²",
    areaTotal: "713 m² c/ Terraços",
    priceDisplay: "1 700 000 €",
    priceNumeric: 1700000,
    energyClass: "A",
    tag: "Exclusivo Alcochete",
    hasVirtualTour: true,
    goldenVisaEligible: false,
    features: [
      "Solário / Piscina",
      "2 Boxes (4 Carros)",
      "Elevador Privado",
      "Domótica",
      "Vista Lisboa",
    ],
    lifestyles: ["Urbano", "Beira-mar & Litoral"],
    image: "/images/props/10-alcochete-penthouse.webp",
    gallery: [
      "/images/props/10-alcochete-penthouse.webp",
      "/images/regions/alcochete.webp",
      "/images/regions/montijo.webp",
    ],
    description:
      "Projetada para os compradores mais exigentes, esta penthouse irrepetível em Alcochete oferece 337 m² de área útil e dois amplos terraços que totalizam 713 m² de área envolvente, com solário, piscina/jacuzzi e vistas deslumbrantes sobre o Tejo e Lisboa. Conta com acesso privado por elevador, quatro suítes com walk-in closet, sala de cinema/jogos e duas boxes fechadas para quatro viaturas.",
    highlights: [
      "4 Suítes com closet, 5 casas de banho e sala de cinema/lazer",
      "Dois terraços panorâmicos com pérgola bioclimática e zona de solário",
      "Piso radiante, climatização Daikin/LG e eletrodomésticos Siemens",
      "Duas boxes fechadas para 4 carros e certificação energética A",
    ],
    sourceUrl:
      "https://www.casa10.pt/imovel/vende-se-penthouse-exclusiva-em-alcochete/21283656",
  },
];

export interface LifestyleItem {
  key: LifestyleKey;
  subtitle: string;
  image: string;
  countLabel: string;
}

export const LIFESTYLES: LifestyleItem[] = [
  {
    key: "Beira-mar & Litoral",
    subtitle: "Frente atlântica, marinas e vistas deslumbrantes de rio e mar",
    image: "/images/lifestyle/beira-mar.webp",
    countLabel: "Costa & Tejo",
  },
  {
    key: "Resort",
    subtitle: "Condomínios fechados com piscina, golfe e serviços privados",
    image: "/images/lifestyle/resort.webp",
    countLabel: "Algarve & Costa",
  },
  {
    key: "Rústico",
    subtitle: "Quintas muradas, alpendres caiados e traça tradicional portuguesa",
    image: "/images/lifestyle/rustico.webp",
    countLabel: "Alentejo Genuíno",
  },
  {
    key: "Histórico",
    subtitle: "Património arquitetónico e charme intemporal junto a centros históricos",
    image: "/images/lifestyle/historico.webp",
    countLabel: "UNESCO & Charme",
  },
  {
    key: "Campo",
    subtitle: "Herdades extensas, olivais, vinhas e absoluta tranquilidade",
    image: "/images/lifestyle/campo.webp",
    countLabel: "Hectares Privados",
  },
  {
    key: "Urbano",
    subtitle: "Torres icónicas, penthouses e arquitetura de autor nas cidades",
    image: "/images/lifestyle/urbano.webp",
    countLabel: "Lisboa & Alcochete",
  },
];

export interface RegionShowcaseItem {
  name: string;
  filterKey: string;
  tagline: string;
  highlights: string;
  image: string;
  spanClass: string;
}

export const REGIONS: RegionShowcaseItem[] = [
  {
    name: "Lisboa",
    filterKey: "Lisboa",
    tagline: "Parque das Nações, Campolide & Frente Ribeirinha",
    highlights: "Arquitetura contemporânea, torres panorâmicas e empreendimentos de autor",
    image: "/images/regions/lisboa.webp",
    spanClass: "md:col-span-7 md:row-span-2",
  },
  {
    name: "Algarve",
    filterKey: "Algarve",
    tagline: "Triângulo Dourado, Almancil & Praia da Rocha",
    highlights: "Condomínios de luxo, moradias de férias e investimento premium",
    image: "/images/regions/algarve.webp",
    spanClass: "md:col-span-5 md:row-span-1",
  },
  {
    name: "Évora & Alentejo",
    filterKey: "Évora & Alentejo",
    tagline: "Centro Histórico, Canaviais, Beja & Serpa",
    highlights: "Quintas seculares, herdades produtivas e refúgios murados",
    image: "/images/regions/evora.webp",
    spanClass: "md:col-span-5 md:row-span-1",
  },
  {
    name: "Alcochete",
    filterKey: "Montijo & Alcochete",
    tagline: "Vila Ribeirinha & Penthouses Vista Tejo",
    highlights: "Qualidade de vida exclusiva a 20 minutos de Lisboa",
    image: "/images/regions/alcochete.webp",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    name: "Montijo",
    filterKey: "Montijo & Alcochete",
    tagline: "Novos Empreendimentos & Duplex Contemporâneos",
    highlights: "Crescimento residencial de excelência na Margem Sul",
    image: "/images/regions/montijo.webp",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    name: "Nazaré",
    filterKey: "Nazaré",
    tagline: "Costa de Prata & Condomínios Atlânticos",
    highlights: "Apartamentos contemporâneos com piscina e vista oceânica",
    image: "/images/regions/nazare.webp",
    spanClass: "md:col-span-4 md:row-span-1",
  },
];

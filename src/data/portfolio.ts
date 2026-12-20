// Sites publicados (portfólio). Prévias em public/previews (960x540).
// Ordem: destaques primeiro; depois por segmento, na ordem dos filtros, do mais novo para o mais antigo.
// Conferido com as planilhas "CONTROLE PAGAMENTOS DAS PÁGINAS" e "Páginas Lovable - Mentorados" em 2026-12-19.

export type SiteCategory =
  | "Médico"
  | "Odontologia"
  | "Estética"
  | "Fisioterapia"
  | "Osteopatia / Quiropraxia"
  | "Pilates"
  | "Psicologia / Psiquiatria"
  | "Terapia Ocupacional"
  | "Veterinária"
  | "Imóveis"
  | "Construção Civil";

export interface SiteProject {
  nome: string;
  categoria: SiteCategory;
  url: string;
  descricao: string;
}

export const sites: SiteProject[] = [
  // Destaques: os 6 primeiros abrem a página do portfólio e os 5 primeiros aparecem na home.
  {
    nome: "Luiza Wilmsen",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://draluizawwitt.grupov2w.com.br/",
    descricao: "Site profissional para apresentação de serviços em osteopatia e quiropraxia.",
  },
  {
    nome: "Eduardo Braz",
    categoria: "Médico",
    url: "https://lp.dreduardobraz.com.br/",
    descricao: "Landing page médica com foco em autoridade, clareza e apresentação premium.",
  },
  {
    nome: "Clínica Balen Odontologia",
    categoria: "Odontologia",
    url: "https://balenodontologia.com.br",
    descricao: "Site institucional otimizado com SEO e apresentação profissional da clínica e do profissional.",
  },
  {
    nome: "Lucas Hoffmann e Dennis",
    categoria: "Fisioterapia",
    url: "https://duofisio.grupov2w.com.br/",
    descricao: "Site para fisioterapia com apresentação clara dos serviços e posicionamento profissional.",
  },
  {
    nome: "Maria da Conceição",
    categoria: "Pilates",
    url: "https://studiocrpilates.grupov2w.com.br/",
    descricao: "Site para estúdio de pilates com foco em apresentação, confiança e contato.",
  },
  {
    nome: "Leticia Motta - Brilliance",
    categoria: "Médico",
    url: "https://brilliancedermatologia.grupov2w.com.br/",
    descricao: "Site para clínica dermatológica com estética profissional e navegação objetiva.",
  },

  // Médico
  {
    nome: "Wictor Goulart",
    categoria: "Médico",
    url: "https://drwictorgoulart.grupov2w.com.br/",
    descricao: "Site para médico em Rio Verde/GO que cuida da saúde mental e do sono de empresários, com um céu que amanhece conforme a rolagem.",
  },
  {
    nome: "Rafael de Matos",
    categoria: "Médico",
    url: "https://rafaeldematos.grupov2w.com.br/",
    descricao: "Site para cirurgião oftalmológico em Curitiba, com foco em cirurgia refrativa, catarata e no Protocolo Visão Renovada.",
  },
  {
    nome: "Pronto Kids",
    categoria: "Médico",
    url: "https://prontokids.grupov2w.com.br/",
    descricao: "Site para pronto atendimento pediátrico e especialidades infantis em Porto Alegre, com caminhos claros para contato.",
  },
  {
    nome: "Stael Andrade",
    categoria: "Médico",
    url: "https://drastaelandrade.grupov2w.com.br/",
    descricao: "Landing page para dermatologista estética com foco em resultados naturais e agendamento via WhatsApp.",
  },
  {
    nome: "Thaiane Lage",
    categoria: "Médico",
    url: "https://thaianelage.grupov2w.com.br/",
    descricao: "Site médico com comunicação profissional, responsiva e orientada ao contato.",
  },
  {
    nome: "Juliana Albano",
    categoria: "Médico",
    url: "https://julianaalbano.com/",
    descricao: "Site para oftalmologista em Patos de Minas/MG, com foco em estrabismo, cirurgia das pálpebras e oculoplástica.",
  },

  // Odontologia
  {
    nome: "Ana Lu Sbragia",
    categoria: "Odontologia",
    url: "https://analusbragiaodontologia.com.br/",
    descricao: "Site para ortodontista em Tatuí e Salto/SP, com foco em aparelhos, Invisalign, DTM e odontologia do sono.",
  },

  // Estética
  {
    nome: "Carolina Macedo",
    categoria: "Estética",
    url: "https://lp-drcarolinamacedo.grupov2w.com.br/",
    descricao: "Site para biomédica esteta em Moema, São Paulo, com uma página por tratamento e agendamento pelo WhatsApp.",
  },

  // Fisioterapia
  {
    nome: "Geovana Domingues",
    categoria: "Fisioterapia",
    url: "https://geovanadomingues.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta em Limeira/SP, com o consultório e a Valenci Studio de Pilates no mesmo endereço.",
  },
  {
    nome: "Letícia da Silva",
    categoria: "Fisioterapia",
    url: "https://leticiasilvafisio.grupov2w.com.br/",
    descricao: "Site com blog para fisioterapeuta em Itapira/SP, com foco em coluna, quiropraxia, bruxismo e recuperação esportiva.",
  },
  {
    nome: "Renova PG",
    categoria: "Fisioterapia",
    url: "https://renovapg.grupov2w.com.br/",
    descricao: "Site para fisioterapia domiciliar em Limeira/SP, com atendimento a idosos, pós-operatório, neurologia e saúde pélvica feminina.",
  },
  {
    nome: "Clínica Pelegrini",
    categoria: "Fisioterapia",
    url: "https://clinicapelegrini.grupov2w.com.br/",
    descricao: "Landing page para clínica de fisioterapia em Osasco/SP, com foco em coluna, dor de cabeça, enxaqueca e DTM.",
  },
  {
    nome: "Oficina do Atleta",
    categoria: "Fisioterapia",
    url: "https://oficinadoatleta.grupov2w.com.br/",
    descricao: "Landing page para clínica de fisioterapia esportiva em Campinas, com reabilitação de lesões, liberação miofascial e recovery.",
  },
  {
    nome: "FisioCorpus",
    categoria: "Fisioterapia",
    url: "https://fisiocorpus.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia e osteopatia em Juiz de Fora/MG, com avaliação biomecânica e páginas feitas para a busca local.",
  },
  {
    nome: "Clínica Humaniza",
    categoria: "Fisioterapia",
    url: "https://clinicahumaniza.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia, quiropraxia e pilates em Campinas, com atendimento humanizado e serviços integrados.",
  },
  {
    nome: "Lilian Neto",
    categoria: "Fisioterapia",
    url: "https://lilianneto.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta pélvica em São Paulo, com comunicação acolhedora sobre saúde íntima para mulheres e homens.",
  },
  {
    nome: "Rafaela Rigo - Saluthe",
    categoria: "Fisioterapia",
    url: "https://saluthefisio.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia e pilates em Chapecó/SC, com foco em tratar a causa da dor e agendamento direto.",
  },
  {
    nome: "Sheila Misk - Vívore",
    categoria: "Fisioterapia",
    url: "https://vivore.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia neurofuncional em Belo Horizonte, com reabilitação de AVC, Parkinson e neuropediatria.",
  },
  {
    nome: "Jean-Pierre",
    categoria: "Fisioterapia",
    url: "https://jeanpierrefisio.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta especialista em coluna em Cuiabá, com foco em hérnia de disco e dores agudas ou crônicas.",
  },
  {
    nome: "Clínica Mathitha",
    categoria: "Fisioterapia",
    url: "https://mathithafisio.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia, pilates e treino funcional no Campeche, com turmas reduzidas e método próprio.",
  },
  {
    nome: "DorCare Salvino",
    categoria: "Fisioterapia",
    url: "https://dorcaresalvino.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta especialista em dor, com avaliação individualizada, depoimentos em vídeo e SEO local.",
  },
  {
    nome: "CESPFisio",
    categoria: "Fisioterapia",
    url: "https://cespfisio.grupov2w.com.br/",
    descricao: "Landing page para centro de fisioterapia em Amambaí/MS, com pilates, fisioterapia pediátrica e traumato-ortopédica.",
  },
  {
    nome: "Melissa Toyonaga - Escoliose",
    categoria: "Fisioterapia",
    url: "https://escoliosemelissatoyonaga.grupov2w.com.br/",
    descricao: "Página dedicada ao tratamento de escoliose pela Abordagem SEAS em Santo André/SP, separada do site principal da clínica.",
  },
  {
    nome: "Renata Santos",
    categoria: "Fisioterapia",
    url: "https://renatasantosfisio.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta com atendimento domiciliar em São Paulo nas áreas neurológica, ortopédica e geriátrica.",
  },
  {
    nome: "Fábio Santos",
    categoria: "Fisioterapia",
    url: "https://fabiosantosfisio.grupov2w.com.br/",
    descricao: "Landing page para fisioterapeuta em Cataguases/MG, com reabilitação e performance para corredores e pessoas ativas.",
  },
  {
    nome: "Nigel Coriolano",
    categoria: "Fisioterapia",
    url: "https://drnigelcoriolano.grupov2w.com.br/",
    descricao: "Landing page para fisioterapeuta especialista em coluna e dor crônica, com método de tratamento e agendamento direto.",
  },
  {
    nome: "Instituto Shiwa",
    categoria: "Fisioterapia",
    url: "https://institutoshiwa.grupov2w.com.br/",
    descricao: "Site para centro de saúde integrada em Guarulhos, com fisioterapia, odontologia, pilates terapêutico e cuidado da apneia do sono.",
  },
  {
    nome: "Felipe Trindade",
    categoria: "Fisioterapia",
    url: "https://clinicatrindade.grupov2w.com.br/",
    descricao: "Site para clínica de fisioterapia com estrutura objetiva e profissional.",
  },
  {
    nome: "Felipe Esdras",
    categoria: "Fisioterapia",
    url: "https://felipeesdrasfisio.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta com apresentação profissional dos serviços.",
  },

  // Osteopatia / Quiropraxia
  {
    nome: "Fernando Guerra",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://fernandoguerra.grupov2w.com.br/",
    descricao: "Site para fisioterapeuta osteopata em São José/SC, com foco em dor lombar, cervical e DTM, sem manobras bruscas.",
  },
  {
    nome: "Coluna + Saúde",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://colunamaissaude.grupov2w.com.br/",
    descricao: "Landing page para quiropraxista em Santana da Vargem, com foco em avaliação individualizada e contato direto.",
  },
  {
    nome: "Centro da Coluna",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://centrodacoluna.grupov2w.com.br/",
    descricao: "Landing page para clínica de quiropraxia em Itajaí/SC, com visual sofisticado e conversão direta pelo WhatsApp.",
  },
  {
    nome: "Daiane Flores",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://daianeflores.grupov2w.com.br/",
    descricao: "Site institucional para osteopatia, pilates, fisioterapia e harmonização facial, com apresentação premium da profissional.",
  },
  {
    nome: "João Paulo Ribeiro",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://joaopauloribeiro.grupov2w.com.br/",
    descricao: "Site premium de quiropraxia, massoterapia e acupuntura em Petrópolis/RJ, com foco em agendamento pelo WhatsApp.",
  },
  {
    nome: "Caroline Segalin",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://carolinesegalin.grupov2w.com.br/",
    descricao: "Site profissional para osteopatia/quiropraxia com foco em autoridade e atendimento.",
  },
  {
    nome: "Júlio Sol",
    categoria: "Osteopatia / Quiropraxia",
    url: "https://drjuliosol.grupov2w.com.br/",
    descricao: "Site para osteopata e fisioterapeuta em Americana/SP, com foco em dor crônica de coluna e de cabeça.",
  },

  // Pilates
  {
    nome: "HARA",
    categoria: "Pilates",
    url: "https://hara.grupov2w.com.br/",
    descricao: "Site para espaço de pilates, fisioterapia e terapias integrativas em Porto Alegre, feito a partir do novo book de marca.",
  },
  {
    nome: "Move Studio Wellness",
    categoria: "Pilates",
    url: "https://movestudiowellnes.grupov2w.com.br/",
    descricao: "Landing page para estúdio de pilates e fisioterapia em Erechim/RS, com marca nova e contato direto pelo WhatsApp.",
  },
  {
    nome: "Florá Pilates",
    categoria: "Pilates",
    url: "https://florapilates.com.br/",
    descricao: "Landing page para estúdio de pilates em Tatuí/SP, com fisioterapia integrada às aulas e turmas de até 4 pessoas.",
  },
  {
    nome: "Flexus Fitness",
    categoria: "Pilates",
    url: "https://flexusfitness.grupov2w.com.br/",
    descricao: "Landing page premium para centro de pilates, treino de força e programas híbridos em pequenos grupos.",
  },
  {
    nome: "Espaço Base",
    categoria: "Pilates",
    url: "https://espacobase.grupov2w.com.br/",
    descricao: "Site institucional para estúdio de pilates e fisioterapia em Piracicaba/SP, com design editorial e minimalista.",
  },
  {
    nome: "Melissa Toyonaga",
    categoria: "Pilates",
    url: "https://pilatesmelissa.grupov2w.com.br/",
    descricao: "Site para instituto de fisioterapia e pilates terapêutico especializado em dor nas costas e escoliose.",
  },
  {
    nome: "Irineu Caixeta",
    categoria: "Pilates",
    url: "https://studiopilatesbrasilia.grupov2w.com.br/",
    descricao: "Site para estúdio de pilates com apresentação institucional e visual limpo.",
  },

  // Psicologia / Psiquiatria
  {
    nome: "Cristina Linhares",
    categoria: "Psicologia / Psiquiatria",
    url: "https://cristinalinhares.grupov2w.com.br/",
    descricao: "Site para psicóloga em Salvador e online, com abordagem baseada em ciência e comportamento e apresentação acolhedora.",
  },
  {
    nome: "Renata Alves Gomes",
    categoria: "Psicologia / Psiquiatria",
    url: "https://psicologarenatagomes.grupov2w.com.br/",
    descricao: "Site profissional para apresentação de atendimento psicológico/psiquiátrico.",
  },

  // Terapia Ocupacional
  {
    nome: "Aline Paz",
    categoria: "Terapia Ocupacional",
    url: "https://alinepaz.grupov2w.com.br/",
    descricao: "Site para terapeuta ocupacional especializada em terapia da mão e membro superior, em Santo André/SP.",
  },

  // Veterinária
  {
    nome: "Reab Animal",
    categoria: "Veterinária",
    url: "https://reabanimal.grupov2w.com.br/",
    descricao: "Site para fisioterapia e reabilitação veterinária de cães e gatos em São Paulo, conduzida por médicas-veterinárias.",
  },

  // Imóveis
  {
    nome: "Kelly Belem",
    categoria: "Imóveis",
    url: "https://kellybelem.com",
    descricao: "Site profissional para corretora de imóveis de alto padrão na Flórida, EUA, com foco em propriedades premium para compradores exigentes.",
  },

  // Construção Civil
  {
    nome: "Consteell",
    categoria: "Construção Civil",
    url: "https://www.consteell.com.br/",
    descricao: "Site institucional para empresa de estrutura metálica, telhados, calhas, rufos e fachadas com atendimento a obras residenciais, comerciais e industriais.",
  },
];

export const categories: ("Todos" | SiteCategory)[] = [
  "Todos",
  "Médico",
  "Odontologia",
  "Estética",
  "Fisioterapia",
  "Osteopatia / Quiropraxia",
  "Pilates",
  "Psicologia / Psiquiatria",
  "Terapia Ocupacional",
  "Veterinária",
  "Imóveis",
  "Construção Civil",
];

/** Prévia em public/previews: host sem "www." com pontos trocados por hífen. */
export function previewDe(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return `/previews/${host.replace(/\./g, "-")}.webp`;
}

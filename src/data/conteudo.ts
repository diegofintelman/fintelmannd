// Textos das páginas institucionais (home, quem somos, problema que resolvemos). Copy nova, dez/2026.
// Regra do Diego (2026-12-09): nenhum valor ou preço aparece no site.
import type { Pergunta } from "./servicos";

export const PROBLEMAS = [
  {
    titulo: "O Google e as IAs não entendem o seu site.",
    texto:
      "Página que só mostra o texto depois do JavaScript, sem título claro e sem página por serviço, não aparece na busca nem nas respostas do ChatGPT.",
  },
  {
    titulo: "O anúncio leva para uma página que não convence.",
    texto: "O clique custa caro. Se a página não responde o que o cliente quer saber, o dinheiro para ali.",
  },
  {
    titulo: "Ninguém sabe de onde veio o cliente.",
    texto: "Sem medição, o algoritmo otimiza para o sinal errado e a decisão de verba vira palpite.",
  },
] as const;

export const FRENTES = [
  {
    nome: "Encontrada",
    area: "Google, Maps e IAs",
    texto: "Perfil da Empresa completo, site legível para buscadores e IAs e conteúdo que responde o que o cliente pergunta.",
    servico: "seo-local-e-ia",
  },
  {
    nome: "Escolhida",
    area: "Site e prova",
    texto: "Uma página por serviço, prova real, oferta bem explicada e um caminho curto até o contato.",
    servico: "sites-e-landing-pages",
  },
  {
    nome: "Procurada",
    area: "Anúncios e criativos",
    texto: "Campanhas no Meta e no Google com criativos variados, levando cada público para a página certa.",
    servico: "trafego-pago",
  },
  {
    nome: "Medida",
    area: "Dados",
    texto: "Cada contato com origem registrada, para investir no que traz cliente e cortar o que não traz.",
    servico: "rastreamento-e-dados",
  },
] as const;

export const PRINCIPIOS = [
  {
    titulo: "Nenhum número sem prova",
    texto: "Os resultados que mostramos têm print do gerenciador. O que ainda está em teste aparece como teste.",
  },
  {
    titulo: "Tudo no nome da sua empresa",
    texto: "Domínio, site, contas de anúncio, pixel e perfil no Google são seus. Você não fica refém de fornecedor.",
  },
  {
    titulo: "Um responsável",
    texto: "Site, anúncios e medição conversam porque a mesma pessoa responde por eles.",
  },
  {
    titulo: "Leitura honesta",
    texto: "O relatório diz o que funcionou e o que não funcionou. Decidir com dado ruim custa mais que ouvir uma notícia ruim.",
  },
] as const;

export const PERGUNTAS_HOME: readonly Pergunta[] = [
  {
    p: "O que a Fintelman faz?",
    r: "Monta a estrutura digital da empresa: site e landing pages, anúncios no Meta e no Google, Perfil da Empresa no Google, preparo para as IAs, criativos e medição. Cada parte pode ser contratada sozinha ou tudo junto, com um responsável só.",
  },
  {
    p: "Vocês atendem empresas fora do Brasil?",
    r: "Sim. Atendemos negócios de brasileiros nos Estados Unidos e na Europa, empresas de Portugal e empresas estrangeiras que querem falar com o público brasileiro.",
  },
  {
    p: "Como é a reunião com quem não fala português?",
    r: "Pelo Google Meet, com a tradução simultânea de voz ligada. Você fala no seu idioma e ouve a tradução em tempo real. O site também funciona bem com a tradução automática do navegador.",
  },
  {
    p: "Quanto custa?",
    r: "Depende do que a sua empresa precisa. A proposta sai depois do diagnóstico gratuito, com o escopo certo para o seu momento e nada além disso.",
  },
  {
    p: "Preciso contratar tudo junto?",
    r: "Não. Cada serviço funciona sozinho. O sistema completo existe para quem quer tudo integrado e prefere tratar com uma pessoa só.",
  },
  {
    p: "Vocês garantem resultado?",
    r: "Não. Ninguém controla o leilão das plataformas nem as respostas das IAs. Garantimos método, transparência e relatório honesto, inclusive quando algo não funciona.",
  },
  {
    p: "As contas e o site ficam no meu nome?",
    r: "Sim. Domínio, hospedagem, contas de anúncio, pixel e Perfil da Empresa ficam em nome da sua empresa. Trabalhamos com acesso de parceiro.",
  },
];

/** Página Problema que resolvemos: sinais de que a venda está se perdendo. Nenhum número. */
export const SINAIS = [
  "Você investe em anúncio e não sabe quantos clientes vieram dele.",
  "O site existe, mas quase ninguém chega até ele pelo Google.",
  "O concorrente aparece no Google Maps e a sua empresa não.",
  "O contato chega pelo WhatsApp e ninguém sabe de onde ele veio.",
  "Você pergunta ao ChatGPT pelo seu serviço na sua cidade e a sua empresa não aparece.",
  "Quando o resultado não vem, cada fornecedor culpa o outro.",
] as const;

export const PERGUNTAS_INTERNACIONAL: readonly Pergunta[] = [
  {
    p: "Em que horário vocês atendem?",
    r: "Horário comercial de Brasília, com reuniões ajustadas ao seu fuso. Para a costa leste dos Estados Unidos, a diferença é de uma ou duas horas. Para Portugal, de três ou quatro, conforme o horário de verão.",
  },
  {
    p: "Preciso falar português?",
    r: "Não. As reuniões pelo Google Meet podem ter tradução simultânea de voz: você fala no seu idioma e ouve a tradução em tempo real. Documentos e relatórios podem ser enviados traduzidos.",
  },
  {
    p: "Vocês anunciam para o público local ou só para brasileiros?",
    r: "Para os dois. As campanhas podem falar em português com a comunidade brasileira de uma cidade ou com o público local, com páginas de destino diferentes para cada um.",
  },
  {
    p: "Como fica a privacidade de dados na Europa?",
    r: "Usamos banner de consentimento e o modo de consentimento do Google, com as tags de marketing disparando só depois da escolha da pessoa. É a mesma base que o GDPR pede.",
  },
  {
    p: "Como é a proposta para quem está fora do Brasil?",
    r: "Igual à de quem está aqui: primeiro o diagnóstico gratuito, depois a proposta com o escopo, os valores e a forma de pagamento de acordo com o país da empresa.",
  },
];

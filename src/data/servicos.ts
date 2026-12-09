// Serviços. Copy nova (dez/2026), escrita pelo _regras/TOM-DE-VOZ.md.
// Regras: nenhum número sem prova, nenhuma promessa de resultado, CTA sem seta, sem travessão.

export type Pergunta = { p: string; r: string };

export type Servico = {
  slug: string;
  nome: string;
  nomeEn: string;
  /** Uma linha para listas e cartões. */
  resumo: string;
  resumoEn: string;
  titulo: string;
  subtitulo: string;
  seoTitulo: string;
  seoDescricao: string;
  problemaTitulo: string;
  problema: readonly string[];
  entregas: readonly { titulo: string; texto: string }[];
  etapas: readonly { titulo: string; texto: string }[];
  paraQuem: readonly string[];
  perguntas: readonly Pergunta[];
  /** ids em src/data/cases.ts */
  cases: readonly string[];
};

export const SERVICOS: readonly Servico[] = [
  {
    slug: "sites-e-landing-pages",
    nome: "Sites e landing pages",
    nomeEn: "Websites and landing pages",
    resumo: "Páginas rápidas, claras e legíveis para o Google e para as IAs, com caminho curto até o contato.",
    resumoEn:
      "Fast, server-rendered websites and landing pages with copy, design, technical SEO, AI-readiness (llms.txt, structured data) and conversion tracking.",
    titulo: "Site e landing page que trabalham para a venda",
    subtitulo:
      "Página rápida, texto claro e caminho curto até o WhatsApp ou o formulário. Com o conteúdo inteiro no HTML, para o Google e as IAs lerem tudo o que a sua empresa faz.",
    seoTitulo: "Criação de sites e landing pages com SEO e preparo para IAs | Fintelman",
    seoDescricao:
      "Sites institucionais e landing pages com copy, design, SEO técnico, dados estruturados, llms.txt e medição. Para empresas no Brasil, nos EUA e na Europa.",
    problemaTitulo: "Site bonito que ninguém encontra",
    problema: [
      "Muito site bem desenhado não aparece no Google e não gera contato. O motivo quase nunca é o visual.",
      "A página só mostra o texto depois que o JavaScript carrega, o título não diz o que a empresa faz, não existe uma página para cada serviço e ninguém mede o clique no botão de contato. Para o buscador, a empresa não existe. Para o cliente, o próximo passo não fica claro.",
    ],
    entregas: [
      {
        titulo: "Estrutura e copy",
        texto: "Mapa de páginas, uma página por serviço e texto escrito para o seu cliente, com a sua forma de falar.",
      },
      {
        titulo: "Design sob medida",
        texto: "Identidade da sua marca, fotos reais quando existirem e leitura confortável no celular, onde está a maior parte das visitas.",
      },
      {
        titulo: "SEO técnico desde o primeiro dia",
        texto: "HTML completo gerado no servidor, título e descrição por página, dados estruturados, sitemap, canonical e página de erro 404 de verdade.",
      },
      {
        titulo: "Preparo para as IAs",
        texto: "llms.txt, versão em Markdown das páginas e permissão para os robôs de busca das IAs. ChatGPT, Gemini e Perplexity conseguem ler o site e citar a empresa.",
      },
      {
        titulo: "Medição ligada",
        texto: "GA4, Gerenciador de Tags e eventos de contato configurados, com consentimento de cookies conforme a LGPD.",
      },
      {
        titulo: "Publicação",
        texto: "Publicamos na sua hospedagem ou em uma indicada por nós. Domínio, hospedagem e acessos ficam no nome da sua empresa.",
      },
    ],
    etapas: [
      { titulo: "Diagnóstico", texto: "Conversa sobre o negócio e análise do que já existe: site, perfil no Google, anúncios e concorrentes." },
      { titulo: "Estrutura e texto", texto: "Mapa do site e copy aprovados antes do design. Mudar texto no papel custa menos que mudar página pronta." },
      { titulo: "Design e construção", texto: "Página construída com a identidade da marca, testada no celular e no computador." },
      { titulo: "Publicação e medição", texto: "Site no ar, eventos testados, sitemap enviado ao Google e acessos entregues." },
    ],
    paraQuem: [
      "Clínicas, consultórios e profissionais de saúde",
      "Negócios locais que dependem do Google Maps",
      "Infoprodutos e lançamentos que precisam de página de venda",
      "Empresas de brasileiros nos EUA e na Europa",
    ],
    perguntas: [
      {
        p: "Quanto tempo leva para o site ficar pronto?",
        r: "O prazo sai na proposta, de acordo com o número de páginas e com a entrega do material (fotos, textos de base, acessos). A landing page é a entrega mais rápida.",
      },
      {
        p: "Em qual plataforma o site é feito?",
        r: "Depende do que a empresa vai manter depois. Trabalhamos com código próprio (React com renderização no servidor), WordPress com Elementor e Lovable. A escolha é explicada no diagnóstico, antes da proposta.",
      },
      {
        p: "O site fica no meu nome?",
        r: "Sim. Domínio, hospedagem e acessos ficam em nome da sua empresa. Você não fica preso a nós para manter o site no ar.",
      },
      {
        p: "Vocês escrevem os textos?",
        r: "Sim. A copy faz parte do projeto e você aprova antes de virar página.",
      },
      {
        p: "Fazem site para empresa fora do Brasil?",
        r: "Sim. Fazemos sites para empresas de brasileiros nos Estados Unidos e na Europa e para empresas de Portugal. As reuniões são pelo Google Meet.",
      },
    ],
    cases: ["material-para-concurso"],
  },
  {
    slug: "trafego-pago",
    nome: "Tráfego pago",
    nomeEn: "Paid media (Meta Ads and Google Ads)",
    resumo: "Meta Ads e Google Ads montados a partir do que acontece depois do clique.",
    resumoEn:
      "Meta Ads and Google Ads management (Search, Performance Max, YouTube, Maps) with funnel analysis, creative testing and server-side conversion tracking.",
    titulo: "Anúncios no Meta e no Google com o funil inteiro sob controle",
    subtitulo:
      "Campanhas no Instagram, Facebook, Google, YouTube e Maps, planejadas a partir do que vem depois do clique: a página, o atendimento e a venda.",
    seoTitulo: "Gestão de tráfego pago no Meta Ads e Google Ads | Fintelman",
    seoDescricao:
      "Gestão de campanhas no Meta Ads e no Google Ads com leitura de funil, criativos variados e conversões confiáveis. Brasil, Estados Unidos e Europa.",
    problemaTitulo: "Mais verba em cima do mesmo gargalo",
    problema: [
      "Quando a campanha não traz cliente, a reação comum é trocar o público ou aumentar a verba.",
      "Na maior parte das vezes o problema está em outro lugar: a página não convence, o evento de conversão conta a coisa errada ou o atendimento demora a responder. Mais tráfego em cima do mesmo gargalo só deixa o erro mais caro.",
    ],
    entregas: [
      {
        titulo: "Planejamento",
        texto: "Objetivo, oferta, público e verba definidos antes da primeira campanha, com a meta escrita em números do seu negócio.",
      },
      {
        titulo: "Estrutura de campanhas",
        texto: "Meta Ads e Google Ads (Pesquisa, Performance Max, YouTube e Maps) com nomes organizados e testes planejados.",
      },
      {
        titulo: "Criativos variados",
        texto: "Ganchos, formatos e ângulos diferentes entre si. É assim que os algoritmos atuais encontram o seu cliente.",
      },
      {
        titulo: "Conversões confiáveis",
        texto: "Pixel, API de Conversões e Google Ads otimizando para contato e venda, não para clique.",
      },
      {
        titulo: "Leitura de funil",
        texto: "Da impressão à venda. Quando o gargalo é a página ou o atendimento, você fica sabendo, com o dado na mão.",
      },
      {
        titulo: "Relatório mensal",
        texto: "O que foi feito, o que funcionou, o que não funcionou e o próximo passo, em linguagem de negócio.",
      },
    ],
    etapas: [
      { titulo: "Diagnóstico", texto: "Leitura da conta, da página de destino e da medição. Muitas vezes a primeira correção nem é na campanha." },
      { titulo: "Medição corrigida", texto: "Eventos certos antes de gastar. O algoritmo aprende com o sinal que recebe." },
      { titulo: "Teste", texto: "Campanhas com hipóteses claras de público, oferta e criativo." },
      { titulo: "Escala", texto: "Mais verba para o que traz cliente. Corte do que não traz." },
    ],
    paraQuem: [
      "Clínicas, odontologia, estética e saúde",
      "Imobiliárias e corretores",
      "Infoprodutos, mentorias e lançamentos",
      "Negócios de brasileiros no exterior",
    ],
    perguntas: [
      {
        p: "Qual verba eu preciso ter para anunciar?",
        r: "Depende da região, da concorrência e do objetivo. A recomendação de verba sai do diagnóstico, junto com o que é razoável esperar dela.",
      },
      {
        p: "Vocês garantem resultado?",
        r: "Não. Ninguém controla o leilão das plataformas. O que entregamos é método, transparência e leitura honesta dos números, inclusive quando algo não funciona.",
      },
      {
        p: "A conta de anúncios fica no meu nome?",
        r: "Sim. Conta, pixel e dados são da sua empresa. Trabalhamos com acesso de parceiro, que você pode retirar quando quiser.",
      },
      {
        p: "A verba de anúncios está incluída no valor?",
        r: "Não. A verba é paga direto ao Meta e ao Google, no cartão da sua empresa. O valor do serviço é a gestão.",
      },
      {
        p: "Vocês anunciam nos Estados Unidos e na Europa?",
        r: "Sim. As campanhas podem atingir qualquer país atendido pelas plataformas, para o público brasileiro que mora lá ou para o público local.",
      },
    ],
    cases: ["clinica-de-estetica", "mentoria-de-carreiras", "low-ticket-em-validacao", "material-para-concurso"],
  },
  {
    slug: "rastreamento-e-dados",
    nome: "Rastreamento e dados",
    nomeEn: "Conversion tracking and analytics",
    resumo: "GA4, Gerenciador de Tags e API de Conversões para saber de onde veio cada cliente.",
    resumoEn:
      "GA4, Google Tag Manager (web and server-side), Meta Conversions API via Stape, Cloudflare Zaraz or PixelYourSite, Google Ads enhanced conversions and Consent Mode v2.",
    titulo: "Saiba de onde veio cada cliente",
    subtitulo:
      "GA4, Gerenciador de Tags, API de Conversões da Meta e conversões do Google Ads configurados para o algoritmo otimizar para negócio.",
    seoTitulo: "Rastreamento de conversões: GA4, GTM e API de Conversões | Fintelman",
    seoDescricao:
      "Implantação de GA4, Google Tag Manager, API de Conversões da Meta, conversões avançadas do Google Ads e modo de consentimento v2, com documentação.",
    problemaTitulo: "A campanha aprende com o sinal errado",
    problema: [
      "Sem medição correta, a decisão de verba vira palpite.",
      "O pixel conta visita como contato, o GA4 duplica eventos, o bloqueador de anúncios apaga parte das conversões e ninguém sabe qual anúncio trouxe o cliente que fechou. O algoritmo otimiza para o que recebe, e recebe o dado errado.",
    ],
    entregas: [
      {
        titulo: "Plano de medição",
        texto: "Lista de eventos com nome, gatilho e destino. Conversão separada de microconversão, para o número não inflar.",
      },
      {
        titulo: "GA4 e Gerenciador de Tags",
        texto: "Tags organizadas, eventos padronizados e relatórios que respondem perguntas de negócio.",
      },
      {
        titulo: "API de Conversões",
        texto: "Eventos enviados pelo servidor (Stape, Cloudflare Zaraz ou PixelYourSite), com deduplicação e boa correspondência.",
      },
      {
        titulo: "Google Ads",
        texto: "Conversões avançadas e importação só das conversões que importam.",
      },
      {
        titulo: "Consentimento e LGPD",
        texto: "Banner de cookies e modo de consentimento v2 carregados antes de qualquer tag.",
      },
      {
        titulo: "Origem do contato",
        texto: "UTMs e origem gravadas no formulário e no WhatsApp, para cruzar anúncio e venda.",
      },
    ],
    etapas: [
      { titulo: "Auditoria", texto: "O que está instalado, o que dispara em dobro e o que não dispara." },
      { titulo: "Plano", texto: "Eventos, parâmetros e destinos definidos com você." },
      { titulo: "Implantação", texto: "Tags, servidor e consentimento configurados." },
      { titulo: "Teste e documentação", texto: "Cada evento conferido no modo de depuração. Você recebe o documento do que foi feito." },
    ],
    paraQuem: [
      "Quem investe em anúncios e não confia no número",
      "Lojas WooCommerce e sites WordPress",
      "Infoprodutos com checkout externo (Hotmart, Kiwify, Eduzz)",
      "Agências que precisam de medição feita por especialista",
    ],
    perguntas: [
      {
        p: "Preciso disso se o pixel já está instalado?",
        r: "Na maioria dos casos, sim. O pixel sozinho perde parte dos eventos para bloqueadores e restrições de navegador. A API de Conversões envia o mesmo evento pelo servidor e a plataforma junta os dois.",
      },
      {
        p: "Funciona em WordPress?",
        r: "Sim. Em WordPress usamos PixelYourSite ou Gerenciador de Tags. Em sites na Cloudflare, o Zaraz. Em sites em código, o Gerenciador de Tags com servidor próprio.",
      },
      {
        p: "Como fica a LGPD?",
        r: "As tags de marketing só coletam dados depois do consentimento, e o banner registra a escolha da pessoa. A mesma estrutura serve de base para quem também precisa seguir o GDPR na Europa.",
      },
      {
        p: "Recebo alguma documentação?",
        r: "Sim. Um documento com cada evento, onde ele dispara e para onde vai. Quem assumir a conta depois consegue entender o que foi feito.",
      },
    ],
    cases: ["material-para-concurso"],
  },
  {
    slug: "seo-local-e-ia",
    nome: "Google, Maps e IAs",
    nomeEn: "Google Business Profile, local SEO and GEO",
    resumo: "Perfil da Empresa no Google, SEO local e preparo para aparecer nas respostas das IAs.",
    resumoEn:
      "Google Business Profile optimization, local SEO, review routines and generative engine optimization (GEO) so ChatGPT, Gemini, Perplexity and Google AI Overviews can find and cite the business.",
    titulo: "Apareça no Google, no Maps e nas respostas das IAs",
    subtitulo:
      "Perfil da Empresa no Google completo, site que confirma o que o perfil diz e conteúdo preparado para ser lido e citado por ChatGPT, Gemini, Perplexity e pelas respostas com IA do Google.",
    seoTitulo: "SEO local, Google Maps e GEO para IAs | Fintelman",
    seoDescricao:
      "Otimização do Perfil da Empresa no Google, SEO local e GEO para a empresa aparecer no Maps e nas respostas do ChatGPT, Gemini e Perplexity.",
    problemaTitulo: "O cliente pergunta antes de chamar",
    problema: [
      "Antes de entrar em contato, o cliente pesquisa no Google, abre o Maps, lê avaliações e, cada vez mais, pergunta para uma IA quem indicar.",
      "Se o perfil está incompleto, se o site não confirma o que o perfil diz e se nenhuma fonte fala da sua empresa, a indicação vai para o concorrente. Mesmo quando o seu trabalho é melhor.",
    ],
    entregas: [
      {
        titulo: "Auditoria do Perfil da Empresa",
        texto: "Nota de 0 a 100 com o que falta: categorias, serviços, fotos, descrição, horários e avaliações.",
      },
      {
        titulo: "Otimização campo a campo",
        texto: "Nome, categorias, serviços e descrição escritos dentro das regras do Google, sem risco de suspensão.",
      },
      {
        titulo: "Rotina de avaliações",
        texto: "Momento e mensagem certos para pedir avaliação, e respostas que reforçam o que você faz.",
      },
      {
        titulo: "Site que sustenta o perfil",
        texto: "Nome, endereço e telefone iguais em todo lugar, página por serviço e dados estruturados de negócio local.",
      },
      {
        titulo: "Preparo para as IAs",
        texto: "llms.txt, conteúdo em formato de resposta, dados estruturados e permissão para os robôs das IAs.",
      },
      {
        titulo: "Monitoramento nas IAs",
        texto: "Perguntas reais feitas às IAs todo mês, para acompanhar se a empresa aparece e com qual descrição.",
      },
    ],
    etapas: [
      { titulo: "Auditoria", texto: "Perfil, site, avaliações e o que as IAs respondem hoje sobre o seu segmento." },
      { titulo: "Correção", texto: "Perfil e site ajustados para contar a mesma história." },
      { titulo: "Rotina", texto: "Publicações, avaliações e conteúdo com frequência definida." },
      { titulo: "Medição", texto: "Ligações, rotas, cliques e menções nas IAs acompanhados mês a mês." },
    ],
    paraQuem: [
      "Clínicas, consultórios e escritórios",
      "Comércio e serviços de bairro",
      "Empresas que atendem uma cidade ou região",
      "Negócios de brasileiros que querem ser achados pela comunidade no exterior",
    ],
    perguntas: [
      {
        p: "O que é GEO?",
        r: "É a otimização para motores generativos: deixar o site e a presença da empresa prontos para que IAs como ChatGPT, Gemini e Perplexity encontrem, entendam e citem a empresa nas respostas.",
      },
      {
        p: "Dá para garantir que a IA vai recomendar a minha empresa?",
        r: "Não. Nenhuma empresa controla as respostas das IAs. Dá para aumentar a chance com fontes consistentes, um site legível e avaliações reais. É isso que fazemos e acompanhamos.",
      },
      {
        p: "Vocês mexem no meu perfil com o meu acesso?",
        r: "Trabalhamos como gerentes do perfil. Você continua como proprietário e pode retirar o acesso quando quiser.",
      },
      {
        p: "Funciona para empresa nos Estados Unidos ou em Portugal?",
        r: "Sim. O Perfil da Empresa no Google funciona da mesma forma lá. Quando faz sentido, também cuidamos do Bing Places e do Apple Business Connect, usados por muita gente no iPhone.",
      },
    ],
    cases: [],
  },
  {
    slug: "criativos-e-conteudo",
    nome: "Criativos e conteúdo",
    nomeEn: "Ad creatives and content",
    resumo: "Anúncios, vídeos, carrosséis e copy com uma ideia clara por peça.",
    resumoEn:
      "Ad creatives (static, carousel, short video and motion), social media management, copywriting and editorial planning for Instagram and LinkedIn.",
    titulo: "Criativos e conteúdo com estratégia em cada peça",
    subtitulo:
      "Anúncios em imagem e vídeo, carrosséis, roteiros e copy. Feitos para parar a rolagem com uma ideia clara, não com efeito.",
    seoTitulo: "Criativos para anúncios, social media e copy | Fintelman",
    seoDescricao:
      "Criativos para Meta Ads e Google Ads, vídeos, motion, carrosséis, gestão de redes sociais e copywriting com a identidade da sua marca.",
    problemaTitulo: "Peças parecidas, resultado parecido",
    problema: [
      "Os algoritmos de anúncio escolhem o público a partir do criativo. Uma leva de peças parecidas entre si limita a entrega e encarece o resultado.",
      "No orgânico, o problema é o contrário: conteúdo sem fio condutor, que ocupa o feed e não constrói autoridade.",
    ],
    entregas: [
      {
        titulo: "Criativos para anúncios",
        texto: "Levas com ganchos, formatos e ângulos diferentes entre si, para o algoritmo testar de verdade.",
      },
      {
        titulo: "Vídeo e motion",
        texto: "Edição, legendas e motion com música, e narração quando a peça explica alguma coisa.",
      },
      {
        titulo: "Carrosséis e posts",
        texto: "Conteúdo editorial para Instagram e LinkedIn com a identidade da sua marca.",
      },
      {
        titulo: "Copy",
        texto: "Textos de anúncio, roteiros e legendas no tom de voz da empresa.",
      },
      {
        titulo: "Linha editorial",
        texto: "Temas, frequência e formatos escolhidos a partir do que o seu cliente pergunta antes de comprar.",
      },
      {
        titulo: "Gestão das redes",
        texto: "Criação, aprovação e publicação. Você envia fotos e vídeos do dia a dia; o resto fica com a gente.",
      },
    ],
    etapas: [
      { titulo: "Imersão", texto: "Quem é o cliente, o que ele pergunta e o que faz ele desistir." },
      { titulo: "Linha editorial", texto: "Temas, formatos e frequência aprovados." },
      { titulo: "Produção", texto: "Peças criadas e enviadas para aprovação." },
      { titulo: "Leitura", texto: "O que performou vira referência para a próxima leva." },
    ],
    paraQuem: [
      "Empresas que anunciam e precisam de criativo novo todo mês",
      "Especialistas que querem construir autoridade",
      "Marcas que não têm tempo de manter as redes",
      "Infoprodutos em lançamento ou perpétuo",
    ],
    perguntas: [
      {
        p: "Preciso gravar vídeos?",
        r: "Ajuda bastante, porque vídeo com o dono ou com a equipe passa confiança. Quando não é possível, trabalhamos com motion, tipografia e imagens da empresa.",
      },
      {
        p: "Vocês publicam por mim?",
        r: "Na gestão de redes sociais, sim: criamos, enviamos para aprovação e publicamos. No pacote de criativos, entregamos as peças prontas para subir nas campanhas.",
      },
      {
        p: "Quem faz o conteúdo?",
        r: "A Gabriela Fintelman, sócia, responsável por social media, copy e edição de vídeo, com a estratégia alinhada com o Diego.",
      },
    ],
    cases: ["low-ticket-em-validacao"],
  },
  {
    slug: "para-agencias",
    nome: "Para agências e mentores",
    nomeEn: "White-label websites for agencies",
    resumo: "Sites e landing pages em white label, entregues prontos para a sua agência.",
    resumoEn:
      "White-label websites and landing pages for marketing agencies and business mentors: copy, design, build, technical SEO and AI-readiness, delivered without the studio's branding.",
    titulo: "Sites em white label para agências e mentores",
    subtitulo:
      "Você vende e atende o seu cliente. Nós entregamos o site pronto, otimizado para Google e IAs, sem a nossa assinatura.",
    seoTitulo: "Sites e landing pages white label para agências | Fintelman",
    seoDescricao:
      "Sites e landing pages em white label para agências de marketing e mentores: copy, design, SEO técnico e preparo para IAs, entregues prontos.",
    problemaTitulo: "O tráfego converte, se o site ajudar",
    problema: [
      "Agências de tráfego, social media e mentores de negócio vendem resultado, mas dependem de um site bom para o anúncio converter.",
      "Montar equipe própria de desenvolvimento custa caro e atrasa a entrega. Terceirizar com quem não entende de conversão gera site bonito que não vende.",
    ],
    entregas: [
      {
        titulo: "Entrega completa",
        texto: "Briefing, copy, design, construção, SEO técnico e preparo para IAs.",
      },
      {
        titulo: "Padrão repetível",
        texto: "Checklist próprio de velocidade, acessibilidade, SEO local e dados estruturados aplicado em cada site.",
      },
      {
        titulo: "Sem a nossa assinatura",
        texto: "O site sai com a marca do seu cliente. Só entra no nosso portfólio com a sua autorização.",
      },
      {
        titulo: "Ajustes pela agência",
        texto: "Pedidos de ajuste passam por você, no fluxo que a sua agência já usa.",
      },
      {
        titulo: "Código e acessos",
        texto: "Código no GitHub e publicação no ambiente escolhido pela agência ou pelo cliente.",
      },
    ],
    etapas: [
      { titulo: "Briefing", texto: "Você envia o material do cliente no formato combinado." },
      { titulo: "Produção", texto: "Copy, design e construção no padrão de qualidade acordado." },
      { titulo: "Revisão", texto: "Ajustes pedidos pela agência." },
      { titulo: "Entrega", texto: "Site publicado e pronto para receber tráfego." },
    ],
    paraQuem: [
      "Agências de tráfego e social media",
      "Mentores e consultores de negócio",
      "Redes e franquias com muitos sites",
      "Agências fora do Brasil que atendem clientes brasileiros",
    ],
    perguntas: [
      {
        p: "O cliente final sabe que o site foi feito por vocês?",
        r: "Só se você quiser. O site não leva a nossa assinatura e só entra no nosso portfólio com a sua autorização.",
      },
      {
        p: "Como é o preço?",
        r: "Por site entregue. O valor depende do tipo de página e do volume mensal combinado.",
      },
      {
        p: "Quantos sites vocês conseguem entregar por mês?",
        r: "Combinamos o volume antes de começar, para garantir prazo e qualidade em todos.",
      },
    ],
    cases: [],
  },
];

export function servico(slug: string): Servico | undefined {
  return SERVICOS.find((s) => s.slug === slug);
}

// Artigos do blog. Cada um responde uma pergunta real de quem contrata e leva para um serviço.
import type { Pergunta } from "./servicos";

export type Secao = {
  titulo?: string;
  paragrafos: readonly string[];
  lista?: readonly string[];
};

export type Artigo = {
  slug: string;
  titulo: string;
  descricao: string;
  publicado: string;
  atualizado: string;
  minutos: number;
  servico: string;
  secoes: readonly Secao[];
  perguntas: readonly Pergunta[];
};

export const ARTIGOS: readonly Artigo[] = [
  {
    slug: "como-ser-recomendado-pelas-ias",
    titulo: "Como fazer a sua empresa ser recomendada pelo ChatGPT, Gemini e outras IAs",
    descricao:
      "O que as IAs levam em conta para citar uma empresa e o que fazer no site, no Google e nas outras fontes para aumentar a chance de ser recomendado.",
    publicado: "2026-12-08",
    atualizado: "2026-12-08",
    minutos: 7,
    servico: "seo-local-e-ia",
    secoes: [
      {
        paragrafos: [
          "Quem pergunta para uma IA qual clínica procurar na cidade, ou quem faz site para empresa brasileira em Orlando, recebe uma resposta curta, com dois ou três nomes. Não existe segunda página. A empresa está ali ou não está.",
          "Ninguém controla essa resposta. Dá, porém, para entender como ela é montada e preparar a empresa para ser uma das fontes que a IA encontra, entende e confia.",
        ],
      },
      {
        titulo: "Como a IA escolhe quem citar",
        paragrafos: [
          "ChatGPT, Gemini, Perplexity e as respostas com IA do Google pesquisam na internet no momento da pergunta e resumem as fontes que encontram. Três coisas pesam muito nesse processo.",
        ],
        lista: [
          "Páginas que respondem a pergunta de forma direta, em texto que pode ser lido sem esforço.",
          "Informações que batem entre fontes diferentes: site, Perfil da Empresa no Google, redes sociais, diretórios e avaliações.",
          "Sites que os robôs conseguem ler. Página que só mostra conteúdo depois do JavaScript, ou que bloqueia os robôs das IAs, fica de fora.",
        ],
      },
      {
        titulo: "1. Deixe o site legível para os robôs",
        paragrafos: [
          "Abra o seu site, clique com o botão direito e escolha 'Exibir código-fonte da página'. Se o texto que você vê na tela não aparece ali, o robô também não vê. Isso é comum em sites feitos em ferramentas que montam a página no navegador.",
          "Depois, confira o arquivo robots.txt (seusite.com.br/robots.txt). Os robôs de busca das IAs, como o OAI-SearchBot, da OpenAI, e o PerplexityBot, precisam de permissão. Plugins de segurança e algumas configurações de CDN, como a da Cloudflare, passaram a bloquear robôs de IA por padrão. Muita empresa está invisível para as IAs sem saber.",
        ],
      },
      {
        titulo: "2. Escreva frases que a IA pode repetir",
        paragrafos: [
          "A IA monta a resposta com trechos curtos. O primeiro parágrafo de cada página precisa dizer quem você é, o que faz, para quem e onde, numa frase que funcione sozinha.",
          "Uma página para cada serviço ajuda mais do que uma página com tudo. Perguntas frequentes com respostas diretas também, porque têm o mesmo formato da pergunta que a pessoa faz para a IA.",
        ],
      },
      {
        titulo: "3. Faça as fontes concordarem",
        paragrafos: [
          "Nome, endereço, telefone, serviços e região atendida precisam ser iguais no site, no Perfil da Empresa no Google, no Instagram e nos diretórios em que a empresa aparece. Quando as fontes discordam, a IA prefere quem tem informação consistente.",
          "Para quem atende fora do Brasil, vale cadastrar também o Bing Places e o Apple Business Connect. Ferramentas como o ChatGPT consultam índices de busca de terceiros, e o Bing é um deles.",
        ],
      },
      {
        titulo: "4. Dados estruturados e llms.txt",
        paragrafos: [
          "Dados estruturados (JSON-LD) dizem aos buscadores, em linguagem de máquina, o que é a empresa, quais serviços oferece, onde atende e quanto custa. É a base de tudo o que o Google mostra além do link azul.",
          "O llms.txt é um arquivo de texto com o resumo do site para as IAs. É uma proposta recente e nem toda IA lê o arquivo, mas custa pouco para manter e já é usado por agentes e ferramentas de desenvolvimento.",
        ],
      },
      {
        titulo: "5. Avaliações e menções reais",
        paragrafos: [
          "Avaliações com detalhe ('fizeram o site e a campanha da minha clínica em Sorocaba') ajudam mais do que cinco estrelas sem texto, porque dizem o que a empresa faz e onde.",
          "Menções em sites de parceiros, associações, imprensa local e diretórios do setor funcionam como referência. A IA cita com mais segurança quem outros citam.",
        ],
      },
      {
        titulo: "Como saber se está funcionando",
        paragrafos: [
          "Monte uma lista com as perguntas que o seu cliente faria e teste todo mês no ChatGPT, no Gemini e no Perplexity. Anote se a empresa aparece e como ela é descrita.",
          "No GA4, acompanhe as visitas vindas de chatgpt.com, perplexity.ai e gemini.google.com. O ChatGPT costuma marcar os links com utm_source=chatgpt.com, o que facilita a leitura.",
        ],
      },
    ],
    perguntas: [
      {
        p: "Dá para pagar para aparecer nas respostas das IAs?",
        r: "Algumas plataformas testam anúncios dentro das respostas, mas a recomendação orgânica não está à venda. Ela depende das fontes que a IA encontra e em que confia.",
      },
      {
        p: "Quanto tempo leva para a IA começar a citar a empresa?",
        r: "Depende de quando os robôs voltam ao site e de quantas fontes falam da empresa. Ajustes técnicos são lidos em semanas; reputação e menções levam mais tempo.",
      },
    ],
  },
  {
    slug: "por-que-meu-site-nao-aparece-no-google",
    titulo: "Por que o meu site não aparece no Google? Nove verificações antes de investir em SEO",
    descricao:
      "As causas mais comuns de um site invisível no Google, como conferir cada uma sem ferramenta paga e o que corrigir primeiro.",
    publicado: "2026-12-08",
    atualizado: "2026-12-08",
    minutos: 6,
    servico: "sites-e-landing-pages",
    secoes: [
      {
        paragrafos: [
          "Antes de contratar conteúdo, links ou qualquer pacote de SEO, vale descartar os problemas básicos. Em boa parte dos sites que não aparecem, a causa é técnica e simples de corrigir.",
          "Falamos por experiência própria: o site antigo da Fintelman tinha três dos problemas desta lista. Foi um dos motivos de termos refeito o nosso.",
        ],
      },
      {
        titulo: "1. O Google conhece o site?",
        paragrafos: [
          "Pesquise site:seudominio.com.br no Google. Se nada aparece, o site não está indexado. Cadastre o domínio no Google Search Console e envie o sitemap.",
        ],
      },
      {
        titulo: "2. Existe um noindex esquecido?",
        paragrafos: [
          "Muitos sites são construídos com a opção 'não indexar' ligada e ninguém desliga na publicação. No WordPress, confira em Configurações > Leitura. Em qualquer site, procure 'noindex' no código-fonte.",
        ],
      },
      {
        titulo: "3. O texto está no HTML?",
        paragrafos: [
          "Abra o código-fonte da página (Ctrl+U no computador). Se o texto que aparece na tela não está ali, o site depende de JavaScript para mostrar o conteúdo. O Google até consegue ler, com atraso e com falhas; muitas IAs não leem.",
        ],
      },
      {
        titulo: "4. O título diz o que a empresa faz?",
        paragrafos: [
          "O título da aba do navegador é o texto azul no resultado do Google. 'Início' ou só o nome da empresa não dizem nada. Ele precisa ter o serviço e, para negócio local, a cidade.",
          "Cada página também precisa de um título principal (H1) único, que repita a mesma ideia para quem lê.",
        ],
      },
      {
        titulo: "5. Cada serviço tem a sua página?",
        paragrafos: [
          "Uma página que fala de tudo compete por nada. Quem procura 'implante dentário' quer cair numa página sobre implante, não na página inicial de uma clínica que lista quinze tratamentos.",
        ],
      },
      {
        titulo: "6. Página inexistente responde erro?",
        paragrafos: [
          "Digite um endereço que não existe no seu site, como seusite.com.br/teste-123. Se aparecer a página inicial ou uma página em branco em vez de uma mensagem de erro, o servidor está respondendo 'tudo certo' para endereços que não existem. O Google chama isso de soft 404 e pode desconfiar do site inteiro.",
        ],
      },
      {
        titulo: "7. O sitemap existe e está no Search Console?",
        paragrafos: [
          "O sitemap (seusite.com.br/sitemap.xml) é a lista de páginas que você quer no Google. Sem ele, o buscador depende de achar tudo sozinho pelos links.",
        ],
      },
      {
        titulo: "8. O site abre rápido no celular?",
        paragrafos: [
          "A maior parte das buscas locais acontece no celular. Imagens pesadas e scripts desnecessários atrasam a página e fazem a pessoa voltar para o resultado do concorrente.",
        ],
      },
      {
        titulo: "9. O site e o Perfil da Empresa contam a mesma história?",
        paragrafos: [
          "Para negócio local, o site sustenta o Perfil da Empresa no Google. Nome, endereço, telefone e serviços precisam ser iguais nos dois. Quando divergem, o Google confia menos em ambos.",
        ],
      },
      {
        titulo: "Faça o teste em segundos",
        paragrafos: [
          "O Raio-X da Fintelman confere a maior parte desta lista de uma vez: texto no HTML, título, H1, noindex, dados estruturados, sitemap, robots.txt, página 404 e caminho de contato. É gratuito: a nota sai na hora, e o relatório com a explicação de cada item chega depois de um cadastro rápido.",
        ],
      },
    ],
    perguntas: [
      {
        p: "Quanto tempo o Google leva para mostrar um site novo?",
        r: "Com o Search Console configurado e o sitemap enviado, as primeiras páginas costumam aparecer em dias. Aparecer bem posicionado depende da concorrência e da qualidade do conteúdo.",
      },
      {
        p: "Preciso de blog para aparecer no Google?",
        r: "Não necessariamente. Para negócio local, páginas de serviço bem feitas e o Perfil da Empresa completo vêm antes. Blog faz sentido quando responde perguntas reais do seu cliente.",
      },
    ],
  },
  {
    slug: "marketing-para-empresas-de-brasileiros-no-exterior",
    titulo: "Marketing digital para empresas de brasileiros nos Estados Unidos e na Europa",
    descricao:
      "Como estruturar site, Google, anúncios e medição para um negócio de brasileiros no exterior que atende a comunidade e o público local.",
    publicado: "2026-12-08",
    atualizado: "2026-12-08",
    minutos: 6,
    servico: "trafego-pago",
    secoes: [
      {
        paragrafos: [
          "Limpeza, construção, imóveis, beleza, saúde, alimentação, imigração. Há muitos negócios de brasileiros nos Estados Unidos, em Portugal e no resto da Europa, e a maioria cresce por indicação dentro da comunidade.",
          "A indicação funciona até certo ponto. Para crescer além dela, a empresa precisa ser encontrada por quem ainda não a conhece, e é aí que a estrutura digital faz diferença.",
        ],
      },
      {
        titulo: "Dois públicos, duas conversas",
        paragrafos: [
          "Quase todo negócio de brasileiro no exterior fala com dois públicos: a comunidade brasileira, que procura em português e valoriza ser atendida na própria língua, e o público local, que procura no idioma do país.",
          "A primeira decisão é qual dos dois vem primeiro. Ela define o idioma do site, das campanhas e do Perfil da Empresa no Google.",
        ],
      },
      {
        titulo: "O Perfil da Empresa no Google funciona igual",
        paragrafos: [
          "O Perfil da Empresa no Google tem as mesmas regras nos Estados Unidos e na Europa. Categoria certa, serviços descritos, fotos reais e avaliações com detalhe continuam sendo o que coloca a empresa no Maps.",
          "Nos Estados Unidos, vale cadastrar também o Apple Business Connect, porque boa parte do público usa o Mapas do iPhone, e o Bing Places, que alimenta outras ferramentas de busca.",
        ],
      },
      {
        titulo: "Anúncios para a comunidade e para o público local",
        paragrafos: [
          "No Meta, dá para segmentar por região e por idioma do aparelho, o que permite falar em português com a comunidade de uma cidade específica. No Google, a pesquisa em português e em inglês pode ser separada em campanhas diferentes, com páginas de destino diferentes.",
          "O que não muda é o básico: oferta clara, criativos variados e medição certa antes de aumentar a verba.",
        ],
      },
      {
        titulo: "Site em português, traduzível, ou em dois idiomas",
        paragrafos: [
          "Para quem atende principalmente a comunidade, um site em português bem feito resolve, desde que funcione com a tradução automática do navegador para quem não fala a língua. Quando o público local é prioridade, o site precisa de uma versão no idioma do país, revisada.",
        ],
      },
      {
        titulo: "Privacidade e medição",
        paragrafos: [
          "Na Europa vale o GDPR, que exige consentimento antes de cookies de marketing. Nos Estados Unidos, as regras variam por estado. Em ambos, o caminho seguro é o mesmo: banner de consentimento, modo de consentimento do Google e tags que só disparam depois da escolha da pessoa.",
        ],
      },
      {
        titulo: "Trabalhar com uma equipe no Brasil",
        paragrafos: [
          "A diferença de fuso é pequena para a costa leste dos Estados Unidos (uma ou duas horas) e para Portugal (três ou quatro horas). As reuniões acontecem pelo Google Meet e, para quem prefere falar inglês ou espanhol, com tradução simultânea de voz.",
          "Um exemplo do nosso portfólio é o site da corretora Kelly Belém, que atende compradores de imóveis na Flórida.",
        ],
      },
    ],
    perguntas: [
      {
        p: "Vale a pena contratar uma empresa brasileira para o marketing de um negócio nos EUA?",
        r: "Para negócios que atendem a comunidade brasileira, a equipe entende o público e a língua. Para o público local, o que importa é método, medição e revisão dos textos no idioma da campanha.",
      },
      {
        p: "Como é feito o pagamento para quem está fora do Brasil?",
        r: "Os valores e a forma de pagamento são definidos na proposta, de acordo com o país da empresa.",
      },
    ],
  },
];

export function artigo(slug: string): Artigo | undefined {
  return ARTIGOS.find((a) => a.slug === slug);
}

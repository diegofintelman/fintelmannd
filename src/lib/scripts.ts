// Scripts inline do <head>, na ordem em que precisam rodar.
// 1) Proteção do React contra a tradução automática do navegador.
// 2) Consent Mode v2 com tudo negado ANTES do GTM (senão o consentimento é decorativo).
// 3) GTM web GTM-K3LD28KC servido pelo domínio próprio da Stape (ss.fintelmannd.com.br).
// 4) Marca a página como "com JavaScript" para as animações de entrada.

/**
 * O Google Tradutor troca os nós de texto da página. Quando o React tenta remover ou inserir
 * um nó que o tradutor já trocou, o navegador lança erro e a página quebra. Este ajuste
 * conhecido (facebook/react#11538) ignora essas operações órfãs em vez de quebrar.
 */
export const SCRIPT_TRADUCAO = `(function(){if(typeof Node!=="function"||!Node.prototype)return;var r=Node.prototype.removeChild;Node.prototype.removeChild=function(c){if(c.parentNode!==this){return c;}return r.apply(this,arguments);};var i=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,ref){if(ref&&ref.parentNode!==this){return n;}return i.apply(this,arguments);};})();`;

export const CHAVE_CONSENTIMENTO = "fn_consentimento";

export const SCRIPT_CONSENTIMENTO = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','url_passthrough',true);
try{if(localStorage.getItem('${CHAVE_CONSENTIMENTO}')==='aceito'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`;

/**
 * Loader personalizado da Stape para o GTM-K3LD28KC (mesmo do site anterior).
 * Só carrega no domínio de produção (fintelmannd.com.br e www): prévias e testes locais não sujam o GA4 nem os pixels.
 */
export const SCRIPT_GTM = `if(('.'+location.hostname).endsWith('.fintelmannd.com.br'))(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src="https://ss.fintelmannd.com.br/5fjmkkhvd.js?"+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','8s=DRJVLD8gRy1XOixZUyYpQBJLWkVaSw4IWRABBR8IBgsFGAYPRQ4FC0oUGg%3D%3D');`;

export const GTM_NOSCRIPT = "https://ss.fintelmannd.com.br/ns.html?id=GTM-K3LD28KC";

export const SCRIPT_JS = `document.documentElement.classList.add('js');`;

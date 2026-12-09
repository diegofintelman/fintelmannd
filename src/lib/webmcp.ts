// WebMCP: ferramentas que agentes de IA dentro do navegador podem chamar
// (navigator.modelContext, proposta do W3C Web Machine Learning CG). Vai como <script> inline
// para funcionar antes da hidratação. Sem modelContext no navegador, o script não faz nada.
import { EMPRESA, whatsappUrl } from "@/data/empresa";

export function webMcpScript(): string {
  // O conteúdo vem das versões em Markdown das páginas, buscado só quando o agente pede.
  const dados = {
    whatsappBase: whatsappUrl("").replace(/text=$/, "text="),
    mensagem: EMPRESA.mensagemWhatsApp,
  };
  const json = JSON.stringify(dados).replace(/</g, "\\u003c");
  return `(function(){
var mc=navigator.modelContext;if(!mc)return;var d=${json};
function txt(t){return{content:[{type:"text",text:t}]};}
function md(p){return fetch(p,{headers:{accept:"text/markdown"}}).then(function(r){return r.text();}).then(txt);}
function dl(e,o){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:e,origem:"webmcp"},o||{}));}catch(x){}}
var tools=[
{name:"listar_servicos",description:"Lists Fintelman's services (websites, paid media, tracking, Google/Maps/AI visibility, creatives, white label) with starting prices in BRL, USD and EUR.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:true},execute:function(){return md("/servicos.md");}},
{name:"consultar_precos",description:"Starting prices of every offer in BRL, USD and EUR.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:true},execute:function(){return md("/precos.md");}},
{name:"informacoes_de_contato",description:"WhatsApp, e-mail and location of Fintelman Negócios Digitais.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:true},execute:function(){return md("/contato.md");}},
{name:"analisar_site",description:"Runs the free website X-ray (SEO and AI-readiness) for a public URL and returns the score and findings.",inputSchema:{type:"object",properties:{url:{type:"string",description:"Public website address"}},required:["url"]},annotations:{readOnlyHint:true},execute:function(a){
return fetch("/api/raio-x?url="+encodeURIComponent(String(a&&a.url||""))).then(function(r){return r.json();}).then(function(r){
if(r.erro)return txt("Não foi possível analisar: "+r.erro);dl("raio_x_analise",{nota:r.nota});
return txt("Nota "+r.nota+"/100. "+r.resumo+"\\n"+r.verificacoes.map(function(v){return "- ["+v.status+"] "+v.titulo+": "+v.detalhe;}).join("\\n"));});}},
{name:"abrir_whatsapp",description:"Opens WhatsApp with a message to Fintelman already written. The person reviews and sends it.",inputSchema:{type:"object",properties:{mensagem:{type:"string",description:"Optional message."}}},execute:function(a){
var m=(a&&typeof a.mensagem==="string"&&a.mensagem.trim())?a.mensagem.trim().slice(0,400):d.mensagem;
var u=d.whatsappBase+encodeURIComponent(m);dl("cta_whatsapp_click");window.open(u,"_blank","noopener");return txt("WhatsApp aberto: "+u);}}
];
if(typeof mc.provideContext==="function"){mc.provideContext({tools:tools});}
else if(typeof mc.registerTool==="function"){tools.forEach(function(t){mc.registerTool(t);});}
})();`;
}

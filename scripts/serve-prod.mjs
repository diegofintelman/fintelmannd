// Serve o build de produção do TanStack Start (preset cloudflare-module, pasta .output) em Node,
// porque o `vite preview` procura dist/server/server.js e responde 500.
// Uso: node serve-prod.mjs <repo>/.output 4300   -> http://127.0.0.1:4300/
// Arquivos de public/ são servidos direto; o resto passa pelo handler fetch do servidor.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const root = process.argv[2]; const port = +process.argv[3];
const mod = await import(pathToFileURL(path.join(root,'server/index.mjs')).href);
const handler = mod.default;
const types={'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml','.mp4':'video/mp4','.vtt':'text/vtt','.ico':'image/x-icon'};
http.createServer(async (req,res)=>{
  const u = new URL(req.url,'http://x'); const f = path.join(root,'public',decodeURIComponent(u.pathname));
  if (u.pathname!=='/' && fs.existsSync(f) && fs.statSync(f).isFile()) { res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'public,max-age=3600'}); return fs.createReadStream(f).pipe(res); }
  try {
    const chunks=[]; for await (const c of req) chunks.push(c); const body = ['GET','HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
    const r = await handler.fetch(new Request('http://127.0.0.1:'+port+req.url,{method:req.method,headers:req.headers,body}), {}, {waitUntil(){} , passThroughOnException(){}});
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
  } catch(e){ res.writeHead(500); res.end(String(e.stack)); }
}).listen(port, ()=>console.log('ready',port));

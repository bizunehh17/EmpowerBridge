const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const page = fs.readFileSync(path.join(__dirname, 'index.html'));
http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options','DENY');
  if(url.pathname==='/healthz'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
  if(url.pathname!=='/' && url.pathname!=='/index.html'){res.writeHead(404);return res.end('Not found');}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end(req.method==='HEAD'?undefined:page);
}).listen(Number(process.env.PORT)||3000,'0.0.0.0');

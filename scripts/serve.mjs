/**
 * Servidor estático mínimo para desenvolvimento (sem dependências).
 * Uso: npm run dev   →   http://localhost:5173
 * Variáveis opcionais: PORT=8080 HOST=0.0.0.0 (para testar no celular na mesma rede).
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORT = Number(process.env.PORT) || 5173;
const HOST = process.env.HOST || '127.0.0.1';

const CONTENT_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.glb': 'model/gltf-binary',
});

/** Resolve o caminho pedido dentro da pasta do projeto; null se sair dela ou for oculto (.git, .claude…). */
function resolveInsideRoot(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
  const target = resolve(ROOT, `.${pathname}`);
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return null;
  const hidden = target.slice(ROOT.length).split(sep).some((segment) => segment.startsWith('.'));
  return hidden ? null : target;
}

function send(response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
  response.end(body);
}

const server = createServer(async (request, response) => {
  try {
    let file = resolveInsideRoot(request.url ?? '/');
    if (!file) return send(response, 403, 'Acesso negado');

    const info = await stat(file).catch(() => null);
    if (info?.isDirectory()) file = join(file, 'index.html');

    const body = await readFile(file);
    return send(response, 200, body, CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream');
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'EISDIR') return send(response, 404, 'Não encontrado');
    if (error instanceof URIError) return send(response, 400, 'Endereço inválido');
    process.stderr.write(`[serve] Erro ao responder ${request.url}: ${error?.message ?? error}\n`);
    return send(response, 500, 'Erro interno');
  }
});

server.listen(PORT, HOST, () => {
  const shownHost = HOST === '127.0.0.1' ? 'localhost' : HOST;
  process.stdout.write(`Portfólio rodando em http://${shownHost}:${PORT}\n`);
});

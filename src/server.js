const http = require('http');
const fs = require('fs');
const path = require('path');
const {
  agregarTarea,
  listarPendientes,
  listarCompletadas,
  completarTarea,
} = require('./tareas');

const PORT = process.env.PORT || 3000;
const INDEX = path.join(__dirname, '..', 'public', 'index.html');

function leerCuerpo(req) {
  return new Promise((resolve, reject) => {
    let cuerpo = '';
    req.on('data', (chunk) => {
      cuerpo += chunk;
    });
    req.on('end', () => {
      try {
        resolve(cuerpo ? JSON.parse(cuerpo) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function responder(res, estado, datos) {
  res.writeHead(estado, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(datos));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const ruta = url.pathname;

  if (req.method === 'GET' && ruta === '/') {
    const html = fs.readFileSync(INDEX);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  if (req.method === 'GET' && ruta === '/api/tareas') {
    responder(res, 200, {
      pendientes: listarPendientes(),
      completadas: listarCompletadas(),
    });
    return;
  }

  if (req.method === 'POST' && ruta === '/api/tareas') {
    try {
      const cuerpo = await leerCuerpo(req);
      if (!cuerpo.texto) {
        responder(res, 400, { error: 'Falta el campo texto' });
        return;
      }
      const tarea = agregarTarea(cuerpo.texto);
      responder(res, 201, tarea);
    } catch (error) {
      responder(res, 400, { error: 'JSON inválido' });
    }
    return;
  }

  const match = ruta.match(/^\/api\/tareas\/(\d+)\/done$/);
  if (req.method === 'POST' && match) {
    const tarea = completarTarea(Number(match[1]));
    if (!tarea) {
      responder(res, 404, { error: 'Tarea no encontrada' });
      return;
    }
    responder(res, 200, tarea);
    return;
  }

  responder(res, 404, { error: 'Ruta no encontrada' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`mini-tareas web en http://localhost:${PORT}`);
});
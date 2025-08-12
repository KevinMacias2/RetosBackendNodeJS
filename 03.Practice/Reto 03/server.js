// server.js
import http from 'http';
import url from 'url'; 
import { invertirCadena } from './utils/invertir.js'; 

const PORT = 3000;

const server = http.createServer((req, res) => {
 
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query; // Objeto con los parámetros de la URL

  // Configurar las cabeceras de la respuesta para JSON y CORS (opcional pero buena práctica para desarrollo web)
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*'); // Permite peticiones desde cualquier origen (para desarrollo)
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');


  // Manejar solicitudes OPTIONS para CORS pre-flight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(204); // No Content
    res.end();
    return;
  }

  // Manejar la ruta /invertir con método GET
  if (pathname === '/invertir' && req.method === 'GET') {
    const textoOriginal = query.texto;

    // Validar que el parámetro 'texto' venga incluido
    if (textoOriginal === undefined) {
      res.writeHead(400); // Bad Request
      res.end(JSON.stringify({ error: 'Parámetro "texto" es requerido en la URL. Ejemplo: /invertir?texto=hola' }));
      return;
    }

    // Invertir la cadena usando la función importada
    const textoInvertido = invertirCadena(textoOriginal);

    // Preparar la respuesta JSON
    const responseData = {
      original: textoOriginal,
      invertido: textoInvertido
    };

    // Enviar la respuesta con estado 200 OK
    res.writeHead(200);
    res.end(JSON.stringify(responseData));

  } else if (pathname === '/') {
    // Ruta por defecto para un mensaje de bienvenida o instrucciones
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'Bienvenido al servidor de inversión de cadenas. Usa /invertir?texto=tu_cadena para invertir.' }));
  }
  else {
    // Manejar rutas no encontradas (404 Not Found)
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
  }
});

// Iniciar el servidor
server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
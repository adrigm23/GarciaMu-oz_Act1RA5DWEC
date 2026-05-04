const http = require("http");
const fs = require("fs");
const path = require("path");

const puerto = 3000;
const rutaHtml = path.join(__dirname, "assets", "index.html");

const servidor = http.createServer((peticion, respuesta) => {
  // Indicamos al navegador que vamos a devolver HTML en UTF-8.
  respuesta.statusCode = 200;
  respuesta.setHeader("Content-Type", "text/html; charset=utf-8");

  const streamHtml = fs.createReadStream(rutaHtml, "utf8");

  streamHtml.on("error", () => {
    respuesta.statusCode = 500;
    respuesta.setHeader("Content-Type", "text/plain; charset=utf-8");
    respuesta.end("No se pudo leer el archivo HTML.");
  });

  // pipe conecta la lectura del archivo con la respuesta HTTP sin cargarlo
  // completo en memoria, lo cual es una forma eficiente de servir archivos.
  streamHtml.pipe(respuesta);
});

servidor.listen(puerto, () => {
  console.log(`Servidor activo en http://localhost:${puerto}`);
});

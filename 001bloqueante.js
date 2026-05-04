const fs = require("fs");
const path = require("path");

const rutaArchivo = path.join(__dirname, "archivo.txt");

// En la lectura sincronica Node.js se queda esperando hasta tener el resultado,
// por eso medimos el tiempo justo antes y justo despues de readFileSync.
const inicioSync = process.uptime();
const contenidoSync = fs.readFileSync(rutaArchivo, "utf8");
const finSync = process.uptime();

console.log("Lectura sincronica (bloqueante):");
console.log(contenidoSync);
console.log(
  `Tiempo sincronico: ${(finSync - inicioSync).toFixed(6)} segundos`
);

console.log("----------------------------------------");

// En la lectura asincronica lanzamos la operacion y Node.js sigue ejecutando
// el resto del codigo. Por eso estos mensajes aparecen antes de entrar al callback.
const inicioAsync = process.uptime();
console.log("Antes de llamar a fs.readFile (no bloqueante)");

fs.readFile(rutaArchivo, "utf8", (error, contenidoAsync) => {
  if (error) {
    console.error("Error al leer el archivo de forma asincronica:", error);
    return;
  }

  const finAsync = process.uptime();
  console.log("Contenido asincronico:");
  console.log(contenidoAsync);
  console.log(
    `Tiempo asincronico: ${(finAsync - inicioAsync).toFixed(6)} segundos`
  );
});

console.log("Despues de llamar a fs.readFile (Node.js sigue avanzando)");

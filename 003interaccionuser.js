process.stdin.setEncoding("utf8");

// stdout.write escribe directamente en la salida estandar sin salto automatico.
process.stdout.write("Como te llamas? ");

// once escucha una sola respuesta. Es suficiente porque el ejercicio solo pide
// una interaccion y despues cerramos el proceso.
process.stdin.once("data", (entrada) => {
  const nombre = entrada.trim();
  const saludo = nombre
    ? `Hola, ${nombre}. Encantado de saludarte.\n`
    : "No has escrito ningun nombre.\n";

  process.stdout.write(saludo);
  process.exit(0);
});

// Esta funcion devuelve una promesa que se resuelve tras 2 segundos.
// La promesa simula una tarea asincronica, como una consulta o una lectura remota.
function delay(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error("El tiempo no puede ser negativo"));
      return;
    }

    setTimeout(() => {
      resolve(`Promesa resuelta correctamente despues de ${ms} ms`);
    }, ms);
  });
}

const promesaDemora = delay(2000);

console.log("Consumo con then/catch:");
promesaDemora
  .then((mensaje) => {
    // then se ejecuta cuando la promesa termina bien.
    console.log(mensaje);
  })
  .catch((error) => {
    // catch captura cualquier error producido en la promesa.
    console.error("Error con then/catch:", error.message);
  });

async function consumirConAsyncAwait() {
  console.log("Consumo con async/await:");

  try {
    // await pausa esta funcion async hasta recibir el valor resuelto.
    // Aqui reutilizamos la misma promesa para demostrar ambos enfoques.
    const mensaje = await promesaDemora;
    console.log(mensaje);
  } catch (error) {
    console.error("Error con async/await:", error.message);
  }
}

consumirConAsyncAwait();

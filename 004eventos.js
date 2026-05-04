const EventEmitter = require("events");

class Reloj extends EventEmitter {
  iniciar() {
    // setInterval provoca la emision repetida del evento tictac cada segundo.
    this.temporizador = setInterval(() => {
      this.emit("tictac", new Date());
    }, 1000);
  }

  detener() {
    clearInterval(this.temporizador);
  }
}

const reloj = new Reloj();

// El escuchador reacciona cada vez que la clase emite el evento.
reloj.on("tictac", (fecha) => {
  console.log(`Hora actual: ${fecha.toLocaleTimeString("es-ES")}`);
});

reloj.iniciar();

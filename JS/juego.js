/*
  Las reglas del juego, separadas de la pantalla para poder probarlas solas.
  Hay un número del 1 al 100 y siete intentos para encontrarlo.
*/

const MAXIMO = 100;
const INTENTOS = 7;
const CERCA = 10;

/* Un número del 1 al que se pida, sin repetir los que ya salieron.
   Cuando ya salieron todos, vuelven a la bolsa. */
function sortear(cuantos, yaSalieron = [], azar = Math.random) {
  const todos = Array.from({ length: cuantos }, (_, i) => i + 1);
  const quedan = todos.filter((numero) => !yaSalieron.includes(numero));
  const bolsa = quedan.length > 0 ? quedan : todos;
  return bolsa[Math.floor(azar() * bolsa.length)];
}

/* desde y hasta son los límites de lo que todavía puede ser. */
function nuevaPartida(secreto) {
  return { secreto, desde: 1, hasta: MAXIMO, intentos: [], estado: "jugando" };
}

/* Un número sirve si no está descartado: así nadie gasta un intento por descuido. */
function sirve(partida, numero) {
  return Number.isInteger(numero) && numero >= partida.desde && numero <= partida.hasta;
}

/* Devuelve la partida como queda después del intento, sin tocar la anterior. */
function probar(partida, numero) {
  const { secreto, desde, hasta } = partida;
  const pista = numero === secreto ? "es este" : numero < secreto ? "más alto" : "más bajo";
  const intentos = [...partida.intentos, { numero, pista, cerca: Math.abs(secreto - numero) <= CERCA }];

  return {
    secreto,
    intentos,
    desde: numero < secreto ? numero + 1 : desde,
    hasta: numero > secreto ? numero - 1 : hasta,
    estado: numero === secreto ? "abierta" : intentos.length === INTENTOS ? "trancada" : "jugando",
  };
}

/* En el navegador son funciones globales; en las pruebas se importan con require. */
if (typeof module !== "undefined") {
  module.exports = { MAXIMO, INTENTOS, CERCA, sortear, nuevaPartida, sirve, probar };
}

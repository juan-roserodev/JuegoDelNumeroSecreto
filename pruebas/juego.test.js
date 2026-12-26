/* Pruebas de las reglas. Se corren con: node --test */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { MAXIMO, INTENTOS, sortear, nuevaPartida, sirve, probar } = require("../JS/juego.js");

test("siete intentos alcanzan siempre, si se prueba en la mitad", () => {
  for (let secreto = 1; secreto <= MAXIMO; secreto++) {
    let partida = nuevaPartida(secreto);
    while (partida.estado === "jugando") {
      partida = probar(partida, Math.floor((partida.desde + partida.hasta) / 2));
    }
    assert.equal(partida.estado, "abierta", `no encontró el ${secreto}`);
  }
});

test("la pista dice para dónde ir y cierra los límites", () => {
  const alta = probar(nuevaPartida(80), 50);
  assert.equal(alta.intentos[0].pista, "más alto");
  assert.deepEqual([alta.desde, alta.hasta], [51, 100]);

  const baja = probar(alta, 90);
  assert.equal(baja.intentos[1].pista, "más bajo");
  assert.deepEqual([baja.desde, baja.hasta], [51, 89]);
});

test("avisa cuando está a diez números o menos", () => {
  assert.equal(probar(nuevaPartida(50), 40).intentos[0].cerca, true);
  assert.equal(probar(nuevaPartida(50), 39).intentos[0].cerca, false);
});

test("se abre con el número y se tranca al séptimo error", () => {
  assert.equal(probar(nuevaPartida(7), 7).estado, "abierta");

  let partida = nuevaPartida(100);
  for (let numero = 1; numero <= INTENTOS; numero++) {
    assert.equal(partida.estado, "jugando");
    partida = probar(partida, numero);
  }
  assert.equal(partida.estado, "trancada");
});

test("en el último intento todavía se puede abrir", () => {
  let partida = nuevaPartida(100);
  for (let numero = 1; numero < INTENTOS; numero++) partida = probar(partida, numero);
  assert.equal(probar(partida, 100).estado, "abierta");
});

test("un número descartado, con decimales o vacío no sirve", () => {
  const partida = probar(nuevaPartida(80), 50);
  for (const numero of [50, 0, 101, 60.5, NaN]) assert.equal(sirve(partida, numero), false);
  assert.equal(sirve(partida, 51), true);
});

test("probar no cambia la partida anterior", () => {
  const partida = nuevaPartida(80);
  probar(partida, 50);
  assert.deepEqual(partida, nuevaPartida(80));
});

test("no repite número hasta que salgan todos", () => {
  const salieron = [];
  for (let i = 0; i < MAXIMO; i++) salieron.push(sortear(MAXIMO, salieron));
  assert.equal(new Set(salieron).size, MAXIMO);

  const otraVez = sortear(MAXIMO, salieron);
  assert.ok(otraVez >= 1 && otraVez <= MAXIMO);
});

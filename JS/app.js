/* La pantalla: recibe el número, le pregunta a las reglas y muestra cómo va la partida. */

const GUARDADO = "numero-secreto";
const MITAD = 50;

const caja = document.getElementById("caja");
const puerta = document.getElementById("puerta");
const campo = document.getElementById("numero");
const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");
const pista = document.getElementById("pista");

const perilla = crearPerilla(document.getElementById("perilla"), MAXIMO, alGirar);

let numerosQueSalieron = [];
let premiosQueSalieron = [];
let marca = leerMarca();
let partida;
let premio;

/* ---------- Partida ---------- */

function empezar() {
  const secreto = sortear(MAXIMO, numerosQueSalieron);
  numerosQueSalieron = numerosQueSalieron.length < MAXIMO ? [...numerosQueSalieron, secreto] : [secreto];
  partida = nuevaPartida(secreto);
  perilla.poner(MITAD);
  mostrar();
}

function intentar(numero) {
  if (!Number.isInteger(numero) || numero < 1 || numero > MAXIMO) {
    decir(`Escribe un número entero, del 1 al ${MAXIMO}.`);
    return campo.focus();
  }
  if (!sirve(partida, numero)) {
    return decir(`El ${numero} ya está descartado, así que no te cuenta. ${loQueQueda()}`);
  }

  partida = probar(partida, numero);
  if (partida.estado !== "jugando") terminar();
  mostrar();
}

function terminar() {
  const abierta = partida.estado === "abierta";
  marca.jugadas++;
  if (abierta) {
    marca.abiertas++;
    marca.mejor = Math.min(marca.mejor ?? INTENTOS, partida.intentos.length);
    const cual = sortear(PREMIOS.length, premiosQueSalieron);
    premiosQueSalieron = premiosQueSalieron.length < PREMIOS.length ? [...premiosQueSalieron, cual] : [cual];
    premio = PREMIOS[cual - 1];
  }
  guardarMarca();
  perilla.poner(partida.secreto);
}

/* ---------- Pantalla ---------- */

function mostrar() {
  const { estado, intentos, desde, hasta } = partida;
  const ultimo = intentos.at(-1);
  const abierta = estado === "abierta";

  caja.dataset.estado = estado;
  caja.dataset.luz = abierta ? "verde" : !ultimo ? "" : ultimo.cerca ? "amarilla" : "roja";
  if (estado !== "jugando" && puerta.contains(document.activeElement)) boton.focus();
  puerta.inert = estado !== "jugando";
  if (abierta) {
    document.getElementById("premio").innerHTML = premio.dibujo;
    document.getElementById("premio-nombre").textContent = mayuscula(premio.nombre);
  }

  // La zona clara de la perilla es donde todavía puede estar el número.
  const zona = estado === "jugando" ? [desde, hasta] : [partida.secreto, partida.secreto];
  document.getElementById("posibles").setAttribute("stroke-dasharray", `0 ${zona[0] - 1} ${zona[1] - zona[0] + 1} ${MAXIMO}`);

  decir(resumen());
  pista.innerHTML = textoDePista(ultimo);
  mostrarBoton();
  mostrarIntentos();
  mostrarMarca();
}

function resumen() {
  const { estado, intentos, secreto } = partida;
  const ultimo = intentos.at(-1);
  if (!ultimo) return `Adentro hay algo guardado. Se abre con un número del 1 al ${MAXIMO}: gira la perilla, prueba y sigue las pistas.`;
  if (estado === "abierta") {
    const cuantos = intentos.length === 1 ? "a la primera" : `en ${intentos.length} intentos`;
    return `Era el ${secreto} y la abriste ${cuantos}. Adentro había ${premio.nombre}.`;
  }
  if (estado === "trancada") return `Se trancó: era el ${secreto}. Prueba siempre en la mitad de lo que queda y no se te escapa.`;
  return `${ultimo.cerca ? "Estás cerca. " : ""}Es ${ultimo.pista} que ${ultimo.numero}. ${loQueQueda()}`;
}

function loQueQueda() {
  const { desde, hasta } = partida;
  return desde === hasta ? `Solo puede ser el ${desde}.` : `Está entre ${desde}\u00a0y\u00a0${hasta}.`;
}

function textoDePista(ultimo) {
  if (partida.estado === "trancada") return `Se trancó<small>era el ${partida.secreto}</small>`;
  if (partida.estado === "abierta") return "Se abrió";
  if (!ultimo) return "";
  return `${mayuscula(ultimo.pista)}<small>que ${ultimo.numero}${ultimo.cerca ? ", pero cerca" : ""}</small>`;
}

function mostrarBoton() {
  if (partida.estado === "abierta") boton.textContent = "Cerrar y jugar otra vez";
  else if (partida.estado === "trancada") boton.textContent = "Probar con otra caja";
  else boton.textContent = campo.value ? `Probar con el ${campo.value}` : "Escribe un número";
}

function mostrarIntentos() {
  const { estado, intentos } = partida;
  const faltan = INTENTOS - intentos.length;
  document.getElementById("quedan").textContent =
    estado !== "jugando" ? "Tus intentos" : faltan === 1 ? "Te queda 1 intento" : `Te quedan ${faltan} intentos`;

  document.getElementById("intentos").replaceChildren(
    ...Array.from({ length: INTENTOS }, (_, i) => {
      const casilla = document.createElement("li");
      const intento = intentos[i];
      if (!intento) return casilla;
      casilla.className = intento.pista === "es este" ? "intento intento--bien" : intento.cerca ? "intento intento--cerca" : "intento";
      casilla.innerHTML = `<b>${intento.numero}</b> ${intento.pista}`;
      return casilla;
    }),
  );
}

function decir(texto) {
  mensaje.textContent = texto;
}

function mayuscula(texto) {
  return texto[0].toUpperCase() + texto.slice(1);
}

/* ---------- La marca, guardada en el navegador ---------- */

function leerMarca() {
  try {
    const guardada = JSON.parse(localStorage.getItem(GUARDADO));
    if (Number.isInteger(guardada?.jugadas) && Number.isInteger(guardada?.abiertas)) return guardada;
  } catch {
    /* sin permiso o con un dato dañado, se empieza de cero */
  }
  return { jugadas: 0, abiertas: 0, mejor: null };
}

function guardarMarca() {
  try {
    localStorage.setItem(GUARDADO, JSON.stringify(marca));
  } catch {
    /* sin permiso para guardar, la marca dura lo que dure la página abierta */
  }
}

function mostrarMarca() {
  const { jugadas, abiertas, mejor } = marca;
  const linea = document.getElementById("marca");
  linea.hidden = jugadas === 0;
  linea.textContent = `Has abierto ${abiertas} de ${jugadas} ${jugadas === 1 ? "caja" : "cajas"}.`;
  if (mejor) linea.textContent += ` Tu mejor marca: ${mejor === 1 ? "1 intento" : `${mejor} intentos`}.`;
}

/* ---------- Controles ---------- */

function alGirar(numero) {
  campo.value = numero;
  mostrarBoton();
}

campo.addEventListener("input", () => {
  const numero = campo.valueAsNumber;
  if (Number.isInteger(numero) && numero >= 1 && numero <= MAXIMO) perilla.poner(numero);
  mostrarBoton();
});

puerta.addEventListener("click", (evento) => {
  const paso = evento.target.closest("[data-paso]");
  if (paso) perilla.poner((campo.valueAsNumber || MITAD) + Number(paso.dataset.paso));
});

caja.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (partida.estado === "jugando") intentar(campo.valueAsNumber);
  else empezar();
});

empezar();

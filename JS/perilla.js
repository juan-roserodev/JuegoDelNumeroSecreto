/*
  La perilla: se arrastra como una de verdad, o se toca un número y gira hasta él.
  El ángulo manda; el número es el que queda arriba, debajo de la flecha.
*/

function crearPerilla(perilla, maximo, alGirar) {
  const cara = perilla.querySelector(".perilla__cara");
  const paso = 360 / maximo;
  let giro = 0; // en grados, sin tope: puede dar varias vueltas
  let agarre = null;

  const numeroArriba = () => {
    const vueltas = Math.round(-giro / paso);
    return ((((vueltas - 1) % maximo) + maximo) % maximo) + 1;
  };

  function girarA(grados) {
    const antes = numeroArriba();
    giro = grados;
    cara.style.rotate = `${giro}deg`;
    if (numeroArriba() === antes) return;
    if (agarre) navigator.vibrate?.(6); // en el celular se siente cada número
    alGirar(numeroArriba());
  }

  /* Va al número por el lado más corto. */
  function poner(numero) {
    const falta = numero - numeroArriba();
    const corto = falta - Math.round(falta / maximo) * maximo;
    girarA((Math.round(-giro / paso) + corto) * -paso);
  }

  /* Ángulo del dedo visto desde el centro: 0 es arriba y crece hacia la derecha. */
  function anguloDe({ clientX, clientY }) {
    const { left, top, width, height } = perilla.getBoundingClientRect();
    return (Math.atan2(clientX - left - width / 2, top + height / 2 - clientY) * 180) / Math.PI;
  }

  perilla.addEventListener("pointerdown", (evento) => {
    perilla.setPointerCapture(evento.pointerId);
    agarre = { angulo: anguloDe(evento), girado: 0 };
  });

  perilla.addEventListener("pointermove", (evento) => {
    if (!agarre) return;
    const angulo = anguloDe(evento);
    const diferencia = angulo - agarre.angulo;
    const avance = diferencia - Math.round(diferencia / 360) * 360; // al pasar por abajo no se devuelve
    agarre.angulo = angulo;
    agarre.girado += Math.abs(avance);
    if (agarre.girado < 2) return;
    perilla.classList.add("perilla--agarrada");
    girarA(giro + avance);
  });

  perilla.addEventListener("pointerup", (evento) => {
    const fueToque = agarre && agarre.girado < 2;
    soltar();
    if (fueToque) poner(numeroArriba() + Math.round(anguloDe(evento) / paso));
    else poner(numeroArriba()); // termina de encajar en el número
  });

  perilla.addEventListener("pointercancel", soltar);

  function soltar() {
    agarre = null;
    perilla.classList.remove("perilla--agarrada");
  }

  return { poner };
}

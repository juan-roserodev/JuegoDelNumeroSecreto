# Número secreto: abre la caja fuerte

Hay un número del 1 al 100 y siete intentos para encontrarlo. Se gira la perilla, se siguen las pistas y, si le atinas, la puerta se abre.

**[Jugar](https://juan-roserodev.github.io/JuegoDelNumeroSecreto/)**

[![Pruebas](https://github.com/juan-roserodev/JuegoDelNumeroSecreto/actions/workflows/pruebas.yml/badge.svg)](https://github.com/juan-roserodev/JuegoDelNumeroSecreto/actions/workflows/pruebas.yml)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green?style=flat)](LICENSE)

![Una caja fuerte con su perilla. Va por el 80, el semáforo está en amarillo y dice que el número es más alto, pero está cerca](docs/captura.png)

Nació en agosto de 2024 en el **curso de lógica de programación** de Oracle Next Education (ONE) y Alura. En diciembre de 2026 lo rehíce completo: el del curso era del 1 al 10, sin límite de intentos.

## Cómo se juega

- La perilla se arrastra como una de verdad. También se puede tocar un número, usar los botones de más y menos, o escribirlo.
- El aro claro de la perilla muestra dónde todavía puede estar el número. Se va encogiendo con cada pista.
- El semáforo dice qué tan lejos vas: rojo si faltan más de diez, amarillo si estás cerca y verde si se abrió. Siempre va con texto, para no depender del color.
- Un número que ya está descartado no gasta intento.
- Adentro hay algo distinto cada vez.

![La caja abierta, con un gato dormido adentro](docs/abierta.png)

## Por qué siete intentos

Porque alcanzan siempre. Si se prueba en la mitad de lo que queda, cada pista descarta la mitad de los números: 100, 50, 25, 12, 6, 3 y 1. Es la búsqueda binaria, y una de las pruebas la juega contra los cien números para confirmarlo.

## Cómo está hecho

HTML, CSS y JavaScript, sin librerías ni imágenes: la caja es CSS, y la perilla y los premios son SVG.

```
index.html
CSS/estilos.css
JS/juego.js      las reglas: sortear, dar la pista y saber si se ganó
JS/perilla.js    girar con el dedo o el ratón
JS/premios.js    lo que puede haber adentro
JS/app.js        conecta todo con la pantalla
pruebas/         pruebas de las reglas
```

**Las reglas no tocan la pantalla.** `probar(partida, numero)` recibe una partida y devuelve cómo queda, sin cambiar la anterior. Por eso se prueban solas, sin abrir el navegador.

**El ángulo manda.** La perilla guarda cuántos grados ha girado, sin tope, y el número sale de ahí. Así puede dar varias vueltas y pasar del 100 al 1 sin devolverse.

**Se juega sin ratón.** El número es un campo normal: se escribe o se cambia con las flechas, y Enter lo prueba. Los avisos los lee el lector de pantalla y, si la persona pidió menos movimiento, la puerta se abre sin animación.

## Correrlo

Se abre `index.html` en el navegador. Para las pruebas:

```bash
node --test
```

## Autor

**Juan David Rosero Reyes**, desarrollador web full stack en Cali.
[Portafolio](https://juan-roserodev.github.io/) | [LinkedIn](https://www.linkedin.com/in/juan-roserodev) | [juan.rosero.dev@gmail.com](mailto:juan.rosero.dev@gmail.com)

Código con [licencia MIT](LICENSE). La fuente Archivo tiene licencia SIL Open Font; está en `FUENTES/`.

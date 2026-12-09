# Alerta Monedas

<img src="icons/icon-192.png" width="96" alt="Sapito sacando la lengua con una moneda encima">

Una web que suena cuando el dólar sube y suena distinto cuando baja, en pesos colombianos. Por ahora solo USD → COP, la idea es meterle más monedas después. Tiene un sapito que camina por la pantalla 🐸

Demo: https://swtnness.github.io/alerta-monedas/

Se puede instalar como app en el celular (Agregar a pantalla de inicio). Está hecha con HTML, CSS y JavaScript normal, sin frameworks ni build.

## Cómo funciona

Mira el precio cada cierto tiempo (de 5 segundos a 15 minutos) y si cambia más de lo que le pongas de umbral, suena. También se pueden poner alertas de precio, tipo "avísame si sube a 3.600". Guarda el historial en el navegador y muestra una gráfica de 1 hora, 24 horas o 7 días.

Está en español, inglés, portugués y francés. Agarra el idioma de tu navegador y lo cambias en Ajustes.

El sapito se asusta cuando el dólar sube, se pone contento cuando baja, y croa si lo tocas.

## El precio

Para precio casi en vivo usa Twelve Data, que pide una clave gratis (twelvedata.com). La clave se queda guardada solo en tu navegador. También están la TRM de datos.gov.co y Frankfurter, pero esas solo cambian una vez al día, entonces casi nunca suenan. Hay un modo simulación para probar los sonidos y ver al sapito.

## Correrla

```bash
git clone https://github.com/swtnness/alerta-monedas.git
cd alerta-monedas
npx serve .
```

Tiene que ser por localhost o https, si abres el index.html directo no funciona el service worker.

Las pruebas son de la lógica (`src/logic.js`) y se corren con `npm test`, necesita Node 18 o más.

## El código

Todo está en `src/`. `logic.js` tiene la lógica que se prueba, `sources.js` es de dónde sale el precio (ahí se agrega otra fuente, más su opción en `index.html` y su nota en `app.js`), `sounds.js` hace los sonidos con Web Audio, `frog.js` es el sapito e `i18n.js` tiene las traducciones (para sumar un idioma se copia un bloque y se traduce, y un test avisa si falta algo).

## Lo que falta

- Que avise con la app cerrada. Ahora no se puede porque todo es estático y el navegador es el que revisa el precio, así que la pestaña tiene que estar abierta. Tocaría hacer un backend chiquito para mandar push.
- Otras monedas.
- Exportar el historial.

Lo probé en Chrome con tamaño de celular y con la simulación. En un iPhone real todavía no.

MIT

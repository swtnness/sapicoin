# 🐸 Dólar · Alerta COP

Hice esta app porque quería algo simple: que me **avise con un sonidito cuando el dólar suba y con otro distinto cuando baje**, solo en pesos colombianos. Le puse un sapito que camina por la pantalla porque sí, porque se veía lindo 💚

Por ahora solo mira **USD → COP**, pero la idea es que pronto funcione también con otras monedas (por eso el repo se llama `alerta-monedas`).

Es una web instalable (PWA), diseño crema estilo iOS, hecha con HTML, CSS y JavaScript puro. Sin frameworks, sin build, sin instalar nada.

**Pruébala aquí:** https://swtnness.github.io/alerta-monedas/

## Qué hace

- Mira el precio USD/COP cada cierto tiempo (desde 5 segundos hasta 15 minutos, tú eliges).
- Si el precio se mueve lo que tú digas (por defecto 1 peso), suena:
  - 🔺 **Sube** → 3 notas agudas, tipo alarma.
  - 🔻 **Baja** → 2 notas graves y suaves, tipo alivio.
- **Alertas de precio:** "avísame cuando suba a 3.600" o "cuando baje a 3.400". Suena una vez y se apaga (la reactivas con el interruptor).
- **Gráfica** de 1 h, 24 h o 7 días. El historial se guarda en tu navegador.
- **Historial de avisos** y notificaciones del navegador si quieres.
- **Mantener pantalla encendida** para que el celular no se bloquee mientras corre.
- **El sapito:** camina a saltitos, se asusta cuando el dólar sube, se pone feliz cuando baja o cuando llegas a tu precio objetivo, y croa si lo tocas 🐸
- **Se instala como app:** en el celular dale "Agregar a pantalla de inicio" (Safari en iPhone, Chrome en Android).

## De dónde saca el precio

| Fuente | Qué tan seguido cambia | ¿Clave? |
|---|---|---|
| [Twelve Data](https://twelvedata.com) | Casi en vivo | Sí (plan gratis) |
| [TRM oficial](https://www.datos.gov.co/) (datos.gov.co) | 1 vez al día | No |
| [Frankfurter](https://frankfurter.dev) | 1 vez al día | No |
| Simulación | Inventado, al azar | No |

> ⚠️ **Ojo:** las fuentes sin clave solo cambian una vez al día, así que casi nunca te van a sonar durante el día. Para que las alertas sirvan de verdad usa Twelve Data. Tu clave se queda solo en el `localStorage` de tu navegador y solo se manda a Twelve Data, a nadie más.

Si solo quieres probar los sonidos y ver al sapito reaccionar, usa **Simulación**.

## Correrla en tu compu

```bash
git clone https://github.com/swtnness/alerta-monedas.git
cd alerta-monedas
npx serve .      # o: python3 -m http.server
```

Ábrela en `http://localhost:3000` (o el puerto que te diga). El service worker solo funciona en `localhost` o `https`, no abriendo el archivo directo.

## Pruebas

```bash
npm test
```

Prueban la lógica de `src/logic.js`: cuándo sube o baja, cuándo se cruza un precio objetivo, qué rango de la gráfica se muestra y qué lecturas se guardan. Necesitas Node 18 o más.

## Cómo está organizado

```
index.html             La interfaz
manifest.webmanifest   Datos para instalarla como app
sw.js                  Service worker (deja la interfaz en caché)
icons/                 Iconos
src/logic.js           La lógica pura (la que tiene pruebas)
src/store.js           Guarda todo en localStorage
src/sounds.js          Los sonidos, hechos con Web Audio (sin archivos de audio)
src/sources.js         De dónde sale el precio (aquí agregas otra fuente)
src/frog.js            El sapito (SVG + animación)
src/app.js             Une todo con la interfaz
src/style.css          El diseño
test/                  Pruebas
```

## Agregar otra fuente de precio

1. Haz una función en `src/sources.js` que devuelva una `Promise<number>`.
2. Ponle su `<option>` al selector en `index.html`.
3. Agrégale su nota en `SOURCE_NOTES` de `src/app.js`.

## Lo que todavía no hace (siendo honesta)

- **No manda notificaciones push con la app cerrada.** El precio lo revisa el navegador, así que la app tiene que estar abierta. Para que avise cerrada se necesita un servidor propio que revise el precio y mande el push, y este proyecto es todo estático.
- El navegador no deja sonar nada hasta que toques algo, por eso hay que darle a **Iniciar**.
- Si bloqueas la pantalla o dejas la pestaña en segundo plano, el navegador puede pausar las revisiones. "Mantener pantalla encendida" ayuda en el celular.
- Lo probé en Chrome con tamaño de celular y con la simulación. No lo he probado en un iPhone real.

## Lo que sigue

- [ ] Un backend chiquito (Vercel o Cloudflare) para que avise con la app cerrada
- [ ] Más monedas (EUR/COP, USD/MXN…)
- [ ] Exportar el historial a CSV
- [ ] Accesorios para el sapito 🎩

## Licencia

MIT. Haz con esto lo que quieras. Ver [LICENSE](LICENSE).

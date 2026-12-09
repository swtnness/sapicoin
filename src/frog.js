/**
 * El sapito mascota: camina a saltitos por la parte de abajo de la pantalla,
 * se asusta cuando el dólar sube, se alegra cuando baja, y croa si lo tocas.
 * Dibujo original en SVG. Respeta "reducir movimiento" del sistema.
 */
window.DolarFrog = (function () {
  var SVG =
    '<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    // patas traseras
    '<ellipse cx="22" cy="78" rx="17" ry="12" fill="#6DB873"/>' +
    '<ellipse cx="98" cy="78" rx="17" ry="12" fill="#6DB873"/>' +
    '<ellipse cx="12" cy="91" rx="12" ry="5.5" fill="#6DB873"/>' +
    '<ellipse cx="108" cy="91" rx="12" ry="5.5" fill="#6DB873"/>' +
    // cuerpo y barriga
    '<ellipse cx="60" cy="64" rx="40" ry="30" fill="#7CC47F"/>' +
    '<ellipse cx="60" cy="72" rx="26" ry="18" fill="#E8F5D8"/>' +
    // manchitas
    '<circle cx="28" cy="62" r="4" fill="#6DB873"/><circle cx="92" cy="60" r="5" fill="#6DB873"/>' +
    '<circle cx="36" cy="72" r="2.6" fill="#6DB873"/>' +
    // patas delanteras
    '<ellipse cx="44" cy="92" rx="10" ry="5.5" fill="#6DB873"/>' +
    '<ellipse cx="76" cy="92" rx="10" ry="5.5" fill="#6DB873"/>' +
    // cabeza
    '<ellipse cx="60" cy="48" rx="40" ry="27" fill="#7CC47F"/>' +
    '<circle cx="38" cy="30" r="15" fill="#7CC47F"/><circle cx="82" cy="30" r="15" fill="#7CC47F"/>' +
    // ojos abiertos
    '<g class="eyes-open">' +
    '<circle cx="38" cy="30" r="10.5" fill="#fff"/><circle cx="82" cy="30" r="10.5" fill="#fff"/>' +
    '<g class="pupils"><circle class="pupil" cx="41" cy="31" r="5.2" fill="#2B3A2E"/>' +
    '<circle class="pupil" cx="85" cy="31" r="5.2" fill="#2B3A2E"/>' +
    '<circle cx="42.8" cy="29" r="1.8" fill="#fff"/><circle cx="86.8" cy="29" r="1.8" fill="#fff"/></g>' +
    '</g>' +
    // ojos felices ^ ^
    '<g class="eyes-happy" fill="none" stroke="#2B3A2E" stroke-width="3.2" stroke-linecap="round">' +
    '<path d="M29 33 Q38 22 47 33"/><path d="M73 33 Q82 22 91 33"/></g>' +
    // cachetes y boca
    '<ellipse cx="27" cy="56" rx="7" ry="4.5" fill="#F4A6A0" opacity=".75"/>' +
    '<ellipse cx="93" cy="56" rx="7" ry="4.5" fill="#F4A6A0" opacity=".75"/>' +
    '<path class="mouth" d="M47 57 Q60 67 73 57" fill="none" stroke="#2B3A2E" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path class="mouth-big" d="M45 55 Q60 74 75 55 Z" fill="#B85C5C" stroke="#2B3A2E" stroke-width="2.6" stroke-linejoin="round"/>' +
    // gotita de susto
    '<path class="sweat" d="M108 14 Q113 22 108 26 Q103 22 108 14 Z" fill="#9AD3F0"/>' +
    '</svg>';

  var FW = 64, MARGIN = 12;
  var el = {}, W = 0;
  var x = 20, y = 0, sy = 1, dir = 1;
  var cur = null, queue = [], idleUntil = 0, bubbleTimer = null, stateTimer = null;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var onTap = null;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function measure() {
    W = el.pond.clientWidth;
    x = Math.max(MARGIN, Math.min(x, W - FW - MARGIN));
  }

  function apply() {
    el.frog.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
    el.hop.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
    el.flip.style.transform = 'scale(' + dir + ',' + sy.toFixed(3) + ')';
  }

  function plan() {
    var maxX = W - FW - MARGIN;
    if (x < MARGIN + 50) dir = 1;
    else if (x > maxX - 50) dir = -1;
    else if (Math.random() < 0.3) dir = -dir;
    var n = 2 + Math.floor(Math.random() * 4);
    for (var i = 0; i < n; i++) {
      queue.push({ dx: dir * rand(20, 30), H: rand(7, 11), dur: rand(340, 440) });
    }
  }

  function frame(ts) {
    if (!cur) {
      y = 0; sy = 1;
      if (queue.length) {
        cur = queue.shift();
        cur.t0 = ts; cur.x0 = x;
        var nx = Math.max(MARGIN, Math.min(W - FW - MARGIN, x + cur.dx));
        cur.dx = nx - x;
        if (cur.dx === 0 && queue.length === 0) { /* salto en el lugar, ok */ }
      } else if (ts >= idleUntil) {
        plan();
        idleUntil = ts + rand(1400, 3400);
      }
    }
    if (cur) {
      var p = (ts - cur.t0) / cur.dur;
      if (p >= 1) {
        x = cur.x0 + cur.dx; cur = null; y = 0; sy = 1;
      } else {
        x = cur.x0 + cur.dx * p;
        y = -cur.H * 4 * p * (1 - p);
        sy = 1 + 0.08 * Math.sin(Math.PI * p);
      }
    }
    apply();
    requestAnimationFrame(frame);
  }

  function say(text, ms) {
    clearTimeout(bubbleTimer);
    var b = el.bubble;
    b.style.marginLeft = '0px';
    b.textContent = text;
    b.classList.add('show');
    var r = b.getBoundingClientRect();
    var shift = 0;
    if (r.left < 8) shift = 8 - r.left;
    else if (r.right > window.innerWidth - 8) shift = window.innerWidth - 8 - r.right;
    b.style.marginLeft = shift + 'px';
    bubbleTimer = setTimeout(function () { b.classList.remove('show'); }, ms);
  }

  function react(kind, text) {
    clearTimeout(stateTimer);
    var happy = kind === 'down' || kind === 'target';
    el.frog.className = 'frog ' + (happy ? 'happy' : 'alert');
    say(text || window.DolarI18n.t(happy ? 'frog.down' : 'frog.up'), 3200);
    queue.length = 0;
    cur = null;
    queue.push({ dx: 0, H: 26, dur: 440 }, { dx: 0, H: 26, dur: 440 });
    idleUntil = performance.now() + 3200;
    stateTimer = setTimeout(function () { el.frog.className = 'frog'; }, 3200);
  }

  function tap() {
    say(window.DolarI18n.t('frog.croak'), 1200);
    queue.push({ dx: 0, H: 20, dur: 380 });
    if (onTap) onTap();
  }

  function init(pond, opts) {
    onTap = opts && opts.onTap;
    pond.innerHTML =
      '<div class="frog"><div class="frog-shadow"></div>' +
      '<div class="frog-hop"><div class="frog-bubble" role="status"></div>' +
      '<div class="frog-flip">' + SVG + '</div></div></div>';
    el.pond = pond;
    el.frog = pond.firstChild;
    el.hop = el.frog.querySelector('.frog-hop');
    el.flip = el.frog.querySelector('.frog-flip');
    el.bubble = el.frog.querySelector('.frog-bubble');
    el.frog.addEventListener('click', tap);
    measure();
    x = rand(MARGIN, Math.max(MARGIN, W - FW - MARGIN));
    window.addEventListener('resize', measure);
    apply();
    if (!reduce) requestAnimationFrame(frame);
  }

  return { init: init, react: react, say: say };
})();

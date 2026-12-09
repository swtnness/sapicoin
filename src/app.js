(function () {
  var $ = function (id) { return document.getElementById(id); };
  var L = window.DolarLogic, S = window.DolarStore, Snd = window.DolarSounds, Frog = window.DolarFrog, I18n = window.DolarI18n;
  var T = function (k, v) { return I18n.t(k, v); };

  var settings = S.settings();
  var targets = S.targets();
  var hist = S.history();
  var simSeries = [];
  var timer = null, running = false, wakeLock = null;
  var anchor = null;        // precio de referencia: la última vez que se avisó
  var prevReading = null;   // lectura inmediatamente anterior (para cruces de objetivo)
  var rangeMs = 3600000;
  var newDir = 'above';

  // Estado que se muestra en pantalla y se vuelve a dibujar al cambiar de idioma
  var lastPrice = null;
  var lastDelta = null;               // { res: 'up'|'down', d: number }
  var upd = { k: 'none', ts: 0 };     // none | at | fetching | stopped | saved

  var fmt, fmtShort;
  var WARN_SOURCES = { trm: true, frankfurter: true };

  /* ---------- Formatos según idioma ---------- */
  function buildFormats() {
    var loc = I18n.locale();
    fmt = new Intl.NumberFormat(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    fmtShort = new Intl.NumberFormat(loc, { maximumFractionDigits: 2 });
  }
  function timeStr(t) {
    return new Date(t).toLocaleTimeString(I18n.locale(), { hour: '2-digit', minute: '2-digit', hour12: false });
  }

  /* ---------- Utilidades ---------- */
  function persist() { S.saveSettings(settings); }
  function setErr(msg) { $('err').textContent = msg || ''; }
  function friendly(e) {
    if (e instanceof TypeError) return T('err.net');
    return e && e.message ? e.message : T('err.generic');
  }

  /* ---------- Partes de la pantalla que dependen del idioma ---------- */
  function renderPrice() { $('price').textContent = lastPrice == null ? '—' : fmt.format(lastPrice); }
  function renderDelta() {
    var el = $('delta');
    if (!lastDelta) { el.textContent = ''; el.className = 'delta'; return; }
    el.className = 'delta ' + lastDelta.res;
    el.textContent = (lastDelta.d > 0 ? '▲ +' : '▼ −') + fmt.format(Math.abs(lastDelta.d));
  }
  function renderUpdated() {
    var s;
    if (upd.k === 'at') s = T('upd.at', { time: new Date(upd.ts).toLocaleTimeString(I18n.locale()) });
    else if (upd.k === 'saved') s = T('upd.saved', { time: timeStr(upd.ts) });
    else if (upd.k === 'fetching') s = T('upd.fetching');
    else if (upd.k === 'stopped') s = T('upd.stopped');
    else s = T('upd.none');
    $('updated').textContent = s;
  }
  function renderRunState() {
    $('toggle').textContent = T(running ? 'btn.stop' : 'btn.start');
    $('toggle').classList.toggle('running', running);
    $('status').classList.toggle('live', running);
    $('statusText').textContent = T(running ? 'status.live' : 'status.stopped');
  }
  function refreshSourceUI() {
    $('keyRow').classList.toggle('hide', settings.source !== 'twelve');
    $('sourceNote').textContent = T('note.' + settings.source);
    $('sourceNote').className = 'footnote' + (WARN_SOURCES[settings.source] ? ' warn' : '');
  }

  /* ---------- Idioma ---------- */
  function fillLangSelect() {
    var sel = $('lang');
    sel.innerHTML = '';
    I18n.list().forEach(function (o) {
      var op = document.createElement('option');
      op.value = o.code; op.textContent = o.name;
      sel.appendChild(op);
    });
    sel.value = I18n.get();
  }
  function setLanguage(code) {
    I18n.set(code);       // cambia textos fijos, <title>, <html lang>, etc.
    buildFormats();
    $('lang').value = I18n.get();
    renderRunState(); renderUpdated(); renderPrice(); renderDelta();
    refreshSourceUI(); renderTargets(); renderLog(); draw();
  }

  /* ---------- Ajustes ---------- */
  function applySettingsToUI() {
    $('source').value = settings.source;
    $('apikey').value = settings.apikey;
    $('interval').value = String(settings.interval);
    $('threshold').value = settings.threshold;
    $('sound').checked = settings.sound;
    $('notifications').checked = settings.notifications;
    $('wake').checked = settings.wake;
    Snd.setMuted(!settings.sound);
  }
  function bindSettings() {
    $('lang').onchange = function () {
      settings.lang = this.value; persist(); setLanguage(this.value);
    };
    $('source').onchange = function () {
      settings.source = this.value; persist(); refreshSourceUI();
      anchor = null; prevReading = null; setErr('');
      draw();
      if (running) tick();
    };
    $('apikey').onchange = function () { settings.apikey = this.value.trim(); persist(); };
    $('interval').onchange = function () {
      settings.interval = Number(this.value); persist();
      if (running) { clearInterval(timer); timer = setInterval(tick, settings.interval * 1000); }
    };
    $('threshold').onchange = function () {
      var v = Number(this.value);
      settings.threshold = isNaN(v) || v < 0 ? 1 : v;
      this.value = settings.threshold; persist();
    };
    $('sound').onchange = function () { settings.sound = this.checked; Snd.setMuted(!this.checked); persist(); };
    $('notifications').onchange = function () {
      settings.notifications = this.checked; persist();
      if (this.checked) askNotifications();
    };
    $('wake').onchange = function () {
      settings.wake = this.checked; persist();
      if (running) { if (this.checked) acquireWake(); else releaseWake(); }
    };
  }

  /* ---------- Notificaciones y pantalla encendida ---------- */
  function askNotifications() {
    try {
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
    } catch (e) {}
  }
  function notify(title, body) {
    if (!settings.notifications) return;
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(function (reg) { reg.showNotification(title, { body: body, icon: 'icons/icon-192.png' }); });
      } else {
        new Notification(title, { body: body, icon: 'icons/icon-192.png' });
      }
    } catch (e) {}
  }
  function acquireWake() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        navigator.wakeLock.request('screen').then(function (l) {
          wakeLock = l;
          l.addEventListener('release', function () { wakeLock = null; });
        }).catch(function () {});
      }
    } catch (e) {}
  }
  function releaseWake() {
    try { if (wakeLock) { wakeLock.release(); wakeLock = null; } } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && running && settings.wake) acquireWake();
  });

  /* ---------- Consulta ---------- */
  function tick() {
    var fn = window.DolarSources[settings.source];
    fn(settings).then(function (p) {
      if (!isFinite(p)) throw new Error(T('err.invalid'));
      if (!running) return; // el usuario detuvo mientras se consultaba
      setErr('');
      var now = Date.now();
      lastPrice = p; renderPrice();
      upd = { k: 'at', ts: now }; renderUpdated();

      var soundDone = false;

      // 1) Alertas de precio objetivo
      targets.forEach(function (t) {
        if (t.on && L.targetHit(prevReading, p, t)) {
          t.on = false;
          Snd.play(t.dir === 'above' ? 'up' : 'down');
          soundDone = true;
          var pf = fmtShort.format(t.price);
          var txt = T(t.dir === 'above' ? 'log.targetUp' : 'log.targetDown', { p: pf });
          notify(T('notif.targetTitle'), T(t.dir === 'above' ? 'notif.targetUp' : 'notif.targetDown', { p: fmt.format(p) }));
          Frog.react('target', T('frog.target', { txt: txt }));
          pushLog({ t: now, kind: 'target', dir: t.dir, tp: t.price, p: p });
          S.saveTargets(targets);
          renderTargets();
        }
      });

      // 2) Cambio respecto al precio de referencia
      var res = L.classify(anchor, p, Number(settings.threshold) || 0);
      if (res !== 'none') {
        var d = p - anchor;
        lastDelta = { res: res, d: d }; renderDelta();
        if (!soundDone) {
          Snd.play(res);
          Frog.react(res === 'up' ? 'up' : 'down');
        }
        var dTxt = (d > 0 ? '+' : '−') + fmt.format(Math.abs(d));
        notify(T(d > 0 ? 'notif.up' : 'notif.down'), T('notif.change', { p: fmt.format(p), d: dTxt }));
        pushLog({ t: now, kind: res, d: d, p: p });
        anchor = p; // solo se re-ancla cuando hubo aviso
      } else if (anchor == null) {
        anchor = p; // primera lectura
      }
      prevReading = p;

      // 3) Historial y gráfica (la simulación no se guarda)
      if (settings.source === 'sim') {
        simSeries.push({ t: now, p: p });
        if (simSeries.length > 120) simSeries.shift();
      } else {
        hist = S.addReading(now, p);
      }
      draw();
    }).catch(function (e) {
      setErr(friendly(e));
    });
  }

  /* ---------- Iniciar / detener ---------- */
  function start() {
    Snd.unlock();
    if (settings.notifications) askNotifications();
    if (settings.wake) acquireWake();
    running = true; anchor = null; prevReading = null;
    upd = { k: 'fetching', ts: 0 };
    renderRunState(); renderUpdated();
    tick();
    timer = setInterval(tick, settings.interval * 1000);
  }
  function stop() {
    running = false;
    clearInterval(timer); timer = null;
    releaseWake();
    upd = { k: 'stopped', ts: 0 };
    renderRunState(); renderUpdated();
  }

  /* ---------- Alertas de precio ---------- */
  function renderTargets() {
    var box = $('targetList');
    box.innerHTML = '';
    if (!targets.length) {
      var e = document.createElement('div');
      e.className = 'row empty';
      e.textContent = T('targets.empty');
      box.appendChild(e);
      return;
    }
    targets.forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'row target' + (t.on ? '' : ' off');

      var main = document.createElement('div');
      main.className = 't-main';
      var b = document.createElement('b');
      b.textContent = T(t.dir === 'above' ? 'target.above' : 'target.below', { p: fmtShort.format(t.price) });
      var sm = document.createElement('small');
      sm.textContent = T(t.on ? 'target.active' : 'target.fired');
      main.appendChild(b); main.appendChild(sm);

      var sw = document.createElement('span');
      sw.className = 'switch';
      var cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = !!t.on;
      cb.onchange = function () { t.on = cb.checked; S.saveTargets(targets); renderTargets(); };
      var knob = document.createElement('i');
      sw.appendChild(cb); sw.appendChild(knob);

      var x = document.createElement('button');
      x.className = 'x'; x.textContent = '×'; x.setAttribute('aria-label', T('target.remove'));
      x.onclick = function () {
        targets = targets.filter(function (o) { return o.id !== t.id; });
        S.saveTargets(targets); renderTargets();
      };

      row.appendChild(main); row.appendChild(sw); row.appendChild(x);
      box.appendChild(row);
    });
  }
  function bindTargets() {
    var btns = $('dirSeg').querySelectorAll('button');
    Array.prototype.forEach.call(btns, function (b) {
      b.onclick = function () {
        newDir = b.dataset.dir;
        Array.prototype.forEach.call(btns, function (o) { o.classList.toggle('on', o === b); });
      };
    });
    $('addTarget').onclick = function () {
      var v = Number($('targetPrice').value);
      if (!isFinite(v) || v <= 0) { $('targetPrice').focus(); return; }
      if (targets.length >= 10) { setErr(T('err.max')); return; }
      targets.push({ id: Date.now(), dir: newDir, price: v, on: true });
      S.saveTargets(targets);
      $('targetPrice').value = '';
      renderTargets();
    };
  }

  /* ---------- Historial de avisos ---------- */
  function pushLog(entry) { S.addLog(entry); renderLog(); }
  function logText(it) {
    if (it.kind === 'target' && it.tp != null) {
      return T(it.dir === 'above' ? 'log.targetUp' : 'log.targetDown', { p: fmtShort.format(it.tp) });
    }
    if ((it.kind === 'up' || it.kind === 'down') && it.d != null) {
      return T(it.kind === 'up' ? 'log.up' : 'log.down', { n: fmtShort.format(Math.abs(it.d)) });
    }
    return it.text || ''; // avisos guardados por versiones anteriores
  }
  function renderLog() {
    var box = $('logList');
    box.innerHTML = '';
    var l = S.log();
    if (!l.length) {
      var e = document.createElement('div');
      e.className = 'row empty';
      e.textContent = T('log.empty');
      box.appendChild(e);
      return;
    }
    l.slice(0, 15).forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'row log-row';
      var t = document.createElement('span'); t.className = 'time'; t.textContent = timeStr(it.t);
      var w = document.createElement('span'); w.className = 'what ' + it.kind; w.textContent = logText(it);
      var p = document.createElement('span'); p.textContent = fmt.format(it.p);
      row.appendChild(t); row.appendChild(w); row.appendChild(p);
      box.appendChild(row);
    });
  }

  /* ---------- Gráfica ---------- */
  function getPoints() {
    if (settings.source === 'sim') return simSeries;
    return L.filterRange(hist, Date.now(), rangeMs);
  }
  function draw() {
    var c = $('chart');
    var dpr = window.devicePixelRatio || 1;
    var w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    var g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    var pts = getPoints();
    var empty = pts.length < 2;
    $('chartEmpty').classList.toggle('hide', !empty);
    $('chartMin').textContent = ''; $('chartMax').textContent = '';
    if (empty) return;

    var vals = pts.map(function (r) { return r.p; });
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    var rawMin = mn, rawMax = mx;
    if (mx === mn) { mx += 1; mn -= 1; }
    var pad = (mx - mn) * 0.12;
    var lo = mn - pad, hi = mx + pad;
    var t0 = pts[0].t, t1 = pts[pts.length - 1].t;
    var span = Math.max(1, t1 - t0);
    var X = function (r, i) { return 4 + (settings.source === 'sim' ? i / (pts.length - 1) : (r.t - t0) / span) * (w - 8); };
    var Y = function (v) { return h - 6 - (v - lo) / (hi - lo) * (h - 12); };

    var grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(91,165,95,.28)');
    grad.addColorStop(1, 'rgba(91,165,95,0)');

    g.beginPath();
    pts.forEach(function (r, i) { var x = X(r, i), y = Y(r.p); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = '#5BA55F'; g.lineWidth = 2.5; g.stroke();
    g.lineTo(X(pts[pts.length - 1], pts.length - 1), h);
    g.lineTo(X(pts[0], 0), h);
    g.closePath(); g.fillStyle = grad; g.fill();

    var lx = X(pts[pts.length - 1], pts.length - 1), ly = Y(pts[pts.length - 1].p);
    g.beginPath(); g.arc(lx, ly, 4.5, 0, Math.PI * 2);
    g.fillStyle = '#fff'; g.fill();
    g.lineWidth = 2.5; g.strokeStyle = '#5BA55F'; g.stroke();

    $('chartMin').textContent = T('chart.min', { v: fmt.format(rawMin) });
    $('chartMax').textContent = T('chart.max', { v: fmt.format(rawMax) });
  }
  function bindRange() {
    var btns = $('rangeSeg').querySelectorAll('button');
    Array.prototype.forEach.call(btns, function (b) {
      b.onclick = function () {
        rangeMs = Number(b.dataset.ms);
        Array.prototype.forEach.call(btns, function (o) { o.classList.toggle('on', o === b); });
        draw();
      };
    });
  }

  /* ---------- Arranque ---------- */
  $('toggle').onclick = function () { running ? stop() : start(); };
  $('testUp').onclick = function () { Snd.unlock(); Snd.play('up', true); Frog.react('up'); };
  $('testDown').onclick = function () { Snd.unlock(); Snd.play('down', true); Frog.react('down'); };
  $('clearAll').onclick = function () {
    S.clearHistory(); hist = []; simSeries = [];
    lastDelta = null; renderDelta();
    renderLog(); draw();
  };
  window.addEventListener('resize', draw);

  I18n.set(settings.lang || I18n.detect());
  buildFormats();
  fillLangSelect();
  Frog.init($('pond'), { onTap: function () { Snd.play('ribbit'); } });
  applySettingsToUI();
  bindSettings(); bindTargets(); bindRange();

  // Si ya hay un último precio guardado, muéstralo mientras no se inicie
  if (hist.length) {
    var lastR = hist[hist.length - 1];
    lastPrice = lastR.p;
    upd = { k: 'saved', ts: lastR.t };
  }
  renderRunState(); renderUpdated(); renderPrice(); renderDelta();
  refreshSourceUI(); renderTargets(); renderLog(); draw();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();

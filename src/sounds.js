/**
 * Sonidos generados con Web Audio API (no hay archivos de audio).
 * Sube: agudo y urgente. Baja: grave y suave. Croac: el sapito.
 */
window.DolarSounds = (function () {
  var ctx = null;
  var muted = false;

  function audio() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // f1 opcional: barrido de frecuencia de f0 a f1
  function tone(f0, start, dur, type, vol, f1) {
    var c = audio(), o = c.createOscillator(), g = c.createGain();
    o.type = type;
    var t0 = c.currentTime + start;
    o.frequency.setValueAtTime(f0, t0);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  var kinds = {
    up: function () {
      tone(660, 0.0, 0.14, 'square', 0.12);
      tone(880, 0.16, 0.14, 'square', 0.12);
      tone(1175, 0.32, 0.28, 'square', 0.12);
    },
    down: function () {
      tone(523, 0.0, 0.22, 'sine', 0.25);
      tone(330, 0.24, 0.45, 'sine', 0.25);
    },
    ribbit: function () {
      tone(180, 0.0, 0.09, 'sawtooth', 0.10, 320);
      tone(200, 0.12, 0.11, 'sawtooth', 0.10, 360);
    }
  };

  return {
    unlock: audio, // los navegadores exigen un click antes de sonar
    setMuted: function (m) { muted = !!m; },
    // force=true suena aunque esté silenciado (botones de prueba)
    play: function (kind, force) {
      if (muted && !force) return;
      if (kinds[kind]) kinds[kind]();
    }
  };
})();

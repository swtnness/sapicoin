/**
 * Traducciones. Sin dependencias.
 * Para agregar un idioma: copia un bloque de DICT, tradúcelo y añádelo también en META.
 * El idioma por defecto es el del navegador (si existe aquí) o español.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DolarI18n = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  var META = {
    es: { name: 'Español', locale: 'es-CO' },
    en: { name: 'English', locale: 'en-US' },
    pt: { name: 'Português', locale: 'pt-BR' },
    fr: { name: 'Français', locale: 'fr-FR' }
  };

  var DICT = {
    es: {
      'app.title': 'Sapicoin · Alerta USD → COP',
      'app.desc': 'Suena cuando el dólar sube o baja frente al peso colombiano.',
      'head.h1': 'Sapicoin',
      'status.stopped': 'Detenido', 'status.live': 'En vivo',
      'price.label': 'Precio actual',
      'upd.none': 'Sin iniciar',
      'chart.empty': 'Aquí aparece la gráfica cuando haya al menos dos lecturas',
      'range.1h': '1 h', 'range.24h': '24 h', 'range.7d': '7 días',
      'btn.start': 'Iniciar', 'btn.stop': 'Detener',
      'btn.testUp': '🔔 Sonido sube', 'btn.testDown': '🔔 Sonido baja',
      'targets.title': 'Alertas de precio',
      'dir.above': 'Sube a', 'dir.below': 'Baja a', 'targets.add': 'Agregar',
      'targets.note': 'Suena una sola vez al cruzar el precio. Después se apaga; puedes volver a activarla con el interruptor.',
      'targets.empty': 'Aún no tienes alertas de precio',
      'target.active': 'Activa', 'target.fired': 'Ya sonó', 'target.remove': 'Eliminar alerta',
      'target.above': '▲ Sube a {p}', 'target.below': '▼ Baja a {p}',
      'set.title': 'Ajustes', 'set.language': 'Idioma', 'set.source': 'Fuente',
      'src.twelve': 'Twelve Data (casi en vivo)', 'src.trm': 'TRM oficial (diaria)',
      'src.frankfurter': 'Frankfurter (diaria)', 'src.sim': 'Simulación',
      'set.apikey': 'Clave API', 'ph.key': 'Pegar clave',
      'set.interval': 'Revisar cada',
      'int.5': '5 segundos', 'int.15': '15 segundos', 'int.30': '30 segundos',
      'int.60': '1 minuto', 'int.300': '5 minutos', 'int.900': '15 minutos',
      'set.threshold': 'Avisar si cambia ≥',
      'set.sound': 'Sonido', 'set.notifications': 'Notificaciones', 'set.wake': 'Mantener pantalla encendida',
      'note.twelve': 'Casi en tiempo real. Necesitas una clave gratis de twelvedata.com. Se guarda solo en este navegador.',
      'note.trm': 'La TRM oficial cambia una vez al día, así que casi nunca sonará durante el día.',
      'note.frankfurter': 'Frankfurter se actualiza una vez al día, así que casi nunca sonará durante el día.',
      'note.sim': 'Precio inventado que se mueve solo. Sirve para probar sonidos y ver al sapito reaccionar.',
      'log.title': 'Últimos avisos', 'log.clear': 'Borrar historial', 'log.empty': 'Aún no hay avisos',
      'log.up': 'Subió +{n}', 'log.down': 'Bajó −{n}',
      'log.targetUp': 'Llegó a {p}', 'log.targetDown': 'Bajó a {p}',
      'foot.tip': 'Toca al sapito 🐸 · Deja la app abierta para que siga avisando',
      'upd.at': 'Actualizado {time}', 'upd.fetching': 'Consultando…', 'upd.stopped': 'Detenido',
      'upd.saved': 'Último guardado a las {time}',
      'err.net': 'No pude conectar. Revisa tu internet.', 'err.generic': 'Algo salió mal',
      'err.invalid': 'El servicio devolvió un precio inválido', 'err.max': 'Máximo 10 alertas',
      'err.nokey': 'Falta la clave de Twelve Data', 'err.twelve': 'Respuesta inválida de Twelve Data',
      'err.http': '{name} respondió {status}', 'err.nodata': 'datos.gov.co no devolvió datos',
      'notif.up': 'El dólar SUBIÓ', 'notif.down': 'El dólar BAJÓ', 'notif.change': '{p} COP ({d})',
      'notif.targetTitle': 'Alerta de precio',
      'notif.targetUp': 'El dólar subió a {p} COP', 'notif.targetDown': 'El dólar bajó a {p} COP',
      'chart.min': 'Mín {v}', 'chart.max': 'Máx {v}',
      'frog.up': '¡Subió! 😱', 'frog.down': '¡Bajó! 🎉', 'frog.target': '🎯 {txt}', 'frog.croak': '¡Croac!'
    },

    en: {
      'app.title': 'Sapicoin · USD → COP Alert',
      'app.desc': 'Rings when the dollar goes up or down against the Colombian peso.',
      'head.h1': 'Sapicoin',
      'status.stopped': 'Stopped', 'status.live': 'Live',
      'price.label': 'Current price',
      'upd.none': 'Not started',
      'chart.empty': 'The chart shows up once there are at least two readings',
      'range.1h': '1 h', 'range.24h': '24 h', 'range.7d': '7 days',
      'btn.start': 'Start', 'btn.stop': 'Stop',
      'btn.testUp': '🔔 Up sound', 'btn.testDown': '🔔 Down sound',
      'targets.title': 'Price alerts',
      'dir.above': 'Rises to', 'dir.below': 'Falls to', 'targets.add': 'Add',
      'targets.note': 'Rings once when the price is crossed. Then it turns off; flip the switch to re-arm it.',
      'targets.empty': 'No price alerts yet',
      'target.active': 'Active', 'target.fired': 'Already rang', 'target.remove': 'Delete alert',
      'target.above': '▲ Rises to {p}', 'target.below': '▼ Falls to {p}',
      'set.title': 'Settings', 'set.language': 'Language', 'set.source': 'Source',
      'src.twelve': 'Twelve Data (near real time)', 'src.trm': 'Official TRM (daily)',
      'src.frankfurter': 'Frankfurter (daily)', 'src.sim': 'Simulation',
      'set.apikey': 'API key', 'ph.key': 'Paste key',
      'set.interval': 'Check every',
      'int.5': '5 seconds', 'int.15': '15 seconds', 'int.30': '30 seconds',
      'int.60': '1 minute', 'int.300': '5 minutes', 'int.900': '15 minutes',
      'set.threshold': 'Alert if it moves ≥',
      'set.sound': 'Sound', 'set.notifications': 'Notifications', 'set.wake': 'Keep screen on',
      'note.twelve': 'Near real time. You need a free key from twelvedata.com. It is only stored in this browser.',
      'note.trm': 'The official TRM changes once a day, so it will almost never ring during the day.',
      'note.frankfurter': 'Frankfurter updates once a day, so it will almost never ring during the day.',
      'note.sim': 'Made-up price that moves on its own. Good for testing sounds and watching the frog react.',
      'log.title': 'Latest alerts', 'log.clear': 'Clear history', 'log.empty': 'No alerts yet',
      'log.up': 'Rose +{n}', 'log.down': 'Fell −{n}',
      'log.targetUp': 'Reached {p}', 'log.targetDown': 'Fell to {p}',
      'foot.tip': 'Tap the frog 🐸 · Keep the app open so it keeps alerting',
      'upd.at': 'Updated {time}', 'upd.fetching': 'Checking…', 'upd.stopped': 'Stopped',
      'upd.saved': 'Last saved at {time}',
      'err.net': 'Could not connect. Check your internet.', 'err.generic': 'Something went wrong',
      'err.invalid': 'The service returned an invalid price', 'err.max': 'Maximum 10 alerts',
      'err.nokey': 'Missing Twelve Data key', 'err.twelve': 'Invalid response from Twelve Data',
      'err.http': '{name} responded {status}', 'err.nodata': 'datos.gov.co returned no data',
      'notif.up': 'The dollar went UP', 'notif.down': 'The dollar went DOWN', 'notif.change': '{p} COP ({d})',
      'notif.targetTitle': 'Price alert',
      'notif.targetUp': 'The dollar rose to {p} COP', 'notif.targetDown': 'The dollar fell to {p} COP',
      'chart.min': 'Min {v}', 'chart.max': 'Max {v}',
      'frog.up': 'Up! 😱', 'frog.down': 'Down! 🎉', 'frog.target': '🎯 {txt}', 'frog.croak': 'Ribbit!'
    },

    pt: {
      'app.title': 'Sapicoin · Alerta USD → COP',
      'app.desc': 'Toca quando o dólar sobe ou desce em relação ao peso colombiano.',
      'head.h1': 'Sapicoin',
      'status.stopped': 'Parado', 'status.live': 'Ao vivo',
      'price.label': 'Preço atual',
      'upd.none': 'Não iniciado',
      'chart.empty': 'O gráfico aparece quando houver pelo menos duas leituras',
      'range.1h': '1 h', 'range.24h': '24 h', 'range.7d': '7 dias',
      'btn.start': 'Iniciar', 'btn.stop': 'Parar',
      'btn.testUp': '🔔 Som de alta', 'btn.testDown': '🔔 Som de queda',
      'targets.title': 'Alertas de preço',
      'dir.above': 'Sobe para', 'dir.below': 'Cai para', 'targets.add': 'Adicionar',
      'targets.note': 'Toca uma vez ao cruzar o preço. Depois desliga; reative com o interruptor.',
      'targets.empty': 'Você ainda não tem alertas de preço',
      'target.active': 'Ativo', 'target.fired': 'Já tocou', 'target.remove': 'Excluir alerta',
      'target.above': '▲ Sobe para {p}', 'target.below': '▼ Cai para {p}',
      'set.title': 'Ajustes', 'set.language': 'Idioma', 'set.source': 'Fonte',
      'src.twelve': 'Twelve Data (quase em tempo real)', 'src.trm': 'TRM oficial (diária)',
      'src.frankfurter': 'Frankfurter (diária)', 'src.sim': 'Simulação',
      'set.apikey': 'Chave da API', 'ph.key': 'Colar chave',
      'set.interval': 'Verificar a cada',
      'int.5': '5 segundos', 'int.15': '15 segundos', 'int.30': '30 segundos',
      'int.60': '1 minuto', 'int.300': '5 minutos', 'int.900': '15 minutos',
      'set.threshold': 'Avisar se variar ≥',
      'set.sound': 'Som', 'set.notifications': 'Notificações', 'set.wake': 'Manter a tela ligada',
      'note.twelve': 'Quase em tempo real. Você precisa de uma chave gratuita em twelvedata.com. Ela fica salva só neste navegador.',
      'note.trm': 'A TRM oficial muda uma vez por dia, então quase nunca vai tocar durante o dia.',
      'note.frankfurter': 'O Frankfurter atualiza uma vez por dia, então quase nunca vai tocar durante o dia.',
      'note.sim': 'Preço inventado que se mexe sozinho. Serve para testar os sons e ver o sapinho reagir.',
      'log.title': 'Últimos avisos', 'log.clear': 'Limpar histórico', 'log.empty': 'Ainda não há avisos',
      'log.up': 'Subiu +{n}', 'log.down': 'Caiu −{n}',
      'log.targetUp': 'Chegou a {p}', 'log.targetDown': 'Caiu para {p}',
      'foot.tip': 'Toque no sapinho 🐸 · Deixe o app aberto para continuar avisando',
      'upd.at': 'Atualizado {time}', 'upd.fetching': 'Consultando…', 'upd.stopped': 'Parado',
      'upd.saved': 'Último salvo às {time}',
      'err.net': 'Não consegui conectar. Verifique sua internet.', 'err.generic': 'Algo deu errado',
      'err.invalid': 'O serviço retornou um preço inválido', 'err.max': 'Máximo de 10 alertas',
      'err.nokey': 'Falta a chave do Twelve Data', 'err.twelve': 'Resposta inválida do Twelve Data',
      'err.http': '{name} respondeu {status}', 'err.nodata': 'datos.gov.co não retornou dados',
      'notif.up': 'O dólar SUBIU', 'notif.down': 'O dólar CAIU', 'notif.change': '{p} COP ({d})',
      'notif.targetTitle': 'Alerta de preço',
      'notif.targetUp': 'O dólar subiu para {p} COP', 'notif.targetDown': 'O dólar caiu para {p} COP',
      'chart.min': 'Mín {v}', 'chart.max': 'Máx {v}',
      'frog.up': 'Subiu! 😱', 'frog.down': 'Caiu! 🎉', 'frog.target': '🎯 {txt}', 'frog.croak': 'Croac!'
    },

    fr: {
      'app.title': 'Sapicoin · Alerte USD → COP',
      'app.desc': 'Sonne quand le dollar monte ou baisse face au peso colombien.',
      'head.h1': 'Sapicoin',
      'status.stopped': 'Arrêté', 'status.live': 'En direct',
      'price.label': 'Prix actuel',
      'upd.none': 'Pas démarré',
      'chart.empty': 'Le graphique apparaît dès qu’il y a au moins deux relevés',
      'range.1h': '1 h', 'range.24h': '24 h', 'range.7d': '7 jours',
      'btn.start': 'Démarrer', 'btn.stop': 'Arrêter',
      'btn.testUp': '🔔 Son hausse', 'btn.testDown': '🔔 Son baisse',
      'targets.title': 'Alertes de prix',
      'dir.above': 'Monte à', 'dir.below': 'Descend à', 'targets.add': 'Ajouter',
      'targets.note': 'Sonne une seule fois quand le prix est franchi. Ensuite elle s’éteint ; réactivez-la avec l’interrupteur.',
      'targets.empty': 'Vous n’avez pas encore d’alertes de prix',
      'target.active': 'Active', 'target.fired': 'A déjà sonné', 'target.remove': 'Supprimer l’alerte',
      'target.above': '▲ Monte à {p}', 'target.below': '▼ Descend à {p}',
      'set.title': 'Réglages', 'set.language': 'Langue', 'set.source': 'Source',
      'src.twelve': 'Twelve Data (quasi temps réel)', 'src.trm': 'TRM officielle (quotidienne)',
      'src.frankfurter': 'Frankfurter (quotidienne)', 'src.sim': 'Simulation',
      'set.apikey': 'Clé API', 'ph.key': 'Coller la clé',
      'set.interval': 'Vérifier toutes les',
      'int.5': '5 secondes', 'int.15': '15 secondes', 'int.30': '30 secondes',
      'int.60': '1 minute', 'int.300': '5 minutes', 'int.900': '15 minutes',
      'set.threshold': 'Alerter si variation ≥',
      'set.sound': 'Son', 'set.notifications': 'Notifications', 'set.wake': 'Garder l’écran allumé',
      'note.twelve': 'Quasi en temps réel. Il faut une clé gratuite sur twelvedata.com. Elle reste uniquement dans ce navigateur.',
      'note.trm': 'La TRM officielle change une fois par jour, donc elle sonnera rarement en journée.',
      'note.frankfurter': 'Frankfurter se met à jour une fois par jour, donc il sonnera rarement en journée.',
      'note.sim': 'Prix inventé qui bouge tout seul. Sert à tester les sons et voir la grenouille réagir.',
      'log.title': 'Dernières alertes', 'log.clear': 'Effacer l’historique', 'log.empty': 'Pas encore d’alertes',
      'log.up': 'Hausse +{n}', 'log.down': 'Baisse −{n}',
      'log.targetUp': 'Atteint {p}', 'log.targetDown': 'Descendu à {p}',
      'foot.tip': 'Touchez la grenouille 🐸 · Gardez l’app ouverte pour continuer à être alerté',
      'upd.at': 'Mis à jour {time}', 'upd.fetching': 'Vérification…', 'upd.stopped': 'Arrêté',
      'upd.saved': 'Dernier enregistrement à {time}',
      'err.net': 'Connexion impossible. Vérifiez votre internet.', 'err.generic': 'Une erreur est survenue',
      'err.invalid': 'Le service a renvoyé un prix invalide', 'err.max': 'Maximum 10 alertes',
      'err.nokey': 'Clé Twelve Data manquante', 'err.twelve': 'Réponse invalide de Twelve Data',
      'err.http': '{name} a répondu {status}', 'err.nodata': 'datos.gov.co n’a renvoyé aucune donnée',
      'notif.up': 'Le dollar MONTE', 'notif.down': 'Le dollar BAISSE', 'notif.change': '{p} COP ({d})',
      'notif.targetTitle': 'Alerte de prix',
      'notif.targetUp': 'Le dollar est monté à {p} COP', 'notif.targetDown': 'Le dollar est descendu à {p} COP',
      'chart.min': 'Min {v}', 'chart.max': 'Max {v}',
      'frog.up': 'Ça monte ! 😱', 'frog.down': 'Ça baisse ! 🎉', 'frog.target': '🎯 {txt}', 'frog.croak': 'Coâ !'
    }
  };

  var lang = 'es';

  function detect() {
    var nav = typeof navigator !== 'undefined' ? navigator : null;
    var l = ((nav && nav.language) || 'es').slice(0, 2).toLowerCase();
    return DICT[l] ? l : 'es';
  }

  function t(key, vars) {
    var s = (DICT[lang] && DICT[lang][key]) || DICT.es[key] || key;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    }
    return s;
  }

  // Aplica los textos a todo lo marcado con data-i18n / data-i18n-ph y al <head>.
  function apply() {
    if (typeof document === 'undefined') return;
    var i, els = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    els = document.querySelectorAll('[data-i18n-ph]');
    for (i = 0; i < els.length; i++) els[i].setAttribute('placeholder', t(els[i].getAttribute('data-i18n-ph')));
    document.title = t('app.title');
    document.documentElement.setAttribute('lang', lang);
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', t('app.desc'));
  }

  function set(l) {
    lang = DICT[l] ? l : detect();
    apply();
    return lang;
  }

  return {
    t: t,
    set: set,
    get: function () { return lang; },
    detect: detect,
    locale: function () { return META[lang].locale; },
    list: function () { return Object.keys(META).map(function (k) { return { code: k, name: META[k].name }; }); },
    _dict: DICT
  };
});

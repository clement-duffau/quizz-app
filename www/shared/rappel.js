/* Mes Quiz — rappel quotidien (notification locale, seulement dans l'appli Android).
   Réglage : clé mq-rappel-v1 = { on, h, m }. Ne pas la renommer.
   MQR.sync() replanifie les 14 prochains jours ; on l'appelle à chaque ouverture de l'accueil
   et après chaque changement de réglage. Si tu as déjà joué aujourd'hui, pas de rappel ce soir. */
(function () {
  'use strict';
  var KEY = 'mq-rappel-v1', BASE = 4200, DAYS = 14;
  var MSG = [
    ['Ton défi du jour t’attend 🗓️', '10 questions, les mêmes pour tout le monde.'],
    ['Une petite partie ? 🎯', 'Deux minutes suffisent pour garder ta série.'],
    ['🔥 Ne casse pas ta série !', 'Un quiz aujourd’hui et la flamme continue.'],
    ['Révision du jour 🔁', 'Tes erreurs reviennent au bon moment.'],
    ['Survie ❤️❤️❤️', 'Jusqu’où iras-tu avec trois vies ?'],
    ['Привет ! 🇷🇺', 'Une leçon de russe avant de dormir ?'],
    ['Question du soir 🌙', 'Un quiz au hasard pour finir la journée.']
  ];
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || { on: false, h: 19, m: 0 }; } catch (e) { return { on: false, h: 19, m: 0 }; } }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function plugin() {
    var cap = window.Capacitor;
    try { if (cap && cap.isNativePlatform && cap.isNativePlatform() && cap.registerPlugin) return cap.registerPlugin('LocalNotifications'); } catch (e) {}
    return null;
  }
  function playedToday() {
    try { var J = window.MQJ && MQJ.load(); return !!(J && J.days[MQJ.dayKey()] && J.days[MQJ.dayKey()].p > 0); } catch (e) { return false; }
  }
  function sync() {
    var LN = plugin(); if (!LN) return Promise.resolve('web');
    var r = read(), ids = [];
    for (var i = 0; i < DAYS; i++) ids.push({ id: BASE + i });
    return LN.cancel({ notifications: ids }).catch(function () {}).then(function () {
      if (!r.on) return 'off';
      var now = new Date(), list = [], start = playedToday() ? 1 : 0;
      for (var d = start, k = 0; k < DAYS; d++) {
        var at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, r.h, r.m, 0);
        if (at <= now) continue;
        var t = MSG[(at.getDate() + at.getMonth()) % MSG.length];
        list.push({ id: BASE + k, title: t[0], body: t[1], schedule: { at: at }, smallIcon: 'ic_stat_quiz', iconColor: '#2E5BFF' });
        k++;
      }
      return LN.schedule({ notifications: list }).then(function () { return 'ok'; });
    }).catch(function () { return 'error'; });
  }
  function set(v) {
    var LN = plugin(), r = Object.assign(read(), v); write(r);
    if (!LN || !r.on) return sync();
    return LN.requestPermissions().then(function (p) {
      if (p && p.display !== 'granted') { r.on = false; write(r); return sync().then(function () { return 'denied'; }); }
      return sync();
    }, function () { return 'error'; });
  }
  window.MQR = { get: read, set: set, sync: sync, native: function () { return !!plugin(); } };
})();

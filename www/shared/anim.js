/* =====================================================
   anim.js — petites animations communes (window.MQA)
   Nécessite, chargés avant : vendor/gsap-3.15.1/gsap.min.js et Flip.min.js,
   et pour finish() vendor/canvas-confetti-1.9.4/confetti.min.js.
   Règles : 150 à 350 ms (fin de partie : 1,5 s max), seulement transform
   et opacity (sauf la barre de progression), l'état est déjà à jour quand
   l'animation démarre (aucun appui n'attend), et prefers-reduced-motion
   coupe tout, y compris dans GSAP.
   Sans GSAP, chaque fonction applique directement l'état final.
   ===================================================== */
(() => {
  'use strict';
  const g = window.gsap, F = window.Flip;
  // Flip ne s'initialise que si <body> existe : on l'enregistre à la première utilisation.
  let flipOk = false;
  const flipReady = () => { if (!flipOk && g && F && document.body) { g.registerPlugin(F); flipOk = true; } return flipOk; };

  let reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (g && g.matchMedia) {
    g.matchMedia().add({ r: '(prefers-reduced-motion: reduce)', n: '(prefers-reduced-motion: no-preference)' }, ctx => {
      reduce = !!ctx.conditions.r;
      if (reduce) g.globalTimeline.getChildren(true, true, false).forEach(t => t.progress(1));
    });
  }
  const on = () => !!g && !reduce;
  const list = els => (Array.isArray(els) ? els : [els]).filter(Boolean);
  // Toujours un objet neuf : gsap.set() modifie les options qu'on lui passe (duration: 0…).
  const clean = () => ({ clearProps: 'transform,opacity', lazy: false });
  // Une animation encore en cours sur ces éléments est menée à sa fin (état final, styles nettoyés)
  // avant d'en lancer une nouvelle : un simple kill la laissait parfois figée à son état de départ.
  const settle = t => g.getTweensOf(t).forEach(tw => { tw.progress(1); tw.kill(); });

  /* Nouveau contenu : glisse depuis la droite (250 ms). */
  function swap(container){
    if (!container || !on()) return;
    const kids = [...container.children];
    settle(kids);
    g.fromTo(kids, { x: 44, opacity: 0 }, { x: 0, opacity: 1, duration: 0.26, ease: 'power2.out', ...clean() });
  }

  /* Barre de progression fluide (seule animation de largeur). */
  function bar(el, pct){
    if (!el) return;
    if (!on()) { el.style.width = pct + '%'; return; }
    g.to(el, { width: pct + '%', duration: 0.3, ease: 'power2.out', overwrite: true });
  }

  /* Bonne réponse : petit rebond (240 ms). */
  function good(els){
    const t = list(els); if (!t.length || !on()) return;
    settle(t);
    g.timeline()
      .to(t, { scale: 1.07, y: -3, duration: 0.11, ease: 'power2.out' })
      .to(t, { scale: 1, y: 0, duration: 0.17, ease: 'back.out(3)', ...clean() });
  }

  /* Erreur : secousse légère (250 ms, ±6 px). */
  function bad(els){
    const t = list(els); if (!t.length || !on()) return;
    settle(t);
    // clearProps n'est pas appliqué à la fin d'un tween à keyframes : on nettoie dans onComplete.
    g.to(t, { keyframes: { x: [0, -6, 6, -4, 3, 0], easeEach: 'sine.inOut' }, duration: 0.25, onComplete: () => g.set(t, clean()) });
  }

  /* Panneau de correction : monte du bas (260 ms). */
  function sheet(el){
    if (!el || !on()) return;
    settle(el);
    g.fromTo(el, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, ease: 'power3.out', ...clean() });
  }

  /* Flip : on mémorise les positions, on modifie le DOM, les éléments volent (300 ms). */
  let flipTl = null;
  function flip(targets, mutate){
    if (!on() || !flipReady()) { mutate(); return; }
    if (flipTl) { flipTl.progress(1); flipTl = null; }
    const state = F.getState(targets);
    mutate();
    flipTl = F.from(state, { duration: 0.3, ease: 'power2.inOut', zIndex: 5, onComplete: () => { flipTl = null; } });
  }

  /* Paires : les deux cartes trouvées rebondissent ensemble. */
  const pair = els => good(els);

  /* Fin de partie : médaille, score qui défile, confettis (1,5 s max). */
  function finish(o){
    const { medal, count, title, to = 0, level = 1 } = o || {};
    if (count) count.textContent = to;
    if (!on()) return;
    const tl = g.timeline();
    if (medal) tl.fromTo(medal, { scale: 0.3, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.45, ease: 'back.out(2.2)', ...clean() }, 0);
    if (title) tl.fromTo(title, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', ...clean() }, 0.12);
    if (count && to > 0) {
      const n = { v: 0 };
      count.textContent = '0';
      tl.to(n, { v: to, duration: Math.min(0.8, 0.15 + to * 0.05), ease: 'power1.out', onUpdate: () => { count.textContent = Math.round(n.v); } }, 0.3);
    }
    if (level > 0) tl.call(() => confettis(level), null, 0.2);
    return tl;
  }

  let stopConf = null;
  function confettis(level){
    if (typeof window.confetti !== 'function' || !on()) return;
    calm();
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60';
    document.body.appendChild(cv);
    const shoot = window.confetti.create(cv, { resize: true, useWorker: false, disableForReducedMotion: true });
    const css = getComputedStyle(document.documentElement);
    const colors = ['--pri', '--gold', '--ok', '--bad'].map(v => css.getPropertyValue(v).trim()).filter(Boolean);
    const base = { ticks: 75, gravity: 1.25, decay: 0.9, scalar: 0.9, colors: colors.length ? colors : undefined };
    const shots = [shoot({ ...base, particleCount: level > 1 ? 110 : 60, spread: 75, startVelocity: 38, origin: { x: 0.5, y: 0.32 } })];
    if (level > 1) {
      shots.push(shoot({ ...base, particleCount: 45, angle: 60, spread: 55, startVelocity: 45, origin: { x: 0, y: 0.6 } }));
      shots.push(shoot({ ...base, particleCount: 45, angle: 120, spread: 55, startVelocity: 45, origin: { x: 1, y: 0.6 } }));
    }
    const done = () => { try { shoot.reset(); } catch (e) {} cv.remove(); if (stopConf === done) stopConf = null; };
    stopConf = done;
    Promise.all(shots.map(p => p || Promise.resolve())).then(done, done);
    setTimeout(done, 1600);
  }

  /* Arrête tout de suite les confettis (on quitte l'écran de fin). */
  function calm(){ if (stopConf) stopConf(); }

  /* Parcours : la prochaine étape apparaît (anneau + bulle, 300 ms). */
  function spot(ring, bubble){
    if (!on()) return;
    if (ring) g.fromTo(ring, { scale: 0.75, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)', ...clean() });
    if (bubble) g.fromTo(bubble, { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'back.out(2.5)', delay: 0.08, ...clean() });
  }

  window.MQA = { reduced: () => !on(), swap, bar, good, bad, sheet, flip, pair, finish, calm, spot };
})();

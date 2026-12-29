# Consignes pour Claude Code — projet « Mes Quiz »

Appli Android (Capacitor 8) qui embarque des quiz en HTML/JS statique, sans bundler.
L'APK est construit par GitHub Actions (`.github/workflows/android.yml`) à chaque push sur `main`
et publié dans les Releases. Il n'y a pas de SDK Android à installer en local.

## Règles
- Tout est en français, ton tutoiement, comme les quiz existants.
- Pas de framework ni de build JS : chaque page est autonome et doit marcher hors ligne
  (pas de CDN, pas de Google Fonts : utiliser `www/shared/fonts/fonts.css`).
- Chaque page de quiz charge, dans le `<head>` et avant tout autre script :
  `../../shared/capacitor.js` puis `../../shared/shell.js` (barre retour, bouton retour Android, voix native),
  puis `../../shared/journal.js` (historique des parties pour la page Profil).
- Chaque fin de partie appelle `MQJ.log({ a: <id du quiz>, m: <mode>, g: <bonnes réponses>, n: <questions>, s: <score> })`.
- La progression est en `localStorage` ; ne jamais renommer une clé existante
  (`quizcult-best-*`, `mm_known_v1`, `mm_best_v1`, `azbuka_alphabet_v1`, `mq-best-*`, `mq-played`, `mq-chrono`,
  `mq-journal-v1`, `mq-profile-v1`, `mq-miss-*`, `ru_course_v1`, `mq-sfx`, `mq-srs-v1`, `mq-defi-v1`,
  `mq-vf-best`, `mq-pm-best*`, `mq-duel-noms`, `mq-backup`, `mq-seen-*` = questions déjà vues par quiz, tirées en dernier, `mq-sv-best` (Survie), `mq-carte-v1` (quiz à la carte), `mq-rappel-v1` (rappel quotidien)). La sauvegarde du profil exporte toutes les clés
  `mq-*`, `mq_*`, `quizcult-*`, `mm_*`, `azbuka_*`, `ru_course*` : garder ces préfixes pour toute nouvelle clé.
- `shared/banque.js` (MQB) charge les quiz du moteur commun depuis n'importe quelle page et gère la révision
  espacée (erreurs → 1, 3, 7, 14, 30 jours), le défi du jour (tirage déterministe selon la date) et le partage.
  Quiz virtuels du moteur : `apps/quiz/index.html?t=revision` et `?t=defi`. Jeux : `apps/jeux/index.html?j=vf|pm|duel`
  (données de « Plus ou moins » dans `apps/jeux/chiffres.js` : paires comparées seulement si écart ≥ 15 %).
  Autres pages de `apps/jeux/` : `?j=sv` (Survie, 3 vies), `?j=carte` (quiz à la carte), `?j=ch` (recherche dans toutes les questions).
  Rappel quotidien : `shared/rappel.js` (MQR, plugin @capacitor/local-notifications, icône `ic_stat_quiz`), réglé dans le profil.
- Nouveaux quiz : un fichier `www/apps/quiz/data/<nom>.js` + une entrée dans `APPS` de `www/shared/journal.js`
  (catalogue commun à l'accueil et au profil ; l'`id` doit être égal à `<nom>`).
  Vérifier qu'aucune mauvaise réponse n'est égale à la bonne, et qu'il n'y a pas de doublon.
- Les quiz de cours (maths, hyperfréquences, électronique…) n'ont pas leur place ici :
  ils iront dans une seconde appli séparée.
- Pas de question en double avec les autres quiz (Culture G et Sciences couvrent déjà beaucoup de records et de dates).
- Photos du quiz militaire : `www/apps/militaire/img/<slug>.jpg` (≤ 720 px, JPEG ~75 %), décrites dans `img/credits.js`
  (auteur, licence, page Commons). Garder les crédits à jour : ils s'affichent sous chaque photo et dans le catalogue.
- Photos dans les quiz du moteur commun : champ `i` (nom du fichier sans `.jpg`, dans `www/apps/quiz/img/<quiz>/`)
  et `iq: 1` pour montrer la photo dans la question (sinon elle apparaît dans la correction). Crédits dans
  `img/<quiz>/credits.js` (`window.QIMG[<quiz>]`), affichés sous la photo et dans « Voir toutes les réponses ».
  Uniquement des images libres de Wikimedia Commons, vérifiées à l'œil avant de committer.
  Exception : les quiz `pays`, `departements` et `constellations` utilisent des cartes générées par
  `tools/gen_cartes.mjs` (Natural Earth, carte SocialGouv + Etalab, d3-celestial) ; relancer ce script pour les refaire.
- Cours de russe : les unités après l'alphabet sont dans `www/apps/russe/cours.js`. Un « + » suit la voyelle
  accentuée (`приве+т`) ; la prononciation `ph` met la syllabe accentuée en MAJUSCULES et suit la réduction
  des voyelles (о non accentué → « a », е → « i »). Pas de doublon de mot ni de traduction entre leçons.
  Les phrases clés de Duolingo sont dans `www/apps/russe/cours_duolingo.js` (leçons sans mots, `words:[]`,
  exercices de compréhension, d'écoute et d'assemblage de phrases) ; vérifier qu'aucune phrase n'existe déjà dans cours.js.
- Effets sonores : n'intégrer un son qu'après validation explicite par Clément (lui faire écouter le MP3 d'abord).
  Les sons validés sont dans `www/shared/sons/` ; `shell.js` fournit `MQS.play('ok' | 'bad' | 'fin')` et le bouton 🔔/🔕.
- Animations : `www/shared/anim.js` (MQA : swap, bar, good, bad, sheet, flip, pair, finish, calm, spot), chargé après
  `vendor/gsap-3.15.1/gsap.min.js`, `Flip.min.js` et `vendor/canvas-confetti-1.9.4/confetti.min.js`. 150 à 350 ms (fin : 1,5 s),
  transform/opacity seulement, l'état est mis à jour avant d'animer, prefers-reduced-motion coupe tout. Ne pas passer un objet
  partagé à `gsap.set` (il le modifie). `www/shared/vendor/` : fichiers minifiés hors ligne, un dossier `<nom>-<version>`
  avec sa licence (voir `vendor/README.md`) ; seules GSAP (core + Flip) et canvas-confetti sont autorisées sans demander.
- Ne pas modifier la clé `android/app/mesquiz.keystore` : sinon les mises à jour ne s'installent plus par-dessus.
- Après une modification de `www/`, lancer `npx cap sync android` avant de committer si `android/` a changé.

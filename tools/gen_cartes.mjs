// Dépendances (dans un dossier à part) : npm i world-atlas i18n-iso-countries d3-geo topojson-client d3-celestial @socialgouv/react-departements @etalab/decoupage-administratif sharp
// Génère les images (cartes, silhouettes, constellations) et les données de 3 quiz du moteur commun.
// Usage : node gen.mjs <dossier www/apps/quiz>
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import * as d3 from 'd3-geo';
import * as topo from 'topojson-client';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const OUT = process.argv[2];
const W = 640, H = 480;
const jpg = (svg, file) => sharp(Buffer.from(svg)).jpeg({ quality: 78, mozjpeg: true }).toFile(file);
const js = (v) => JSON.stringify(v, null, 0);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function credits(quiz, files, c) {
  const o = {}; files.forEach(f => { o[f + '.jpg'] = c; });
  fs.writeFileSync(path.join(OUT, 'img', quiz, 'credits.js'),
    `/* Crédits des images du quiz « ${quiz} » (générées à partir de données libres). */\nwindow.QIMG = window.QIMG || {};\nwindow.QIMG[${JSON.stringify(quiz)}] = ${JSON.stringify(o, null, 0)};\n`);
}

/* ============ 1. Pays : silhouettes et globe ============ */
async function pays() {
  const dir = path.join(OUT, 'img', 'pays'); fs.mkdirSync(dir, { recursive: true });
  const world = require('world-atlas/countries-50m.json');
  const countries = topo.feature(world, world.objects.countries).features;
  const land = topo.feature(world, world.objects.land);
  const iso = require('i18n-iso-countries');
  // Mêmes pays que le quiz Drapeaux, dans le même ordre
  global.window = {}; eval(fs.readFileSync(path.join(OUT, 'data', 'drapeaux.js'), 'utf8'));
  const codes = 'FR DE IT ES PT BE NL CH AT GB IE DK SE NO FI IS PL CZ SK HU RO BG GR HR RS SI UA RU EE LV LT LU MT AL TR CN JP KR KP IN PK BD TH VN ID PH MY SG MN NP IR IQ SA LB JO AE QA AF KZ MA DZ TN EG SN ML CI NG GH CM KE ET ZA MG CD TZ RW AO US CA MX CU JM BR AR CL PE CO VE UY PY EC BO HT AU NZ FJ PG'.split(' ');
  const flagItems = window.QUIZ.items.filter(x => x.k === 'Drapeaux');
  if (flagItems.length !== codes.length) throw new Error('liste pays ' + flagItems.length + ' ≠ ' + codes.length);
  const list = flagItems.map((x, k) => ({ a2: codes[k], nom: x.r, flag: x.b }));
  // continent = celui des fausses réponses du quiz drapeaux (même continent) : on le recalcule depuis drapeaux.js
  const src = fs.readFileSync(path.join(OUT, 'data', 'drapeaux.js'), 'utf8');
  const cont = {}; for (const m of src.matchAll(/\["[^"]+","([^"]+)",(?:"[^"]*"|null),"([^"]+)"/g)) cont[m[1]] = m[2];
  const items = [], files = [];
  for (const p of list) {
    const num = iso.alpha2ToNumeric(p.a2);
    const f = countries.find(c => String(c.id).padStart(3, '0') === num);
    if (!f) { console.log('absent', p.nom); continue; }
    // garder le territoire principal (enlève outre-mer lointain)
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const feats = polys.map(c => ({ type: 'Feature', geometry: { type: 'Polygon', coordinates: c } }));
    const main = feats.reduce((a, b) => d3.geoArea(b) > d3.geoArea(a) ? b : a);
    const mc = d3.geoCentroid(main);
    const rMain = d3.geoBounds(main); const mainR = d3.geoDistance(mc, [rMain[1][0], rMain[1][1]]);
    const keep = feats.filter(x => x === main || d3.geoDistance(mc, d3.geoCentroid(x)) < Math.max(0.2, mainR * 2.2));
    const g = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: keep.map(x => x.geometry.coordinates) } };
    const c = d3.geoCentroid(g);
    // Silhouette
    const pr = d3.geoAzimuthalEqualArea().rotate([-c[0], -c[1]]).fitExtent([[40, 40], [W - 40, H - 40]], g);
    const pa = d3.geoPath(pr);
    const sil = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#F4F1EA"/><path d="${pa(g)}" fill="#2B3A55" stroke="#2B3A55" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    const s1 = 'silhouette-' + p.a2.toLowerCase(); await jpg(sil, path.join(dir, s1 + '.jpg')); files.push(s1);
    // Globe
    let rad = 0; for (const ring of keep.flatMap(x => x.geometry.coordinates)) for (const pt of ring) rad = Math.max(rad, d3.geoDistance(c, pt));
    const view = Math.min(Math.max(rad * 3.2, 0.28), Math.PI / 2);
    const R = (H * 0.46) / Math.sin(view);
    const go = d3.geoOrthographic().rotate([-c[0], -c[1]]).translate([W / 2, H / 2]).scale(R).clipAngle(90);
    const gp = d3.geoPath(go);
    const grat = d3.geoGraticule10();
    const pt = go(c); const area = gp.area(g);
    const ring = area < 260 ? `<circle cx="${pt[0]}" cy="${pt[1]}" r="16" fill="none" stroke="#D6332B" stroke-width="4"/>` : '';
    const globe = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#0F1B2D"/>
      <path d="${gp({ type: 'Sphere' })}" fill="#BFD7EA"/><path d="${gp(grat)}" fill="none" stroke="#9BBBD6" stroke-width="0.6"/>
      <path d="${gp(land)}" fill="#E9E4D6" stroke="#B9B2A0" stroke-width="0.6"/>
      <path d="${gp({ type: 'FeatureCollection', features: countries })}" fill="none" stroke="#B9B2A0" stroke-width="0.6"/>
      <path d="${gp(f)}" fill="#D6332B" stroke="#8E1F19" stroke-width="1"/>${ring}</svg>`;
    const s2 = 'globe-' + p.a2.toLowerCase(); await jpg(globe, path.join(dir, s2 + '.jpg')); files.push(s2);
    p.s1 = s1; p.s2 = s2; p.cont = cont[p.nom];
  }
  for (const p of list.filter(x => x.s1)) {
    const same = list.filter(x => x.s1 && x !== p && x.cont === p.cont).map(x => x.nom);
    const other = list.filter(x => x.s1 && x !== p && x.cont !== p.cont).map(x => x.nom);
    const w = shuffle(same).slice(0, 6).concat(shuffle(other)).slice(0, 6);
    items.push({ k: 'Silhouettes', e: '🗺️', i: p.s1, iq: 1, q: 'Quel pays a cette forme ?', r: p.nom, w, f: p.flag + ' ' + p.nom + ' (' + p.cont + ').' });
    items.push({ k: 'Sur le globe', e: '🌍', i: p.s2, iq: 1, q: 'Quel est ce pays en rouge ?', r: p.nom, w: shuffle(same).slice(0, 6).concat(shuffle(other)).slice(0, 6), f: p.flag + ' ' + p.nom + ' (' + p.cont + ').' });
  }
  credits('pays', files, { a: 'Natural Earth (via world-atlas), carte générée pour l’appli', l: 'Domaine public', u: 'https://www.naturalearthdata.com/' });
  fs.writeFileSync(path.join(OUT, 'data', 'pays.js'), `/* Pays en image : silhouettes et localisation sur le globe (images générées depuis Natural Earth). */
window.QUIZ = { title: 'Pays en image', emoji: '🗺️', color: '#2B3A55', color2: '#F5B700',
  sub: 'Reconnais ${items.length / 2} pays à leur forme ou sur le globe.',
  modes: [ { id: 'Silhouettes', label: 'Silhouettes', emoji: '🗺️', desc: 'Le pays à sa forme' }, { id: 'Sur le globe', label: 'Sur le globe', emoji: '🌍', desc: 'Le pays en rouge' } ],
  items: ${js(items)} };\n`);
  console.log('pays', items.length);
}

/* ============ 2. Départements ============ */
async function departements() {
  const dir = path.join(OUT, 'img', 'departements'); fs.mkdirSync(dir, { recursive: true });
  let svg = require('@socialgouv/react-departements/cjs/Carte.js');
  svg = svg.replace(/<text[\s\S]*?<\/text>/g, '');
  const deps = require('@etalab/decoupage-administratif/data/departements.json').filter(d => /^(\d\d|2A|2B|97[1-6])$/.test(d.code));
  const regs = Object.fromEntries(require('@etalab/decoupage-administratif/data/regions.json').map(r => [r.code, r.nom]));
  const communes = require('@etalab/decoupage-administratif/data/communes.json');
  const cnom = Object.fromEntries(communes.filter(c => c.type === 'commune-actuelle').map(c => [c.code, c.nom]));
  const items = [], files = [];
  for (const d of deps) {
    const id = 'dpt-' + d.code;
    if (!svg.includes('id="' + id + '"')) { console.log('pas sur la carte', d.code); continue; }
    // Style : tout en gris clair, le département en rouge
    let s = svg.replace(/<svg[^>]*>/, m => m.replace(/width="[^"]*"/, `width="${W}"`).replace(/height="[^"]*"/, `height="${Math.round(W * 544 / 578)}"`))
      .replace('</svg>', '')
      + `<style>path,polygon{fill:#DAD4C6;stroke:#FFFFFF;stroke-width:.6}polyline{fill:none;stroke:#9A927F}#${CSS(id)},#${CSS(id)} *{fill:#D6332B!important}</style></svg>`;
    s = s.replace(/fill="#[0-9A-Fa-f]{3,6}"/g, '').replace('<svg ', '<svg style="background:#F4F1EA" ');
    const f = 'dep-' + d.code.toLowerCase(); files.push(f);
    await sharp(Buffer.from(s)).flatten({ background: '#F4F1EA' }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dir, f + '.jpg'));
    d.img = f; d.cl = cnom[d.chefLieu]; d.reg = regs[d.region];
  }
  const ok = deps.filter(d => d.img);
  const pick = (d, key) => { const same = shuffle(ok.filter(x => x !== d && x.region === d.region && x[key] !== d[key]).map(x => x[key]));
    const rest = shuffle(ok.filter(x => x !== d && x.region !== d.region).map(x => x[key])); return [...new Set(same.concat(rest))].slice(0, 6); };
  for (const d of ok) {
    const fact = `${d.nom} (${d.code}) : chef-lieu ${d.cl}, région ${d.reg}.`;
    items.push({ k: 'Nom', e: '📍', i: d.img, iq: 1, q: 'Quel est ce département ?', r: d.nom, w: pick(d, 'nom'), f: fact });
    items.push({ k: 'Numéro', e: '🔢', i: d.img, iq: 1, q: 'Quel est le numéro de ce département ?', r: d.code, w: pick(d, 'code'), f: fact });
    if (d.cl !== d.nom) items.push({ k: 'Chef-lieu', e: '🏛️', i: d.img, b: d.nom + ' (' + d.code + ')', bt: true, q: 'Quel est le chef-lieu de ce département ?', r: d.cl, w: pick(d, 'cl').filter(x => x !== d.cl), f: fact });
  }
  credits('departements', files, { a: 'Carte SocialGouv (react-departements), recolorée pour l’appli', l: 'Apache 2.0', u: 'https://github.com/SocialGouv/react-departements' });
  fs.writeFileSync(path.join(OUT, 'data', 'departements.js'), `/* Départements français sur la carte (carte SocialGouv, données Etalab). */
window.QUIZ = { title: 'Départements', emoji: '📍', color: '#1D4ED8', color2: '#F59E0B',
  sub: 'Les ${ok.length} départements : leur place sur la carte, leur numéro, leur chef-lieu.',
  modes: [ { id: 'Nom', label: 'Sur la carte', emoji: '📍', desc: 'Trouve le département en rouge' }, { id: 'Numéro', label: 'Le numéro', emoji: '🔢', desc: 'Son numéro d’après la carte' }, { id: 'Chef-lieu', label: 'Le chef-lieu', emoji: '🏛️', desc: 'La préfecture du département' } ],
  items: ${js(items)} };\n`);
  console.log('departements', items.length);
}
function CSS(id) { return id.replace(/^(\d)/, '\\3$1 '); }

/* ============ 3. Constellations ============ */
const CONST = {
 And:'Andromède, la princesse enchaînée : elle abrite la galaxie d\'Andromède, visible à l\'œil nu.',
 Aql:'L\'Aigle : son étoile Altaïr forme le Triangle d\'été avec Véga et Deneb.',
 Ari:'Le Bélier, signe du zodiaque, d\'où vient la Toison d\'or de Jason.',
 Aur:'Le Cocher : sa brillante étoile jaune Capella est bien visible l\'hiver.',
 Boo:'Le Bouvier : on trouve son étoile Arcturus en prolongeant le manche de la Grande Casserole.',
 CMa:'Le Grand Chien : il contient Sirius, l\'étoile la plus brillante du ciel nocturne.',
 Car:'La Carène, un morceau de l\'ancien navire Argo ; elle contient Canopus, deuxième étoile la plus brillante.',
 Cas:'Cassiopée, la reine : son « W » se repère toute l\'année dans le ciel du nord.',
 Cen:'Le Centaure, ciel austral : il abrite Alpha du Centaure, le système stellaire le plus proche du Soleil.',
 Cet:'La Baleine, monstre marin du mythe de Persée et Andromède.',
 Cyg:'Le Cygne, aussi appelé la Croix du Nord ; Deneb marque sa queue.',
 Eri:'L\'Éridan, un fleuve céleste très long qui serpente vers le ciel austral.',
 Gem:'Les Gémeaux, Castor et Pollux, deux étoiles brillantes côte à côte.',
 Leo:'Le Lion : son étoile Régulus est le cœur du lion ; sa tête forme une faucille.',
 Ori:'Orion, le chasseur : ses trois étoiles alignées forment le Baudrier, entre Bételgeuse et Rigel.',
 Peg:'Pégase, le cheval ailé : son grand carré domine le ciel d\'automne.',
 Per:'Persée, le héros qui a tué Méduse ; on y trouve l\'étoile variable Algol.',
 Sgr:'Le Sagittaire, l\'archer : il pointe vers le centre de notre galaxie et dessine une théière.',
 Sco:'Le Scorpion, avec Antarès, son cœur rouge, et une longue queue recourbée.',
 Tau:'Le Taureau : œil rouge Aldébaran et amas des Pléiades.',
 UMa:'La Grande Ourse : ses sept étoiles forment la Grande Casserole, qui mène à l\'étoile Polaire.',
 Vir:'La Vierge, plus grande constellation du zodiaque ; son étoile principale est l\'Épi (Spica).',
 Aqr:'Le Verseau, porteur d\'eau, signe du zodiaque.',
 Cam:'La Girafe, constellation discrète proche du pôle Nord céleste.',
 Cnc:'Le Cancer, le crabe : faible, mais il abrite l\'amas de la Crèche.',
 CVn:'Les Chiens de chasse du Bouvier, sous le manche de la Grande Casserole.',
 CMi:'Le Petit Chien : son étoile Procyon forme le Triangle d\'hiver avec Sirius et Bételgeuse.',
 Cap:'Le Capricorne, la chèvre à queue de poisson, signe du zodiaque.',
 Cep:'Céphée, le roi, mari de Cassiopée ; sa forme rappelle une maison.',
 CrB:'La Couronne boréale, un joli demi-cercle d\'étoiles.',
 Cru:'La Croix du Sud, la plus petite constellation, sur les drapeaux de l\'Australie et de la Nouvelle-Zélande.',
 Dra:'Le Dragon, qui s\'enroule entre les deux Ourses.',
 Her:'Hercule : on y trouve le grand amas globulaire M13.',
 Hya:'L\'Hydre femelle, la plus grande des 88 constellations.',
 Lib:'La Balance, signe du zodiaque, ancienne partie des pinces du Scorpion.',
 Lyr:'La Lyre d\'Orphée, avec Véga, l\'une des étoiles les plus brillantes.',
 Mon:'La Licorne, discrète, au milieu du Triangle d\'hiver.',
 Oph:'Ophiuchus, le serpentaire, traversé par le Soleil mais absent des signes du zodiaque.',
 Pav:'Le Paon, constellation du ciel austral.',
 Phe:'Le Phénix, oiseau qui renaît de ses cendres, dans le ciel austral.',
 Psc:'Les Poissons, deux poissons reliés par une corde ; signe du zodiaque.',
 PsA:'Le Poisson austral, avec la brillante étoile Fomalhaut.',
 Pup:'La Poupe, l\'arrière de l\'ancien navire Argo.',
 TrA:'Le Triangle austral, petit triangle bien net du ciel du sud.',
 UMi:'La Petite Ourse : le bout de sa queue est l\'étoile Polaire, qui indique le nord.',
 Vel:'Les Voiles, la voilure de l\'ancien navire Argo.',
 Del:'Le Dauphin, petite constellation en forme de losange près de l\'Aigle.',
 Sge:'La Flèche, petite constellation fine entre l\'Aigle et le Cygne.',
 Crv:'Le Corbeau, petit quadrilatère près de la Vierge.',
 Col:'La Colombe, sous le Lièvre, près d\'Orion.',
 Lep:'Le Lièvre, poursuivi par Orion et ses chiens, juste sous le chasseur.',
 Tri:'Le Triangle, petit et bien nommé, près d\'Andromède.',
 Com:'La Chevelure de Bérénice, nommée d\'après une reine d\'Égypte.',
 Lac:'Le Lézard, petite constellation en zigzag entre Cygne et Andromède.',
 CrA:'La Couronne australe, petit arc d\'étoiles sous le Sagittaire.',
 Lup:'Le Loup, près du Centaure dans le ciel austral.'
};
async function constellations() {
  const dir = path.join(OUT, 'img', 'constellations'); fs.mkdirSync(dir, { recursive: true });
  const D = 'd3-celestial/data/';
  const names = Object.fromEntries(require(D + 'constellations.json').features.map(f => [f.id, f.properties.fr.replace(/\u2005/g, ' ')]));
  const lines = require(D + 'constellations.lines.json').features;
  const stars = require(D + 'stars.6.json').features;
  const items = [], files = [];
  const ids = Object.keys(CONST);
  for (const id of ids) {
    const L = lines.find(f => f.id === id); if (!L) { console.log('sans lignes', id); continue; }
    const c = d3.geoCentroid(L);
    const pr = d3.geoStereographic().reflectX(true).rotate([-c[0], -c[1]]).fitExtent([[70, 55], [W - 70, H - 55]], L);
    const pa = d3.geoPath(pr);
    const R = d3.max ? 0 : 0;
    let dots = '';
    for (const s of stars) {
      if (d3.geoDistance(c, s.geometry.coordinates) > 1.2) continue;
      const p = pr(s.geometry.coordinates); if (!p || p[0] < -5 || p[1] < -5 || p[0] > W + 5 || p[1] > H + 5) continue;
      const m = s.properties.mag; const r = Math.max(0.9, 5.6 - 0.95 * m);
      dots += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r.toFixed(2)}" fill="#FFFFFF" opacity="${Math.min(1, 1.25 - m / 7).toFixed(2)}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1B2A4A"/><stop offset="1" stop-color="#070B18"/></radialGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/><path d="${pa(L)}" fill="none" stroke="#7FB2FF" stroke-width="1.6" stroke-opacity=".7" stroke-linecap="round"/>${dots}</svg>`;
    const f = 'const-' + id.toLowerCase(); files.push(f); await jpg(svg, path.join(dir, f + '.jpg'));
  }
  const nm = id => names[id];
  for (const id of ids.filter(i => files.includes('const-' + i.toLowerCase()))) {
    const art = n => n;
    items.push({ k: Object.keys(CONST).indexOf(id) < 22 ? 'Les grandes' : 'Pour aller plus loin', e: '✨', i: 'const-' + id.toLowerCase(), iq: 1,
      q: 'Quelle est cette constellation ?', r: nm(id), w: shuffle(ids.filter(x => x !== id).map(nm)).slice(0, 6), f: CONST[id] });
  }
  credits('constellations', files, { a: 'Données d3-celestial (Olaf Frohn), carte générée pour l’appli', l: 'BSD-3-Clause', u: 'https://github.com/ofrohn/d3-celestial' });
  fs.writeFileSync(path.join(OUT, 'data', 'constellations.js'), `/* Constellations : reconnaître la figure dans le ciel (images générées depuis d3-celestial). */
window.QUIZ = { title: 'Constellations', emoji: '✨', color: '#1B2A4A', color2: '#7FB2FF',
  sub: '${items.length} constellations à reconnaître, comme dans un vrai ciel étoilé.',
  modes: [ { id: 'Les grandes', label: 'Les incontournables', emoji: '🌟', desc: 'Orion, Grande Ourse, Cassiopée…' }, { id: 'Pour aller plus loin', label: 'Pour aller plus loin', emoji: '🔭', desc: 'Plus discrètes, et le ciel austral' } ],
  items: ${js(items)} };\n`);
  console.log('constellations', items.length);
}

const only = process.argv[3]; if (!only || only === "pays") await pays(); if (!only || only === "departements") await departements(); if (!only || only === "constellations") await constellations();

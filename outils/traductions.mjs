// Vérifie les traductions du site : node outils/traductions.mjs
// Affiche, pour chaque langue, les articles et événements qui ne sont pas encore traduits,
// et contrôle que chaque fichier i18n/*.js reste du JavaScript valide.
import fs from 'node:fs';
import vm from 'node:vm';
const lire = f => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx); return ctx.window; };
const C = lire('contenu.js').CONTENU;
let manque = 0;
for (const L of ['en', 'de', 'es', 'zh']) {
  const I = lire(`i18n/${L}.js`).I18N;
  const arts = C.articles.filter(a => !I.articles[a.slug]).map(a => a.slug);
  const evs = (C.evenements || []).filter(e => !I.evenements[e.titre]).map(e => e.titre);
  manque += arts.length + evs.length;
  console.log(`${L} : ${arts.length ? 'articles à traduire → ' + arts.join(', ') : 'tous les articles sont traduits'}${evs.length ? ' ; événements à traduire → ' + evs.join(', ') : ''}`);
}
console.log(manque ? 'TRADUCTIONS_INCOMPLETES' : 'TRADUCTIONS_OK');

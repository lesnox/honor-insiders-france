// Assemble les articles des rédacteurs (contributions/articles/*.json, écrits avec Pages CMS)
// en un seul fichier contributions.js lu par le site. Seuls les articles marqués « publie » y figurent.
// Usage : node outils/contributions.mjs [fichiers modifiés…]
// Pour chaque fichier modifié et non publié, affiche une ligne « RELIRE|titre|auteur|fichier ».
import fs from 'node:fs';
import path from 'node:path';
const DIR = 'contributions/articles';
const TYPES = ['news', 'test', 'guide', 'comparatif'];
const GAMMES = ['Magic', 'Série chiffrée', 'Power', 'Magic V', 'Montres et audio', 'PC et tablettes', 'HONOR Choice', 'Général'];
const str = v => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim();
const url = u => { u = str(u); return /^https?:\/\//i.test(u) ? u : ''; };
const media = u => { u = str(u); if (!u) return ''; if (/^https?:\/\//i.test(u)) return u; return u.replace(/^\/+/, ''); };
const yt = u => { u = str(u); const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || u.match(/^([\w-]{11})$/); return m ? m[1] : ''; };
const date = d => { const m = str(d).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[0] : new Date().toISOString().slice(0, 10); };
// nettoyage grossier côté serveur (le site nettoie aussi à l'affichage)
const clean = h => str(h).replace(/<\s*(script|style|iframe|object|embed|form)[\s\S]*?<\s*\/\s*\1\s*>/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, '');
const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort() : [];
const out = []; const all = {};
for (const f of files) {
  let j; try { j = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { console.error('JSON invalide :', f, e.message); continue; }
  all[path.join(DIR, f)] = j;
  if (j.publie !== true) continue;
  const slug = 'redac-' + f.replace(/\.json$/, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const a = {
    slug, contrib: true, auteur: str(j.auteur) || 'Rédacteur invité', type: TYPES.includes(j.type) ? j.type : 'news',
    gamme: GAMMES.includes(j.gamme) ? j.gamme : 'Général', titre: str(j.titre), chapo: str(j.chapo), date: date(j.date), html: clean(j.corps)
  };
  if (media(j.couverture)) a.couverture = media(j.couverture);
  const ph = (Array.isArray(j.photos) ? j.photos : []).filter(p => p && media(p.src)).map(p => ({ src: media(p.src), legende: str(p.legende) }));
  if (ph.length) { a.images = (a.couverture ? [{ src: a.couverture, legende: '' }] : []).concat(ph); if (ph.length > 1) a.galerie = 'diaporama'; }
  const vids = (Array.isArray(j.videos) ? j.videos : []).map(v => ({ youtube: yt(v && v.youtube), src: media(v && v.fichier), legende: str(v && v.legende) })).filter(v => v.youtube || v.src);
  if (vids.length) a.videos = vids;
  if (a.type === 'test') {
    const n = Number(j.note); if (n >= 0 && n <= 10 && str(j.note) !== '') a.notes = [{ critere: 'Note globale', note: Math.round(n * 10) / 10 }];
    if (Array.isArray(j.plus)) a.plus = j.plus.map(str).filter(Boolean);
    if (Array.isArray(j.moins)) a.moins = j.moins.map(str).filter(Boolean);
    if (str(j.verdict)) a.verdict = str(j.verdict);
  }
  if (url(j.source_url)) a.source = { nom: str(j.source_nom) || 'Source', url: url(j.source_url) };
  if (!a.titre || !a.html) { console.error('Article incomplet ignoré :', f); continue; }
  out.push(a);
}
out.sort((x, y) => y.date.localeCompare(x.date));
const js = '/* Fichier généré automatiquement par outils/contributions.mjs : ne pas modifier à la main.\n   Articles des rédacteurs publiés depuis l\'espace de rédaction (Pages CMS). */\nwindow.CONTRIBUTIONS = ' + JSON.stringify(out, null, 1) + ';\n';
fs.writeFileSync('contributions.js', js);
for (const f of process.argv.slice(2)) { const j = all[f]; if (j && j.publie !== true) console.log(['RELIRE', str(j.titre).replace(/\|/g, '/'), str(j.auteur).replace(/\|/g, '/'), f].join('|')); }
console.error(`${out.length} article(s) publié(s) sur ${files.length}`);

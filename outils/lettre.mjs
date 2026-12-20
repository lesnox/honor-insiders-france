// Générateur de la lettre d'information « La quinzaine HONOR »
// Usage : node outils/lettre.mjs [--depuis AAAA-MM-JJ] [--intro "Texte d'introduction"] [--force]
// Lit contenu.js, sélectionne les articles publiés depuis la dernière lettre (14 jours par défaut),
// écrit lettres/AAAA-MM-JJ.html (prête à coller dans Brevo), met à jour lettres.js et lettres.xml.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const RACINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://lesnox.github.io/honor-insiders-france/';
const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };

const charge = (fichier, cle) => {
  const ctx = { window: {} };
  const f = path.join(RACINE, fichier);
  if (fs.existsSync(f)) vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx);
  return ctx.window[cle];
};
const C = charge('contenu.js', 'CONTENU');
const lettres = charge('lettres.js', 'LETTRES') || [];

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = s => { const [y, m, j] = s.split('-').map(Number); return new Date(y, m - 1, j); };
const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const fdate = s => { const d = parse(s); return `${d.getDate()} ${mois[d.getMonth()]} ${d.getFullYear()}`; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const auj = new Date(); const aujIso = iso(auj);
const derniere = lettres.length ? lettres[0].date : null;
if (derniere && !args.includes('--force')) {
  const ecart = (parse(aujIso) - parse(derniere)) / 864e5;
  if (ecart < 13) { console.log(`PAS_DE_LETTRE : la dernière date du ${derniere} (${ecart} jours).`); process.exit(0); }
}
const depuis = opt('--depuis') || derniere || iso(new Date(auj.getTime() - 14 * 864e5));
const nouveaux = C.articles.filter(a => a.date > depuis || (!derniere && a.date >= depuis)).sort((a, b) => b.date.localeCompare(a.date));
if (!nouveaux.length) { console.log('PAS_DE_LETTRE : aucun nouvel article depuis le ' + depuis); process.exit(0); }

const numero = (lettres[0]?.numero || 0) + 1;
const groupes = [
  ['Les temps forts', a => a.une],
  ['Les tests', a => !a.une && (a.type === 'test' || a.type === 'comparatif')],
  ['Les news', a => !a.une && a.type === 'news'],
  ['Les rumeurs', a => !a.une && a.type === 'rumeur'],
  ['Les guides', a => !a.une && a.type === 'guide']
];
const aVenir = (C.evenements || []).filter(e => e.date >= aujIso).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
const intro = opt('--intro') || `Voici les nouveautés publiées sur HONOR Insiders France depuis le ${fdate(depuis)}. Bonne lecture !`;
const titre = `La quinzaine HONOR n°${numero}`;

const img = a => { const i = (a.images || []).find(x => x.src && /\.jpe?g$|\.png$/i.test(x.src.split('?')[0])); return i ? (i.src.startsWith('http') ? i.src : SITE + i.src) : ''; };
const lien = a => `${SITE}#article-${a.slug}`;
const bloc = a => `
<tr><td style="padding:0 0 22px">
  ${img(a) ? `<a href="${lien(a)}"><img src="${esc(img(a))}" width="560" alt="" style="width:100%;max-width:560px;height:auto;border-radius:12px;display:block;margin:0 0 12px"></a>` : ''}
  <div style="font:600 12px Arial,sans-serif;color:#2449f0;text-transform:none;margin:0 0 4px">${esc({ news: 'News', rumeur: 'Rumeur' + (a.fiabilite ? ` · fiabilité ${a.fiabilite}/5` : ''), test: 'Test', comparatif: 'Comparatif', guide: 'Guide' }[a.type] || '')} · ${fdate(a.date)}</div>
  <a href="${lien(a)}" style="font:700 20px/1.25 Arial,sans-serif;color:#0c0f14;text-decoration:none">${esc(a.titre)}</a>
  <p style="font:15px/1.55 Arial,sans-serif;color:#3a4252;margin:8px 0 6px">${esc(a.chapo)}</p>
  <a href="${lien(a)}" style="font:600 14px Arial,sans-serif;color:#2449f0">Lire la suite →</a>
</td></tr>`;

const sections = groupes.map(([t, f]) => { const l = nouveaux.filter(f); return l.length ? `
<tr><td style="padding:10px 0 14px;font:700 13px Arial,sans-serif;color:#566070;letter-spacing:.02em;border-top:1px solid #e1e5eb">${t}</td></tr>${l.map(bloc).join('')}` : ''; }).join('');
const agenda = aVenir.length ? `
<tr><td style="padding:10px 0 14px;font:700 13px Arial,sans-serif;color:#566070;border-top:1px solid #e1e5eb">À venir</td></tr>
${aVenir.map(e => `<tr><td style="padding:0 0 10px;font:15px/1.5 Arial,sans-serif;color:#0c0f14"><b>${fdate(e.date)}</b> · ${esc(e.titre)} <span style="color:#566070">(${esc(e.lieu)})</span></td></tr>`).join('')}` : '';

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titre)}</title></head>
<body style="margin:0;background:#f2f4f7">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f4f7"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px">
<tr><td style="background:#0c0f14;border-radius:16px 16px 0 0;padding:22px 20px">
  <img src="${SITE}images/logo-blanc.png" width="200" alt="HONOR Insiders France" style="display:block;width:200px;height:auto">
</td></tr>
<tr><td style="padding:26px 20px 6px">
  <div style="font:700 26px/1.2 Arial,sans-serif;color:#0c0f14">${esc(titre)}</div>
  <div style="font:14px Arial,sans-serif;color:#566070;margin:6px 0 14px">${fdate(aujIso)}</div>
  <p style="font:16px/1.55 Arial,sans-serif;color:#0c0f14;margin:0 0 18px">${esc(intro)}</p>
</td></tr>
<tr><td style="padding:0 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${sections}${agenda}</table></td></tr>
<tr><td style="padding:10px 20px 26px"><a href="${SITE}" style="display:inline-block;background:#2449f0;color:#ffffff;font:700 15px Arial,sans-serif;text-decoration:none;padding:12px 20px;border-radius:10px">Visiter le site</a></td></tr>
<tr><td style="background:#0c0f14;border-radius:0 0 16px 16px;padding:18px 20px;font:12px/1.5 Arial,sans-serif;color:#9aa4b2">
  HONOR Insiders France · site de fans indépendant, non affilié à HONOR.<br>
  Tu reçois cette lettre car tu t'es inscrit sur le site. <a href="{{ unsubscribe }}" style="color:#9aa4b2">Se désabonner</a>
</td></tr>
</table></td></tr></table></body></html>`;

fs.mkdirSync(path.join(RACINE, 'lettres'), { recursive: true });
fs.writeFileSync(path.join(RACINE, 'lettres', `${aujIso}.html`), html);
const entree = { numero, date: aujIso, titre, intro, articles: nouveaux.map(a => a.slug), fichier: `lettres/${aujIso}.html` };
const liste = [entree, ...lettres.filter(l => l.date !== aujIso)];
fs.writeFileSync(path.join(RACINE, 'lettres.js'), `/* Archive des lettres d'information, générée par outils/lettre.mjs : ne pas modifier à la main. */\nwindow.LETTRES = ${JSON.stringify(liste, null, 2)};\n`);
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>La quinzaine HONOR</title><link>${SITE}#lettres</link><description>La lettre de HONOR Insiders France, toutes les deux semaines.</description><language>fr</language>
${liste.map(l => `<item><title>${esc(l.titre)}</title><link>${SITE}${l.fichier}</link><guid>${SITE}${l.fichier}</guid><pubDate>${parse(l.date).toUTCString()}</pubDate><description>${esc(l.intro)}</description></item>`).join('\n')}
</channel></rss>`;
fs.writeFileSync(path.join(RACINE, 'lettres.xml'), rss);
console.log(`LETTRE_CREEE : ${titre} · ${nouveaux.length} article(s) · lettres/${aujIso}.html`);

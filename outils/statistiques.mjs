// Récupère les statistiques GoatCounter de la semaine écoulée et de la précédente.
// Usage : GOATCOUNTER_TOKEN=... node outils/statistiques.mjs <dossier> [AAAA-MM-JJ du lundi]
// Écrit <dossier>/<lundi>.json. Lancé chaque lundi par .github/workflows/statistiques.yml.
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.GOATCOUNTER_SITE || 'https://honor-insiders.goatcounter.com').replace(/\/$/, '');
const TOKEN = process.env.GOATCOUNTER_TOKEN;
const dossier = process.argv[2] || '.';
if (!TOKEN) { console.error('GOATCOUNTER_TOKEN manquant'); process.exit(1); }

const jour = d => d.toISOString().slice(0, 10);
const plus = (d, n) => new Date(d.getTime() + n * 864e5);
// Lundi de la semaine écoulée (par défaut : le lundi d'il y a 7 jours).
let debut;
if (process.argv[3]) debut = new Date(process.argv[3] + 'T00:00:00Z');
else {
  const auj = new Date(); auj.setUTCHours(0, 0, 0, 0);
  const depuisLundi = (auj.getUTCDay() + 6) % 7;
  debut = plus(auj, -depuisLundi - 7);
}
const fin = plus(debut, 7);
const debutPrec = plus(debut, -7);

const pause = ms => new Promise(r => setTimeout(r, ms));
async function api(chemin, params) {
  const url = `${SITE}/api/v0/${chemin}?` + new URLSearchParams(params);
  for (let essai = 0; essai < 4; essai++) {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' } });
    if (r.status === 429) { await pause(1500); continue; }
    const texte = await r.text();
    // GoatCounter répond 404 « not found » quand la période ne contient encore aucune visite.
    if (r.status === 404) { console.warn(`${chemin} : 404 (${texte.slice(0, 100)}) pour ${params.start} → ${params.end}, période considérée comme vide`); await pause(300); return { vide: true }; }
    if (!r.ok) throw new Error(`${chemin} : HTTP ${r.status} ${texte.slice(0, 300)}`);
    await pause(300);
    return JSON.parse(texte);
  }
  throw new Error(`${chemin} : trop de requêtes`);
}

async function periode(a, b) {
  // Horodatages RFC 3339 arrondis à l'heure, comme le demande l'API (fin = lundi suivant 00:00 UTC).
  const p = { start: a.toISOString().slice(0, 13) + ':00:00Z', end: b.toISOString().slice(0, 13) + ':00:00Z' };
  const out = { debut: jour(a), fin: jour(plus(b, -1)) };
  out.total = await api('stats/total', p);
  out.pages = await api('stats/hits', { ...p, limit: 50 });
  for (const k of ['toprefs', 'locations', 'languages', 'browsers', 'systems', 'sizes', 'campaigns']) {
    try { out[k] = await api(`stats/${k}`, { ...p, limit: 20 }); }
    catch (e) { out[k] = { erreur: String(e.message || e) }; }
  }
  return out;
}

const res = {
  site: SITE,
  recupere_le: new Date().toISOString(),
  semaine: await periode(debut, fin),
  semaine_precedente: await periode(debutPrec, debut),
};
fs.mkdirSync(dossier, { recursive: true });
const f = path.join(dossier, `${jour(debut)}.json`);
fs.writeFileSync(f, JSON.stringify(res, null, 1));
console.log(`Écrit ${f} : ${res.semaine.total?.total ?? '?'} pages vues du ${res.semaine.debut} au ${res.semaine.fin}`);

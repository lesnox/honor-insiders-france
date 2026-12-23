// Essais du service, sur une vraie base locale ; seul Turnstile est simulé. Lancer : npm i --no-save miniflare@4 && npm test
import { Miniflare, Response } from 'miniflare';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = f => new URL('../src/' + f, import.meta.url);
const S = 'https://honor-insiders.com', H = 'https://commentaires.honor-insiders.com';
export const demarrer = (b = {}) => new Miniflare({
  modules: ['worker.js', 'moderation.js'].map(f => ({ type: 'ESModule', path: '/' + f, contents: fs.readFileSync(src(f), 'utf8') })), modulesRoot: '/',
  compatibilityDate: '2026-01-01', durableObjects: { SERVICE: { className: 'Commentaires', useSQLite: true } },
  bindings: { MOT_DE_PASSE: 'phrase-de-passe-essai', TURNSTILE_SECRET: 's', TURNSTILE_SITEKEY: 'cle-essai', ...b },
  outboundService: async r => { const d = await r.json(); return Response.json({ success: d.response !== 'mauvais', hostname: d.response === 'ailleurs' ? 'pirate.example' : 'honor-insiders.com', action: 'commentaire' }); },
});
if (process.argv[1] && import.meta.url.endsWith('/' + process.argv[1].split('/').pop())) {
  const mf = demarrer();
  let ip = '1.1.1.1', cookie = '';
  const env = async (u, d, h = {}) => { const r = await mf.dispatchFetch(H + u, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: S, 'CF-Connecting-IP': ip, ...h }, body: JSON.stringify(d) }); return [r.status, await r.json(), r]; };
  const com = (o = {}, h) => env('/api/commentaires', { article: 'magic-v7', pseudo: 'Léa', texte: 'Super article ' + Math.random(), jeton: 'ok', langue: 'fr', ...o }, h);
  const lire = async () => (await mf.dispatchFetch(H + '/api/commentaires?article=magic-v7', { headers: { Origin: S } })).json();
  const mod = (u, d) => env('/moderation/' + u, d, { Origin: H, Cookie: cookie });
  const liste = async e => (await mf.dispatchFetch(H + '/moderation/liste?etat=' + e, { headers: { Cookie: cookie } })).json();

  assert.equal((await com({ texte: '<b>Bravo</b> 😀 荣耀 "V2.0"' }))[0], 201);
  assert.equal((await lire()).commentaires.length, 0, 'invisible avant validation');
  for (const [o, e] of [[{ pseudo: 'L' }, 'pseudo'], [{ pseudo: 'Lesnox' }, 'reserve'], [{ pseudo: 'Le\u200bsnox' }, 'reserve'], [{ texte: ' ' }, 'texte'], [{ texte: 'a'.repeat(1001) }, 'texte'], [{ texte: 'va sur casino.com' }, 'lien'], [{ texte: 'http://1.2.3.4' }, 'lien'], [{ jeton: 'mauvais' }, 'robot'], [{ jeton: 'ailleurs' }, 'robot'], [{ article: "x' OR 1=1" }, 'article'], [{ texte: '<b>Bravo</b> 😀 荣耀 "V2.0"' }, 'doublon']]) assert.equal((await com(o))[1].erreur, e, JSON.stringify(o).slice(0, 80));
  assert.equal((await com({}, { Origin: 'https://pirate.example' }))[0], 403);
  await com({ site: 'x' });                                  // piège : accepté en apparence, rien d'enregistré
  await com(); await com(); assert.equal((await com())[0], 429, 'limite de débit');
  assert.equal((await mf.dispatchFetch(H + '/moderation/liste?etat=attente')).status, 401);
  assert.equal((await mod('action', { id: 1, action: 'publier' }))[0], 401);
  for (let i = 0; i < 5; i++) assert.equal((await mod('connexion', { motdepasse: 'non' }))[0], 401);
  assert.equal((await mod('connexion', { motdepasse: 'phrase-de-passe-essai' }))[0], 429, 'blocage après 5 essais');
  ip = '2.2.2.2';
  const c = (await mod('connexion', { motdepasse: 'phrase-de-passe-essai' }))[2].headers.get('Set-Cookie');
  assert.match(c, /HttpOnly; Secure; SameSite=Strict/); cookie = c.split(';')[0];
  assert.equal((await env('/moderation/action', { id: 1, action: 'publier' }, { Cookie: cookie }))[0], 403, 'autre origine refusée');
  let l = await liste('attente'); assert.equal(l.nombres.attente, 3);
  await mod('action', { id: 1, action: 'repondre', reponse: 'Merci !' });
  let p = (await lire()).commentaires; assert.equal(p.length, 1); assert.equal(p[0].texte, '<b>Bravo</b> 😀 荣耀 "V2.0"'); assert.equal(p[0].reponse, 'Merci !');
  await env('/api/signaler', { id: 1 }); await env('/api/signaler', { id: 1 });
  l = await liste('signale'); assert.equal(l.commentaires[0].signalements, 1, 'un signalement par visiteur');
  assert.equal((await mod('action', { id: 1, action: 'supprimer' }))[1].ok, false, 'pas de suppression directe');
  await mod('action', { id: 1, action: 'retirer' }); assert.equal((await lire()).commentaires.length, 0);
  assert.equal((await mod('action', { id: 1, action: 'supprimer' }))[1].ok, true); assert.equal((await liste('corbeille')).commentaires.length, 0);
  const fausse = cookie; cookie = cookie.replace(/.$/, x => x === '0' ? '1' : '0'); assert.equal((await mod('action', { id: 2, action: 'publier' }))[0], 401); cookie = fausse;
  const page = await mf.dispatchFetch(H + '/moderation'); assert.equal(page.status, 200); assert.match(page.headers.get('Content-Security-Policy'), /nonce-/);
  await mf.dispose();
  const m2 = demarrer({ MOT_DE_PASSE: 'court' }); assert.equal((await (await m2.dispatchFetch(H + '/api/commentaires?article=ab')).json()).ouvert, false); assert.equal((await m2.dispatchFetch(H + '/moderation/liste?etat=attente')).status, 503); await m2.dispose();
  console.log('ESSAIS_OK');
}

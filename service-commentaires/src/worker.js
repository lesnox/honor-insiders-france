// Commentaires de HONOR Insiders France.
// Rien n'est publié sans validation : tout commentaire arrive « en attente ».
import { DurableObject } from 'cloudflare:workers';
import { pageModeration } from './moderation.js';

const ORIGINES = ['https://honor-insiders.com', 'https://www.honor-insiders.com'];
const MIN = 60e3, HEURE = 60 * MIN, JOUR = 24 * HEURE;
const SESSION = 14 * JOUR, CORBEILLE = 30 * JOUR, ATTENTE_MAX = 500;
const PSEUDOS_RESERVES = /lesnox|julien\s*boisseau|honor\s*insiders|^(admin|administrateur|mod[eé]rateur|moderator|honor)$/i;
const LIEN = /https?:|www\.|\b[a-z0-9-]+\.(com|net|org|fr|ru|cn|info|biz|xyz|top|shop|store|club|vip|io|de|es|eu|me|co|site|online|link|live|app|ly|gg)\b/i;

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const hmac = async (cle, txt) => {
  const k = await crypto.subtle.importKey('raw', enc.encode(cle), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(txt)));
};
const pareil = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

let sel = null;
async function preparer(db) {
  if (sel) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS commentaires (id INTEGER PRIMARY KEY AUTOINCREMENT, article TEXT NOT NULL, pseudo TEXT NOT NULL, texte TEXT NOT NULL, langue TEXT NOT NULL, etat TEXT NOT NULL DEFAULT 'attente', signalements INTEGER NOT NULL DEFAULT 0, reponse TEXT, cree INTEGER NOT NULL, modifie INTEGER NOT NULL)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS i_article ON commentaires (article, etat, cree)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS i_etat ON commentaires (etat, cree)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS limites (cle TEXT NOT NULL, action TEXT NOT NULL, quand INTEGER NOT NULL)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS i_limites ON limites (cle, action, quand)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS reglages (nom TEXT PRIMARY KEY, valeur TEXT NOT NULL)`),
    db.prepare(`INSERT OR IGNORE INTO reglages (nom, valeur) VALUES ('sel', ?)`).bind(hex(crypto.getRandomValues(new Uint8Array(32)))),
  ]);
  sel = (await db.prepare(`SELECT valeur FROM reglages WHERE nom = 'sel'`).first()).valeur;
}

// L'adresse IP n'est jamais enregistrée : seule une empreinte illisible est gardée, 24 heures au plus.
async function empreinte(req) {
  let ip = req.headers.get('X-Visiteur') || 'inconnue';
  if (ip.includes(':')) { const [g, d = ''] = ip.split('::'); const a = g.split(':').filter(Boolean), b = d.split(':').filter(Boolean); if (ip.includes('::')) while (a.length + b.length < 8) a.push('0'); ip = [...a, ...b].slice(0, 4).join(':'); }
  return (await hmac(sel, ip)).slice(0, 32);
}
const compter = async (db, cle, action, duree) => (await db.prepare(`SELECT COUNT(*) n FROM limites WHERE cle = ? AND action = ? AND quand > ?`).bind(cle, action, Date.now() - duree).first()).n;
const noter = (db, cle, action) => db.batch([
  db.prepare(`DELETE FROM limites WHERE quand < ?`).bind(Date.now() - JOUR),
  db.prepare(`INSERT INTO limites (cle, action, quand) VALUES (?, ?, ?)`).bind(cle, action, Date.now()),
]);

const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...h } });
const lireJson = async req => {
  if (!(req.headers.get('Content-Type') || '').startsWith('application/json')) return null;
  const s = await req.text(); if (s.length > 12000) return null;
  try { const o = JSON.parse(s); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch { return null; }
};
// Retire les caractères invisibles et ceux qui inversent le sens d'écriture.
const propre = s => String(s ?? '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/\n{3,}/g, '\n\n').trim();
const longueur = s => [...s].length;

async function api(req, env, url) {
  const db = env.BASE, origine = req.headers.get('Origin') || '';
  const cors = ORIGINES.includes(origine) ? { 'Access-Control-Allow-Origin': origine, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } : { Vary: 'Origin' };
  const rep = (o, s = 200) => json(o, s, cors);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const pret = !!(env.TURNSTILE_SITEKEY && env.TURNSTILE_SECRET && (env.MOT_DE_PASSE || '').length >= 12);

  if (req.method === 'GET' && url.pathname === '/api/commentaires') {
    const article = url.searchParams.get('article') || '';
    if (!/^[a-z0-9-]{2,120}$/.test(article)) return rep({ erreur: 'article' }, 400);
    await db.prepare(`DELETE FROM limites WHERE quand < ?`).bind(Date.now() - JOUR).run();
    const { results } = await db.prepare(`SELECT id, pseudo, texte, reponse, cree FROM commentaires WHERE article = ? AND etat = 'publie' ORDER BY cree DESC LIMIT 200`).bind(article).all();
    return rep({ ouvert: pret, cle: pret ? env.TURNSTILE_SITEKEY : null, commentaires: results });
  }
  if (req.method !== 'POST') return rep({ erreur: 'introuvable' }, 404);
  if (!ORIGINES.includes(origine)) return rep({ erreur: 'origine' }, 403);
  const d = await lireJson(req); if (!d) return rep({ erreur: 'format' }, 400);
  const qui = await empreinte(req);

  if (url.pathname === '/api/signaler') {
    const id = Number(d.id); if (!Number.isSafeInteger(id) || id < 1) return rep({ erreur: 'format' }, 400);
    if (await compter(db, qui, 'signaler', JOUR) >= 10) return rep({ erreur: 'trop' }, 429);
    if (await compter(db, qui, 'signaler-' + id, JOUR)) return rep({ ok: true });
    await noter(db, qui, 'signaler'); await noter(db, qui, 'signaler-' + id);
    await db.prepare(`UPDATE commentaires SET signalements = signalements + 1 WHERE id = ? AND etat = 'publie'`).bind(id).run();
    return rep({ ok: true });
  }

  if (url.pathname === '/api/commentaires') {
    if (!pret) return rep({ erreur: 'ferme' }, 503);
    if (d.site) return rep({ ok: true });   // champ piège, invisible pour un humain
    const article = String(d.article || ''), pseudo = propre(d.pseudo).replace(/\s+/g, ' '), texte = propre(d.texte);
    const langue = ['fr', 'en', 'de', 'es', 'zh'].includes(d.langue) ? d.langue : 'fr';
    if (!/^[a-z0-9-]{2,120}$/.test(article)) return rep({ erreur: 'article' }, 400);
    if (longueur(pseudo) < 2 || longueur(pseudo) > 30) return rep({ erreur: 'pseudo' }, 400);
    if (PSEUDOS_RESERVES.test(pseudo)) return rep({ erreur: 'reserve' }, 400);
    if (longueur(texte) < 2 || longueur(texte) > 1000) return rep({ erreur: 'texte' }, 400);
    if (LIEN.test(texte) || LIEN.test(pseudo)) return rep({ erreur: 'lien' }, 400);
    if (await compter(db, qui, 'essai', HEURE) >= 30 || await compter(db, qui, 'commenter', 10 * MIN) >= 3 || await compter(db, qui, 'commenter', JOUR) >= 15) return rep({ erreur: 'trop' }, 429);
    await noter(db, qui, 'essai');
    let v = {};
    try {
      const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: String(d.jeton || '').slice(0, 2048), remoteip: req.headers.get('X-Visiteur') || undefined }) });
      v = await r.json();
    } catch { return rep({ erreur: 'robot' }, 502); }
    if (!v.success || !ORIGINES.includes('https://' + v.hostname) || v.action !== 'commentaire') return rep({ erreur: 'robot' }, 403);
    const doublon = await db.prepare(`SELECT 1 x FROM commentaires WHERE texte = ? AND article = ? AND cree > ?`).bind(texte, article, Date.now() - JOUR).first();
    if (doublon) return rep({ erreur: 'doublon' }, 409);
    if ((await db.prepare(`SELECT COUNT(*) n FROM commentaires WHERE etat = 'attente'`).first()).n >= ATTENTE_MAX) return rep({ erreur: 'ferme' }, 503);
    const t = Date.now();
    await db.prepare(`INSERT INTO commentaires (article, pseudo, texte, langue, cree, modifie) VALUES (?, ?, ?, ?, ?, ?)`).bind(article, pseudo, texte, langue, t, t).run();
    await noter(db, qui, 'commenter');
    return rep({ ok: true }, 201);
  }
  return rep({ erreur: 'introuvable' }, 404);
}

const cleSession = env => sel + '|' + env.MOT_DE_PASSE;
async function connecte(req, env) {
  const m = /(?:^|;\s*)__Secure-mod=(\d+)\.([0-9a-f]{64})/.exec(req.headers.get('Cookie') || '');
  return !!m && Number(m[1]) > Date.now() && pareil(m[2], await hmac(cleSession(env), 'session' + m[1]));
}
const biscuit = (v, age) => `__Secure-mod=${v}; Path=/moderation; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;

async function moderation(req, env, url) {
  const db = env.BASE;
  if (req.method === 'GET' && url.pathname === '/moderation') {
    const nonce = hex(crypto.getRandomValues(new Uint8Array(16)));
    return new Response(pageModeration(nonce), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` } });
  }
  if ((env.MOT_DE_PASSE || '').length < 12) return json({ erreur: 'reglage' }, 503);
  if (req.method === 'POST' && req.headers.get('Origin') !== url.origin) return json({ erreur: 'origine' }, 403);

  if (req.method === 'POST' && url.pathname === '/moderation/connexion') {
    const qui = await empreinte(req);
    if (await compter(db, qui, 'connexion', 15 * MIN) >= 5) return json({ erreur: 'trop' }, 429);
    const d = await lireJson(req) || {};
    if (!pareil(await hmac(sel, String(d.motdepasse || '')), await hmac(sel, env.MOT_DE_PASSE))) { await noter(db, qui, 'connexion'); return json({ erreur: 'motdepasse' }, 401); }
    const fin = Date.now() + SESSION;
    return json({ ok: true }, 200, { 'Set-Cookie': biscuit(fin + '.' + await hmac(cleSession(env), 'session' + fin), SESSION / 1000) });
  }
  if (!await connecte(req, env)) return json({ erreur: 'connexion' }, 401);
  if (req.method === 'POST' && url.pathname === '/moderation/deconnexion') return json({ ok: true }, 200, { 'Set-Cookie': biscuit('', 0) });

  if (req.method === 'GET' && url.pathname === '/moderation/liste') {
    await db.prepare(`DELETE FROM commentaires WHERE etat = 'corbeille' AND modifie < ?`).bind(Date.now() - CORBEILLE).run();
    const etat = url.searchParams.get('etat');
    const ou = { attente: `etat = 'attente'`, signale: `etat = 'publie' AND signalements > 0`, publie: `etat = 'publie'`, corbeille: `etat = 'corbeille'` }[etat];
    if (!ou) return json({ erreur: 'format' }, 400);
    const [l, n] = await db.batch([
      db.prepare(`SELECT id, article, pseudo, texte, langue, signalements, reponse, cree FROM commentaires WHERE ${ou} ORDER BY cree DESC LIMIT 200`),
      db.prepare(`SELECT SUM(etat = 'attente') attente, SUM(etat = 'publie' AND signalements > 0) signale, SUM(etat = 'publie') publie, SUM(etat = 'corbeille') corbeille FROM commentaires`),
    ]);
    return json({ commentaires: l.results, nombres: n.results[0] });
  }
  if (req.method === 'POST' && url.pathname === '/moderation/action') {
    const d = await lireJson(req) || {}, id = Number(d.id), t = Date.now();
    if (!Number.isSafeInteger(id) || id < 1) return json({ erreur: 'format' }, 400);
    const r = propre(d.reponse);
    const q = {
      publier: () => db.prepare(`UPDATE commentaires SET etat = 'publie', signalements = 0, modifie = ? WHERE id = ?`).bind(t, id),
      retirer: () => db.prepare(`UPDATE commentaires SET etat = 'corbeille', modifie = ? WHERE id = ?`).bind(t, id),
      supprimer: () => db.prepare(`DELETE FROM commentaires WHERE id = ? AND etat = 'corbeille'`).bind(id),
      repondre: () => db.prepare(`UPDATE commentaires SET reponse = ?, etat = 'publie', modifie = ? WHERE id = ?`).bind(r || null, t, id),
    }[d.action];
    if (!q || longueur(r) > 1500) return json({ erreur: 'format' }, 400);
    const res = await q().run();
    return json({ ok: res.meta.changes > 0 });
  }
  return json({ erreur: 'introuvable' }, 404);
}

async function traiter(req, env) {
  const url = new URL(req.url);
  try {
    await preparer(env.BASE);
    return await (url.pathname.startsWith('/api/') ? api : moderation)(req, env, url);
  } catch (e) { console.error(e && e.stack || e); return json({ erreur: 'serveur' }, 500); }
}

// Petite base SQLite intégrée (Durable Object) : créée automatiquement au déploiement, rien à configurer.
const base = stockage => {
  const prepare = (q, args = []) => {
    const lignes = () => stockage.sql.exec(q, ...args).toArray();
    return {
      lignes, bind: (...a) => prepare(q, a),
      all: async () => ({ results: lignes() }),
      first: async () => lignes()[0] ?? null,
      run: async () => { lignes(); return { meta: { changes: stockage.sql.exec('SELECT changes() n').one().n } }; },
    };
  };
  return { prepare, batch: async l => stockage.transactionSync(() => l.map(x => ({ results: x.lignes() }))) };
};
export class Commentaires extends DurableObject {
  fetch(req) { return traiter(req, { ...this.env, BASE: base(this.ctx.storage) }); }
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (pathname === '/') return Response.redirect('https://honor-insiders.com/', 302);
    if (!pathname.startsWith('/api/') && pathname !== '/moderation' && !pathname.startsWith('/moderation/')) return json({ erreur: 'introuvable' }, 404);
    const h = new Headers(req.headers); h.set('X-Visiteur', req.headers.get('CF-Connecting-IP') || '');
    return env.SERVICE.get(env.SERVICE.idFromName('principal')).fetch(new Request(req, { headers: h }));
  },
};

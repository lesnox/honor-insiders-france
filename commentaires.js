/* Espace commentaires sous les articles. Le service (validation, base, modération) est dans service-commentaires/.
   Il s'affiche seulement si CONTENU.commentaires.api est rempli dans contenu.js. */
window.monterCommentaires = function (boite, { api, slug, t, lang }) {
  const el = (n, c, x) => { const e = document.createElement(n); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const date = ms => new Date(ms).toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang, { day: 'numeric', month: 'long', year: 'numeric' });
  const ERR = {
    pseudo: 'Choisis un pseudo de 2 à 30 caractères.', reserve: 'Ce pseudo est réservé, choisis-en un autre.', texte: 'Écris un commentaire de 2 à 1 000 caractères.',
    lien: 'Les liens ne sont pas acceptés dans les commentaires.', trop: 'Tu as envoyé beaucoup de messages : réessaie un peu plus tard.', robot: 'La vérification anti-robot a échoué, réessaie.',
    doublon: 'Ce commentaire a déjà été envoyé.', ferme: 'Les commentaires sont momentanément fermés.'
  };
  const poster = (u, d) => fetch(api + u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });

  fetch(api + '/api/commentaires?article=' + encodeURIComponent(slug)).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => {
    if (!boite.isConnected) return;
    const n = j.commentaires.length;
    boite.append(el('h2', '', t('Commentaires') + (n ? ' (' + n + ')' : '')));
    if (!n) boite.append(el('p', 'com-vide', j.ouvert ? t('Aucun commentaire pour le moment. Lance la discussion !') : t('Les commentaires sont momentanément fermés.')));
    j.commentaires.forEach(c => {
      const d = el('div', 'com'), h = el('div', 'com-h'), s = el('button', 'com-s', t('Signaler'));
      s.type = 'button'; s.setAttribute('aria-label', t('Signaler le commentaire de') + ' ' + c.pseudo);
      s.onclick = async () => { s.disabled = true; try { const r = await poster('/api/signaler', { id: c.id }); if (!r.ok && r.status !== 429) throw 0; s.textContent = t('Signalé, merci'); } catch (e) { s.disabled = false; s.textContent = t('Réessayer'); } };
      h.append(el('strong', '', c.pseudo), el('span', '', date(c.cree)), s); d.append(h, el('p', '', c.texte));
      if (c.reponse) { const r = el('div', 'com-r'); r.append(el('strong', '', t('Réponse de Lesnox')), el('p', '', c.reponse)); d.append(r); }
      boite.append(d);
    });
    if (j.ouvert) formulaire(j.cle);
  }).catch(() => {});

  function formulaire(cle) {
    const f = el('form', 'com-f'); f.noValidate = true;
    const l1 = el('label', '', t('Pseudo')), p = el('input'); p.name = 'pseudo'; p.maxLength = 30; p.autocomplete = 'nickname'; l1.append(p);
    const l2 = el('label', '', t('Ton commentaire')), x = el('textarea'); x.name = 'texte'; x.maxLength = 1000; x.rows = 4; l2.append(x);
    const piege = el('input'); piege.name = 'site'; piege.tabIndex = -1; piege.autocomplete = 'off'; piege.className = 'com-piege'; piege.setAttribute('aria-hidden', 'true');
    const info = el('p', 'com-i', t('Reste courtois et respectueux, ne donne pas d\'informations personnelles. Chaque commentaire est relu avant publication.') + ' ');
    const lien = el('a', '', t('Données personnelles')); lien.href = '#mentions-legales'; info.append(lien);
    const robot = el('div'), b = el('button', 'btn', t('Envoyer')), out = el('p', 'com-o'); b.type = 'submit'; out.setAttribute('role', 'status');
    f.append(el('h3', '', t('Laisser un commentaire')), l1, l2, piege, info, robot, b, out); boite.append(f);

    // Le contrôle anti-robot n'est chargé que si le visiteur commence à écrire.
    let wid = null, jeton = '', lance = false;
    const dessiner = () => { if (robot.isConnected && wid === null) wid = window.turnstile.render(robot, { sitekey: cle, action: 'commentaire', language: lang === 'zh' ? 'zh-cn' : lang, callback: k => { jeton = k; }, 'expired-callback': () => { jeton = ''; }, 'error-callback': () => { jeton = ''; } }); };
    const charger = () => {
      if (lance) return; lance = true;
      if (window.turnstile) return dessiner();
      let s = document.getElementById('ts-js');
      if (!s) { s = document.createElement('script'); s.id = 'ts-js'; s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; document.head.append(s); }
      s.addEventListener('load', dessiner);
      s.addEventListener('error', () => { s.remove(); lance = false; });
    };
    f.addEventListener('focusin', charger);
    f.addEventListener('submit', async e => {
      e.preventDefault(); charger();
      const dire = k => { out.textContent = t(ERR[k] || 'L\'envoi a échoué, vérifie ta connexion et réessaie.'); };
      if (p.value.trim().length < 2) { dire('pseudo'); p.focus(); return; }
      if (x.value.trim().length < 2) { dire('texte'); x.focus(); return; }
      if (!jeton) { out.textContent = t('Vérification anti-robot en cours : réessaie dans quelques secondes.'); return; }
      b.disabled = true; out.textContent = t('Envoi en cours…');
      try {
        const r = await poster('/api/commentaires', { article: slug, pseudo: p.value, texte: x.value, site: piege.value, jeton, langue: lang }), j = await r.json();
        if (j.ok) { const m = el('p', 'com-ok', t('Merci ! Ton commentaire sera visible après validation.')); m.tabIndex = -1; f.replaceWith(m); m.focus(); return; }
        dire(j.erreur);
      } catch (err) { dire(); }
      b.disabled = false; jeton = ''; try { window.turnstile.reset(wid); } catch (err) {}
    });
  }
};

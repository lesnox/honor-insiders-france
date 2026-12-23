// Page privée de modération : https://commentaires.honor-insiders.com/moderation
export const pageModeration = nonce => `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Modération · HONOR Insiders</title>
<style nonce="${nonce}">
:root{color-scheme:light dark;--bg:light-dark(#fff,#0c0f14);--soft:light-dark(#f2f4f7,#151a22);--ink:light-dark(#0c0f14,#eef1f5);--mute:light-dark(#566070,#9aa4b2);--line:light-dark(#e1e5eb,#252c37);--acc:light-dark(#2449f0,#6f8cff);--red:light-dark(#b3261e,#ff8a80)}
*{box-sizing:border-box}[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:20px 16px 60px}
.haut{display:flex;justify-content:space-between;align-items:center;gap:12px}h1{font-size:24px;margin:0}
button,input,textarea{font:inherit}button{min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font-weight:600}
button.p{background:var(--acc);border-color:var(--acc);color:light-dark(#fff,#0c0f14)}button.r{color:var(--red)}button:disabled{opacity:.5}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
input,textarea{width:100%;padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
nav{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}nav button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.c{border:1px solid var(--line);border-radius:14px;padding:16px;margin:0 0 14px}.c p{margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.m{font-size:14px;color:var(--mute);overflow-wrap:anywhere}.m a{color:var(--acc)}.rep{border-left:3px solid var(--acc);padding-left:12px}
.a{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.vide{color:var(--mute);padding:30px 0;text-align:center}#msg{min-height:24px;color:var(--red)}form{display:grid;gap:12px;max-width:380px;margin-top:24px}
</style></head><body><main>
<div class="haut"><h1>Modération</h1><button id="sortir" hidden>Se déconnecter</button></div>
<p id="msg" role="status"></p>
<form id="cx" hidden><label for="mdp">Mot de passe</label><input id="mdp" type="password" autocomplete="current-password" required><button class="p">Se connecter</button></form>
<div id="ap" hidden><nav id="on"></nav><div id="li"></div></div>
</main><script nonce="${nonce}">
const $=i=>document.getElementById(i),E={connexion:'',motdepasse:'Mot de passe incorrect.',trop:'Trop d\\'essais. Réessaie dans 15 minutes.',reglage:'Réglage manquant : ajoute MOT_DE_PASSE (12 caractères minimum) dans Cloudflare.'};
const ON=[['attente','À valider'],['signale','Signalés'],['publie','Publiés'],['corbeille','Corbeille']];let etat='attente';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
async function ap(u,d){let r,j;try{r=await fetch('/moderation/'+u,d?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}:{});j=await r.json()}catch(e){$('msg').textContent='Connexion impossible, réessaie.';return null}
 if(!r.ok){$('msg').textContent=E[j.erreur]??'Une erreur est survenue, réessaie.';if(r.status===401){$('cx').hidden=false;$('ap').hidden=true;$('sortir').hidden=true}return null}$('msg').textContent='';return j}
async function voir(){const j=await ap('liste?etat='+etat);if(!j)return;$('cx').hidden=true;$('ap').hidden=false;$('sortir').hidden=false;
 $('on').replaceChildren(...ON.map(([k,n])=>{const b=el('button','',n+' ('+(j.nombres[k]||0)+')');b.setAttribute('aria-pressed',k===etat);b.onclick=()=>{etat=k;voir()};return b}));
 $('li').replaceChildren(...(j.commentaires.length?j.commentaires.map(carte):[el('p','vide',etat==='attente'?'Rien à valider.':'Rien ici.')]))}
function carte(c){const d=el('div','c'),m=el('div','m');m.append(el('strong','',c.pseudo),' · '+new Date(c.cree).toLocaleString('fr-FR',{dateStyle:'medium',timeStyle:'short'})+' · '+c.langue+' · ');
 const a=el('a','',c.article);a.href='https://honor-insiders.com/#article-'+encodeURIComponent(c.article);a.target='_blank';a.rel='noopener';m.append(a);if(c.signalements)m.append(' · '+c.signalements+' signalement'+(c.signalements>1?'s':''));d.append(m,el('p','',c.texte));
 if(c.reponse)d.append(el('p','rep','Ta réponse : '+c.reponse));const z=el('div','a');
 const b=(n,k,act,x)=>{const e=el('button',k,n);e.onclick=async()=>{if(x&&!e.dataset.s){e.dataset.s=1;e.textContent='Confirmer la suppression';return}e.disabled=true;if(await ap('action',{id:c.id,action:act}))voir();else e.disabled=false};z.append(e)};
 if(etat==='attente'){b('Publier','p','publier');b('Refuser','r','retirer')}
 if(etat==='signale'){b('Garder en ligne','p','publier');b('Retirer du site','r','retirer')}
 if(etat==='publie')b('Retirer du site','r','retirer');
 if(etat==='corbeille'){b('Publier','','publier');b('Supprimer définitivement','r','supprimer',1)}
 if(etat!=='corbeille'){const e=el('button','',c.reponse?'Modifier ma réponse':etat==='attente'?'Publier et répondre':'Répondre');e.onclick=()=>{e.remove();const t=el('textarea');t.rows=3;t.maxLength=1500;t.value=c.reponse||'';t.setAttribute('aria-label','Ta réponse');const o=el('button','p','Envoyer la réponse');o.onclick=async()=>{o.disabled=true;if(await ap('action',{id:c.id,action:'repondre',reponse:t.value}))voir();else o.disabled=false};d.append(t,o);t.focus()};z.append(e)}
 d.append(z);return d}
$('cx').onsubmit=async e=>{e.preventDefault();if(await ap('connexion',{motdepasse:$('mdp').value})){$('mdp').value='';voir()}};
$('sortir').onclick=async()=>{await ap('deconnexion',{});location.reload()};
voir();
</script></body></html>`;

# Commentaires du site

- `src/worker.js` : réception, contrôles, base ; `src/moderation.js` : page privée de modération.
- Tout commentaire attend une validation. Un commentaire refusé ou retiré reste 30 jours dans la corbeille.
- Modération : https://commentaires.honor-insiders.com/moderation

## Mise en service (Cloudflare)

1. **Turnstile > Add widget** : nom `HONOR Insiders`, domaine `honor-insiders.com`, mode *Managed*. Garder la *Site key* et la *Secret key*.
2. **Workers & Pages > Create application > GitHub** : choisir `honor-insiders-france`.
   Nom : `honor-insiders-commentaires`. Dossier racine (*Root directory / Path*) : `service-commentaires`. Commande de déploiement : `npx wrangler deploy`.
3. Dans le Worker, **Settings > Variables and Secrets > Add** :
   `MOT_DE_PASSE` (Secret, 12 caractères minimum), `TURNSTILE_SECRET` (Secret), `TURNSTILE_SITEKEY` (Text). Puis **Deploy**.
4. Remplir `commentaires.api` dans `contenu.js` avec `https://commentaires.honor-insiders.com`. Vide = l'espace commentaires disparaît du site.

Aucun mot de passe ni clé secrète ne doit être écrit dans ce dépôt, qui est public.

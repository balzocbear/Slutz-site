# Slutz – site vitrine

Site du bar **Slutz** (Soi 6, Pattaya – Lust Group).
Hébergé sur Cloudflare Workers (Static Assets), projet `slutz`.

## Structure

- `public/` : tout le site (index.html, css/, js/, assets/)
- `wrangler.jsonc` : réglages Cloudflare (dossier servi : `./public`)

## Mise à jour

Chaque push sur la branche de production de ce dépôt redéploie le site tout seul sur Cloudflare.

## Ajouter le lien YouTube (Kuma)

Dans `public/js/content.js`, ligne marquée `KUMA` (vers la ligne 23) :

```js
{ name: "YouTube", icon: "yt", url: "#" }   // ← KUMA : mets ici le lien de la chaîne YouTube
```

Remplacer `"#"` par le lien de la chaîne YouTube, puis commit et push.

## Règles pour les fichiers

- Aucun fichier au-dessus de 25 Mo (limite Cloudflare).
- Vidéos en MP4 H.264, avec `faststart` (`ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -movflags +faststart out.mp4`).

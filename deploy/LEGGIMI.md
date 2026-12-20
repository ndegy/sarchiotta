# S'Archiotta – sito per Cloudflare

- `public/` è il sito: è l'unica cartella che va online.
- `wrangler.jsonc` dice a Cloudflare Workers di pubblicare `public/` come sito statico
  sui domini www.sarchiotta.com e sarchiotta.com (custom domain).
- `worker.js` fa solo i redirect 301: da http e da sarchiotta.com verso https://www.sarchiotta.com.

## Pubblicare (Cloudflare Workers, consigliato)
    npx wrangler login      # solo la prima volta, apre il browser
    npx wrangler deploy

## Modificare il sito
Il sorgente è in `../sito-v2/` (`index.src.html`, `css/`, `js/`, `build.py`).
Dopo una modifica: `python3 build.py` in `sito-v2/`, poi ricopia qui i file cambiati.

## Online
- https://www.sarchiotta.com/ (dal 22/11/2026). Il vecchio indirizzo *.workers.dev è disattivato.
- Dominio registrato su Hostinger, DNS su Cloudflare (betty/melnicoff.ns.cloudflare.com).

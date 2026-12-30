# Brutóczki Fitness – új weboldal

Az új oldal kódja. A mostani brutoczkifitness.com ettől független, és változatlanul megy tovább.

- `public/`: az oldal fájljai, ezeket szolgálja ki a Cloudflare
- `wrangler.jsonc`: a Cloudflare-kitétel beállításai

Kitétel kézzel: `npx wrangler deploy`

A keresők elől az oldal egyelőre el van rejtve (`noindex` az `index.html`-ben). Élesítéskor ezt ki kell venni.

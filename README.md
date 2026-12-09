# bkterapierodiny.cz – nový web

Statický web (čisté HTML + CSS + JS, bez frameworků a bez build kroku). Stačí nahrát soubory na hosting.

## Struktura projektu

```
bkterapierodiny-web/
├── index.html              úvodní stránka
├── rodinna-terapie.html    co je rodinná terapie, průběh, FAQ
├── o-mne.html              o terapeutce
├── cenik.html              ceník, storno, platba
├── kontakt.html            kontakty, mapa, jak se objednat
├── css/style.css           všechny styly (design tokeny nahoře v :root)
├── js/main.js              mobilní menu, mapa na kliknutí, rok v patičce
├── images/                 logo.svg, fotky, favicon
├── robots.txt              povolení pro vyhledávače + odkaz na sitemap
├── sitemap.xml             seznam stránek pro Google/Seznam
├── llms.txt                shrnutí webu pro AI vyhledávače (ChatGPT, Perplexity…)
├── .vscode/                doporučená rozšíření a nastavení VS Code
├── .prettierrc             formátování kódu
└── .editorconfig           odsazení, kódování
```

## Otevření ve VS Code

1. Ve VS Code zvol **File → Open Folder…** a otevři složku `bkterapierodiny-web`.
2. VS Code nabídne instalaci doporučených rozšíření (Live Server, Prettier, český spell checker). Potvrď.
3. Klikni pravým na `index.html` → **Open with Live Server**. Web se otevře na `http://127.0.0.1:5500` a po každém uložení se sám obnoví.
4. Při uložení se kód automaticky naformátuje (Prettier).

## Jak web upravovat

- **Texty:** přímo v HTML souborech. Každá sekce je označená komentářem `<!-- ===== Název ===== -->`.
- **Barvy, písma, zaoblení:** v `css/style.css` nahoře v bloku `:root` (design tokeny). Změna jedné proměnné se projeví všude.
- **Hlavička a patička** jsou zkopírované v každé stránce. Když je měníš, uprav všech 5 souborů (ve VS Code pomůže *Edit → Replace in Files*, `Cmd+Shift+H`).
- **Nová stránka:** zkopíruj např. `cenik.html`, přepiš `<title>`, `<meta name="description">`, `<link rel="canonical">`, nastav `aria-current="page"` na správný odkaz v menu a přidej URL do `sitemap.xml`.
- **Obrázky:** vkládej zmenšené (max. ~1600 px na delší straně, JPG kvalita 75–82). Vždy vyplň `alt`.

## Co je uvnitř pro SEO a AI

- Každá stránka má vlastní `<title>`, `description`, `canonical` a Open Graph značky.
- Strukturovaná data (JSON-LD): `ProfessionalService` + `Person` na úvodu, `FAQPage` na stránce o terapii, `OfferCatalog` na ceníku, `ContactPage` na kontaktu.
- Sémantické HTML (`header`, `nav`, `main`, `section`, `article`, jediné `h1` na stránce), FAQ v nativním `<details>`.
- `llms.txt` – stručné shrnutí webu pro AI vyhledávače; `robots.txt` + `sitemap.xml`.
- Rychlost: žádný Bootstrap ani Font Awesome, ikony inline SVG, logo zmenšené z 831 kB na 93 kB, mapa se načítá až po kliknutí, fotky zmenšené.
- Přístupnost: skip link, `aria-expanded` na menu, focus stavy, kontrastní barvy, `prefers-reduced-motion`.

## Nasazení na hosting

1. Nahraj **obsah** složky (ne složku samotnou) do kořene webu přes FTP/SFTP (např. rozšíření *SFTP* ve VS Code nebo FileZilla) – `index.html` musí být v rootu.
2. Zkontroluj, že hosting má zapnuté HTTPS (Let's Encrypt).
3. Po nasazení:
   - [Google Search Console](https://search.google.com/search-console): ověř doménu, odešli `https://www.bkterapierodiny.cz/sitemap.xml`.
   - Totéž v [Seznam Webmaster](https://reporter.seznam.cz/wm/).
   - Otestuj strukturovaná data: https://validator.schema.org/ (vlož URL).
   - Změř rychlost: https://pagespeed.web.dev/.
   - Zkontroluj, že na nový web míří **Firemní profil Google** (Google Business Profile) – pro lokální SEO „rodinná terapie Praha 10“ je nejdůležitější.

Pokud by se web někdy stěhoval na nový hosting, je bez problémů použitelný i na Netlify, Cloudflare Pages nebo GitHub Pages (všechno zdarma pro statické weby) – jen nasměrovat doménu.

## Před spuštěním ověřit s klientkou

- [ ] Odpovědi v FAQ (rodinna-terapie.html) – napsané z informací na starém webu, ať si je projde.
- [ ] Zda chce číslo účtu veřejně na webu (cenik.html), nebo ho raději posílat e-mailem.
- [ ] Zda nabízí i online konzultace – pokud ano, přidat do FAQ a do ceníku.
- [ ] Aktuálnost cen a storno podmínek.
- [ ] Cookiebot: ID `f03b3759-…` je převzaté ze starého webu – zkontrolovat, že účet stále běží. Pokud web používá jen GA4 přes GTM, lze cookie lištu zjednodušit.
- [ ] Fotka rodiny na louce (`images/rodina.jpg`) je stock z původního webu – zvážit vlastní fotku nebo ji vynechat.
- [ ] Odkaz na Firemní profil Google / sociální sítě, pokud existují.

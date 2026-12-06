# glazz.net

Minimalistische, sachliche Website für **glazz.net** auf Basis von [Astro](https://astro.build/) mit automatisiertem Deployment über GitHub Actions auf GitHub Pages.

## Projektstruktur

```text
.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml          # Prüfung (astro check & astro build) bei Pull Requests
│   │   └── deploy.yml      # Automatischer Build & Deploy auf GitHub Pages (Branch main)
│   └── dependabot.yml      # Wöchentliche Updates für npm & GitHub Actions
├── public/
│   └── favicon.svg         # Minimalistisches SVG-Icon (Hell-/Dunkelmodus)
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── ThemeToggle.astro
│   ├── config/
│   │   └── site.ts         # Zentrale Metadaten & Navigation
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro     # Startseite
│   │   ├── ueber.astro     # Über / Technik & Gestaltung
│   │   ├── kontakt.astro   # Kontakt & Hinweise
│   │   ├── 404.astro       # Fehlerseite
│   │   └── robots.txt.ts   # Dynamische robots.txt mit Sitemap-Verweis
│   ├── styles/
│   │   ├── tokens.css      # Design-Tokens (Hell-/Dunkelmodus)
│   │   └── global.css      # Basis-Styles & Typografie
│   └── utils/
│       └── url.ts          # Base-Path-sichere Link-Helfer
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Lokale Entwicklung

Voraussetzung: **Node.js ≥ 22.23.4** (empfohlen: Node.js 24 LTS, hinterlegt in `.node-version`).

```bash
npm install
npm run dev
```

Weitere Skripte:

| Befehl            | Beschreibung                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Startet den lokalen Entwicklungsserver (`localhost`) |
| `npm run check`   | Führt `astro check` (TypeScript & Templates) aus     |
| `npm run build`   | Erzeugt den statischen Produktions-Build in `dist/`  |
| `npm run preview` | Startet eine lokale Vorschau des Produktions-Builds  |

> **Tipp:** Nach dem ersten lokalen `npm install` empfiehlt es sich, die erzeugte `package-lock.json` mit einzubinden, damit CI und Deployment deterministisch `npm ci` nutzen.

## Deployment über GitHub Pages

Das Deployment ist vollständig über [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) vorbereitet.

### 1. GitHub Pages einmalig aktivieren

1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment → Source** die Option **GitHub Actions** auswählen.
3. Nach dem Merge auf `main` (oder manuell über **Actions → Deploy to GitHub Pages → Run workflow**) wird die Seite automatisch gebaut und veröffentlicht.

Solange noch keine eigene Domain hinterlegt ist, erkennt der Workflow über `actions/configure-pages` automatisch die GitHub-Pages-Adresse (`https://moses70.github.io/glazz-net/`) samt Basispfad (`/glazz-net`).

### 2. Eigene Domain `glazz.net` verbinden

1. Beim DNS-Anbieter für `glazz.net` folgende Einträge setzen:
   - **A-Records** für den Apex (`@` / `glazz.net`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **AAAA-Records** (optional, IPv6):
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - **CNAME-Record** für `www`:
     - `www` → `moses70.github.io`
2. In GitHub unter **Settings → Pages → Custom domain** `glazz.net` eintragen, speichern und nach erfolgter DNS-Prüfung **Enforce HTTPS** aktivieren.
3. Beim nächsten Deployment erkennt `actions/configure-pages` automatisch `SITE_URL=https://glazz.net` und `BASE_PATH=/` (eine `CNAME`-Datei im Repository ist bei GitHub-Actions-Deployments nicht erforderlich).

## Lizenz

Siehe [LICENSE](LICENSE) (GNU General Public License v3.0).
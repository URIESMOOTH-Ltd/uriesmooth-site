# Uriesmooth Group — website

Static site for Uriesmooth Group, the brand under which **UriesmoothTech
Limited** operates. The company is in formation; registration with the
Corporate Affairs Commission (Nigeria) is in progress.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero, products, about, security, contact |
| `hub.html` | **Uriesmooth Hub** — every product in one place, filterable by status |
| `apps.js` | The product registry. Add an app here and it appears on the hub |
| `styles.css` | All styling. No external dependencies, no CDN, no fonts to load |
| `404.html` | Not-found page |

## Adding a product to the hub

Open `apps.js` and add one block to the `APPS` array:

```js
{
  name: "Your App",
  slug: "your-app",
  description: "One sentence describing what it does.",
  status: "development",   // "live" | "development" | "planned"
  url: null,               // or "https://app.uriesmooth.org"
  category: "Web"
}
```

Save, reload `hub.html`, and the card appears. No other file needs editing.

Set `status: "live"` and a real `url` only when the app is genuinely usable —
the hub's credibility depends on that being true.

## Content rules this site follows

These are deliberate, not stylistic choices:

- **No incorporation claim.** The site says "company in formation" and does not
  use "Ltd" or "Limited" as an operating entity, and publishes no RC number.
- **No certification claims.** It states plainly that no security
  certifications are held.
- **No inflated numbers.** Products are listed with real status. There is no
  application count, client count, revenue figure or uptime percentage.
- **One identity.** "Uriesmooth Group" is the brand; "UriesmoothTech Limited"
  is the entity being registered.

When registration completes, update the footer and the About section with the
RC number, and change "company in formation" to the registered description.

## Deploy — Cloudflare Pages

```bash
npm i -D wrangler@latest
npx wrangler pages deploy . --project-name=uriesmooth-group-platform
```

Or drag the folder into the Pages dashboard.

## Deploy — GitHub Pages

```bash
git init
git add .
git commit -m "Rewrite site: accurate status, no unverified claims"
git branch -M main
git remote add origin git@github.com:<org>/<repo>.git
git push -u origin main
```

Then enable Pages for the branch in the repository settings.

## Local preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Before you publish

1. Confirm the CAC name reservation is still valid — reservations expire.
2. Confirm `info@uriesmooth.org` actually receives mail. It routes through
   Cloudflare Email Routing to a verified destination address.
3. Remove the old badges (`status-live`, `security-verified`) and the
   "100+ live applications" line from any other page or README still carrying
   them.

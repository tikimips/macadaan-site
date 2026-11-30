# macadaan.com (static rebuild, off Webflow)

Plain HTML/CSS copy of the Webflow site as of Nov 30 2026. No framework, no build step.

Pages: / , /facebook , /meta , /thisisground , /myspace , /disney (placeholder: the live page is password protected and could not be copied; it now says "available on request").

## Before cancelling Webflow (one time)
    node scripts/fetch-assets.mjs
Downloads all 112 images from Webflow's CDN into /assets and fills in the 3 Dropbox video links. Images stop being safe to pull once Webflow is cancelled.

## Deploy
Vercel, static, no settings needed (vercel.json turns on clean URLs).

## Domain (GoDaddy)
Only change the website records. Leave MX/TXT alone: Google Workspace mail for macadaan.com runs on them.

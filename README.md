# CICAN EUROPA

**EUROPE IN EVERY DETAIL.**

An independent, image-led visual art and editorial project founded by CICAN GEORGE ALIN.

Website: https://cicangeorgealin.github.io/cican-europa/

## Creative direction

CICAN EUROPA explores European rivers, birds, landscapes, architecture and the evolving story of euro banknotes through original CICAN artwork and carefully sourced editorial material.

The experience is art-first: large visual compositions, short captions, six denomination collections, and a growing journal. Redbubble product links will be added only when corresponding original artwork and product listings are ready.

## Legal and editorial principles

- Independent project; no ECB, Eurosystem or EU affiliation or endorsement is claimed.
- Distinguish original CICAN artwork from official reference images and third-party material.
- Verify copyright, licence scope, trade marks, attribution and platform terms before commercial use.
- Do not use the ECB's selected future-banknote design images for commercial, promotional or merchandising purposes without the prior written authorisation required by the ECB's published terms.
- Check the applicable euro banknote reproduction rules before any reproduction of banknote images or individual design elements.
- Maintain a source and rights record for each published artwork and article.
- This repository's notices are project safeguards, not legal advice or a guarantee against claims.

Official reference material:
- https://www.ecb.europa.eu/euro/banknotes/future_banknotes/selected-design/html/index.en.html
- https://www.ecb.europa.eu/euro/banknotes/images/html/index.en.html
- https://www.ecb.europa.eu/euro/banknotes/future_banknotes/html/index.en.html

## Artwork archive and provenance

- `data/collections.json` is the denomination catalogue.
- `data/artworks.json` is the canonical register of the 12 planned front/reverse artwork positions, with unique IDs, status, asset paths, source links and rights-review fields.
- `data/sources.json` stores checked factual and visual references. It starts empty; add only sources that have actually been opened and verified.
- `data/ARTWORK_ARCHIVE.md` documents the workflow, ID rules, rights fields and validation requirements.
- Planned records are not finished images or rights clearance. Unknown facts remain null; commercial use remains `not_cleared` until evidence is reviewed for the specific intended use.

## Publishing

The site is a static website designed for GitHub Pages. The initial landing page is in `index.html`.

To publish, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. GitHub Pages deployment and the live URL must be verified after enabling.

## Next stages

1. Confirm the ECB permission document and exact commercial scope.
2. Develop original, independently composed denomination artwork.
3. Add artwork provenance and rights metadata.
4. Publish researched visual stories and SEO articles.
5. Connect verified Redbubble product URLs and product-specific artwork files.


## Romania, Europe and public participation

The homepage includes the founder's personal perspective as a Romanian and EU citizen who would like Romania to join the euro area when the legal and economic conditions are met. This is explicitly personal opinion, not an institutional position. Romania has not yet adopted the euro.

A separate CICAN public poll asks visitors to choose between the previous Europa series and the selected future “Rivers and birds” design. It is not the ECB's consultation, a referendum or a representative survey. Shared vote totals use a Supabase Edge Function and Cloudflare Turnstile. Follow `backend/POLL_SETUP.md`. Never put the service-role key or Turnstile secret in website code. A browser-generated identifier and CAPTCHA reduce casual duplicate/automated submissions but do not verify identity or guarantee one person, one vote. Before activation, publish a full privacy notice, confirm provider settings and define a retention/deletion period.


# CICAN EUROPA — AUTOPILOT DELIVERY PLAN

**Project:** CICAN EUROPA  
**Founder:** CICAN GEORGE ALIN  
**Tagline:** EUROPE IN EVERY DETAIL.  
**Repository:** https://github.com/CicanGeorgeAlin/cican-europa  
**Production target:** https://cicangeorgealin.github.io/cican-europa/

## How the continuation workflow works
When the founder sends **Continue**, resume from the first incomplete milestone below. Inspect the current repository state first, make a small coherent set of changes, verify the files and links that can be checked, update this document, and report the overall completion percentage, actual changes, verification results and remaining blockers.

This is a conversational, user-triggered workflow. It does not run in the background between messages.

## Completion measurement
The overall percentage is a weighted estimate of the finished website and launch readiness, not a count of messages or commits.

| Workstream | Weight |
|---|---:|
| Foundation, brand system and responsive design | 15% |
| Six denomination collection pages and navigation | 20% |
| Artwork archive, metadata and provenance workflow | 15% |
| Original artwork production and web/print asset pipeline | 20% |
| Editorial journal, sourcing and SEO | 10% |
| Redbubble/product integration | 8% |
| Accessibility, performance, security and cross-device QA | 7% |
| Deployment, analytics and launch verification | 5% |
| **Total** | **100%** |

A workstream earns credit only when its deliverables exist and have been checked. Placeholders do not count as completed artwork or product integration. A live deployment is not counted until it is verified.

## Milestones
- [x] M0 — Repository inspected; existing landing page and supporting files confirmed.
- [x] M1 — Establish this autopilot plan and structured denomination catalogue.
- [x] M2 — Finish and unify the responsive design system across homepage and collection pages. The homepage and all six denomination pages now share a bright editorial direction, with warm white surfaces, denomination-specific accent colours, responsive layouts, original CICAN artwork and prominent links to the ECB's official interactive banknote gallery.
- [x] M3 — Create six dedicated denomination pages with front/reverse gallery controls and clear artwork-development status.
- [x] M4 — Add artwork archive schema, 12 unique front/reverse IDs, source registry, provenance guidance and conservative rights-status records.
- [ ] M5 — Produce and integrate original artwork; maintain separate master, web and print exports. CE-005-F received a source-led species/habitat review; CE-005-R has an original architectural draft based on official Parliament and municipal references; CE-010-F and CE-010-R now have original drafts based on BirdWatch Ireland/BTO and Commission/Visit Brussels references; CE-020-F now has an original European Bee-eater draft based on BTO and Naturalis references; CE-020-R now has an original ECB Frankfurt headquarters draft based on ECB, COOP HIMMELB(L)AU and City of Frankfurt sources; both €20 sides are integrated into the collection gallery. CE-050-F now has an original White Stork draft based on BirdLife International and EuroNatur sources; CE-050-R now has an original Court of Justice of the European Union complex draft based on Court and Fonds Kirchberg sources; both €50 sides are integrated into the gallery. CE-100-F now has an original Eurasian Avocet draft based on RSPB, Naturalis and BTO references; CE-100-R now has an original Europa building draft based on official Council sources; both €100 sides are integrated into the gallery. CE-200-F now has an original adult Northern Gannet draft based on BTO and BirdLife International sources and is integrated into the €200 gallery. CE-200-R now has an original K1/K2/K3 campus study based on the European Court of Auditors and Fonds Kirchberg sources and is integrated into the reverse gallery. CE-050-R received a second source-led check against the Court's current Buildings and History pages and Fonds Kirchberg; its metadata now explicitly records simplifications and a review checklist. All remain drafts; print derivatives and independent reviews remain.
- [ ] M6 — Publish researched journal articles with primary-source citations.
- [ ] M7 — Add verified Redbubble products and product-specific links.
- [ ] M8 — Accessibility, mobile/desktop, performance, metadata and link QA.
- [ ] M9 — Enable/verify GitHub Pages, sitemap, analytics and launch checks.

## Non-negotiable quality rules
1. Keep the official brand spelling **CICAN**.
2. Preserve the art-first, restrained editorial identity.
3. Never invent wildlife, architectural, historical or institutional facts.
4. Distinguish original CICAN work from official references and third-party material.
5. Record source, author, licence/permission evidence and commercial-use status for every asset.
6. Do not claim ECB permission has been reviewed until the physical document is supplied and its scope assessed.
7. Do not present CICAN merchandise as legal tender or as official ECB/EU products.
8. Do not add product links until real listings exist and are verified.
9. Preserve existing working files; inspect before modifying.
10. Report only changes and tests actually completed.

## Current baseline
The repository contains a redesigned bright editorial landing page plus a shared stylesheet at assets/css/site.css and six dedicated collection pages under collections/. Homepage denomination cards now link to the six pages. Each page has working front/reverse controls, responsive layout, metadata and explicit placeholder status; these are gallery frameworks, not finished artwork. The sitemap lists the homepage and all six collections. The artwork register at `data/artworks.json` contains 12 unique front/reverse records; `data/sources.json` is the source registry; `data/ARTWORK_ARCHIVE.md` documents status, provenance, rights and validation rules. The €5 front and reverse, €10 front and reverse, and €20 front and reverse, plus the €50 front, now have original vector draft artwork. The homepage and all six denomination pages introduce the selected future denominations and pair available CICAN artwork with prominent links to the ECB interactive gallery. Official selected-design imagery is not embedded: the ECB terms restrict commercial/promotional use and alteration without prior written authorisation. The founder reports physical ECB permission, but its scope has not yet been reviewed. The reverse depicts an interpretive view of the Louise Weiss building in Strasbourg, based on official Parliament Historical Archives and Strasbourg.eu descriptions. Both remain drafts pending independent review, print exports and rights review. There are no print derivatives, verified live product listings or completed approved artwork galleries yet. GitHub Pages must be checked in repository settings and the public deployment must be tested before launch can be claimed.

## New participation and founder-perspective work
The homepage contains the founder’s personal statement about Romania’s non-euro status and an informal old-versus-new banknote poll. The poll is deliberately local-only: a visitor’s choice is saved in that browser’s local storage and displayed as a one-browser result. It is not a shared public tally, ECB consultation, referendum or representative survey. No vote is sent to a CICAN database.

## Current progress
**Estimated overall completion: 64%.** The repository foundation, six collection-page frameworks, shared collection stylesheet, redesigned homepage, official ECB gallery links, sitemap and a documented 12-record artwork/provenance register are present. The archive schema and source registry are validated, but no approved artwork set, print derivatives, reviewed permission evidence, editorial articles, live products or launch verification are yet complete.


## Latest visual review — 15 December 2026

CE-005-F (Wallcreeper) received its first independent source-led visual audit against Naturalis Birds of Europe and BTO BirdFacts. Grey body, red wing area and pale wing spotting are broadly consistent; the bill is too thick/short and insufficiently decurved, while feet/claws need specialist review. The exact spring/waterfall setting is artistic rather than source-verified. Metadata updated to v0.4.0 with a revision checklist; artwork remains draft and not print-ready.


## Latest visual review — 15 December 2026

CE-005-R (Louise Weiss building) source-led architectural audit completed on 15 December 2026 against the European Parliament Historical Archives and Strasbourg.eu. The current SVG includes an abstract tower, wing-like lower mass, arch/dome motif and river, but underrepresents the documented glass-and-sandstone 60 m tower and the specific elliptical/circular massing and river/canal relationship. Metadata advanced to v0.2.0 with an eight-point checklist and revision requirements. This is not an architectural reconstruction, specialist sign-off, print-ready file or rights clearance.


## Latest visual review — 15 December 2026

CE-010-F (Common Kingfisher) source-led visual audit completed on 15 December 2026 against BirdWatch Ireland, BTO, Naturalis Birds of Europe and RSPB. Broad blue upperparts, chestnut-orange underparts and white throat cue are recognisable. Revision needed: bill too broad/blunt; white side-neck patches missing; feet and branch grip are rudimentary; wing/head feather detail is simplified. Waterfall remains an explicitly imaginative setting, not a claim about typical habitat. Metadata advanced to v0.2.0 with a nine-point checklist. Draft only; no specialist sign-off, print readiness or commercial rights clearance.


## Latest visual review — 15 December 2026

CE-010-R (Berlaymont) source-led architectural audit completed on 15 December 2026 against Visit Brussels and supporting Brussels architectural documentation. The current SVG includes four projecting masses, but the documented cross/X-shaped plan with four asymmetrical wings is not clearly conveyed. The two prominent side legs and continuous lower mass misrepresent the central support/open public esplanade concept. Curved façade and external shading are also absent. Metadata advanced to v0.2.0 with a nine-point checklist and major revision requirements. Draft only; no architect sign-off, print readiness or commercial rights clearance.


## Latest visual review — 15 December 2026

CE-020-F (European Bee-eater) received a preliminary source-led visual audit against its registered Naturalis species reference and BTO BirdFacts record. The broad chestnut/yellow/blue-green palette and dark eye-stripe are recognisable, but the bill is too short and wedge-like; the yellow throat's dark lower border, golden rump, turquoise tail and adult central tail streamers are not clearly resolved. Age and sex are unspecified, so adult-specific details must not be asserted without a consistent depiction. The confined river valley remains an artistic setting, not a documented field location. Metadata advanced to v0.2.0 with a ten-point checklist and revision requirements. Draft only; no ornithologist sign-off, print derivative or commercial rights clearance.


## Latest architectural review — 15 December 2026

CE-020-R (European Central Bank headquarters, Frankfurt) received a second source-led audit against the ECB's official premises overview, COOP HIMMELB(L)AU's project description and the City of Frankfurt's landmark record. The current SVG includes the Grossmarkthalle, paired towers, central atrium, entrance connector and River Main, but simplifies the three-part ensemble. The towers read as regular blocks rather than a polygonal/twisted pair; the full-height atrium is too narrow; the entrance connection is visually weak; and the hall's historic brick/concrete-grid facade is reduced to a regular graphic grid. The river and viewpoint are illustrative, not a site survey. Metadata advanced to v0.2.0 with a ten-point checklist and revision requirements. Draft only; no architect sign-off, print derivative or commercial rights clearance.


## Latest visual review — 15 December 2026

CE-050-F (White Stork, Ciconia ciconia) received a preliminary source-led visual audit against its registered BirdLife International and EuroNatur references. The white body, black wing areas, red bill and red legs are recognisable. Revisions needed: the neck is too curved for a clear stork flight silhouette; the trailing legs and feet need anatomical refinement; white coverts should be distinguished more clearly from black flight feathers and fingered primaries; head and facial detail are simplified. The meandering river and floodplain meadow are plausible broad habitat context, but the exact scene is artistic, not a field-verified location. Metadata advanced to v0.2.0 with an eleven-point checklist. Draft only; no ornithologist sign-off, print derivative or commercial rights clearance.

# CICAN EUROPA — Original artwork production standard

## First production asset
- Archive ID: `CE-005-F`
- Working title: **Wallcreeper above an alpine spring**
- Format: original vector SVG
- Source file: `assets/artwork/ce-005-front.svg`
- Intended use in this stage: website gallery preview and editable vector master
- Status: draft; factual review and rights review remain open

## Production principles
1. Create original compositions from scratch. Do not trace official banknote designs, protected artwork, third-party photographs or logos.
2. Keep the CICAN EUROPA editorial identity distinct from official banknote graphics. Do not imitate security features, serial numbers, signatures, official seals or the precise layout of legal tender.
3. Treat each illustration as a standalone art print, not a banknote reproduction.
4. Keep source files vector-based where possible. Use descriptive layer/group names, a viewBox, embedded title and description, and no external dependencies.
5. Record the archive ID and version in the file metadata or visible production notes.
6. Verify species anatomy, habitat, landscape and any architecture against source records before moving a draft to review or approval.
7. Do not mark an asset commercially cleared until the exact intended use and all third-party elements have been reviewed.

## Derivative pipeline
- **Master:** editable SVG with scalable paths and documented composition. Preserve this as the source of truth.
- **Web:** optimise a copy of the SVG for web, or export WebP/PNG at the exact display sizes needed. Keep dimensions, file size and colour profile recorded.
- **Print:** export from the master to the product provider's current template. Record pixel dimensions, DPI, colour profile, bleed, safe area and transparency requirements for each product. Do not assume one export fits every product.
- **No false paths:** only record a derivative path after the file exists and has been opened/checked. This first SVG currently serves as both the editable vector master and the browser-delivered scalable image; a separate print export has not been produced.

## Current asset review
The first wallcreeper illustration is an original stylised concept drawing. It is not a scientific field plate and should not be treated as verified species documentation. The shape, plumage, bill and setting require reference-led review before approval. Its composition and colour treatment are independent of official banknote artwork. Rights status remains unassessed and commercial use is not cleared.

## File naming
Use `ce-{denomination}-{side}-{version}.{ext}`, with the denomination padded to three digits, e.g. `ce-005-front-v01.svg`. The current public preview filename is retained as `ce-005-front.svg`; version history is tracked in the archive record and Git history.

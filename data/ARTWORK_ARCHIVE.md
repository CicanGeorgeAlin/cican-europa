# CICAN EUROPA — Artwork archive and provenance guide

## Purpose
`data/artworks.json` is the canonical register for every planned front and reverse artwork position. It records development status, file derivatives, creator attribution, factual provenance and rights review. A record is not proof that an image exists, has been approved, or is cleared for sale.

`data/sources.json` is the source registry. Add a source record only after opening and checking the source. Never invent a URL, publication date, access date, page title, quotation or permission.

## Artwork IDs
Use the denomination ID followed by:
- `-F` for the front concept
- `-R` for the reverse concept

Current IDs: `CE-005-F`, `CE-005-R`, `CE-010-F`, `CE-010-R`, `CE-020-F`, `CE-020-R`, `CE-050-F`, `CE-050-R`, `CE-100-F`, `CE-100-R`, `CE-200-F`, `CE-200-R`.

IDs are permanent. Do not recycle an ID when an artwork is replaced; use a new version or a new record linked by a documented replacement note.

## Artwork workflow
1. `planned` — position exists in the catalogue; no artwork is implied.
2. `research` — motif, factual references and composition are being checked.
3. `draft` — an actual draft file exists and is linked in `artwork_path`.
4. `review` — the draft is undergoing factual, visual, accessibility and rights review.
5. `approved` — the actual artwork and its intended uses have passed the documented project review.
6. `published` — the final approved asset is deployed and the public location is recorded.

Do not advance a status without evidence. `approved` is a project workflow status, not a legal guarantee or third-party endorsement.

## Rights fields
- `rights_holder`: the identified owner/controller, or null if not established.
- `rights_status`: one of the enumerated values in the JSON file.
- `permission_evidence_id`: link to a separately stored, reviewed permission/licence record; keep null until the evidence is received and assessed.
- `commercial_use_status`: one of the enumerated values. Use `not_cleared` unless the precise commercial use has been checked and documented.
- `attribution_requirements`: exact required credit, or null if unknown.
- `adaptation_notes`: record whether cropping, tracing, recolouring, derivative artwork or other changes are permitted.
- `review_notes`: explain scope, restrictions, date and reviewer. Never infer permission from a source citation.

A permission assessment must consider the actual asset and intended use, including website display, promotion, commercial merchandise, print-on-demand partners, territory, term, adaptation and sublicensing. Keep private documents out of public source registries unless publication is expressly authorised; store only a non-sensitive evidence reference and a scope summary.

## Asset derivatives
Keep distinct paths for:
- `master`: editable, highest-quality source.
- `web`: optimised web image.
- `print`: product/print-ready export with its own dimensions, colour profile and bleed/transparency requirements documented elsewhere.

Only populate paths when the corresponding files exist and have been checked. Do not point to placeholders.

## Source records
Use stable IDs such as `SRC-0001`. Record the exact claim supported, publisher, source type, canonical URL, access date and limitations. A source may establish facts but does not automatically grant rights to reproduce its photographs, illustrations, logos or designs. For field observations, identify the observer, date, location and evidence method; distinguish them from published sources.

## Validation rules
- Every artwork ID must be unique.
- Each denomination has exactly one front and one reverse record.
- Each `source_ids` value must exist in `data/sources.json`.
- Each `permission_evidence_id` must resolve to a separately controlled evidence record.
- Do not use `permission_granted`, `licensed`, `cleared`, `approved` or `published` without supporting review evidence.
- Keep null for unknown values; do not fill gaps with guesses.

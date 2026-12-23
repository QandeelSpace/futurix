# Futurix D/F implementation status

Status: **development implementation complete for the approved scope; public release is blocked by business approval.** No production deployment was performed.

## Delivered experience

- Hybrid direction: Concept D's dark immersive technical hero plus Concept F's light/dark corporate structure.
- Central typed source: `src/lib/capabilities.ts` holds 13 bilingual service domains, 7 team disciplines, 8 engagement models, and 12 technology discipline groups. `scripts/export-capabilities.cjs` exports the same content for publications.
- Next.js routes: homepage; 13 dedicated service detail pages; interactive capability matrix; teams; technology expertise; partnership models; industry contexts; about; contact. Legacy service URLs redirect to current equivalents.
- Interaction: mega menu with Escape close, service explorer with arrow navigation, matrix search and arrow navigation, English/Arabic toggle, LTR/RTL, reduced motion, scoped contact and partnership inquiry.
- Contact API: validates origin, payload length, required fields and email; uses a honeypot and process-local rate limit; escapes HTML before email. No live email was sent as part of QA.
- SEO: route metadata, sitemap and robots. The default build blocks indexing until `NEXT_PUBLIC_CONTENT_APPROVED=true` after business sign-off.

## Actual publications

Under `deliverables/corporate/`:

| File | Size of content | Editable source |
|---|---:|---|
| `Futurix-Group-Corporate-Profile.pdf` | 22 pages | `scripts/build_publications.py`, `capabilities-source.json` |
| `Futurix-Group-Service-Catalog.pdf` | 15 pages; all 13 domains | Same source |
| `Futurix-Group-Partnership-Deck.pptx` | 13 editable slides | PowerPoint file plus same source |
| `Futurix-Group-Partnership-Deck.pdf` | 13 slides | Exported from the PowerPoint file |

Every PDF page was rendered to `deliverables/corporate/qa/`, reviewed in contact sheets, and checked for selectable text and page-bound text. The PowerPoint file was opened and exported through PowerPoint; its Office-rendered slides were reviewed in a contact sheet. `scripts/qa_publications.py` checks counts, service coverage, slide editability and canvas bounds.

The files are design-complete **business-review drafts**. Service availability, named technologies, commercial details and profile claims remain conditional. Public download links display “Approval pending”; the PDF files are not in `public/` and direct public URLs return 404. This follows the instruction to activate the profile download only after approval.

## Browser and engineering evidence

- `npm run lint`: passed.
- `npm run build`: passed with all 13 service detail paths generated.
- `scripts/qa_site.py`: production-browser captures at 390, 768, 1440 and 1920 pixels for the homepage, plus Arabic/RTL, matrix, menu, service, teams, partnerships and contact captures. Its machine results are at `deliverables/corporate/qa/site/results.json`.
- No horizontal document overflow was observed at the tested widths. The 390px document scroll width was 383px with the scrollbar.
- The browser checked menu open/Escape close, service selection, matrix selection and keyboard arrows, reduced-motion computed animation, all 13 service routes, blocked public document URLs and invalid contact validation.
- Lighthouse on the production build: mobile performance **93**, accessibility **100**, best practices **100**, SEO **66**; desktop performance **100**, accessibility **100**, best practices **100**, SEO **66**. The SEO score reflects intentional `noindex` and robots disallow pending business approval. Mobile LCP was 3.2 seconds; desktop LCP 0.7 seconds. Results are in `deliverables/corporate/qa/lighthouse-*-final.json`.
- Rendered full-page screenshots and publication contact sheets are in `deliverables/corporate/qa/`.

## Release blockers and limits

1. Business approval of every service domain, technical stack, specialist availability and delivery model. See `BUSINESS_APPROVAL_CHECKLIST.md`.
2. Approval of public-facing PDFs and the corporate contact destination. Until then, keep `NEXT_PUBLIC_CONTENT_APPROVED` unset and do not copy PDFs to `public/corporate/`.
3. Approved privacy policy and terms. The current contact form has no production policy link.
4. An authorized end-to-end contact delivery test. QA deliberately did not send an external email.
5. Production-grade distributed rate limiting or bot protection for the contact API. Current rate limiting is process-local and should not be treated as sufficient for a distributed deployment.
6. Final content/legal review and production deployment approval.

No historical projects, case studies, client logos, testimonials, headcounts, certifications, office locations, or guaranteed resources were invented.

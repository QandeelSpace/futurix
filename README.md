# Futurix Group website

Next.js 16 implementation of the approved D/F corporate technology direction. The site includes 13 service detail pages, a bilingual capability matrix, technical teams, technology expertise, partnership models and a scoped inquiry flow.

## Local development

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run lint` and `npm run build` before review.

## Content and release control

`src/lib/capabilities.ts` is the structured content source for all service domains, roles, engagement models and candidate technologies. Claims remain conditional until the business approval checklist is complete. The default build sets `noindex`, blocks crawling in `robots.txt` and disables corporate document downloads.

Do not set `NEXT_PUBLIC_CONTENT_APPROVED=true` or stage the corporate PDFs until the content, delivery readiness, contact destination and legal text have been approved. The PDF and PowerPoint generation source is in `scripts/`. Approved PDFs can be staged with `scripts/stage-approved-documents.ps1 -BusinessApproved` after sign-off.

The contact route uses Resend when configured. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` as deployment secrets; do not commit `.env` files. An authorized end-to-end delivery test and distributed rate limiting are still release requirements.

See `docs/redesign/IMPLEMENTATION_STATUS.md` for implementation details, QA results and remaining blockers.

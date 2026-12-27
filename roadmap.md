# AFRCAR Advocates — Roadmap

## In progress
- [ ] Publish the site so About, Services, Team, FAQs and the business law article are live

## Done
- [x] Built dedicated About Us, Services, Team and FAQs pages with navbar/footer links
- [x] Added Tanzania-focused page metadata and sitemap entries; verified desktop/mobile navigation
- [x] Fixed duplicate search descriptions: each route now carries exactly one description, og:title, og:description, og:url and canonical
- [x] Expanded client portal with private messages, admin-managed appointments/court dates/deadlines, case overview/search and private name/phone settings with password recovery
- [x] Verified signed-in client/admin messages, calendar create/edit/delete propagation within 30 seconds, persisted contact details, protected writes and mobile layout
- [x] Admin article editor (draft/publish/edit/delete) feeding the homepage articles section
- [x] Verify signed-in admin-to-client status, timeline and document flow using temporary accounts; client updates automatically within 30 seconds and document download works
- [x] Set up a dedicated homepage articles section; verified desktop/mobile navigation and full article reading
- [x] Run portal rule tests and verify deployed matter/status timeline triggers and portal sign-in screen
- [x] Prepared Contact page, appointment form and Tanzania search updates for requested publication
- [x] Tanzania-focused homepage, Legal Insights and case study search wording, metadata, internal links and verification
- [x] Per-testimonial SEO metadata (title, description, Open Graph) + JSON-LD
- [x] Per-sector SEO metadata (title, description, Open Graph) + BreadcrumbList JSON-LD
- [x] Dedicated practice area pages at /practice-areas/:slug
- [x] Consultation time picker with EAT slots + visitor timezone conversion
- [x] Admin login (/admin/login) + dashboard (/admin): appointments, testimonial moderation, practice area editing
- [x] Client story submissions saved as "pending" for approval; only approved stories show publicly
- [x] Dedicated contact page at /contact (office, phone, WhatsApp, email, map, partners, appointment form) linked from navbar and footer
- [x] Connect new enquiries to portal account setup, automatic matters and status timelines; verified enquiry saving, portal navigation and automatic timeline writes

## Blocked / waiting
- [ ] Verify portal password-reset email delivery — temporary test addresses cannot receive mail; password-change form was verified
- [ ] Google Business listing — needs exact office street address, postcode and whether clients can visit
- [ ] Appointment status emails (received / confirmed / cancelled) — needs a verified email domain the firm owns (e.g. Afrcaradvocates.com). Once verified, templates + send triggers get wired up.

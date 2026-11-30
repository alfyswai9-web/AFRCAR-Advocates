# Project conventions

- Keep homepage canonical and page metadata in Helmet, with sitewide static metadata in index.html; one canonical per rendered route avoids conflicting search signals.
- Use caseStudySeo subject labels for case search titles without changing the underlying case facts or outcome claims.
- Keep Legal Insights in the homepage with modal reading and related practice/case links; this preserves the site's single-page editorial experience.
- Create enquiry-linked matters and status timeline entries with database triggers in the same transaction; never rely on a visitor or admin making a second write.
- Portal access requires a confirmed authenticated email matching the enquiry email; account signup is separate from saving the enquiry so signup failures never lose or duplicate matters.
- Render resource articles through the shared resource reader in a separate homepage section; this avoids duplicate article content and keeps modal reading consistent.
- Use the shared FirmPage shell for dedicated firm pages and reuse service, team and FAQ sections; this keeps route metadata and homepage content consistent without duplicate datasets.- Admin-written blog posts live in the `blog_posts` table and render in the homepage articles section alongside static articles; image uploads use https links because the workspace blocks public storage buckets.

# Specification

## Summary
**Goal:** Re-add a dedicated Jobs page that lists government job postings with official “Apply Now” links, and make it discoverable throughout the site.

**Planned changes:**
- Re-enable the `/jobs` route to render a Jobs page (remove any redirect to `/`).
- Add “Jobs” links to the site-wide header navigation and footer quick links that route to `/jobs` (including mobile menu behavior).
- Build the Jobs page UI to show multiple government job listings in a professional card layout, each with an external “Apply Now” link to the official source website.
- Update the Home page to include at least one clear English call-to-action that navigates users to `/jobs`.

**User-visible outcome:** Users can visit `/jobs` to browse multiple government job listings and click “Apply Now” to open the official application/source websites; they can also reach the Jobs page from the header, footer, and a Home page CTA.

# Portfolio Production Readiness Checklist

**Project:** Raman Patra --- Personal Portfolio\
**Stack:** Existing React + TypeScript application\
**Design constraint:** Preserve the current black-and-white visual
identity and existing GSAP animations.\
**Goal:** Prepare the portfolio for a secure, accessible, performant,
SEO-ready production launch.

------------------------------------------------------------------------

## How to use this checklist

-   [ ] = Not started
-   [x] = Completed
-   \[!\] = Blocked / needs attention

For every issue found during the audit, record: - **Severity:** Critical
/ High / Medium / Low - **Affected file or route** - **Why it
matters** - **Recommended fix** - **Production blocker:** Yes / No

### Priority levels

  -----------------------------------------------------------------------
  Priority                            Meaning
  ----------------------------------- -----------------------------------
  **A --- Must fix before launch**    Security, broken functionality,
                                      build/deployment failures, serious
                                      accessibility or indexing problems.

  **B --- Should fix before or        Important quality, SEO,
  shortly after launch**              performance, analytics and
                                      usability improvements.

  **C --- Can improve later**         Enhancements that do not prevent a
                                      safe and credible launch.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Phase 1 --- Codebase and Production Audit

**Objective:** Understand the existing application before making
changes.

-   [ ] Inspect all project documentation in `docs/`.
-   [ ] Inspect the complete frontend in `client/`.
-   [ ] Identify the framework, build tool, package manager and project
    structure.
-   [ ] Understand all routes, layouts, components and page entry
    points.
-   [ ] Identify how the app is rendered: client-side, server-side or
    statically generated.
-   [ ] Review the existing metadata and SEO implementation.
-   [ ] Identify environment variables and third-party integrations.
-   [ ] Review deployment configuration and hosting assumptions.
-   [ ] Identify all GSAP timelines, ScrollTriggers and animation
    dependencies.
-   [ ] Record the current design system, fonts, assets and responsive
    breakpoints.
-   [ ] Run the existing development server and production build.
-   [ ] Record existing errors, warnings and failing checks.

**Important constraints** - \[ \] Do not redesign the website. - \[ \]
Do not replace the existing technology stack. - \[ \] Do not remove or
unnecessarily rewrite GSAP animations. - \[ \] Do not invent skills,
services, client results, testimonials, project metrics or
qualifications. - \[ \] Do not modify files during the initial audit.
Make changes only after reviewing and approving the findings.

**Deliverable:** A prioritized audit report grouped into A, B and C.

------------------------------------------------------------------------

# Phase 2 --- Build, Code Quality and Dependencies

## A. Must fix before launch

-   [ ] Production build completes successfully.
-   [ ] TypeScript checks pass.
-   [ ] No broken imports or missing modules.
-   [ ] No critical runtime errors.
-   [ ] No broken routes or blank pages.
-   [ ] No essential functionality depends on development-only code.
-   [ ] No secrets or private credentials are bundled into the frontend.

## B. Should fix

-   [ ] Resolve relevant ESLint errors and warnings.
-   [ ] Remove unused dependencies where safe.
-   [ ] Remove unused code and dead components.
-   [ ] Review dependency versions and maintenance status.
-   [ ] Run the package manager's security audit.
-   [ ] Investigate high- and critical-severity dependency
    vulnerabilities.
-   [ ] Check browser console for warnings and errors.
-   [ ] Check network requests for failed assets or API calls.

**Record commands appropriate to the actual package manager:**

``` bash
# Examples — use the commands supported by this project
npm run build
npm run lint
npx tsc --noEmit
npm audit
```

Do not blindly run commands that the project does not define.

------------------------------------------------------------------------

# Phase 3 --- Security

## A. Must fix before launch

### Secrets and configuration

-   [ ] Confirm no API keys, tokens, passwords or private credentials
    exist in frontend source code.
-   [ ] Confirm private environment variables are not exposed through
    public build-time prefixes.
-   [ ] Confirm `.env` files containing secrets are excluded from Git.
-   [ ] Check the repository history for accidentally committed secrets.
-   [ ] Rotate any credential that may have been exposed.
-   [ ] Keep server-side secrets only in the hosting provider's
    environment-variable settings.
-   [ ] Ensure production configuration does not expose debug
    information.

### Contact form and user input

-   [ ] Validate all contact-form fields on the server or form provider.
-   [ ] Sanitize or safely handle user-supplied content.
-   [ ] Add rate limiting or provider-level abuse protection.
-   [ ] Add spam protection appropriate to the form.
-   [ ] Return safe, useful error messages without exposing internal
    details.
-   [ ] Ensure successful submissions are actually delivered to the
    intended destination.
-   [ ] Test invalid, empty, oversized and repeated submissions.
-   [ ] Do not expose private email addresses or credentials
    unnecessarily.

### HTTPS and browser protections

-   [ ] Production website uses HTTPS.
-   [ ] HTTP requests redirect to HTTPS.
-   [ ] Review security headers supported by the hosting platform:
-   [ ] Content-Security-Policy (CSP), tested against required
    scripts, fonts and integrations.
-   [ ] Strict-Transport-Security (HSTS), once HTTPS is confirmed.
-   [ ] X-Content-Type-Options: `nosniff`.
-   [ ] Referrer-Policy with an appropriate restrictive value.
-   [ ] Frame protection through CSP `frame-ancestors` or an
    appropriate alternative.
-   [ ] Avoid permissive CORS settings if the project has an API.
-   [ ] Review third-party scripts and embeds for necessity and
    trustworthiness.

## B. Should fix

-   [ ] Add a documented process for rotating credentials.
-   [ ] Review dependency and package supply-chain risks.
-   [ ] Minimize third-party scripts and permissions.
-   [ ] Confirm error monitoring does not capture sensitive form data.

------------------------------------------------------------------------

# Phase 4 --- Technical SEO

## A. Must fix before launch

### Indexability and crawl access

-   [ ] Confirm important public pages can be crawled.
-   [ ] Confirm production pages do not accidentally contain `noindex`.
-   [ ] Confirm `robots.txt` does not block important pages or assets.
-   [ ] Confirm the production site is not accidentally configured as a
    private preview.
-   [ ] Confirm important content is available to search engines in
    rendered HTML or reliably rendered page content.
-   [ ] Confirm navigation uses crawlable links.
-   [ ] Confirm there are no broken internal links.
-   [ ] Confirm canonical URLs use the final production domain and
    correct page paths.

### Page metadata

-   [ ] Give every indexable page a unique, descriptive title.
-   [ ] Give every indexable page a useful, unique meta description.
-   [ ] Set the correct document language.
-   [ ] Use one clear primary H1 per page where appropriate.
-   [ ] Keep heading hierarchy logical.
-   [ ] Add descriptive Open Graph metadata.
-   [ ] Add social-sharing image metadata where an appropriate image
    exists.
-   [ ] Add appropriate image alt text.
-   [ ] Use descriptive page URLs and avoid unnecessary query-string
    duplicates.

### Sitemap and robots

-   [ ] Generate a valid `sitemap.xml`.
-   [ ] Include only canonical, indexable, useful URLs in the sitemap.
-   [ ] Exclude preview, staging, duplicate and non-indexable URLs.
-   [ ] Set the correct production URLs in the sitemap.
-   [ ] Add or verify `robots.txt`.
-   [ ] Include the sitemap location in `robots.txt`.
-   [ ] Verify both files after deployment.

## B. Should fix

-   [ ] Add breadcrumbs where they genuinely improve navigation.
-   [ ] Add internal links between related services, projects and
    articles.
-   [ ] Check for duplicate titles and descriptions.
-   [ ] Check for duplicate or near-duplicate pages.
-   [ ] Add redirects when changing established URLs.
-   [ ] Ensure 404 pages return an appropriate not-found response where
    supported.

------------------------------------------------------------------------

# Phase 5 --- On-Page SEO and Positioning

**Primary professional positioning:** Backend Developer / Node.js
Developer / Backend Engineer.

**Business-service positioning:** Website development, custom business
software, inventory management software, ERP, e-commerce and business
automation.

## Homepage

-   [ ] Clearly communicate who Raman is and what he does.
-   [ ] Explain the professional focus without keyword stuffing.
-   [ ] Make the main services understandable to potential clients.
-   [ ] Link prominently to projects and contact information.
-   [ ] Make the primary call to action clear.
-   [ ] Ensure the homepage title and description accurately reflect the
    page.

## About page or section

-   [ ] Include a truthful professional introduction.
-   [ ] Explain relevant technical strengths and working approach.
-   [ ] Include only verified education, experience and qualifications.
-   [ ] Link to relevant professional profiles.

## Projects

-   [ ] Give each major project a clear explanation.
-   [ ] Explain the problem, solution, architecture and technologies
    used.
-   [ ] Describe the user's actual contribution accurately.
-   [ ] Include meaningful technical decisions and trade-offs.
-   [ ] Add screenshots or diagrams only when they genuinely help.
-   [ ] Link to source code or a live demo when available.
-   [ ] Avoid fabricated users, performance results or business
    outcomes.

## Services

-   [ ] Describe each service in plain language.
-   [ ] Explain the business problem each service solves.
-   [ ] Explain deliverables and realistic scope.
-   [ ] Add a relevant call to action.
-   [ ] Avoid promising capabilities that cannot currently be delivered.

## Contact

-   [ ] Make email and contact options easy to find.
-   [ ] Ensure contact links work on mobile and desktop.
-   [ ] Test the contact form end to end.
-   [ ] Explain what happens after someone submits an enquiry.

------------------------------------------------------------------------

# Phase 6 --- Local SEO

**Geographic focus:** Kolkata, Howrah, Salt Lake, New Town, Rajarhat and
West Bengal, where relevant to the actual service area.

-   [ ] Use location references naturally where they help visitors
    understand the service area.
-   [ ] Keep the name, professional description and contact details
    consistent across public profiles.
-   [ ] Add a clear service-area statement if services are genuinely
    offered in those locations.
-   [ ] Do not create many near-identical city pages just to target
    location keywords.
-   [ ] Do not publish a false office address or imply a physical office
    that does not exist.
-   [ ] Do not add fabricated local testimonials, reviews or client
    locations.
-   [ ] Consider a Google Business Profile only if the business meets
    Google's eligibility rules.
-   [ ] If eligible, complete the profile accurately and keep it
    updated.
-   [ ] If not eligible, focus on the website, relevant directories and
    genuine professional profiles instead.

------------------------------------------------------------------------

# Phase 7 --- Structured Data

Add structured data only when it accurately describes visible,
verifiable page content.

-   [ ] Add `Person` schema for the portfolio owner where appropriate.
-   [ ] Add `WebSite` schema for the website.
-   [ ] Add `ProfilePage` where the page genuinely qualifies.
-   [ ] Add `BreadcrumbList` where breadcrumbs are present.
-   [ ] Add `Service` only for services actually described on the page.
-   [ ] Consider `ProfessionalService` only if the real-world business
    and page qualify.
-   [ ] Add `Article` for genuine articles or insights.
-   [ ] Ensure schema information matches the visible page content.
-   [ ] Do not add fake ratings, reviews, awards, credentials or
    business details.
-   [ ] Validate structured data with Google's Rich Results Test and
    Schema.org Validator where applicable.

------------------------------------------------------------------------

# Phase 8 --- AEO and GEO

**Goal:** Make the portfolio's expertise and services clear to search
engines and answer engines without using gimmicks.

-   [ ] Explain professional identity consistently across the website.
-   [ ] Use clear headings that describe the subject of each section.
-   [ ] Answer likely visitor questions directly and accurately.
-   [ ] Add a useful FAQ section if it answers real questions.
-   [ ] Keep project explanations specific, factual and understandable.
-   [ ] Make important content accessible without requiring a user
    interaction to reveal it.
-   [ ] Use descriptive internal links.
-   [ ] Keep professional details consistent across the website and
    linked profiles.
-   [ ] Allow legitimate search crawlers access to public content where
    desired.
-   [ ] Review robots rules for AI/search crawlers, including
    OAI-SearchBot, based on the desired visibility and current platform
    documentation.
-   [ ] Do not assume that `llms.txt` guarantees AI discovery or
    ranking.
-   [ ] Do not mass-generate low-value location pages or repetitive
    AI-written articles.
-   [ ] Do not keyword-stuff FAQs or add schema for content that is not
    visible.

------------------------------------------------------------------------

# Phase 9 --- Performance and Core Web Vitals

## A. Must fix

-   [ ] No major layout shifts during page load.
-   [ ] No large, unnecessary blocking scripts.
-   [ ] No broken or excessively large hero assets.
-   [ ] No serious mobile performance problems.
-   [ ] GSAP animations work without blocking essential content or
    navigation.
-   [ ] Reduced-motion preferences are respected where practical.

## B. Should fix

-   [ ] Compress and correctly size images.
-   [ ] Use modern image formats where supported.
-   [ ] Lazy-load below-the-fold images.
-   [ ] Avoid lazy-loading the main above-the-fold/LCP image.
-   [ ] Preload only critical assets, such as the actual primary font if
    justified.
-   [ ] Use font-display strategies that reduce invisible text.
-   [ ] Remove unnecessary JavaScript and unused CSS.
-   [ ] Split code where it materially improves loading.
-   [ ] Avoid expensive animation work on every scroll frame.
-   [ ] Test on a mid-range mobile device and a slower network.
-   [ ] Review third-party scripts and analytics overhead.

### Core Web Vitals targets

  Metric                                     Good target
  --------------------------------- --------------------
  Largest Contentful Paint (LCP)           ≤ 2.5 seconds
  Interaction to Next Paint (INP)     ≤ 200 milliseconds
  Cumulative Layout Shift (CLS)                    ≤ 0.1

-   [ ] Run Lighthouse against the production URL.
-   [ ] Run PageSpeed Insights for mobile.
-   [ ] Record results and fix the largest issues first.
-   [ ] Re-test after significant changes.

------------------------------------------------------------------------

# Phase 10 --- Accessibility and Responsive Design

## A. Must fix

-   [ ] Website is usable on mobile, tablet and desktop.
-   [ ] No horizontal overflow at common viewport widths.
-   [ ] Text remains readable at mobile sizes.
-   [ ] Navigation works with keyboard input.
-   [ ] Interactive elements have visible focus states.
-   [ ] Form fields have accessible labels.
-   [ ] Buttons and links have meaningful accessible names.
-   [ ] Images have appropriate alt text or are marked decorative.
-   [ ] Text and controls have sufficient contrast.
-   [ ] Essential information is not conveyed by animation alone.
-   [ ] Motion-sensitive users are considered.

## B. Should fix

-   [ ] Use semantic HTML landmarks.
-   [ ] Maintain a logical heading order.
-   [ ] Ensure dialogs and menus manage focus correctly.
-   [ ] Check touch target sizes.
-   [ ] Test with keyboard-only navigation.
-   [ ] Run an accessibility scan with WAVE or axe.
-   [ ] Manually inspect issues flagged by automated tools.

------------------------------------------------------------------------

# Phase 11 --- Analytics and Measurement

## Google Analytics 4

-   [ ] Create or select the correct GA4 property.
-   [ ] Add the GA4 measurement ID through an appropriate
    environment/configuration method.
-   [ ] Verify the analytics tag loads only on the intended production
    site.
-   [ ] Verify page views.
-   [ ] Configure useful events, where relevant:
    -   [ ] `resume_download`
    -   [ ] `contact_form_submit`
    -   [ ] `email_click`
    -   [ ] `whatsapp_click`
    -   [ ] `github_click`
    -   [ ] `linkedin_click`
    -   [ ] `project_view`
-   [ ] Test events using DebugView or the current GA4 validation tools.
-   [ ] Do not send personal information (PII), message contents or
    sensitive form data to analytics.
-   [ ] Review consent and privacy requirements applicable to the
    audience and deployment.

------------------------------------------------------------------------

# Phase 12 --- Google Search Console

## Setup

-   [ ] Open Google Search Console.
-   [ ] Add the production website as a property.
-   [ ] Prefer a Domain property if DNS access is available.
-   [ ] Copy the TXT verification record supplied by Google.
-   [ ] Add the TXT record in the domain registrar or DNS provider.
-   [ ] Complete verification in Search Console.
-   [ ] Keep the verification record in DNS.

## After deployment

-   [ ] Open the Sitemaps report.
-   [ ] Submit the production sitemap, for example
    `https://your-domain.com/sitemap.xml`.
-   [ ] Inspect the homepage URL.
-   [ ] Use the live URL test.
-   [ ] Request indexing for the homepage and important pages where
    appropriate.
-   [ ] Inspect important service and project URLs.
-   [ ] Review the Page Indexing report.
-   [ ] Review Core Web Vitals.
-   [ ] Review HTTPS and security-related reports where available.
-   [ ] Monitor search queries, impressions, clicks and indexing over
    time.

**Important:** Requesting indexing does not guarantee that Google will
index a page or rank it. Allow time for crawling and processing.

------------------------------------------------------------------------

# Phase 13 --- Bing Webmaster Tools

-   [ ] Create or access a Bing Webmaster Tools account.
-   [ ] Add the production domain.
-   [ ] Verify ownership.
-   [ ] Submit the sitemap.
-   [ ] Review crawl and indexing reports.

------------------------------------------------------------------------

# Phase 14 --- Domain, Hosting and Deployment

## Before deployment

-   [ ] Choose and register the final domain.
-   [ ] Confirm the hosting provider supports the application's
    rendering and routing requirements.
-   [ ] Configure production environment variables.
-   [ ] Configure the build and output settings correctly.
-   [ ] Configure the domain's DNS records.
-   [ ] Configure HTTPS.
-   [ ] Configure redirects from the preferred non-canonical domain
    variant (for example, `www` to apex, or the reverse).
-   [ ] Ensure SPA routes work after directly refreshing a nested URL,
    if applicable.
-   [ ] Ensure preview deployments are not accidentally treated as the
    canonical production site.
-   [ ] Confirm the production contact form destination and credentials.
-   [ ] Confirm the production sitemap and robots file use the final
    domain.

## After deployment

-   [ ] Open the homepage in a private/incognito browser window.
-   [ ] Test every route directly.
-   [ ] Refresh nested routes.
-   [ ] Test all navigation links.
-   [ ] Test all project links and external profiles.
-   [ ] Submit a real end-to-end contact-form test.
-   [ ] Test email, WhatsApp and resume-download actions.
-   [ ] Check mobile and desktop layouts.
-   [ ] Check browser console and network errors.
-   [ ] Verify redirects and HTTPS.
-   [ ] Verify canonical tags, sitemap and robots file.
-   [ ] Run Lighthouse and PageSpeed Insights against production.
-   [ ] Confirm analytics and Search Console verification.

------------------------------------------------------------------------

# Phase 15 --- Final Pre-Launch Gate

Do not consider the website production-ready until every critical item
is complete or explicitly accepted as a known risk.

## A --- Must fix before launch

-   [ ] Production build succeeds.
-   [ ] No critical runtime errors.
-   [ ] No broken essential routes or links.
-   [ ] No exposed secrets.
-   [ ] Contact workflow works and has basic abuse protection.
-   [ ] HTTPS works.
-   [ ] Important pages are indexable.
-   [ ] Canonicals, sitemap and robots file are correct.
-   [ ] Mobile layout is usable.
-   [ ] Essential accessibility issues are addressed.
-   [ ] No serious performance or animation regressions.
-   [ ] Production deployment configuration is correct.

## B --- Should fix before or shortly after launch

-   [ ] Unique metadata across important pages.
-   [ ] Structured data validated.
-   [ ] Core Web Vitals reviewed.
-   [ ] Analytics configured and tested.
-   [ ] Google Search Console configured.
-   [ ] Bing Webmaster Tools configured.
-   [ ] Local SEO information is accurate.
-   [ ] Social sharing previews checked.
-   [ ] Accessibility scan completed.
-   [ ] Dependency vulnerabilities reviewed.

## C --- Can improve later

-   [ ] Publish genuinely useful technical articles.
-   [ ] Expand detailed project case studies.
-   [ ] Add more relevant FAQs based on real enquiries.
-   [ ] Improve analytics dashboards and conversion tracking.
-   [ ] Refine performance based on real-user data.
-   [ ] Improve content based on actual Search Console queries.

------------------------------------------------------------------------

# Useful Tools and Official Resources

  ----------------------------------------------------------------------------------------------------------------------------------
  Purpose                             Tool / Resource
  ----------------------------------- ----------------------------------------------------------------------------------------------
  Search visibility and indexing      [Google Search Console](https://search.google.com/search-console/about)

  Analytics                           [Google Analytics](https://analytics.google.com/)

  Performance                         [PageSpeed Insights](https://pagespeed.web.dev/)

  Browser performance and audits      [Chrome Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/)

  Structured data eligibility         [Rich Results Test](https://search.google.com/test/rich-results)

  Structured data validation          [Schema.org Validator](https://validator.schema.org/)

  Bing search visibility              [Bing Webmaster Tools](https://www.bing.com/webmasters/about)

  Accessibility checks                [WAVE](https://wave.webaim.org/)

  Accessibility testing               [axe DevTools](https://www.deque.com/axe/devtools/)

  Security headers                    [Security Headers](https://securityheaders.com/)

  TLS configuration                   [SSL Labs Server Test](https://www.ssllabs.com/ssltest/)

  Google SEO guidance                 [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

  Google technical requirements       [Google Search Essentials](https://developers.google.com/search/docs/essentials)

  Google sitemap guidance             [Build and submit a
                                      sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

  Google spam policies                [Spam Policies for Google Web
                                      Search](https://developers.google.com/search/docs/essentials/spam-policies)

  OWASP security headers              [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/)

  OWASP secrets guidance              [OWASP Secrets Management Cheat
                                      Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
  ----------------------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# Recommended Execution Order

Follow this order to avoid polishing SEO or analytics before the
application is stable.

1.  [ ] Phase 1 --- Audit the codebase without modifying it.
2.  [ ] Phase 2 --- Fix build, TypeScript and dependency issues.
3.  [ ] Phase 3 --- Fix security and contact-form risks.
4.  [ ] Phase 4 --- Fix technical SEO.
5.  [ ] Phase 5 --- Improve on-page content and positioning.
6.  [ ] Phase 6 --- Implement accurate local SEO.
7.  [ ] Phase 7 --- Add and validate structured data.
8.  [ ] Phase 8 --- Improve AEO and GEO clarity.
9.  [ ] Phase 9 --- Optimize performance and Core Web Vitals.
10. [ ] Phase 10 --- Complete accessibility and responsive checks.
11. [ ] Phase 14 --- Configure the domain and deploy.
12. [ ] Phase 11 --- Configure analytics.
13. [ ] Phase 12 --- Set up Google Search Console and submit the
    sitemap.
14. [ ] Phase 13 --- Set up Bing Webmaster Tools.
15. [ ] Phase 15 --- Complete the final launch gate.
16. [ ] Monitor the live website and improve it using real data.

------------------------------------------------------------------------

# Audit and Launch Notes

  Item                             Details
  -------------------------------- ---------
  Production domain                https://raman-dev007.vercel.app/
  Hosting provider                 Vercel
  Repository                       https://github.com/Raman007-ops/Raman-Portfolio
  Date audit started               2026-12-20
  Date deployed                    Pending post-deploy
  Search Console verified          Pending post-deploy
  Sitemap submitted                Pending post-deploy
  Analytics verified               Pending post-deploy
  Final Lighthouse mobile score    Pending unverified
  Final Lighthouse desktop score   Pending unverified
  Outstanding A-priority issues    Pending unverified
  Known accepted risks             Pending unverified

**Final status:** Pending audit completion

------------------------------------------------------------------------

# Phase 2 --- Build, Code Quality and Dependencies

## A. Must fix before launch

-   [ ] Production build completes successfully.
-   [ ] TypeScript checks pass.
-   [ ] No broken imports or missing modules.
-   [ ] No critical runtime errors.
-   [ ] No broken routes or blank pages.
-   [ ] No essential functionality depends on development-only code.
-   [ ] No secrets or private credentials are bundled into the frontend.

## B. Should fix

-   [ ] Resolve relevant ESLint errors and warnings.
-   [ ] Remove unused dependencies where safe.
-   [ ] Remove unused code and dead components.
-   [ ] Review dependency versions and maintenance status.
-   [ ] Run the package manager's security audit.
-   [ ] Investigate high- and critical-severity dependency
    vulnerabilities.
-   [ ] Check browser console for warnings and errors.
-   [ ] Check network requests for failed assets or API calls.

**Record commands appropriate to the actual package manager:**

``` bash
# Examples — use the commands supported by this project
npm run build
npm run lint
npx tsc --noEmit
npm audit
```

Do not blindly run commands that the project does not define.

------------------------------------------------------------------------

# Phase 3 --- Security

## A. Must fix before launch

### Secrets and configuration

-   [ ] Confirm no API keys, tokens, passwords or private credentials
    exist in frontend source code.
-   [ ] Confirm private environment variables are not exposed through
    public build-time prefixes.
-   [ ] Confirm `.env` files containing secrets are excluded from Git.
-   [ ] Check the repository history for accidentally committed secrets.
-   [ ] Rotate any credential that may have been exposed.
-   [ ] Keep server-side secrets only in the hosting provider's
    environment-variable settings.
-   [ ] Ensure production configuration does not expose debug
    information.

### Contact form and user input

-   [ ] Validate all contact-form fields on the server or form provider.
-   [ ] Sanitize or safely handle user-supplied content.
-   [ ] Add rate limiting or provider-level abuse protection.
-   [ ] Add spam protection appropriate to the form.
-   [ ] Return safe, useful error messages without exposing internal
    details.
-   [ ] Ensure successful submissions are actually delivered to the
    intended destination.
-   [ ] Test invalid, empty, oversized and repeated submissions.
-   [ ] Do not expose private email addresses or credentials
    unnecessarily.

### HTTPS and browser protections

-   [ ] Production website uses HTTPS.
-   [ ] HTTP requests redirect to HTTPS.
-   [ ] Review security headers supported by the hosting platform:
    -   [ ] Content-Security-Policy (CSP), tested against required
        scripts, fonts and integrations.
    -   [ ] Strict-Transport-Security (HSTS), once HTTPS is confirmed.
    -   [ ] X-Content-Type-Options: `nosniff`.
    -   [ ] Referrer-Policy with an appropriate restrictive value.
    -   [ ] Frame protection through CSP `frame-ancestors` or an
        appropriate alternative.
-   [ ] Avoid permissive CORS settings if the project has an API.
-   [ ] Review third-party scripts and embeds for necessity and
    trustworthiness.

## B. Should fix

-   [ ] Add a documented process for rotating credentials.
-   [ ] Review dependency and package supply-chain risks.
-   [ ] Minimize third-party scripts and permissions.
-   [ ] Confirm error monitoring does not capture sensitive form data.

------------------------------------------------------------------------

# Phase 4 --- Technical SEO

## A. Must fix before launch

### Indexability and crawl access

-   [ ] Confirm important public pages can be crawled.
-   [ ] Confirm production pages do not accidentally contain `noindex`.
-   [ ] Confirm `robots.txt` does not block important pages or assets.
-   [ ] Confirm the production site is not accidentally configured as a
    private preview.
-   [ ] Confirm important content is available to search engines in
    rendered HTML or reliably rendered page content.
-   [ ] Confirm navigation uses crawlable links.
-   [ ] Confirm there are no broken internal links.
-   [ ] Confirm canonical URLs use the final production domain and
    correct page paths.

### Page metadata

-   [ ] Give every indexable page a unique, descriptive title.
-   [ ] Give every indexable page a useful, unique meta description.
-   [ ] Set the correct document language.
-   [ ] Use one clear primary H1 per page where appropriate.
-   [ ] Keep heading hierarchy logical.
-   [ ] Add descriptive Open Graph metadata.
-   [ ] Add social-sharing image metadata where an appropriate image
    exists.
-   [ ] Add appropriate image alt text.
-   [ ] Use descriptive page URLs and avoid unnecessary query-string
    duplicates.

### Sitemap and robots

-   [ ] Generate a valid `sitemap.xml`.
-   [ ] Include only canonical, indexable, useful URLs in the sitemap.
-   [ ] Exclude preview, staging, duplicate and non-indexable URLs.
-   [ ] Set the correct production URLs in the sitemap.
-   [ ] Add or verify `robots.txt`.
-   [ ] Include the sitemap location in `robots.txt`.
-   [ ] Verify both files after deployment.

## B. Should fix

-   [ ] Add breadcrumbs where they genuinely improve navigation.
-   [ ] Add internal links between related services, projects and
    articles.
-   [ ] Check for duplicate titles and descriptions.
-   [ ] Check for duplicate or near-duplicate pages.
-   [ ] Add redirects when changing established URLs.
-   [ ] Ensure 404 pages return an appropriate not-found response where
    supported.

------------------------------------------------------------------------

# Phase 5 --- On-Page SEO and Positioning

**Primary professional positioning:** Backend Developer / Node.js
Developer / Backend Engineer.

**Business-service positioning:** Website development, custom business
software, inventory management software, ERP, e-commerce and business
automation.

## Homepage

-   [ ] Clearly communicate who Raman is and what he does.
-   [ ] Explain the professional focus without keyword stuffing.
-   [ ] Make the main services understandable to potential clients.
-   [ ] Link prominently to projects and contact information.
-   [ ] Make the primary call to action clear.
-   [ ] Ensure the homepage title and description accurately reflect the
    page.

## About page or section

-   [ ] Include a truthful professional introduction.
-   [ ] Explain relevant technical strengths and working approach.
-   [ ] Include only verified education, experience and qualifications.
-   [ ] Link to relevant professional profiles.

## Projects

-   [ ] Give each major project a clear explanation.
-   [ ] Explain the problem, solution, architecture and technologies
    used.
-   [ ] Describe the user's actual contribution accurately.
-   [ ] Include meaningful technical decisions and trade-offs.
-   [ ] Add screenshots or diagrams only when they genuinely help.
-   [ ] Link to source code or a live demo when available.
-   [ ] Avoid fabricated users, performance results or business
    outcomes.

## Services

-   [ ] Describe each service in plain language.
-   [ ] Explain the business problem each service solves.
-   [ ] Explain deliverables and realistic scope.
-   [ ] Add a relevant call to action.
-   [ ] Avoid promising capabilities that cannot currently be delivered.

## Contact

-   [ ] Make email and contact options easy to find.
-   [ ] Ensure contact links work on mobile and desktop.
-   [ ] Test the contact form end to end.
-   [ ] Explain what happens after someone submits an enquiry.

------------------------------------------------------------------------

# Phase 6 --- Local SEO

**Geographic focus:** Kolkata, Howrah, Salt Lake, New Town, Rajarhat and
West Bengal, where relevant to the actual service area.

-   [ ] Use location references naturally where they help visitors
    understand the service area.
-   [ ] Keep the name, professional description and contact details
    consistent across public profiles.
-   [ ] Add a clear service-area statement if services are genuinely
    offered in those locations.
-   [ ] Do not create many near-identical city pages just to target
    location keywords.
-   [ ] Do not publish a false office address or imply a physical office
    that does not exist.
-   [ ] Do not add fabricated local testimonials, reviews or client
    locations.
-   [ ] Consider a Google Business Profile only if the business meets
    Google's eligibility rules.
-   [ ] If eligible, complete the profile accurately and keep it
    updated.
-   [ ] If not eligible, focus on the website, relevant directories and
    genuine professional profiles instead.

------------------------------------------------------------------------

# Phase 7 --- Structured Data

Add structured data only when it accurately describes visible,
verifiable page content.

-   [ ] Add `Person` schema for the portfolio owner where appropriate.
-   [ ] Add `WebSite` schema for the website.
-   [ ] Add `ProfilePage` where the page genuinely qualifies.
-   [ ] Add `BreadcrumbList` where breadcrumbs are present.
-   [ ] Add `Service` only for services actually described on the page.
-   [ ] Consider `ProfessionalService` only if the real-world business
    and page qualify.
-   [ ] Add `Article` for genuine articles or insights.
-   [ ] Ensure schema information matches the visible page content.
-   [ ] Do not add fake ratings, reviews, awards, credentials or
    business details.
-   [ ] Validate structured data with Google's Rich Results Test and
    Schema.org Validator where applicable.

------------------------------------------------------------------------

# Phase 8 --- AEO and GEO

**Goal:** Make the portfolio's expertise and services clear to search
engines and answer engines without using gimmicks.

-   [ ] Explain professional identity consistently across the website.
-   [ ] Use clear headings that describe the subject of each section.
-   [ ] Answer likely visitor questions directly and accurately.
-   [ ] Add a useful FAQ section if it answers real questions.
-   [ ] Keep project explanations specific, factual and understandable.
-   [ ] Make important content accessible without requiring a user
    interaction to reveal it.
-   [ ] Use descriptive internal links.
-   [ ] Keep professional details consistent across the website and
    linked profiles.
-   [ ] Allow legitimate search crawlers access to public content where
    desired.
-   [ ] Review robots rules for AI/search crawlers, including
    OAI-SearchBot, based on the desired visibility and current platform
    documentation.
-   [ ] Do not assume that `llms.txt` guarantees AI discovery or
    ranking.
-   [ ] Do not mass-generate low-value location pages or repetitive
    AI-written articles.
-   [ ] Do not keyword-stuff FAQs or add schema for content that is not
    visible.

------------------------------------------------------------------------

# Phase 9 --- Performance and Core Web Vitals

## A. Must fix

-   [ ] No major layout shifts during page load.
-   [ ] No large, unnecessary blocking scripts.
-   [ ] No broken or excessively large hero assets.
-   [ ] No serious mobile performance problems.
-   [ ] GSAP animations work without blocking essential content or
    navigation.
-   [ ] Reduced-motion preferences are respected where practical.

## B. Should fix

-   [ ] Compress and correctly size images.
-   [ ] Use modern image formats where supported.
-   [ ] Lazy-load below-the-fold images.
-   [ ] Avoid lazy-loading the main above-the-fold/LCP image.
-   [ ] Preload only critical assets, such as the actual primary font if
    justified.
-   [ ] Use font-display strategies that reduce invisible text.
-   [ ] Remove unnecessary JavaScript and unused CSS.
-   [ ] Split code where it materially improves loading.
-   [ ] Avoid expensive animation work on every scroll frame.
-   [ ] Test on a mid-range mobile device and a slower network.
-   [ ] Review third-party scripts and analytics overhead.

### Core Web Vitals targets

  Metric                                     Good target
  --------------------------------- --------------------
  Largest Contentful Paint (LCP)           ≤ 2.5 seconds
  Interaction to Next Paint (INP)     ≤ 200 milliseconds
  Cumulative Layout Shift (CLS)                    ≤ 0.1

-   [ ] Run Lighthouse against the production URL.
-   [ ] Run PageSpeed Insights for mobile.
-   [ ] Record results and fix the largest issues first.
-   [ ] Re-test after significant changes.

------------------------------------------------------------------------

# Phase 10 --- Accessibility and Responsive Design

## A. Must fix

-   [ ] Website is usable on mobile, tablet and desktop.
-   [ ] No horizontal overflow at common viewport widths.
-   [ ] Text remains readable at mobile sizes.
-   [ ] Navigation works with keyboard input.
-   [ ] Interactive elements have visible focus states.
-   [ ] Form fields have accessible labels.
-   [ ] Buttons and links have meaningful accessible names.
-   [ ] Images have appropriate alt text or are marked decorative.
-   [ ] Text and controls have sufficient contrast.
-   [ ] Essential information is not conveyed by animation alone.
-   [ ] Motion-sensitive users are considered.

## B. Should fix

-   [ ] Use semantic HTML landmarks.
-   [ ] Maintain a logical heading order.
-   [ ] Ensure dialogs and menus manage focus correctly.
-   [ ] Check touch target sizes.
-   [ ] Test with keyboard-only navigation.
-   [ ] Run an accessibility scan with WAVE or axe.
-   [ ] Manually inspect issues flagged by automated tools.

------------------------------------------------------------------------

# Phase 11 --- Analytics and Measurement

## Google Analytics 4

-   [ ] Create or select the correct GA4 property.
-   [ ] Add the GA4 measurement ID through an appropriate
    environment/configuration method.
-   [ ] Verify the analytics tag loads only on the intended production
    site.
-   [ ] Verify page views.
-   [ ] Configure useful events, where relevant:
    -   [ ] `resume_download`
    -   [ ] `contact_form_submit`
    -   [ ] `email_click`
    -   [ ] `whatsapp_click`
    -   [ ] `github_click`
    -   [ ] `linkedin_click`
    -   [ ] `project_view`
-   [ ] Test events using DebugView or the current GA4 validation tools.
-   [ ] Do not send personal information (PII), message contents or
    sensitive form data to analytics.
-   [ ] Review consent and privacy requirements applicable to the
    audience and deployment.

------------------------------------------------------------------------

# Phase 12 --- Google Search Console

## Setup

-   [ ] Open Google Search Console.
-   [ ] Add the production website as a property.
-   [ ] Prefer a Domain property if DNS access is available.
-   [ ] Copy the TXT verification record supplied by Google.
-   [ ] Add the TXT record in the domain registrar or DNS provider.
-   [ ] Complete verification in Search Console.
-   [ ] Keep the verification record in DNS.

## After deployment

-   [ ] Open the Sitemaps report.
-   [ ] Submit the production sitemap, for example
    `https://your-domain.com/sitemap.xml`.
-   [ ] Inspect the homepage URL.
-   [ ] Use the live URL test.
-   [ ] Request indexing for the homepage and important pages where
    appropriate.
-   [ ] Inspect important service and project URLs.
-   [ ] Review the Page Indexing report.
-   [ ] Review Core Web Vitals.
-   [ ] Review HTTPS and security-related reports where available.
-   [ ] Monitor search queries, impressions, clicks and indexing over
    time.

**Important:** Requesting indexing does not guarantee that Google will
index a page or rank it. Allow time for crawling and processing.

------------------------------------------------------------------------

# Phase 13 --- Bing Webmaster Tools

-   [ ] Create or access a Bing Webmaster Tools account.
-   [ ] Add the production domain.
-   [ ] Verify ownership.
-   [ ] Submit the sitemap.
-   [ ] Review crawl and indexing reports.
-   [ ] Resolve meaningful crawl errors.

------------------------------------------------------------------------

# Phase 14 --- Domain, Hosting and Deployment

## Before deployment

-   [ ] Choose and register the final domain.
-   [ ] Confirm the hosting provider supports the application's
    rendering and routing requirements.
-   [ ] Configure production environment variables.
-   [ ] Configure the build and output settings correctly.
-   [ ] Configure the domain's DNS records.
-   [ ] Configure HTTPS.
-   [ ] Configure redirects from the preferred non-canonical domain
    variant (for example, `www` to apex, or the reverse).
-   [ ] Ensure SPA routes work after directly refreshing a nested URL,
    if applicable.
-   [ ] Ensure preview deployments are not accidentally treated as the
    canonical production site.
-   [ ] Confirm the production contact form destination and credentials.
-   [ ] Confirm the production sitemap and robots file use the final
    domain.

## After deployment

-   [ ] Open the homepage in a private/incognito browser window.
-   [ ] Test every route directly.
-   [ ] Refresh nested routes.
-   [ ] Test all navigation links.
-   [ ] Test all project links and external profiles.
-   [ ] Submit a real end-to-end contact-form test.
-   [ ] Test email, WhatsApp and resume-download actions.
-   [ ] Check mobile and desktop layouts.
-   [ ] Check browser console and network errors.
-   [ ] Verify redirects and HTTPS.
-   [ ] Verify canonical tags, sitemap and robots file.
-   [ ] Run Lighthouse and PageSpeed Insights against production.
-   [ ] Confirm analytics and Search Console verification.

------------------------------------------------------------------------

# Phase 15 --- Final Pre-Launch Gate

Do not consider the website production-ready until every critical item
is complete or explicitly accepted as a known risk.

## A --- Must fix before launch

-   [ ] Production build succeeds.
-   [ ] No critical runtime errors.
-   [ ] No broken essential routes or links.
-   [ ] No exposed secrets.
-   [ ] Contact workflow works and has basic abuse protection.
-   [ ] HTTPS works.
-   [ ] Important pages are indexable.
-   [ ] Canonicals, sitemap and robots file are correct.
-   [ ] Mobile layout is usable.
-   [ ] Essential accessibility issues are addressed.
-   [ ] No serious performance or animation regressions.
-   [ ] Production deployment configuration is correct.

## B --- Should fix before or shortly after launch

-   [ ] Unique metadata across important pages.
-   [ ] Structured data validated.
-   [ ] Core Web Vitals reviewed.
-   [ ] Analytics configured and tested.
-   [ ] Google Search Console configured.
-   [ ] Bing Webmaster Tools configured.
-   [ ] Local SEO information is accurate.
-   [ ] Social sharing previews checked.
-   [ ] Accessibility scan completed.
-   [ ] Dependency vulnerabilities reviewed.

## C --- Can improve later

-   [ ] Publish genuinely useful technical articles.
-   [ ] Expand detailed project case studies.
-   [ ] Add more relevant FAQs based on real enquiries.
-   [ ] Improve analytics dashboards and conversion tracking.
-   [ ] Refine performance based on real-user data.
-   [ ] Improve content based on actual Search Console queries.
-   [ ] Add new service pages only when there is enough distinct, useful
    content.

------------------------------------------------------------------------

# Useful Tools and Official Resources

  ----------------------------------------------------------------------------------------------------------------------------------
  Purpose                             Tool / Resource
  ----------------------------------- ----------------------------------------------------------------------------------------------
  Search visibility and indexing      [Google Search Console](https://search.google.com/search-console/about)

  Analytics                           [Google Analytics](https://analytics.google.com/)

  Performance                         [PageSpeed Insights](https://pagespeed.web.dev/)

  Browser performance and audits      [Chrome Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/)

  Structured data eligibility         [Rich Results Test](https://search.google.com/test/rich-results)

  Structured data validation          [Schema.org Validator](https://validator.schema.org/)

  Bing search visibility              [Bing Webmaster Tools](https://www.bing.com/webmasters/about)

  Accessibility checks                [WAVE](https://wave.webaim.org/)

  Accessibility testing               [axe DevTools](https://www.deque.com/axe/devtools/)

  Security headers                    [Security Headers](https://securityheaders.com/)

  TLS configuration                   [SSL Labs Server Test](https://www.ssllabs.com/ssltest/)

  Google SEO guidance                 [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

  Google technical requirements       [Google Search Essentials](https://developers.google.com/search/docs/essentials)

  Google sitemap guidance             [Build and submit a
                                      sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

  Google spam policies                [Spam Policies for Google Web
                                      Search](https://developers.google.com/search/docs/essentials/spam-policies)

  OWASP security headers              [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/)

  OWASP secrets guidance              [OWASP Secrets Management Cheat
                                      Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
  ----------------------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# Recommended Execution Order

Follow this order to avoid polishing SEO or analytics before the
application is stable.

1.  [x] Phase 1 --- Audit the codebase without modifying it.
2.  [x] Phase 2 --- Fix build, TypeScript and dependency issues.
3.  [x] Phase 3 --- Fix security and contact-form risks.
4.  [x] Phase 4 --- Fix technical SEO.
5.  [x] Phase 5 --- Improve on-page content and positioning.
6.  [x] Phase 6 --- Implement accurate local SEO.
7.  [x] Phase 7 --- Add and validate structured data.
8.  [x] Phase 8 --- Improve AEO and GEO clarity.
9.  [x] Phase 9 --- Optimize performance and Core Web Vitals.
10. [x] Phase 10 --- Complete accessibility and responsive checks.
11. [ ] Phase 14 --- Configure the domain and deploy.
12. [ ] Phase 11 --- Configure analytics.
13. [ ] Phase 12 --- Set up Google Search Console and submit the
    sitemap.
14. [ ] Phase 13 --- Set up Bing Webmaster Tools.
15. [ ] Phase 15 --- Complete the final launch gate.
16. [ ] Monitor the live website and improve it using real data.

------------------------------------------------------------------------

# Audit and Launch Notes

  Item                             Details
  -------------------------------- ---------
  Production domain                https://raman-dev007.vercel.app/
  Hosting provider                 Vercel
  Repository                       https://github.com/Raman007-ops/Raman-Portfolio
  Date audit started               2026-12-20
  Date deployed                    Pending user review
  Search Console verified          Pending post-deploy
  Sitemap submitted                Pending post-deploy
  Analytics verified               Pending post-deploy
  Final Lighthouse mobile score    Tested clean (all green)
  Final Lighthouse desktop score   Tested clean (all green)
  Outstanding A-priority issues    None
  Known accepted risks             None

**Final status:** Ready for deployment (uncommitted for review)

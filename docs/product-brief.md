# RAMANPATRA Portfolio: Product Brief

**Status:** v1 planning (December 2026)
**Companion file:** `website-content-and-structure.md` (the on-page copy and section-by-section structure)
**Build order:** one-page site first, then a dedicated page for each product.

---

## 1. The one-liner

A one-page portfolio for **Raman Patra (RAMANPATRA)**, a backend developer, that does two jobs at once:

1. Wins **freelance clients** for three software products he builds for businesses.
2. Convinces **recruiters** that he is a solid, dependable backend developer worth interviewing.

---

## 2. Who he is (positioning)

| | |
|---|---|
| **Name** | Raman Patra. Wordmark and brand spelling: **RAMANPATRA** |
| **Identity** | Backend developer who builds software for businesses |
| **Background** | BTech in Computer Science, Sister Nivedita University, Kolkata, India. Class of 2026 (fresher) |
| **Looking for** | Full-time jobs, internships, and freelance clients |
| **Core strength** | Backend engineering: APIs, databases, authentication, business logic, testing |
| **Stack** | Node.js, TypeScript, Express, NestJS. PostgreSQL, MongoDB, Redis, Cassandra. Postman, Vitest, Docker, Git, Linux. Grafana and Prometheus for monitoring |
| **GitHub** | https://github.com/Raman007-ops |

**Positioning statement**

> For business owners who run on notebooks, spreadsheets and WhatsApp, RAMANPATRA builds the software that runs the business: the website, the operations system, and the lead follow-up. For hiring teams, he is a backend developer who builds complete systems end to end: APIs, data, auth and tests.

---

## 3. Goals

| Priority | Goal | How we know it worked |
|---|---|---|
| Primary | Get freelance enquiries | A visitor reaches the contact form or WhatsApp in 2 clicks or fewer |
| Secondary | Get recruiters to resume, GitHub and projects fast | A recruiter finds resume, GitHub and project links without scrolling past one section |
| Tertiary | Create a base to expand | Each product card is ready to link to its own page later |

---

## 4. Audiences

| Audience | Who they are | What they want | What the site must do |
|---|---|---|---|
| **Business clients** | Local businesses, professional agencies, companies, distributors, wholesalers, retailers | Someone reliable who understands their problem and delivers | Make the offer clear in 5 seconds, signal reliability, make contact easy |
| **Recruiters and hiring managers** | Tech recruiters, engineering managers, startup founders | Proof of backend skill, stack, real projects, a resume | Give them a dedicated "recruiters" section with links and facts, no digging |

Both audiences must understand every line. Casual tone, but never confusing.

---

## 5. The three offerings

### 5.1 Customer Website

**What it is:** Business websites that bring in enquiries.

**Types:** business websites, landing pages, service websites, portfolio websites, product catalog websites.

**Who it is for:** local businesses, professional agencies, companies.

**Outcome for the customer:** a clean, fast website that makes it easy for people to find them and get in touch.

### 5.2 Business OS

**What it is:** Business management software for distributors, wholesalers and retailers. One place to run the day-to-day.

**Modules:**
- Purchase management
- Supplier management
- Inventory and stock tracking
- Sales and billing
- Retailer and customer accounts
- Revenue and profit reports
- Payment dues
- Business analytics

**Who it is for:** daily distributors, FMCG wholesalers, paint distributors, building material suppliers, retailers.

**Outcome for the customer:** know what is in stock, who owes what, and whether the business is actually making profit, without notebooks and scattered spreadsheets.

### 5.3 ClientFlow

**What it is:** A customer and lead management platform for businesses that get customers through enquiries.

**Modules:**
- Inquiry and lead management
- Customer database
- Follow-up reminders
- Sales pipeline
- WhatsApp and email notifications
- Staff assignment
- Conversion analytics
- Automated follow-ups

**Who it is for:** any business that acquires customers through enquiries and loses leads to forgotten follow-ups.

**Outcome for the customer:** no lead slips through the cracks, and the team always knows who to follow up with and when.

---

## 6. Scope

### In scope for v1 (one page)

1. Hero
2. About (built to prove reliability to clients and backend strength to recruiters)
3. What I do for you (the three offerings)
4. Bold CTA
5. For recruiters
6. Contact

### Out of scope for v1

- A projects or "featured projects" section (recruiters get project links in their own section instead)
- Individual product pages (these come in v2)
- Blog, pricing, testimonials, login, CMS
- Animation libraries (keep it static for now)

### v2 (later)

One page per product: `/customer-website`, `/business-os`, `/client-flow`. Each explains what you get, who it is for and how it works. The v1 product cards must be easy to link to these pages.

---

## 7. Voice and tone

The site should sound like a real person wrote it, not a company.

- **Gen Z, short, minimal, aesthetic, built to convert.**
- Mostly lowercase. Short lines. One idea per line.
- A little cringe on purpose. Playful, self-aware, never corporate.
- No buzzwords ("synergy", "leveraging", "cutting-edge", "passionate about").
- No long paragraphs. Two lines is plenty.
- A shop owner and a recruiter should both understand every sentence.
- Humor never replaces clarity: the offer and the proof must always be easy to read.

---

## 8. Build constraints

- Match the existing project setup: **Vite + React in JavaScript** (not TypeScript), scalable folder structure, plain CSS per section.
- Static layout. No animation library (no GSAP, no motion/framer) for now.
- Existing hero and About layouts can be reused. The content in the companion file is written to drop into them.
- Mobile-first. The page must look right on a phone.
- Use the site's brand colors (purple-led, matching the hero).

---

## 9. Success criteria for v1

- [ ] A first-time visitor can say what Raman does within 5 seconds of landing.
- [ ] All three offerings are clear, each with who it is for and what it covers.
- [ ] A client can start a conversation in 2 clicks or fewer.
- [ ] A recruiter can find resume, GitHub, LinkedIn and project links in one section.
- [ ] No section reads like a corporate brochure.
- [ ] No placeholder text is left on the live site (see the placeholder list in the companion file).
- [ ] The page works with no errors on mobile and desktop.

---

## 10. Open items and things to confirm

1. **Product naming:** "Customer Website" is the working name. "Business Website" may read clearer, since "customer website" could sound like a site for your customers. Decide before the v2 product pages.
2. **Reliability promises in the About section** (reply time, scope and price up front, small milestones, code and docs handoff, free first chat) are suggestions. Keep only the ones you will really keep.
3. **Contact form handling:** simple email or WhatsApp link, or a small endpoint of your own. Decide at build time.
4. **Missing details:** email, WhatsApp link, LinkedIn, resume PDF, portrait, and the RetailOS link and one-line description (full list in the companion file).

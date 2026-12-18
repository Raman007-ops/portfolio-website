# RAMANPATRA Portfolio: Website Content and Structure

**Version:** v1, one-page site
**Companion file:** `product-brief.md` (goals, audiences, offerings, scope)

---

## 0. How to read this file

- Text inside blockquotes (`>`) is **on-page copy**, ready to use as written.
- `[BRACKETED_CAPS]` is a **placeholder**. Fill it before launch (full list in section 11).
- The copy is casual on purpose. Do not "professionalise" it.
- Layout notes assume the existing hero grid and About structure. The content drops straight into them.

---

## 1. Sitemap

### v1: one page

| Order | Section | Anchor id | Its job |
|---|---|---|---|
| 1 | Hero | `#top` | Say who he is and what he does. Get a click. |
| 2 | About | `#about` | Prove reliability to clients and backend strength to recruiters |
| 3 | What I do for you | `#what-i-do` | Show the three offerings |
| 4 | Bold CTA | `#lets-build` | Turn interest into a conversation |
| 5 | For recruiters | `#recruiters` | Give recruiters everything in one place |
| 6 | Contact | `#contact` | Make it easy to reach him |

There is **no projects section**. Recruiters get project links inside section 5.

### v2: later

| Page | Path |
|---|---|
| Customer Website | `/customer-website` |
| Business OS | `/business-os` |
| ClientFlow | `/client-flow` |

---

## 2. Global elements

### 2.1 Navigation (sticky, minimal)

- **Left:** wordmark **RAMANPATRA** (links to `#top`)
- **Links:** `about` · `what i do` · `recruiters` · `contact`
- **Button:** `let's talk` (links to `#contact`)
- **Mobile:** collapse the links into a simple menu. Keep the `let's talk` button visible.

### 2.2 Footer

> RAMANPATRA · backend developer
> made in kolkata. powered by chai. probably.
> © 2026

Links: GitHub · LinkedIn · email.

### 2.3 Page meta

- **Title:** `RAMANPATRA | backend developer for businesses`
- **Description:** `Raman Patra builds websites, business management software and lead tools for businesses. Open to jobs, internships and freelance projects.`
- **Language:** English

### 2.4 Copy rules

| Do | Don't |
|---|---|
| Lowercase, short lines | Corporate phrases ("passionate", "leverage", "cutting-edge") |
| One idea per line | Paragraphs longer than 2 lines |
| Playful and self-aware | Slang so heavy a shop owner gets lost |
| Name the real problem (lost leads, messy stock) | Vague promises ("transform your business") |
| Keep claims true | Invent numbers, clients or years of experience |

---

## 3. Section 1: Hero (`#top`)

**Job:** In 5 seconds, say who he is, what he does, and what to click.

**Layout:** Text on the left (full height). Portrait top right. Availability card bottom right.

### Copy

**Tag line**
> RAMANPATRA · backend developer

**Headline** (recommended)
> i build the software your business runs on.

Alternatives:
> websites, billing, leads. i build the backend of your business.

> your business, but automated. (you're welcome.)

**Supporting text**
> hey, i'm raman. i build websites, inventory + billing systems and lead tools for businesses. less chaos, more customers.

**Buttons**

| Button | Style | Goes to |
|---|---|---|
| `let's build something →` | Primary | `#contact` |
| `i'm a recruiter 👀` | Secondary | `#recruiters` |

**Availability card**
> ● open to work
> jobs · internships · freelance
> based in kolkata, india

**Portrait:** `[PORTRAIT_IMAGE]`
Alt text: `Raman Patra, backend developer`

---

## 4. Section 2: About (`#about`)

**Job:** Tell clients he is reliable. Tell recruiters he is a very good backend developer. This is not a basic bio.

**Layout:** Keep the existing three-word structure with the photo in the circle. Each big word gets a short caption **under** it (never over the photo). Below that, two columns: one for clients, one for recruiters.

### 4.1 Three big words, with captions

**WHO I AM**
> raman. backend developer from kolkata. i build whole backends: auth, databases, real-time stuff, the lot.

**WHAT I DO**
> i build the part of your software nobody sees but everybody feels. when it works, you forget it's there. that's the goal.

**HOW I WORK**
> scope first. small milestones. honest updates. tested code. docs you can actually read. i don't ghost.

### 4.2 Two columns

**Column A: hiring me for your business?**
> what you can count on:
> - i tell you the scope and price before i write a line of code
> - you see progress in small milestones, not one big reveal at the end
> - i test what i build, so it doesn't break on day 2
> - you get the code and the docs. no hostage situations.
> - i reply. fast. (aiming for within [REPLY_TIME])

**Column B: hiring me for your team?**
> the short version:
> - backend-first: apis, auth, databases, business logic
> - node.js · typescript · express · nestjs
> - postgresql · mongodb · redis · cassandra
> - postman · vitest · docker · git · linux
> - grafana + prometheus for monitoring
> - built full backends end to end (see the recruiters section ↓)
> - btech cs '26, sister nivedita university, kolkata

**Link under Column B:** `see my work ↓` (goes to `#recruiters`)

> Note: the Column A promises are suggestions. Keep only the ones you will really keep.

---

## 5. Section 3: What I do for you (`#what-i-do`)

**Job:** Show the three offerings clearly. Each card says what it is, who it is for and what is inside.

**Layout:** Three cards in a row on desktop, stacked on mobile. Same structure in every card.

**Section heading**
> what i can do for you

**Sub-heading**
> three things. pick one. or all three, i don't judge.

### Card 01: Customer Website

> **01 · customer website**
> your online front desk.
>
> a website that actually brings in customers, not one that just sits there looking pretty.
>
> **for:** local businesses · agencies · companies
>
> **what i build:**
> - business websites
> - landing pages
> - service websites
> - portfolio websites
> - product catalog websites
>
> `see what you get →`

### Card 02: Business OS

> **02 · business os**
> run the whole business from one screen.
>
> ditch the notebooks and the 14 excel sheets. stock, billing, suppliers and profit, all in one place.
>
> **for:** daily distributors · fmcg wholesalers · paint distributors · building material suppliers · retailers
>
> **what's inside:**
> - purchases + suppliers
> - inventory + stock tracking
> - sales + billing
> - retailer + customer accounts
> - revenue + profit reports
> - payment dues
> - business analytics
>
> `see what you get →`

### Card 03: ClientFlow

> **03 · clientflow**
> never lose a lead again.
>
> every enquiry tracked, every follow-up reminded. so leads stop slipping through the cracks.
>
> **for:** any business that gets customers through enquiries
>
> **what's inside:**
> - lead management + customer database
> - follow-up reminders + automated follow-ups
> - sales pipeline
> - whatsapp + email notifications
> - staff assignment
> - conversion analytics
>
> `see what you get →`

**Card button behavior**

| Version | `see what you get →` does this |
|---|---|
| v1 | Scrolls to `#contact` and pre-selects that product in the "i need" dropdown |
| v2 | Links to the product's own page (`/customer-website`, `/business-os`, `/client-flow`) |

**Line under the cards**
> not sure which one you need? tell me your problem. i'll tell you.

Button: `tell me your problem →` (goes to `#contact`)

---

## 6. Section 4: Bold CTA (`#lets-build`)

**Job:** The loudest thing on the page. Turn interest into a message.

**Layout:** Full-width block. Inverted or high-contrast background in the brand colors. Huge type. Centered. Nothing else competes with it.

**Headline**
> got a business idea?
> let's turn it into something real.

**Supporting text**
> tell me what you're building, or what's driving you crazy about how you run things right now. i'll reply with a plan, not a sales pitch.

**Buttons**

| Button | Style | Goes to |
|---|---|---|
| `start a project →` | Primary | `#contact` |
| `or just whatsapp me` | Secondary | `[WHATSAPP_LINK]` |

**Small line under the buttons**
> free to talk. no pressure. no jargon.

---

## 7. Section 5: For recruiters (`#recruiters`)

**Job:** Give recruiters everything fast, in text. This is **not** a featured projects section. It should feel like a quick note from a real person.

**Layout:** One simple block. A heading, a short intro, a quick-facts list, a row of links, and three project lines.

**Heading**
> are you a recruiter? 👀

**Intro**
> hi!! skip the scroll. here's everything you need.

**Quick facts**
> - **role:** backend developer (fresher, btech cs '26)
> - **based in:** kolkata, india
> - **stack:** node.js · typescript · express · nestjs · postgresql · mongodb · redis
> - **open to:** full-time roles + internships

**Links**

| Label | URL |
|---|---|
| `resume ↗` | `[RESUME_PDF_URL]` |
| `github ↗` | https://github.com/Raman007-ops |
| `linkedin ↗` | `[LINKEDIN_URL]` |
| `email me ↗` | `mailto:[EMAIL]` |

**Things i've built** (three plain text lines, each with a link)
> - **projectflow:** a multi-tenant project management saas. i built the whole backend: auth, organizations, tasks, comments, invites, real-time notifications. `github ↗`
> - **securebrowserguard:** a browser extension that catches suspicious and malicious links before you click them. `github ↗`
> - **retailos:** [RETAILOS_ONE_LINER] `github ↗`

Links:

| Project | URL |
|---|---|
| ProjectFlow | https://github.com/Raman007-ops/project_manageent-saas |
| SecureBrowserGuard | https://github.com/Raman007-ops/phishing-detection-Extension |
| RetailOS | `[RETAILOS_REPO_URL]` |

**Closing line**
> yes, i'm actually open to work. no, this isn't a bit.
> ps: the resume is a real pdf. your ats can relax. 📄

---

## 8. Section 6: Contact (`#contact`)

**Job:** Make reaching out effortless for both audiences.

**Layout:** Heading and short intro on the left, form on the right (stacked on mobile). Direct links under the form.

**Heading**
> say hi 👋

**Intro**
> got a project? a job? an internship? or just a weird idea? drop it here.

### Form fields

| Field | Type | Required | Notes |
|---|---|---|---|
| name | Text | Yes | |
| email or whatsapp | Text | Yes | Placeholder: `where should i reply?` |
| i need | Dropdown | Yes | Options below |
| message | Textarea | Yes | Max 500 characters. Placeholder: `tell me what's going on...` |

**"i need" options**
- a customer website
- business os
- clientflow
- a hire (job or internship)
- just saying hi

**Submit button:** `send it →`

**Success message**
> got it. i'll reply within [REPLY_TIME]. go touch some grass in the meantime. 🌱

**Error message**
> something broke on my end (ironic, i know). email me at [EMAIL] instead.

### Direct links

| Label | URL |
|---|---|
| `email` | `mailto:[EMAIL]` |
| `whatsapp` | `[WHATSAPP_LINK]` |
| `linkedin` | `[LINKEDIN_URL]` |
| `github` | https://github.com/Raman007-ops |

**Form handling (decide at build time):** either open the visitor's email or WhatsApp with the message pre-filled, or post to a small endpoint of your own. Do not build more than what is chosen.

---

## 9. Button and link map

| Button | Location | Destination |
|---|---|---|
| `let's talk` | Nav | `#contact` |
| `let's build something →` | Hero | `#contact` |
| `i'm a recruiter 👀` | Hero | `#recruiters` |
| `see my work ↓` | About | `#recruiters` |
| `see what you get →` | Each product card | `#contact` with that product pre-selected (v2: product page) |
| `tell me your problem →` | Under product cards | `#contact` |
| `start a project →` | Bold CTA | `#contact` |
| `or just whatsapp me` | Bold CTA | `[WHATSAPP_LINK]` |
| `send it →` | Contact form | Form handling (section 8) |

---

## 10. Responsive and quality notes

- **Mobile-first.** One column on phones. Cards stack. Buttons are at least 44px tall.
- **Static.** No animation library. Smooth scrolling between anchors is fine.
- **Contrast.** Text stays readable on every brand-colored background.
- **Accessibility.** One `h1` (the hero headline), a logical heading order, alt text on the portrait, visible focus states, labels on every form field.
- **Performance.** Compress the portrait and background images.
- **Links.** Every external link opens in a new tab with `rel="noopener noreferrer"`.

### Planned v2 structure for each product page

Each page (`/customer-website`, `/business-os`, `/client-flow`) follows the same outline. The content is written later.

1. Hero: product name, one-line promise, CTA
2. The problem it solves
3. What you get (the module list, one by one)
4. Who it is for
5. How it works (3 simple steps)
6. FAQ
7. Bold CTA and contact

---

## 11. Placeholders to fill before launch

| Placeholder | Used in | What it is |
|---|---|---|
| `[PORTRAIT_IMAGE]` | Hero, About | Raman's portrait photo |
| `[EMAIL]` | Recruiters, Contact, Footer | Contact email |
| `[WHATSAPP_LINK]` | Bold CTA, Contact | WhatsApp link, e.g. `https://wa.me/<number>` |
| `[LINKEDIN_URL]` | Recruiters, Contact, Footer | LinkedIn profile URL |
| `[RESUME_PDF_URL]` | Recruiters | Link to the resume PDF |
| `[RETAILOS_REPO_URL]` | Recruiters | GitHub link for RetailOS |
| `[RETAILOS_ONE_LINER]` | Recruiters | One sentence on what RetailOS does |
| `[REPLY_TIME]` | About, Contact | Reply time he commits to, e.g. `24 hours` |

**Promises to confirm before publishing** (these are suggestions, not facts):

- Replies within the stated reply time
- Scope and price agreed before work starts
- Progress shared in small milestones
- Code and docs handed over at the end
- A free first conversation

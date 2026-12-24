# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** individual donors outside Ethiopia with no personal link to Tigray. They arrive not knowing the organization, and often not knowing the region. They need to understand who GHR is, what it does and why it can be trusted before they get in touch or give.

**Also served by existing pages:** volunteers, partner organizations and businesses, job seekers, and people in Tigray looking for help or contact details. English, Amharic and Tigrinya readers are all supported.

## Product Purpose

The public website of Generous Hands of Relief (GHR), a humanitarian nonprofit based in Mekelle, Tigray, Ethiopia. It explains the organization and its programs, publishes stories from the field, and gives people ways to support the work.

**Success:** a visitor makes contact, by email or phone, to give, partner or volunteer. Donations and newsletter sign-ups are supporting goals.

## Positioning

GHR is run by local people: founded, led and staffed by people from the communities it serves in Tigray.

## Operating Context

- Visitors reach GHR by email (info@generoushandsofrelief.org), by phone (+251 989 270 024), or at Kebele 17, Hadinet sub-city, Salem Building, Mekelle.
- Without `SITE.donateUrl`, the donate form opens an email pledge. Without `SITE.newsletterEndpoint`, sign-up also opens an email. Both are empty today, so every conversion path currently ends in a message to GHR.
- Staff edit stories and programs in the browser through `admin.html`, which publishes to GitHub.

## Capabilities and Constraints

- Eight programs: Nutrition, Health, WASH, MHPSS, Education, Protection, Livelihood, Development Programs.
- Work is based in Mekelle and Adigrat and surrounding areas, including sites for internally displaced people.
- The site states that GHR is in a resource mobilization phase, working in selected zones of Tigray and seeking grants and partners to reach the needed scale. Do not imply larger reach.
- Plain HTML, CSS and vanilla JS, with no build step. The strict Content Security Policy must stay intact (see `CLAUDE.md`).
- Interface text is translated by exact English string, so changing English copy requires updating `i18n.js`. Story and program content entered in the admin is mostly English only.
- Gift amounts are shown in US dollars.

**Undecided:** the online giving page and the newsletter service.

## Brand Commitments

- Full name: **Generous Hands of Relief**. The official short name is **GHR** (confirmed by the owner; it is the name on the Tigray Bureau of Health certificate). The site text was changed from "GHOR" to match; code names such as `window.GHOR` keep the old form.
- Existing logo files: `images/ghof 150x50.svg`, `images/ghof 150x50 all white svg.svg`, `images/ghor80px.svg`.
- Stated values: restoring hope, neutrality and independence, secular identity, inclusivity, integrity, humanity, impartiality, self-reliance, accountability, innovation.

## Evidence on Hand

**Available**
- Official NGO registration in Ethiopia (confirmed by the owner). The number and certificate are not in the repository; request them before publishing details.
- Certificate of recognition from the Tigray Bureau of Health for the nOPV2 polio vaccination campaign (`program-data.js`, Health).
- Specific published results: unconditional cash assistance for 50 displaced people in Adigrat, funded by private individual donors (September 2026); cash support for 20 high-achieving schoolgirls in Adigrat (December 2026); a network of 75+ active volunteers.
- Field stories in `stories-data.js` and photos in `images/` and `images/uploads/`. The owner confirms consent is on record for everyone shown or named.

**Absent: do not fabricate or imply**
- Financial statements, annual reports, or figures for how each gift is spent.
- Donor testimonials, charity ratings, or tax-deductibility claims.
- Leadership names and portraits: the leadership section on `who-we-are.html` has no people in it.

## Product Principles

1. **Earn trust before asking.** Assume the visitor has never heard of GHR.
2. **Show local ownership.** Let the people, places and voices in Tigray make the case.
3. **Specific over sweeping.** Use a dated, located, real result rather than a broad claim.
4. **Be honest about scale.** Say what GHR does now and what it is seeking support to do.
5. **Always leave a clear way to make contact.** Reaching a real person should be easy from any page.

## Accessibility & Inclusion

No formal standard has been set. Existing commitments to preserve: three languages, including Ethiopic script; reduced-motion, Data Saver and 2G handling on the home hero; and a visitor-chosen dark mode.

# Vitora UX Audit

Baseline inspected on 2026-07-14.

## Repository Reality

- Area: Technical foundation
- Current observation: The workspace was a Create React App JavaScript site for SID Productions, not a Vitora Next.js repository.
- Severity: Critical
- Customer impact: Existing experience could not communicate Vitora, Vitora Ready, systems, quality or purchase confidence.
- Brand impact: No Vitora parent-brand architecture existed.
- Conversion impact: No Vitora product discovery, product page, cart or commerce model existed.
- Accessibility impact: Existing app had unrelated routes and no Vitora-specific interaction review.
- Recommended solution: Convert the repo to a Next.js TypeScript Vitora implementation with typed content and commerce abstraction.
- Implement now or later: Now.

## Five-Second Comprehension

- Area: Homepage
- Current observation: No Vitora homepage existed. The old app opened with unrelated production-company content.
- Severity: Critical
- Customer impact: Visitors could not understand what Vitora is or what is available.
- Brand impact: Parent vitality positioning absent.
- Conversion impact: Vitora Ready had no purchase path.
- Accessibility impact: No Vitora headings or page landmarks.
- Recommended solution: Lead with “Health is the first luxury,” explain modern vitality systems immediately, and place Vitora Ready as available now within the first screen.
- Implement now or later: Now.

## Parent Brand Versus Launch Product

- Area: Brand architecture
- Current observation: No system model existed.
- Severity: High
- Customer impact: Customers could not understand future breadth or Ready’s role.
- Brand impact: Risk of becoming only a men’s capsule brand if Ready is over-weighted.
- Conversion impact: Without Ready prominence, launch product demand is weakened.
- Recommended solution: Present Ready first and dominant, then show Daily, Women’s and Mineral systems as coming soon.
- Implement now or later: Now.

## Consumer Decision Journey

- Area: Product education
- Current observation: Missing product page, formula explanation, objections, warnings, and purchase reassurance.
- Severity: Critical
- Customer impact: High uncertainty about what the product is, what it does not promise and how to buy.
- Brand impact: Without restraint, supplement claims could feel exaggerated.
- Conversion impact: No add-to-bag path or purchase-option clarity.
- Accessibility impact: Dense product facts need semantic sections and accordions.
- Recommended solution: Build a Vitora Ready product page with what it is, support areas, ingredient roles, warnings, purchase options and visible placeholders for unverified facts.
- Implement now or later: Now.

## Ecommerce Conversion

- Area: Purchase controls
- Current observation: No ecommerce model existed.
- Severity: Critical
- Customer impact: No price, availability, purchase option, cart or checkout expectation.
- Conversion impact: Zero commerce readiness.
- Recommended solution: Add mock commerce data, Shopify-ready adapter, purchase panel, cart drawer and full cart route. Avoid fake scarcity, fake reviews and misleading subscription defaults.
- Implement now or later: Now.

## Trust

- Area: Verification
- Current observation: No certification, testing, batch, sourcing or manufacturing system existed.
- Severity: High
- Customer impact: Premium supplement buyers need proof, not decoration.
- Brand impact: Trust must come from transparent gaps as well as verified data.
- Conversion impact: Unverified trust badges would increase suspicion.
- Recommended solution: Add Our Standard modules and keep missing data marked as source placeholders.
- Implement now or later: Now.

## Content Hierarchy

- Area: Narrative
- Current observation: Brief contains enough content for many sections, but blindly converting all sections would produce a long, repetitive homepage.
- Severity: Medium
- Customer impact: Overload would reduce clarity.
- Brand impact: Editorial restraint would weaken.
- Conversion impact: CTA competition would rise.
- Recommended solution: Combine philosophy, method, quality and upcoming systems into a smaller number of high-signal chapters.
- Implement now or later: Now.

## Mobile Experience

- Area: Responsive UX
- Current observation: Old app had no Vitora mobile purchase journey.
- Severity: High
- Customer impact: Mobile visitors need immediate brand clarity, product visibility and simple nav.
- Accessibility impact: Touch targets and horizontal overflow require explicit design.
- Recommended solution: Mobile-first layout, full-screen menu, swipeable system cards, non-tiny text and accessible cart drawer.
- Implement now or later: Now.

## Accessibility

- Area: WCAG 2.2 AA
- Current observation: Vitora interactions were absent.
- Severity: High
- Customer impact: Keyboard and screen-reader users need semantic navigation, forms, accordions and drawers.
- Recommended solution: Add skip link, semantic headings, accessible menu state, labelled forms, visible focus, reduced-motion rules and accessible accordion controls.
- Implement now or later: Now.

## Performance

- Area: Frontend architecture
- Current observation: CRA baseline carried obsolete dependencies and client-only routing.
- Severity: Medium
- Customer impact: Slower route handling and weaker SEO.
- Brand impact: Premium perception suffers when the site feels generic or heavy.
- Recommended solution: Use Next App Router, server components by default and small client islands only for menu, cart, purchase, forms and quiz.
- Implement now or later: Now.

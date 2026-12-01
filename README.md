# ServeQuest

**Plan service events your whole club can actually join.** A web app that helps student organizations of 15–100 people discover real group volunteer opportunities, learn why each cause matters, and plan the whole day, from team splits and rides to a ready-to-send email to the organization.

**Live prototype:** [YOUR-USERNAME.github.io/ServeQuest](https://YOUR-USERNAME.github.io/ServeQuest/) · **Source code:** [github.com/YOUR-USERNAME/ServeQuest](https://github.com/YOUR-USERNAME/ServeQuest) · **Demo video:** [ServeQuest Demo Video](#demo-video)

## Team

- Your Name
- Teammate (with instructor permission)

## The Problem

### Why it matters

Volunteering builds stronger communities and gives people a sense of purpose and connection, but Americans are doing less of it than they used to. According to AmeriCorps and the U.S. Census Bureau, the national formal volunteering rate was **30.0% in 2019**, dropped to **23.2% in 2021** during the pandemic, and rebounded only to **28.3% in 2023**, still below pre-pandemic levels ([AmeriCorps CEV data, 2017–2023](https://americorps.gov/sites/default/files/document/2024-12/Final%20PPT_%20FY25%20AmeriCorps%20Webinar%201_Taking%20the%20Pulse%20of%20Our%20Nation%27s%20Civic%20Health_508.pdf)). The Census Bureau notes the 2023 rate remains 1.7 percentage points below pre-pandemic levels ([Census Bureau](https://www.census.gov/library/stories/2024/11/civic-engagement-and-volunteerism.html)).

Young people are the most willing: in 2023, people ages 16–17 had the highest formal volunteering rate of any age group, at 34.1% ([AmeriCorps via PR Newswire](https://prnewswire.com/news-releases/americorps-the-state-of-volunteering-and-civic-life-in-america-302315771.html)). Student organizations are one of the most natural ways to channel that willingness into action, since they already have members, leaders and a reason to meet.

### The specific problem we're addressing

When a student organization tries to do service together, the tools work against it:

1. **Volunteer tools are built for individuals.** Sites like VolunteerMatch list opportunities one person at a time. A club leader with 60 members has to open each listing to see if a group can come at all.
2. **Group size is the hidden deal-breaker.** Many partners cap how many volunteers they can host. For example, Habitat for Humanity East Bay/Silicon Valley says a typical build day needs 20–25 volunteers, so it can rarely organize groups larger than 25 ([Habitat EBSV](https://www.habitatebsv.org/get-involved/faith-and-community-groups)). Other affiliates cap team builds at 10–20 people ([Habitat Portland Region](https://habitatportlandregion.org/?p=117)). A club of 60 doesn't fit, and nothing tells the leader how to split up.
3. **Planning for 15–100 people is real logistics.** Leaders need to figure out shifts, drivers, vans or buses, waivers, minimum ages, how far ahead to contact the organization (Feed My Starving Children asks for about 12 weeks; [FMSC](https://www.fmsc.org/get-involved/host-a-mobilepack-event)), and what to say when they reach out. Student leaders change every year, so this knowledge is often lost.
4. **Members don't always know *why* they're there.** Service events can turn into "hours for the résumé" when nobody explains the bigger problem a food bank shift or beach cleanup is chipping away at.

The result: clubs default to the same one or two easy events, or skip service entirely.

### UN Sustainable Development Goals

ServeQuest connects every quest to a United Nations [Sustainable Development Goal](https://sdgs.un.org/goals): Zero Hunger (2), No Poverty (1), Good Health & Well-being (3), Quality Education (4), Clean Water (6), Reduced Inequalities (10), Sustainable Cities & Communities (11), Climate Action (13), Life Below Water (14) and Life on Land (15). The app itself supports **SDG 17: Partnerships for the Goals** by making it easier for student groups and nonprofits to work together.

## How ServeQuest Addresses the Problem

ServeQuest is built around the club, not the individual. You enter your crew size once (15–100), and every screen answers the question a club leader actually has: *can all of us do this, and if not, how do we split up?*

| Problem | How the UI responds |
|---|---|
| Volunteer tools are built for individuals | A persistent **crew size** setting (header chip + sliders) drives everything. Every quest card shows a **fit badge**: *Whole crew at once*, *2 shifts, same day*, or *3 teams over 3 days*. |
| Group caps are hidden | Each quest stores the partner's typical capacity and shifts per day. The **Explore** filters include *Everyone serves at the same time*, and results sort by best fit. |
| Logistics for big groups | The 4-step **Quest Planner** splits the crew into balanced, named teams; counts cars, vans or buses and drivers; scales leadership roles (one shift captain per ~15 people); calculates floor space for indoor events; and builds a **backwards timeline** from the event date with "Do this now" warnings. |
| Leaders don't know who to contact or what to say | Every quest has a **Get in touch** card with the real organization's sign-up page, local-chapter finder or email, **questions to ask**, and an **auto-written outreach email** filled in with the club's name, size, date and youngest member's age. |
| Members don't know why it matters | **Learn Causes** gives each cause a short explainer, a sourced "Did you know?" fact and its UN SDG links. The **Cause Match** quiz gives the club a "crew personality" and matching quests. |
| Motivation fades after one event | **My Quests** tracks plans and checklist progress, logs real turnout and service hours, and rewards the club with **XP, levels and badges** (e.g., *Big Crew Energy*, *Century Club*, *Hour Hero*). |

### Target users

- **Primary:** Service chairs and presidents of student organizations (clubs, Greek life, honor societies, teams, residence halls) with 15–100 members, in high school or college.
- **Secondary:** Club members deciding whether to sign up, and campus service-learning offices helping clubs find partners.

## How ServeQuest Is Different

Good tools for finding volunteer opportunities already exist, and ServeQuest is not trying to replace them. Most of them answer one question: *where can I volunteer?* They are built around listings and individual sign-ups. ServeQuest answers the questions a club leader faces *after* finding an opportunity: *can all of us do this, how do we split up, and what do we need to do and by when?*

### What's already out there

| Tool | What it does well | Where it stops for a 15–100 person club |
|---|---|---|
| **[GivePulse](https://www.givepulse.com/)** | Used by many universities. Nonprofits, community organizations and campus groups use it to post and manage events and service projects, and students log and verify service hours ([Oklahoma State University](https://campuslife.okstate.edu/student-volunteer-center/givepulse)). | A listing, sign-up and hour-tracking system. It doesn't check whether a partner can host your whole club, split members into teams, or build the logistics plan. |
| **[Idealist](https://www.idealist.org/group-volunteer-opportunities)** | A large listings site with a *Good for Groups* tag and filters such as Teens, Public Groups and Private Corporate Groups. Some listings show a private group size range. | *Good for Groups* is a yes/no tag set by each poster, and it shows up on roles like remote marketing or management positions that a club couldn't do together. There is no planning after you find a match. |
| **[JustServe](https://www.justserve.org/)** | A free platform for individuals, families and groups, with guidance on project types that suit large groups and support for service clubs ([JustServe](https://www.justserve.org/content/about)). | Strong on finding and posting projects, and it has a basic volunteer dashboard. It doesn't size an opportunity against your headcount or plan teams, rides, roles and a timeline. |
| **[VolunteerMatch](https://www.volunteermatch.org/)** | One of the best-known national opportunity search sites. | Built around individual volunteers searching listings. |

*Comparison based on each tool's public pages as of December 2026. Features may change.*

### What ServeQuest adds

1. **Group fit, not just a "good for groups" tag.** Every quest knows its partner's typical capacity per shift and shifts per day. Enter your crew size once, and every card shows whether everyone serves at once, in shifts the same day, or as teams over several days. You can sort and filter by that. No tool we reviewed answers "Can all 60 of us go?" directly.
2. **The plan, not just the sign-up.** Once a club picks a quest, ServeQuest builds the parts leaders usually work out on paper or from memory: balanced named teams with dates and times, cars, vans or buses and how many drivers, leadership roles that scale with headcount, floor space for indoor events, and a checklist counting back from the event date that flags steps you're already late on.
3. **Readiness checks before you commit.** Warnings appear if the date is sooner than the partner's usual notice, if members are under the typical minimum age, or if the group is smaller than the quest needs.
4. **The first contact, written for you.** Each quest links to the real organization's group sign-up page or chapter finder and lists questions to ask. It also writes an outreach email filled in with the club's name, size, date and youngest member's age, plus a member announcement and a calendar file.
5. **Learning why the cause matters.** Each quest connects to a cause guide with a sourced fact and the related UN Sustainable Development Goals, and the Cause Match quiz helps a club choose a direction. Members show up understanding the problem, not just collecting hours.
6. **Motivation across semesters.** Club XP, levels and badges reward planning, finishing events and trying new causes. That gives student leaders, who often change every year, a visible record to hand on.

### How it fits with existing tools

ServeQuest works best as **the planning layer for group service**. A club can discover an opportunity anywhere (GivePulse, Idealist, JustServe, a flyer, the campus service office) and use ServeQuest to work out whether it fits, plan the day and reach out. It doesn't replace hour tracking: a campus that already uses GivePulse would still log hours there.

### Honest limitations

- The prototype has **12 curated national programs**, not live local listings. Group caps, minimum ages and lead times are typical values from the organizations' own materials and should be confirmed locally. As a search tool, it is narrower than the platforms above.
- The natural next steps are listed in [Future Work](#future-work): a **"Plan any opportunity"** form, where a leader enters a link plus the partner's cap, hours and minimum age to get the same plan for any opportunity, and **partner-side profiles** so capacity data is live instead of typical.

## Design Goals

| Goal | Why |
|---|---|
| **Make group size the first question, not the last.** | Group caps are the most common reason a club's plan falls apart. |
| **Only show real organizations, with real links.** | The UI should lead to actual service, not a dead end. Planning numbers are clearly labelled "typical" and "confirm with the partner." |
| **Teach while you plan.** | Every quest links to the cause behind it, so the event means something to members. |
| **Turn a stressful project into a guided path.** | A 4-step wizard with a live summary panel, so leaders always know where they are and what's left. |
| **Make it fun enough to come back.** | Quests, XP, levels, badges and confetti borrow from games to keep clubs engaged across semesters. |
| **Accessible and responsive.** | Keyboard navigation, visible focus, screen reader labels, reduced-motion support, and layouts for phones, tablets and laptops. |

## The ServeQuest Interface

The prototype is live at [YOUR-USERNAME.github.io/ServeQuest](https://YOUR-USERNAME.github.io/ServeQuest/). It is fully clickable. Plans, XP and badges are saved in your browser's local storage, and nothing is sent anywhere.

**1. Home: set your crew size**

![Home page](site_images/01-home.png)

The hero states the promise in one line, then asks the most important question first: **How big is your crew?** A slider (15–100) and optional cause chips feed straight into the Explore page. Below are the four steps of a quest (Discover, Learn, Plan, Celebrate), a **Why this matters** panel with sourced volunteering statistics, and **Top picks** that re-sort live as you move the slider.

**2. Explore quests**

![Explore page](site_images/02-explore.png)

Twelve quests from real organizations, each card color-coded by cause. The **fit badge** in the top-right of every card tells you at a glance whether your whole crew can serve at once. Filters on the left cover crew size, causes, on/off campus, budget, the youngest member's age (which hides quests with higher minimum ages), and an **Everyone serves at the same time** toggle. Results update instantly, and the count is announced to screen readers. A **Can't find the right fit?** panel points to VolunteerMatch, Idealist, Feeding America's food bank finder and the campus service office.

![Explore page filtered to hunger quests where everyone serves together](site_images/03-explore-filtered.png)

**3. Quest details**

![Quest detail page](site_images/04-quest-detail.png)

Each quest page explains what you'll do, the vibe, what to bring and the cost. **Why it matters** teaches the cause with a sourced fact and links to the related UN SDGs. The side panel is personalized: **For your crew of 60** shows a fit badge, a dot visualization of how your members split into teams, and estimated service hours (and meals, for meal packaging).

**4. Get in touch with the real organization**

![Contact card with outreach email](site_images/05-outreach-email.png)

The **Get in touch** card links directly to the organization's group sign-up page or local chapter finder (and email, where one is published), lists questions to ask, and previews an outreach email ServeQuest writes for you.

**5. Learn the causes**

![Learn causes page](site_images/06-learn.png)

Nine cause cards with their SDG tags. **Flip for a fact** turns a card over to reveal a "Did you know?" fact. Opening a cause shows the full explainer, the SDGs and every quest for that cause. Exploring causes earns XP, and exploring five unlocks the *Cause Curious* badge.

![Cause detail page](site_images/07-cause-detail.png)

**6. Cause Match quiz**

![Quiz question](site_images/08-quiz-question.png)
![Quiz result](site_images/09-quiz-result.png)

Five playful questions (one at a time, with a progress bar and a Back button) score the club across causes. The result gives the club a crew personality, such as *Wave Makers* or *Pen Pals*, explains the cause and shows matching quests.

**7. Quest Planner: Basics**

![Planner step 1](site_images/10-plan-basics.png)

Club name, school, lead, date, time, youngest age, expected turnout and transportation. The date defaults to a Saturday far enough out for the partner's lead time. Live **readiness alerts** warn if the date is too soon, if members are under the minimum age, or if the crew needs to split. The **Plan at a glance** panel updates as you type.

**8. Quest Planner: Crew & rides**

![Planner step 2, whole crew together](site_images/11-plan-crew.png)
![Planner step 2, crew split into teams](site_images/12-plan-crew-split.png)

If the partner can host everyone, you get one team. If not (like Habitat at about 15 per day), ServeQuest splits the crew into balanced, named teams with dates and times. A **Leadership roles** table scales with crew size, and transportation and space needs are calculated (e.g., 12 carpools for 60 people, or 900–1,200 sq ft for a meal packaging event).

**9. Quest Planner: Timeline**

![Planner step 3](site_images/13-plan-timeline.png)

A checklist planned backwards from the event date: contact the partner, register with student activities, book transport, open sign-ups, collect waivers, send the final headcount, send reminders, quest day, and thank-yous. Overdue steps are flagged **Do this now**, and progress saves to My Quests.

**10. Quest Planner: Share & save**

![Planner step 4](site_images/14-plan-share.png)

Impact summary, the outreach email (copy or open in your email app), a member announcement ready to paste into GroupMe or Instagram, **Add to calendar (.ics)**, **Print plan**, and **Save to My Quests** (+50 XP).

**11. My Quests**

![My Quests page](site_images/15-my-quests.png)

The club's level and XP bar, totals (quests planned and completed, service hours, volunteer spots filled), the quest log with checklist progress, and badges. **Mark complete** asks how many people actually showed up, logs real service hours and celebrates with confetti. Delete asks for confirmation inline instead of a pop-up.

**12. Dark mode**

![Home page in dark mode](site_images/17-dark-home.png)
![Learn causes in dark mode](site_images/18-dark-learn.png)
![Planner in dark mode](site_images/19-dark-planner.png)

The moon/sun button in the header switches between light and dark mode. ServeQuest starts in whatever mode the visitor's device uses, then remembers their choice. In dark mode each cause keeps its identity with a deep jewel tone (olive, clay, teal, forest, indigo, berry, amber, blue and pine) behind pastel text, and every color pairing still meets WCAG AA contrast.

**13. Mobile**

![Mobile view](site_images/16-mobile.png)

Every screen stacks for phones, with a menu button for navigation, since club leaders often plan on the go.

## Design Principles Applied

- **Visibility of system status:** fit badges, live result counts, readiness alerts, a "Plan at a glance" panel, progress bars on the quiz, checklist and levels, and toasts for XP and badges.
- **Match with the real world:** club language (crew, shifts, captains, drivers, waivers) and real organizations, links and lead times.
- **User control and freedom:** a clickable stepper to jump between planner steps, Back buttons, reset filters, retake quiz, cancel on every inline form, and editable saved plans.
- **Error prevention:** age and date warnings before a plan is saved, minimum-group guidance, and inline delete confirmation.
- **Recognition over recall:** the crew size persists in the header, and plans pre-fill from what you entered before.
- **Consistency:** each cause has one color and icon everywhere (cards, quest pages, planner header, quest log).
- **Aesthetic and minimalist design:** one primary action per card and step; supporting details sit inside collapsible or secondary areas.
- **Accessibility:** a light/dark mode toggle that respects the device setting, semantic HTML, a skip link, labelled form controls, focus moved to the page heading on navigation, visible focus rings, `aria-live` for results and toasts, color never used alone for meaning, text contrast meeting WCAG AA, and `prefers-reduced-motion` respected.

## Organizations Featured

All links go to the real programs. Group sizes, minimum ages and lead times in the app are typical values and should be confirmed with the local partner.

| Quest | Organization | Link |
|---|---|---|
| Meal Packaging Party | Rise Against Hunger | [Host a meal packaging event](https://riseagainsthunger.org/how-you-can-help/host-a-meal-packaging-event/) |
| Food Bank Sort & Pack | Feeding America network | [Find your local food bank](https://www.feedingamerica.org/find-your-local-foodbank) |
| MobilePack Mega-Event | Feed My Starving Children | [Host a MobilePack event](https://www.fmsc.org/get-involved/host-a-mobilepack-event) |
| Habitat Build Day | Habitat for Humanity | [Volunteer](https://www.habitat.org/volunteer) |
| Shoreline Cleanup | Ocean Conservancy | [Start a cleanup](https://oceanconservancy.org/trash-free-seas/international-coastal-cleanup/start-a-cleanup) |
| Neighborhood Cleanup Blitz | Keep America Beautiful | [Great American Cleanup](https://kab.org/our-programs/great-american-cleanup) |
| Letters of Love Writing Night | Love For Our Elders | [Letter requests](https://loveforourelders.org/letters) |
| Care Package Assembly Day | Operation Gratitude | [Assembly Days](https://www.operationgratitude.com/programs/assembly-days) |
| No-Sew Blanket Workshop | Project Linus | [Find a chapter](https://projectlinus.org/chapters/) |
| Campus Blood Drive | American Red Cross | [Host a blood drive](https://www.redcrossblood.org/students/host-blood-drive) |
| Unified Sports Day | Special Olympics | [College programs](https://www.specialolympics.org/our-work/unified-schools/college) |
| Build a Little Free Library | Little Free Library | [littlefreelibrary.org](https://littlefreelibrary.org/) |

## Implementation

ServeQuest is a front-end-only single-page app written in **plain HTML, CSS and JavaScript**, with no framework, build step, backend or database. That keeps it fast, easy to host and easy for future club leaders to edit.

- **Code structure:**
  - `index.html`: the shell (header, crew dialog, footer, toast area) and script tags.
  - `css/styles.css`: all styling, using CSS custom properties for the palette and a per-cause tint, with responsive breakpoints at 1040, 860 and 600 px and a print stylesheet for plans.
  - `js/data.js`: the content: 9 causes (explainers, sourced facts, SDGs), 12 quests (capacity, shifts per day, hours, minimum age, cost, lead time, contacts, questions to ask), the quiz, badges and levels. Adding a new opportunity means adding one object.
  - `js/planner.js`: the planning engine as pure functions: balanced team splitting, fit scoring, roles, transportation, the backwards timeline, readiness checks, impact estimates, the outreach email, the member announcement and the `.ics` calendar file.
  - `js/app.js`: a hash router (`#/explore`, `#/quest/:id`, `#/plan/:id`, …), the screens, inline SVG icons, and state saved to `localStorage` (crew, plans, XP, badges).
- **Color palette:** bright pastels built from a blend of two palettes. Navy (#10265B) carries text for a calm, trustworthy nonprofit feel; teal (#2A7C86) is the action color; and soft pastel washes of aqua, periwinkle, sage and butter give the site a happy, earthy, hopeful mood. Each cause has its own pastel (peach, pistachio, blush, mint, sky…). Every text and background pairing was checked against WCAG AA contrast (4.5:1). A dark theme swaps in a deep navy background with jewel-tone cause colors.
- **Font:** DM Sans (SIL Open Font License), bundled in `fonts/` so the site works offline.
- **Hosting:** GitHub Pages. `.github/workflows/deploy.yml` publishes the repository on every push to `main`.
- **Run locally:** open `index.html`, or run `python3 -m http.server` in the folder and visit `http://localhost:8000`.

## Use of AI

AI (Claude, by Anthropic) was used to research volunteering statistics and verify the organizations' group volunteer pages, to generate the prototype's HTML, CSS and JavaScript, to test it in a headless browser and capture the screenshots, and to draft this documentation. *(Team: edit this section to describe exactly how you used AI and what you designed, changed or wrote yourselves.)*

## Future Work

- **Test with real club leaders.** Run task-based usability tests (find a quest for 60 people, plan it, send the email) with service chairs, and compare against planning with VolunteerMatch alone.
- **"Plan any opportunity."** Let a leader paste a link from GivePulse, Idealist, JustServe or anywhere else and enter the partner's group cap, shift length and minimum age. They would get the same team splits, timeline and outreach email for any opportunity, not only the 12 built-in quests.
- **Location-aware results.** Use a ZIP code to show local chapters, food banks and affiliates instead of national program pages.
- **Partner-side profiles.** Let nonprofits post their real group capacity, open dates and minimum ages, so the fit badges use live data instead of typical values.
- **Shared plans and member sign-ups.** Accounts and a backend so officers can co-edit a plan and members can sign up for a specific team and ride.
- **Campus integration.** Export service hours to campus involvement platforms and service-learning records.
- **More quests and languages.** Virtual and accessible options for members who can't travel, and Spanish translation.

## Demo Video

[ServeQuest Demo Video](#) *(add link)*

**Suggested demo flow (about 3 minutes):** set crew size to 60 on Home → Explore and point out the fit badges → turn on *Everyone serves at the same time* → open Habitat Build Day to show the team split → Get in touch and preview the email → Learn Causes, flip a card → Cause Match quiz → plan Rise Against Hunger (Basics → Crew → Timeline → Share) → save → My Quests, mark complete, badges and confetti → flip on dark mode.

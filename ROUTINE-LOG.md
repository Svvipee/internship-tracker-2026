# Internship Tracker — Routine Log (Fall 2027)

**Reset 2026-12-05.** The prior tracker (Winter 2026 / Spring 2027 search, 214 runs, 455 verified postings, 1978 checked-exclusion entries) was cleared at Hamza's request to start a fresh search for **Fall 2027** engineering internships/co-ops. The full prior log, `build.mjs` data, spreadsheet, and staged-application drafts remain available in git history (see commit `92ceb24` and earlier on this branch) if ever needed again — nothing was permanently destroyed, only cleared from the active working files.

## What Hamza is looking for (Fall 2027 search)
- Disciplines: mechanical, aerospace/systems, manufacturing, robotics, flight systems, and adjacent (industrial, materials, structural, controls).
- Season: internships/co-ops SPECIFICALLY for **Fall 2027**. NOT Summer 2027 — that is a separate, earlier wave; exclude it unless a posting explicitly spans from summer into fall as one continuous co-op. A Fall-2027-through-Spring-2028 (or similar fall-anchored) co-op counts.
- Location: anywhere in the US, but STRONG preference for the Boston, MA area.
- Freshness: prefer postings that appear posted within the last ~3 weeks where a post date is visible. (Note: as of 2026-12-05, Fall 2027 postings this far out may be thin — many employers haven't opened that cycle yet. Early, genuinely-open Fall 2027 postings are especially valuable to flag.)

## Verification bar (strict — honesty over volume)
1. Open the ACTUAL job posting URL. Do not trust aggregator or search-result summaries. Many listings look live in search results but 404 or show "no longer accepting applications" when opened directly.
2. Confirm the season is Fall 2027 from the posting itself.
3. Confirm the link works and the role is still open.
4. If the site is JS-rendered / bot-protected (common with Workday, tesla.com, rtx.com, gd.com, Boeing, Blue Origin, Draper) and verification can't be independently completed: still include it, but make the "Link Verified" value START WITH "Partial — " and explain what could and could not be confirmed. Do NOT silently drop these and do NOT silently upgrade them to fully verified.
5. Anything checked and excluded (filled, closed, wrong season, unverifiable) goes in the `checked` array with a DATED reason. This transparency log matters to Hamza — keep maintaining it.
6. There is no target count. Do not pad. Never invent a posting, company, URL, or verification claim.

---

## Run 1 — 2026-12-05 (manual kickoff, same session as the reset)

### What was searched
Dispatched two parallel background research agents for the very first Fall 2027 pass (no existing exclusion list, so both searched broadly): Agent A covered Boston-area/New England employers specifically (Draper, MIT Lincoln Lab, GE Aerospace Lynn, Boston Dynamics, Formlabs, Insulet, Moog, Rocket Lab, Specter Aerospace, Resonetics, Rendezvous Robotics, Mercury Systems, RTX/Collins Aerospace, General Dynamics Electric Boat, Hermeus, Anduril, and smaller Boston-area hardtech startups). Agent B covered a national sweep across major aerospace/defense primes, automotive/manufacturing, and robotics/hardtech startups. Both were briefed that Fall 2027 is ~9-10 months out and yield would likely be thin, since most employers haven't opened that recruiting cycle yet. This session independently re-verified every claimed finding directly via its own WebFetch calls to each primary source before any edit, per the same methodology the prior Winter26/Spring27 tracker used.

### Added to `rows` (8 new postings)
- **Anduril Industries — "Fall 2027 Manufacturing Engineer Co-op"** (Ashville, OH / Quincy, MA / Santa Ana, CA — multi-site, placement not guaranteed). Independently re-verified directly: title and body both state "fall 2027" verbatim, $28–$45/hr, active Apply button, no closed notice. Quincy, MA is Boston-area (~8 mi) if placed there.
- **Hermeus — "Mechanical Engineering Intern - Fall 2027"** (Los Angeles, CA). A hypersonic-aircraft hardtech startup that runs separate Spring/Summer/Fall intern cohorts. This req is dedicated to Fall only. GPA 3.0+ required; likely citizenship/export-control requirement ("U.S. person" under 22 C.F.R. § 120.62) — flagged for Hamza. Not Boston-area (~2591 mi).
- **Hermeus — "Structures Engineering Intern - Spring/Summer/Fall 2027"** (Los Angeles, CA). Body explicitly separates out a Fall term ("Fall: Around 16 weeks (September - December)"). Same eligibility pattern as the sibling role above.
- **Hermeus — "Structures/Mechanical Engineering Intern - Spring/Fall 2027"** (Atlanta, GA) — marked **Partial**: title explicitly offers Fall, but the body's term-duration breakdown only lists Spring and Summer, never Fall. Flagged as a likely templating gap rather than resolved either way.
- **Hermeus — "Propulsion Engineering Intern - Spring/Fall 2027"** (Los Angeles, CA). Body explicitly separates out a Fall term, same pattern as the Structures role.
- **Hermeus — "Propulsion Test Engineering Intern - Summer/Fall 2027"** (Jacksonville, FL) — marked **Partial**: the body's only term-duration line is Spring, never mentioning Summer or Fall at all despite the title's "Summer/Fall 2027" claim — the largest title/body mismatch found this run. Flagged explicitly for Hamza to confirm directly before relying on it.
- **Hermeus — "Manufacturing Engineering Intern - Spring/Summer/Fall 2027"** (Los Angeles, CA). Body explicitly separates out a Fall term, same pattern as the other fully-verified Hermeus roles.
- **Foth — "Mechanical Engineering Co-op (Summer/Fall 2027)"** (Green Bay, WI). Engineering/manufacturing consulting firm; body explicitly states "Spanning Summer and Fall 2027." Not Boston-area (~862 mi).

### Added to `checked` (23 new entries)
GE Aerospace (multiple Fall-2027-titled reqs, all returned HTTP 410 Gone on direct check including a Lynn, MA option — worth re-checking since GE's own FAQ confirms Fall 2027 is a real recruiting cycle); L3Harris (2 Fall 2027 TX reqs, both "filled"); Draper Laboratory (Fall Co-Ops post in February per Draper's own page — none exist yet, worth re-checking then); MIT Lincoln Laboratory (current cycles are Fall 2026/Winter-Spring 2027/Summer 2027 only); Boston Dynamics (one posting found is expired/closed); General Dynamics Electric Boat (only Fall 2026 and Summer 2027 cycles exist — worth re-checking); Insulet (only Jan-Jun 2026/Jul-Dec 2026/Jan-Jun 2027 cycles — worth re-checking for a Jul-Dec 2027 req); Locus Robotics (Fall 2026 cycle only — worth re-checking); a closed-on-verification batch (GE Appliances, BAE Systems Cedar Rapids, RTX/Collins Jamestown ND, Alliance Laundry Systems — all correct-season but closed/removed and non-Boston); Xona Space Systems (posting removed, unverifiable); a wrong-season batch covering Boeing/Honeywell/Caterpillar/John Deere/SpaceX/Rocket Lab/Northrop Grumman/Textron (all Summer 2027 or earlier, no Fall 2027 found); Figure AI/Apptronik (Fall 2026 or unspecified only); Toyota Research Institute (Summer 2027); RTX/Collins/Raytheon broader sweep (one MA listing is Summer 2027, others unverifiable/bot-blocked); BAE Systems NH-area (Summer 2027 only); Textron Systems Wilmington MA (no Fall 2027); SharkNinja/Lexington Medical (Fall 2026/Jul-Dec 2026 only); Berkshire Grey (Spring 2027); Reframe Systems (title says Spring 2027, ambiguous fall reference not independently resolved); Rendezvous Robotics/Resonetics (wrong season + wrong location); Field AI (posting removed/404); Mercury Systems (wrong location or no season stated); Moog/Formlabs/Rocket Lab/Specter Aerospace (wrong season, wrong location, or no results).

### Spreadsheet regenerated
`node build.mjs` → printed `done`. `rows`: 0 → 8. `checked`: 0 → 23. `.xlsx` file changed (17478 → 39552 bytes).

### Staged
6 new staged-application drafts created for the fully-verified (non-Partial) postings: `staged-applications/anduril-industries-fall-2027-manufacturing-engineer-coop.md`, `staged-applications/hermeus-mechanical-engineering-intern-fall2027.md`, `staged-applications/hermeus-structures-engineering-intern-springsummerfall2027.md`, `staged-applications/hermeus-propulsion-engineering-intern-springfall2027.md`, `staged-applications/hermeus-manufacturing-engineering-intern-springsummerfall2027.md`, `staged-applications/foth-mechanical-engineering-coop-summerfall2027.md`. The 2 Partial Hermeus postings (Atlanta Structures/Mechanical, Jacksonville Propulsion Test) were NOT staged, consistent with the routine's rule to only stage fully-verified postings.

### Worth re-checking next time
- **GE Aerospace** — Fall 2027 is a confirmed real recruiting cycle (per GE's own FAQ) with a Lynn, MA placement option for at least one role, but every specific req found this run had already gone 410. Worth a fresh sweep for newly-reposted req IDs.
- **Draper Laboratory** and **MIT Lincoln Laboratory** — both run recurring Fall cohorts; Draper's own page says Fall postings go up in February. Revisit starting Feb 2027.
- **General Dynamics Electric Boat**, **Insulet**, **Locus Robotics** — all run recurring seasonal/6-month cohorts and are likely to post Fall 2027 reqs eventually; none exist yet.
- **Hermeus's 2 Partial postings** (Atlanta Structures/Mechanical req 60b5d40a, Jacksonville Propulsion Test req d2651ecb) — confirm directly with Hermeus or via the live application form whether Fall is genuinely available for these two specific reqs, since the body text doesn't corroborate the title's claim.
- Tracker is now at 8 rows / 23 checked entries after 1 run (fresh Fall 2027 tracker, reset from the prior 214-run Winter26/Spring27 tracker). This is a strong first-pass yield for a term this far out — most companies simply haven't opened Fall 2027 yet, so future runs should expect low/zero net-new for a while until that recruiting wave starts (likely Jan-Mar 2027 based on Draper's own stated February posting pattern).

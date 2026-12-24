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

---

## Run 2 — 2026-12-05 17:47 UTC (scheduled routine)

### What was searched
- Queried public ATS APIs directly: Greenhouse (Anduril, SpaceX, Relativity, Rocket Lab, Formlabs, Divergent, Epirus, Astranis, Agility Robotics, Re:Build Manufacturing, MetOx + ~25 boards that returned 0), Lever (Hermeus, Dexterity, ~25 others that returned nothing), Ashby (Saronic, Skydio, 1X, Radiant, Boom, Impulse, etc.). Scanned titles AND bodies for "Fall 2027".
- Web searches: "Fall 2027" mechanical co-op / aerospace intern / Massachusetts co-op / manufacturing-robotics-controls co-op; Lutron, Re:Build, Pratt & Whitney, KDP/Lincoln Electric/Olin/Hydrite/Ahlstrom.
- Found and fully enumerated two employer portals with real Fall 2027 cycles: **Lutron's student iCIMS portal** (studentopportunities-lutron.icims.com) and **Keurig Dr Pepper's careers site** (its 2027 Fall Co-op Program runs Jul 12 – Dec 10, 2027, with several Burlington, MA roles). Also crawled jobs.lincolnelectric.com.
- Re-checked Hermeus's 2 Partial reqs (60b5d40a, d2651ecb): bodies unchanged (still no Fall line), so both stay Partial.

### Added to `rows` (17 new — all fully verified, 0 Partial)
- **Boston-area (4):** Lutron — Fall 2027 Mechanical Engineering Co-Op, **Boston, MA** ($29–$42.50/hr, GPA ≥3.20); KDP — Fall 2027 Co-ops in **Burlington, MA**: Mechanical Test & Reliability, Appliance Engineering (ME/SW/EE/IE), Cost Engineering (all $31/hr + $5k sign-on).
- **KDP elsewhere (7):** Quality Engineer (Essex Jct, VT), Mechanical Engineering (Spartanburg, SC), Process Engineering (Spartanburg, SC), Manufacturing Engineering (Houston, TX), Manufacturing Engineering (Victorville, CA), Manufacturing Supply Chain Productivity (Frisco, TX), Process Engineer (Knoxville, TN; title says Fall 2027 but body says Jul 2027–Jul 2028, flagged in Notes).
- Lutron — Fall 2027 Supply Chain Engineering Co-Op (Lehigh Valley, PA) and (Austin, TX): industrial-engineering-adjacent.
- Re:Build Manufacturing — Mechanical Engineering Co-op (Summer-Fall 2027), Rochester, NY: a continuous 6-month co-op, first published 2026-12-01 (fresh). US citizen/PR required.
- MetOx International — Mechanical Engineering Co-Op/Intern (Summer & Fall 2027), Houston, TX: the co-op option is continuous Jun–Dec 2027.
- Hermeus — Flight Operations & Airworthiness Engineering Intern - Spring/Summer/Fall 2027, Atlanta, GA: the body explicitly lists a Fall term (Sep–Dec). Missed by run 1.
- Lincoln Electric — Engineering Fall 2027 Co-op, Euclid, OH (Sep 7 – Dec 9, 2027).
- Freshness note: most of these (Lutron, KDP) were posted Aug–Sep 2026, well over 3 weeks ago. Those employers simply opened their Fall 2027 cycle early. They are still live and open.

### Added to `checked` (6 new entries)
KDP off-discipline Fall 2027 co-ops (Quality Systems, PEM, R&D Coffee Process, marketing/IT/procurement); Lutron Supply Chain Specialist co-ops (business); wrong-season siblings at Lutron/KDP/Lincoln Electric; Hermeus Test & Ops intern (Spring/Summer only); unconfirmed aggregator-only leads (Pratt & Whitney East Hartford Fall 2027 ME co-op, Aerospace Corp, Lincoln Electric Plymouth MI controls); Ahlstrom/Olin/Hydrite (no official Fall 2027 posting).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 8 → 25. `checked`: 23 → 29. `.xlsx` changed (39552 → 67530 bytes).

### Staged
17 drafts in `staged-applications/` (one per new row): the Lutron x3, KDP x10, Re:Build, MetOx, Hermeus Flight Ops, and Lincoln Electric. These are drafts only. Nothing was submitted.

### Worth re-checking next time
- **Pratt & Whitney (RTX) East Hartford, CT**: aggregators list a "Mechanical Engineering Co-op (Fall 2027)" (Aug–Dec 2027, GPA 3.0). RTX's Workday returned 429 this run. Try to find the direct globalhr.wd5.myworkdayjobs.com req URL and add it as Partial if found.
- **KDP Burlington, MA**: KDP keeps adding Fall 2027 co-ops (newest seen were posted Oct–Nov 2026). Re-crawl via the search-jobs/results JSON endpoint with Keywords=Fall+2027.
- **Lutron student portal**: re-crawl `/jobs/search?searchKeyword=2027` for new Fall 2027 engineering reqs (e.g., Manufacturing/Mechanical in other cities).
- **Re:Build Manufacturing**: also has Spring/Summer/Fall 2027 "Automation & Controls" and "Process & Mechanical" co-op/intern reqs indexed on aggregators. They were not on the current Greenhouse board body scan, so re-check.
- Carry-overs from run 1: GE Aerospace (Lynn, MA), Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the Hermeus Partial reqs.

### ⚠️ Push failed (run 2)
`git push origin master` was refused with HTTP 403. The cloud git proxy said `Svvipee/internship-tracker-2026` is not in this session's authorized repository set. A request to attach the repo for push was also denied. This run's commit exists only in the ephemeral sandbox and will be lost when the container is reclaimed. **Fix:** in the scheduled task's settings, add `Svvipee/internship-tracker-2026` as a source repository (and reconnect GitHub at claude.ai/connect-github if needed). The next run should re-find the same postings, since all were still live on 2026-12-05.
**Update, same run:** the repo was then attached with push access, and commit `dff590c` was pushed to `origin/master`. The push failure above is resolved. If a future run hits the same 403, the scheduled task's repo source needs re-adding.

---

## Run 3 — 2026-12-06 01:04 UTC (scheduled routine)

### What was searched
- **KDP** live search JSON (Keywords "Fall 2027"). All 13 tracked KDP Fall 2027 rows are still listed. One new Fall 2027 co-op was found: Quality Assurance, Williamson, NY. It is food-science focused, so it went to `checked`.
- **Lutron** student iCIMS portal (keyword 2027, all pages). Tracked reqs 5380, 5395 and 5398 are still live. No new Fall 2027 engineering reqs.
- **Greenhouse API** body scan of ~130 boards (Anduril, SpaceX, Relativity, Rocket Lab, Formlabs, Re:Build, MetOx, Ursa Major, Skyryse, Scale AI, AMCA, many Boston hardtech/robotics/climate boards). No new qualifying postings.
- **Lever API** body scan (~100 boards). New: **Foth** Mechanical Packaging Systems Engineering Co-op (Summer/Fall 2027). The Zoox hits were all Summer 2027.
- **Ashby API** (~110 slugs). Only Saronic, Skydio and Radiant resolved, and none had a Fall 2027 match.
- **RTX Workday JSON API** (globalhr.wd5 / REC_RTX_Ext_Gateway). This worked this run, unlike run 2's 429. It found 24 Fall-2027-related reqs, mostly Collins Aerospace Summer/Fall 2027 co-ops in Cedar Rapids, IA. The API rate-limits hard: after ~25 detail calls it returned 429 for several minutes.
- Pratt & Whitney East Hartford re-check (flagged in run 2): no Fall 2027 req is in RTX's live search, so it went to `checked`.
- Web searches for "Fall 2027" / "Summer/Fall 2027" co-op terms in MA, aerospace and manufacturing. Leads checked: MIT Lincoln Lab fall ME co-op (filled, 2026 cycle), Re:Build Optimation (closed), GE Appliances Louisville (410), AMCA (Summer).

### Added to `rows` (21 new — all fully verified, 0 Partial)
- **Foth** — Mechanical Packaging Systems Engineering Co-op (Summer/Fall 2027), Green Bay, WI.
- **Collins Aerospace (RTX)** — 20 Summer→Fall 2027 continuous co-ops. Each one showed canApply=true in RTX's own Workday API.
  - 18 are in Cedar Rapids, IA: systems engineering x13 (incl. Open Systems Solutions x2 with Secret clearance, SOA CAAS, A2G, Systems Integration, AVI MIL FMS/DAS), CH-53K Systems Eng x2, Display Systems, and Avionics Computer Systems.
  - Manufacturing Electrical Engineering, Manchester, IA (June–Dec; accepts ME/Aero/Mfg majors).
  - Head-up Guidance Systems Engineering, Wilsonville, OR.
  - Most need US citizenship or US-person status, and two need a Secret clearance. Pay was captured for only one req (7k–2k annualized range).
  - None are Boston-area. Freshness: two were posted 18 days ago; the rest are 30+ days old but still open.

### Added to `checked` (6 new entries)
KDP QA co-op (off-discipline); Collins software/secure-systems reqs plus the Mississauga, Canada structural intern; Pratt & Whitney East Hartford (no Fall 2027 req in RTX search); MIT Lincoln Lab fall ME co-op (filled); Re:Build Optimation / GE Appliances Louisville / AMCA (closed, 410, or Summer); Zoox / Scale AI false positives (Summer 2027).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 25 → 46. `checked`: 29 → 35. `.xlsx` changed (67530 → 97996 bytes).

### Staged
21 new drafts in `staged-applications/`: the Foth packaging co-op, plus one per Collins req (`collins-aerospace-*-<req>.md`). These are drafts only. Nothing was submitted.

### Worth re-checking next time
- **RTX Workday**: pace detail calls (≥8 s apart) to avoid 429. Capture pay ranges and citizenship lines for the Collins reqs where this run's excerpt missed them. Also search "Raytheon co-op 2027" and "Andover"/"Marlborough"/"Tewksbury" for any MA Fall 2027 reqs.
- **GE Aerospace**: the Workday tenant guess (geaerospace.wd5) hit 429 this run and is unconfirmed. Try the careers.geaerospace.com Phenom API.
- Carry-overs: KDP Burlington MA (new co-ops keep appearing), Lutron portal, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 4 — 2026-12-06 06:55 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned in this sandbox. It was attached and cloned at the start of the run.
- **RTX Workday** (globalhr.wd5): every request got a **Cloudflare 429 challenge** this run, including single GETs. The block was not worked around. The 20 Collins rows from run 3 could not be re-confirmed, so they were left unchanged.
- **KDP:** searched "Fall 2027" (4 pages) and fetched every tracked KDP URL directly. All 10 tracked KDP rows are still live with an Apply button. No new KDP engineering Fall 2027 co-ops.
- **Lutron** student iCIMS portal (keyword 2027, 3 pages): reqs 5380, 5395 and 5398 are still listed. No new Fall 2027 engineering reqs.
- **ATS body scan** for "Fall 2027" / "Summer/Fall 2027": ~150 Greenhouse, Lever and Ashby slugs, 55 resolved. The only hits were already-tracked rows (Re:Build, MetOx, Hermeus x7, Foth x2) plus Zoox and Palantir false positives. The full Anduril board (2,603 jobs) still has only one Fall 2027 req, already tracked (5280611007).
- **Web searches:** "Fall 2027" ME co-op Massachusetts; Fall 2027 aero/manufacturing/robotics; "Fall 2027 Co-op" engineering; "Summer/Fall 2027" ME co-op; Bose; Boston Scientific.
- **Direct site searches:** Boston Scientific (jobs.bostonscientific.com, "co-op"), GE Aerospace (careers.geaerospace.com, "Fall 2027"), Applied Materials ("Fall 2027").

### Added to `rows` (2)
- **Boston Scientific — Process Development Co-op - Summer/Fall 2027**, Arden Hills, MN. **Fully verified.** Posted 2026-12-02. One continuous co-op running May 17/24 – Dec 17, 2027. Open to ME majors. Requires no-sponsorship work authorization.
- **Collins Aerospace — Mechanical Engineering Co-op (Summer/Fall 2027)**, Cedar Rapids, IA, req 01887850. **Partial.** RTX Workday was blocked, so the details come only from a zapply.jobs mirror.

### Added to `checked` (4)
- Boston Scientific: Packaging co-op (requires a Packaging major) plus 5 "no longer posted" reqs.
- GE Aerospace and Applied Materials: no Fall 2027 req found.
- Bose: Fall 2027 Agentic AI co-op, a software role.
- RTX: Workday blocked; aggregator mirrors expired.

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 46 → 48. `checked`: 35 → 39. `.xlsx` changed (97996 → 103531 bytes).

### Staged
`staged-applications/boston-scientific-process-development-co-op-summer-fall-2027.md`. This is a draft only; nothing was submitted. The Partial Collins req was not staged.

### Worth re-checking next time
- **RTX Workday:** re-confirm the 20 Collins rows and upgrade req 01887850 from Partial if the API answers. If it is still blocked, note it again; do not work around Cloudflare.
- **Boston Scientific:** search periodically. New Summer/Fall 2027 co-op reqs are appearing (the Process Development req was posted Dec 2). Look especially for Marlborough/Waltham, MA versions.
- **Bose (Framingham, MA):** has at least one Fall 2027 co-op. Check for mechanical/hardware Fall 2027 reqs.
- **GE Aerospace:** still no Fall 2027 reqs on the live search.
- Carry-overs: Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 5 — 2026-12-06 14:55 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned in this sandbox again. It was attached with push access and cloned at the start of the run.
- **Web searches:** "Fall 2027" ME co-op Massachusetts; "Fall 2027" co-op at Boston Scientific / Bose / Insulet / Electric Boat; "Summer/Fall 2027" manufacturing co-op; "Fall 2027" aerospace/robotics/ME intern; Cook Medical Fall 2027; Parker Hannifin 2027 co-op.
- **Direct portal checks:** Cook Medical iCIMS (keywords "2027" and "co-op"), Cretex/QTS iCIMS ("2027"), Owens Corning ("Fall 2027"), TE Connectivity req 154820, Boston Scientific Maple Grove req, and the KDP "Fall 2027" search page (no new engineering co-ops; the only new ones are marketing, e-commerce and app development).
- Parker Hannifin's Workday API did not answer and Monster returned 403, so Parker could not be checked at the source.
- No Massachusetts Fall 2027 engineering posting turned up this run. MIT Lincoln Lab, Berkshire Grey, Applied Materials Gloucester, Locus Robotics and Reframe still show only Fall 2026 or Spring 2027.

### Added to `rows` (3 new — all fully verified, 0 Partial)
- **Cook Medical (Cook Inc.)** — Manufacturing Engineering Co-op - Fall 2027, Bloomington, IN (req 19847).
- **Cook Medical (Cook Polymer Technology)** — Manufacturing Engineering (Fall 2027 Co-op), Bloomington, IN (req 19988). 16 weeks, housing stipend.
- **Quality Tech Services (Cretex Medical)** — Engineering Co-Op - Summer/Fall 2027, Bloomington, MN. One continuous co-op, end of May – Dec 2027, $25/hr, open to ME/Mfg/IE.
- None are Boston-area. No post dates were shown on any of the three.

### Added to `checked` (4 new entries)
- Owens Corning Fall 2027 Manufacturing Engineering co-op (Toledo, OH): filled.
- TE Connectivity "Manufacturing Engineering Co-op (JUNE 2027 START)" (NC): live, but no end date or term length, so Fall 2027 is not confirmed.
- QTS Sterilization Co-Op Summer/Fall 2027: biology/microbiology role, off-discipline.
- Boston Scientific Maple Grove R&D co-op (no longer posted), the expired xtalks mirror of the Cook req, and Parker Hannifin Manitowoc (could not reach a primary source).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 48 → 51. `checked`: 39 → 43. `.xlsx` changed (103531 → 109916 bytes).

### Staged
3 new drafts in `staged-applications/`: `cook-medical-manufacturing-engineering-co-op-fall-2027-req19847.md`, `cook-polymer-technology-manufacturing-engineering-fall-2027-co-op-req19988.md`, `quality-tech-services-engineering-co-op-summer-fall-2027.md`. These are drafts only. Nothing was submitted.

### Not re-checked this run
- The 20 Collins (RTX Workday) rows and the Partial Collins req 01887850 were not re-checked this run.
- The Hermeus, Lutron, Anduril, Foth, Re:Build, MetOx and Lincoln Electric rows were not re-fetched. KDP rows still appear in KDP's live "Fall 2027" search.

### Worth re-checking next time
- **Parker Hannifin (Manitowoc, WI):** "2027 Manufacturing Engineering Co-Op" and "2027 Automation Engineering Co-Op" reportedly offer a May–Dec 2027 option. Find the primary posting on Parker's careers site.
- **TE Connectivity:** check whether req 154820 (or siblings) states a term that covers Fall 2027.
- **Cook Medical iCIMS:** new Fall 2027 reqs may appear (R&D, Quality, Post-Market engineering co-ops have run in past Fall cycles).
- **RTX Workday:** re-confirm the Collins rows if it answers; do not work around Cloudflare.
- Carry-overs: Boston Scientific (watch for MA Summer/Fall 2027 reqs), Bose, GE Aerospace, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 6 — 2026-12-06 20:28 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned again. It was attached with push access and cloned at the start of the run. The worker restarted twice mid-run, but the clone survived.
- **Web searches:** "Fall 2027" ME co-op Massachusetts; "Fall 2027" aerospace/robotics/manufacturing co-op; "Summer/Fall 2027" mechanical/manufacturing co-op; "Fall 2027" co-op Boston/Cambridge/Waltham/Burlington; "July - December 2027"; GE Aerospace Fall 2027 (several queries); Parker Hannifin 2027 Manitowoc; Collins IE Summer/Fall 2027; ATS-scoped (Lever/Greenhouse/Ashby/Workday) "Fall 2027" ME co-op.
- **Direct checks:** careers.geaerospace.com search ("Fall 2027", "co-op 2027"; server-rendered results only; the Phenom widgets API call was blocked by this sandbox's permission policy, so it was not used); GE Vernova R5051597; Foth Lever board (API); SharkNinja Greenhouse board (API, full); VEIR Greenhouse board (no co-op returned); CESO Lever posting; WayUp Collins IE co-op; Dice and UNC Charlotte mirrors of the GE reqs; Handshake preview of the GE Engines co-op.

### Added to `rows` (0)
- None. No new posting met the verification bar.
- Foth's "Mechanical Packaging Systems Engineering Co-op (Summer/Fall 2027)" came up again. It is already tracked (run 3) and is still live on Lever's API.

### Added to `checked` (2 entries)
- **GE Aerospace, Fall 2027 re-check:** Engines Engineering Co-op (Cincinnati OH / **Lynn, MA**), Systems Eng (Avionics) and Manufacturing Eng (both Returning Students only), and Unison. All mirrors are 410 or closed. The Handshake preview has no apply link, req ID or status. Not added; this matches run 1's finding.
- **GE Vernova / Collins / CESO / SharkNinja:** GE Vernova returns 404. The Collins IE Summer/Fall 2027 co-op is closed on WayUp. The CESO posting was removed. SharkNinja has only Spring 2027 and Summer 2027 reqs.

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 51 → 51. `checked`: 43 → 45. `.xlsx` changed (109916 → 112183 bytes).

### Staged
- None. There were no new fully verified postings.

### Not re-checked this run
- The Collins (RTX Workday) rows were not re-checked. Neither were the KDP, Lutron, Hermeus, Anduril, Re:Build, MetOx, Lincoln Electric, Boston Scientific, Cook or QTS rows. Only Foth's two rows were re-confirmed as live.

### Worth re-checking next time
- **GE Aerospace (Lynn, MA option):** watch for reposted "Engines Engineering Co-op – US – Fall 2027" reqs, especially from January 2027 (GE's FAQ says September co-op applications open in January). Grad date must be on or after July 2028.
- **SharkNinja (Needham, MA):** has a large Spring/Summer 2027 board. Watch for a "Fall 2027 (July–December)" ME co-op wave; the Fall 2026 wave existed.
- **Parker Hannifin (Manitowoc, WI):** a May–Dec 2027 co-op option is still mirrored on Handshake and Monster. A primary Parker posting has still not been found.
- Carry-overs: RTX Workday Collins rows (do not work around Cloudflare), Boston Scientific MA, Bose, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, the 2 Hermeus Partial reqs, Cook Medical iCIMS, and TE Connectivity.

---

## Run 7 — 2026-12-07 00:58 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned again. It was attached with push access and cloned at the start of the run.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" co-op Massachusetts; "Fall 2027" aero/robotics/manufacturing intern; "Summer/Fall 2027" co-op; "Fall 2027" co-op Workday / iCIMS / Greenhouse / Lever / Ashby; "July–December 2027" co-op; Boston/Waltham/Burlington/Cambridge/Andover Fall 2027; Teradyne/Hologic/MKS/Waters/Thermo Fisher/Medtronic Fall 2027; CT/NH/RI/ME Fall 2027; X-ES, Medical Murray, Hydrite.
- **Portal re-crawls:** Lutron student iCIMS (2027, 3 pages), KDP "Fall 2027" search (4 pages), Cook Medical iCIMS, QTS iCIMS, Boston Scientific search, Electric Boat iCIMS, Hydrite Greenhouse API, Medical Murray ADP feed, xes-inc.com careers.
- **Aggregator lead lists:** the jobs.solidprofessor.com "Fall 2027 co-op" listing surfaced Medical Murray and Hydrite.

### Added to `rows` (1, fully verified)
- **Medical Murray — Engineering Co-op/Internship Fall 2027**, North Barrington, IL. $22/hr. Medical-device R&D (SolidWorks, catheter prototyping). Open to BS/MS ME or BME students. Confirmed live in the employer's own ADP Workforce Now feed (req 274389288790_1, posted 2026-09-14). Not Boston-area.

### Added to `checked` (4 entries)
- Hydrite: the Fall 2027 co-ops appear only on a mirror, not on Hydrite's live Greenhouse board.
- X-ES: the Summer/Fall 2027 Technology Development co-op could not be reached at the source (404s; the careers page shows no posts).
- Mercury Huntsville (closed), Alliance Laundry (410 / Spring–Summer), Louisville Dice (410), GM (404), Safran (Spring 2027).
- Portal re-crawl summary: no new Fall 2027 engineering reqs at Lutron, KDP, Cook, QTS, Boston Scientific or Electric Boat. All tracked reqs at those portals are still listed.

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 51 → 52. `checked`: 45 → 49. `.xlsx` changed (112183 → 117311 bytes).

### Staged
`staged-applications/medical-murray-engineering-co-op-internship-fall-2027.md`. This is a draft only. Nothing was submitted.

### Not re-checked this run
- Collins (RTX Workday), Hermeus, Anduril, Re:Build, MetOx, Lincoln Electric and Foth rows were not re-fetched.

### Worth re-checking next time
- **X-ES (Verona, WI):** watch xes-inc.com/careers for a Summer/Fall 2027 (May–Dec) co-op repost.
- **Hydrite:** watch its Greenhouse board (hydritechemicalco) for Fall 2027 engineering co-ops.
- **jobs.solidprofessor.com "fall-2027-co-op-jobs":** a useful lead list (157 results; only the first 20 were reviewed this run). Review more of it next time, verifying each lead at the employer's own site.
- Carry-overs: GE Aerospace Lynn MA (January 2027), SharkNinja, Parker Hannifin, TE Connectivity, Bose, RTX Workday Collins rows, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, the 2 Hermeus Partial reqs.

---

## Run 8 — 2026-12-07 18:57 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned again. It was attached with push access and cloned at the start of the run. The run was briefly interrupted by Hamza (a permission question) and then resumed.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" co-op Massachusetts; "Summer/Fall 2027" manufacturing co-op; "Fall 2027" aero/robotics/ME intern; "July–December 2027" co-op; "Fall 2027 co-op" engineer; "Fall 2027" co-op on Greenhouse/Lever/Ashby; Parker Hannifin Manitowoc 2027; Bose Fall 2027; Sikorsky/P&W/Textron Aviation/Spirit/Cummins/Whirlpool Fall 2027; Fall 2027 IE/materials/controls co-op; Caterpillar Reman co-op.
- **ATS API body scan** for Fall 2027: about 95 Greenhouse boards and 21 Lever boards. The only hits were rows already tracked, which are all still live: Anduril 5280611007, Re:Build 4759158005, MetOx 5471476008, all 8 Hermeus reqs, and both Foth reqs. Zoox and Palantir were false positives.
- **Direct checks:** Lila Sciences Greenhouse (Cambridge, MA co-ops), SRC Jobvite, Built In (ACS), Paylocity 4355682, Handshake previews (Alliance, Safran, GE x2), Simplify (Collins Rockford), WayUp (Textron), careers.geaerospace.com, Dice GE (410), careers.caterpillar.com. The cat.wd5 Workday showed a captcha, which was not worked around.
- **jobs.solidprofessor.com:** the page loads its results with JavaScript, so its "Load more" and ?page=N return the same first 20 listings. The first 20 were re-reviewed and are all tracked, already checked, or off-discipline (CORRE civil, MSA water, AES transmission, Foth electrical).

### Added to `rows` (0)
- None. No new posting met the verification bar.

### Added to `checked` (2 entries)
- **Caterpillar Reman (Corinth/Booneville, MS):** an aggregator snippet describes a rotation starting Fall 2027, but no primary posting was reachable. Unverifiable.
- **Batch:** Lila Sciences Cambridge co-ops (no term stated); Collins Rockford materials co-op (inactive); Textron Aviation Wichita (closed); SRC (Summer 2027); ACS (removed); Midwest Aerospace Casting (no dates); GE Aerospace Fall 2027 (still 410 or no apply link).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 52 → 52. `checked`: 49 → 51. `.xlsx` changed (117311 → 119435 bytes).

### Staged
- None. There were no new fully verified postings.

### Not re-checked this run
- Collins (RTX Workday) rows; KDP, Lutron, Lincoln Electric, Boston Scientific, Cook, QTS and Medical Murray rows (the portals were re-crawled in run 7).

### Worth re-checking next time
- **Caterpillar Reman:** look for the Fall-2027-start req on careers.caterpillar.com (try a search for "Reman Engineering Co-Op" or browse Mississippi locations).
- **Lila Sciences (Cambridge, MA):** watch for Fall 2027 term wording on the Mechatronics co-op (4465068009) or new co-op reqs.
- Carry-overs: GE Aerospace Lynn MA (January 2027), SharkNinja, Parker Hannifin, TE Connectivity, Bose, X-ES, Hydrite, RTX Workday Collins rows, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 9 — 2026-12-08 00:53 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned again. It was attached with push access and cloned at the start of the run.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" engineering co-op Massachusetts; "Summer/Fall 2027" manufacturing co-op; "Fall 2027" aero/robotics/controls intern; "July–December 2027" co-op; Fall 2027 hardware co-op Boston/Cambridge/Waltham/Burlington/Bedford; Caterpillar/Cummins/Whirlpool/Kohler/Rockwell/Emerson Fall 2027; "Fall 2027" ME intern on Greenhouse/Lever/Ashby/Workday; Rockwell Chelmsford 2027; Ag Leader; Caterpillar Reman.
- **Portal re-crawls:** KDP "Fall 2027" (5 pages), Lutron student iCIMS (keyword 2027, 4 pages), Alliance Laundry iCIMS (keyword co-op), Boston Scientific search ("fall 2027", "summer/fall 2027", "co-op 2027"), Greenhouse API for SharkNinja / Hydrite / Lila Sciences (no Fall 2027 body hits), Lever API for Pivotal and the 2 Hermeus Partial reqs.
- **Direct checks:** Caterpillar R0000380509, Ag Leader (aghires), Bosch (WayUp), Allen Control Systems (Built In), Dice Louisville, Rockwell (Simplify + RippleMatch Greenhouse copies), joinrunway Caterpillar Reman.

### Added to `rows` (2, both fully verified)
- **Alliance Laundry Systems — Innovation Engineer Co-op - Fall Term**, Ripon, WI (iCIMS 13126). Body: "for the Summer/Fall 2027 term". Posted 2026-11-12. ME/IE/EE.
- **Alliance Laundry Systems — Manufacturing Process Engineering Co-Op**, Ripon, WI (iCIMS 13128). Term options Jan–Aug 2027 **or May–Dec 2027**; only the May–Dec option qualifies (noted in the row). Posted 2026-09-15.
- Neither is Boston-area (~901 mi).

### Added to `checked` (5 entries)
- Rockwell Automation Chelmsford, MA EE co-op (Jun–Dec 2027): off-discipline (firmware/sensing) and no primary posting reachable (Workday captcha, not worked around).
- Alliance Embedded Firmware co-op (CS, off-discipline).
- Caterpillar 2027 Corporate Parallel Co-op (summer full-time + part-time school year, not a fall co-op term); Caterpillar Reman Fall-2027-start still unverifiable.
- Ag Leader (404), Bosch (Spring-anchored rotations), Pivotal Fall GNC (removed; Summer only), Allen Control Systems (removed), Dice Louisville (410), BSci Design Assurance intern (no Fall term).
- Re-crawl summary: no new KDP/Lutron engineering Fall 2027 reqs; tracked KDP and Lutron rows still listed; Hermeus Partial reqs unchanged; RTX Workday 429 again.

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 52 → 54. `checked`: 51 → 56. `.xlsx` changed (119435 → 126232 bytes).

### Staged
- `staged-applications/alliance-laundry-systems-innovation-engineer-co-op-fall-term-2027.md`
- `staged-applications/alliance-laundry-systems-manufacturing-process-engineering-co-op-may-dec-2027.md`
- Drafts only. Nothing was submitted.

### Not re-checked this run
- Collins (RTX Workday) rows (429), Anduril, Re:Build, MetOx, Lincoln Electric, Foth, Cook, QTS, Medical Murray rows were not re-fetched.

### Worth re-checking next time
- **Rockwell Automation (Chelmsford, MA — Boston-area):** runs Jun–Dec co-ops every year; watch for a mechanical-engineering Jun–Dec 2027 req on its own careers site.
- **Alliance Laundry iCIMS:** new Summer/Fall 2027 co-ops keep appearing (13126 posted Nov 12). Re-crawl with keyword "co-op".
- Carry-overs: GE Aerospace Lynn MA (January 2027), SharkNinja, Lila Sciences, Bose, Parker Hannifin, TE Connectivity, X-ES, Hydrite, Caterpillar Reman, RTX Workday Collins rows, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 10 — 2026-12-09 00:52 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned again. It was attached with push access and cloned at the start of the run.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" co-op engineering Massachusetts; "Summer/Fall 2027" manufacturing co-op; "Fall 2027" aerospace/robotics intern; Bose Fall 2027; "Fall 2027" co-op on Greenhouse/Lever/Ashby; "July–December 2027" co-op; "Fall 2027" co-op Workday; Fall 2027 hardware co-op Boston/Cambridge/Waltham/Burlington/Bedford/Woburn; Fall 2027 industrial/materials/controls/structural; GE Appliances Fall 2027 (2 queries).
- **Direct checks:** Owens Corning req 1426910500 and OC site search ("Fall 2027", "2027", "co-op"); Alliance iCIMS 13037 and the Alliance co-op search; Dice GE Appliances ME (0e464b41) and MET (e9f92741) mirrors; GE Appliances Workday (haier.wd3) job page and search API (429); careers.geappliances.com (403); Parker Hannifin Workday (captcha, not worked around); SpaceX Greenhouse 8621740002.
- **Re-confirmed live:** all 8 Hermeus reqs (Lever API), Anduril 5280611007, Re:Build 4759158005, MetOx 5471476008, Foth ×2, and Alliance 13126/13128.

### Added to `rows` (1, Partial)
- **GE Appliances — Mechanical Engineering Technology Co-op_Fall 2027**, Louisville, KY (Workday REQ-26595). Aug 16 – Dec 10, 2027. **Partial:** GE Appliances' Workday returned 429 / bot challenge, so it could not be confirmed open at the source. The live Dice mirror (updated 2026-12-09) states the Fall 2027 dates and links to the req. **Eligibility flag:** it requires a Mechanical Engineering *Technology* major, May 2028+ graduation, GPA ≥ 3.0, and no sponsorship. Not Boston-area (~826 mi).

### Added to `checked` (3 entries)
- Owens Corning Manufacturing Engineering Co-Op (Fall 2027), Toledo: **filled** on OC's own site; no other OC Fall 2027 engineering reqs.
- Batch: Alliance 13037 (410), GE Appliances ME Fall 2027 (no longer available on Dice), Parker Hannifin (Workday captcha), SpaceX (Summer 2027), Bose Agentic AI Fall 2027 (off-discipline, snippet only).
- Re-check log: all tracked Hermeus/Anduril/Re:Build/MetOx/Foth/Alliance reqs still live.

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 54 → 55. `checked`: 56 → 59. `.xlsx` changed (126232 → 130807 bytes).

### Staged
- None. The only new row is Partial (staging is only for fully verified postings).

### Not re-checked this run
- Collins (RTX Workday) rows, KDP, Lutron, Lincoln Electric, Boston Scientific, Cook, QTS and Medical Murray rows were not re-fetched.

### Worth re-checking next time
- **GE Appliances REQ-26595:** try haier.wd3.myworkdayjobs.com again. If it loads, upgrade to fully verified (or move to `checked` if closed). Also watch for a reposted GE Appliances *Mechanical Engineering* (not MET) Fall 2027 req.
- Carry-overs: Rockwell Automation Chelmsford MA (Jun–Dec 2027 ME co-op), Alliance iCIMS, GE Aerospace Lynn MA (January 2027), SharkNinja, Lila Sciences, Bose, Parker Hannifin, TE Connectivity, X-ES, Hydrite, Caterpillar Reman, RTX Workday Collins rows, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 11 — 2026-12-10 08:05 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned. It was cloned over HTTPS at the start of the run, and the worker process restarted once mid-setup.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" engineering co-op Massachusetts; "Summer/Fall 2027" manufacturing/aerospace/robotics co-op; "Fall 2027" aero/robotics/flight intern; "Fall 2027" co-op on Ashby/Lever/Greenhouse; "Fall 2027" co-op posted December 2026.
- **Simplify off-season list** (SimplifyJobs/Summer2027-Internships README-Off-Season.md): filtered for US, non-software Fall 2027 rows. No new mechanical/aero roles with live links; GE Aerospace, GE Appliances, Avery Dennison and East Penn Fall 2027 rows there are all closed.
- **ATS API body scan** for Fall 2027: about 100 Greenhouse boards and 33 Lever boards. The only hits were rows already tracked, and all are still live: Anduril 5280611007, Re:Build 4759158005, MetOx 5471476008, all 8 Hermeus reqs, and both Foth reqs.
- **Direct checks:** Schaeffler SuccessFactors search (co-op, Fall 2027, intern 2027); Qnity careers (Phenom) search "co-op"; Boston Scientific search (co-op 2027, Waltham, Fall 2027); Dice GE Appliances ME mirror; GM JR-202619290 (403); GE Appliances and Qnity Workday (both captcha, not worked around); RTX Workday API (captcha); Collins aggregator copies (410/404/403).

### Added to `rows` (4: 3 fully verified, 1 Partial)
- **Schaeffler — Co-op Mechanical Engineering - Fall 2027**, Troy, MI (req 46164, posted 2026-12-05). Engine/Chassis R&D; GPA 2.5+.
- **Schaeffler — Co-op Mechatronics Engineering - Fall 2027**, Troy, MI (req 46172, posted 2026-12-05). Mechatronics, HiL and controls.
- **Schaeffler — Co-Op Student - Fort Mill Plant - Fall 2027**, Fort Mill, SC (req 46484, posted 2026-11-22). Manufacturing plant co-op; no sponsorship.
- **Qnity Electronics — 2027 Fall Co-Op: Chemical, Mechanical and Electrical Engineering** (multi-site pool including **Marlborough, MA**). **Partial:** the careers page is live, but the Workday apply page was bot-blocked. Posted 2026-07-31. Sep–Dec; GPA 3.0+; no sponsorship.

### Added to `checked` (4 entries)
- Schaeffler EE Fall 2027 (off-discipline) and the Winter/Spring/Summer 2027 siblings.
- Qnity Fall 2027 Supply Chain/Logistics/Procurement/IE co-op (mainly supply chain).
- Collins Summer/Fall 2027 manufacturing co-op leads (Burnsville, Cedar Rapids, Melbourne, Manchester, Santa Fe Springs): aggregator-only and dead or blocked.
- Misc: GE Appliances ME Fall 2027 (Dice 410), MassDOT highway (civil), GM (403, no Fall term), BSci Packaging (still requires a Packaging major).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 55 → 59. `checked`: 59 → 63. `.xlsx` changed (130807 → 138952 bytes).

### Staged
- `staged-applications/schaeffler-co-op-mechanical-engineering-fall-2027-troy-mi.md`
- `staged-applications/schaeffler-co-op-mechatronics-engineering-fall-2027-troy-mi.md`
- `staged-applications/schaeffler-co-op-student-fort-mill-plant-fall-2027.md`
- Drafts only. Nothing was submitted.

### Not re-checked this run
- Collins (RTX Workday) rows, KDP, Lutron, Lincoln Electric, Cook, QTS, Medical Murray and Alliance rows were not re-fetched. GE Appliances REQ-26595 is still Partial (Workday captcha); Dice still lists it, updated "Today".

### Worth re-checking next time
- **Schaeffler:** watch the Wooster, OH engineering co-op series for a Fall 2027 req (only Spring/Summer 2027 so far). Other Schaeffler US plants may post Fall 2027 later.
- **Qnity Workday (qnity.wd503):** if it becomes reachable, upgrade the Qnity row to fully verified.
- **Collins Summer/Fall 2027 manufacturing co-ops:** re-try RTX Workday for Burnsville MN / Melbourne FL / Manchester IA reqs.
- Carry-overs: GE Appliances REQ-26595, Rockwell Automation Chelmsford MA, Alliance iCIMS, GE Aerospace Lynn MA, SharkNinja, Lila Sciences, Bose, Parker Hannifin, TE Connectivity, X-ES, Hydrite, Caterpillar Reman, Draper (Feb 2027), MIT Lincoln Lab, Electric Boat, Insulet, Locus Robotics, and the 2 Hermeus Partial reqs.

---

## Run 12 — 2026-12-10 18:55 UTC (scheduled routine)

### What was searched
- **Setup:** the repo was not pre-cloned. It was attached with push access and cloned at the start of the run.
- **Web searches:** "Fall 2027" ME co-op; "Fall 2027" engineering co-op Massachusetts; "Fall 2027" manufacturing engineering intern; "Fall 2027" aero/robotics/controls co-op; "Fall 2027" co-op on iCIMS; "Summer/Fall 2027" mech/mfg/aero co-op; "Fall 2027" ME intern posted Dec 2026; Jun/Jul–Dec 2027 co-op in Boston/MA; "Fall 2027" co-op on Greenhouse/Lever/Ashby; Plexus, Marathon Petroleum and Jacobs follow-ups.
- **GitHub lists:** hiderrick/Engineering-Internships-Summer-2027 and HeyIniHere/Automated-List-…-MechEng-Internships, filtered for Fall 2027 rows.
- **New verification route:** **careers.rtx.com/global/en/job/<req>** (RTX's own Phenom careers site) is reachable even though RTX Workday is captcha-blocked. A live req returns HTTP 200 with an `applyUrl` to Workday. A removed req returns HTTP 410 with no job data. Used it to re-check all 21 tracked Collins rows.
- **Blocked this run:** every Workday tenant tried (RTX, Plexus, Marathon) returned a captcha or 429. jobs.marathonpetroleum.com returned 403, and jobs.plexus.com redirects to an SSO login. GE Appliances and Qnity Workday were not retried.

### Added to `rows` (2, both Partial)
- **Marathon Petroleum — Intern/Co-op - Refining Mechanical Engineer (Fall 2027)**, Findlay OH + 14 refineries (req 00023684). $32.92–$41.67/hr. ME majors only, no sponsorship. Posted 2026-08-29, validThrough 2027-01-08. **Partial:** only the WayUp mirror could be read.
- **Plexus Corp — Intern - Product Engineer (Fall 2027)**, Neenah WI. $23–$27/hr. Manufacturing/process engineering. Posted 2026-09-01. **Partial:** only the Interndock mirror could be read.

### Moved from `rows` to `checked` (7 Collins reqs, now HTTP 410 on careers.rtx.com)
- 01869258, 01871552, 01872240, 01873973, 01874003, 01879934, and **01887850, the Collins Mechanical Engineering Summer/Fall 2027 co-op**. Each was re-fetched twice.
- The other 14 Collins rows still return HTTP 200 with an apply link. A dated re-check note was added to their "Link Verified" text.

### Added to `checked` (4 entries)
- The 7 removed Collins reqs (above).
- 2 more Collins Summer/Fall 2027 leads (01890127 Systems, 01874945 Industrial Eng): both HTTP 410.
- Plexus "Intern - Mechanical Engineer (Fall 2027)": snippet only, no readable posting.
- Batch: Shield AI June co-op (Lever 404), Fulfil Fall Mech Test co-op (Greenhouse "Job not found"), L3Harris 41331 (already filled per run 1), Jacobs Portland rail (no primary posting).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 59 → 54. `checked`: 63 → 67. `.xlsx` changed (138952 → 138038 bytes).

### Staged
- None. Both new rows are Partial, and staging is only for fully verified postings.

### Not re-checked this run
- KDP, Lutron, Hermeus, Anduril, Re:Build, MetOx, Foth, Lincoln Electric, Cook, QTS, Medical Murray, Alliance, Schaeffler, Boston Scientific, GE Appliances and Qnity rows.

### Worth re-checking next time
- **Use careers.rtx.com/global/en/job/<req>** for any Collins/Raytheon/Pratt req, including to look for new Fall 2027 ME/manufacturing co-ops (e.g. Pratt & Whitney East Hartford CT, Raytheon Andover/Tewksbury MA).
- **Plexus:** try to find the Fall 2027 Product Engineer and Mechanical Engineer reqs on Plexus's own site (Workday was 429 this run).
- **Marathon Petroleum:** posting validThrough 2027-01-08. Try MPC's own site again before then.
- Carry-overs: GE Appliances REQ-26595, Qnity Workday, Schaeffler Wooster OH, Rockwell Automation Chelmsford MA (Jun–Dec 2027 ME co-op), Alliance iCIMS, GE Aerospace Lynn MA, SharkNinja, Bose, Draper (Feb 2027), MIT Lincoln Lab, the 2 Hermeus Partial reqs.

---

## Run 13 — 2026-12-11 14:55 UTC (scheduled routine)

### What was searched
- **Setup:** repo was not pre-cloned; attached with push access and cloned at start of run.
- **Web searches:** "Fall 2027" ME co-op Massachusetts; "Fall 2027" co-op on Greenhouse/Lever/Ashby; "Fall 2027" aero/propulsion/flight intern; "Fall 2027 Co-op" manufacturing/industrial; Pratt & Whitney / Raytheon Fall 2027; "July - December 2027" co-op; Fall 2027 ME intern posted Dec 2026; plus employer-specific follow-ups (Schneider, AbbVie, MKS, Emerson, Legrand).
- **New source:** **interninsider.me/internships/roles/mechanical-engineering/term/fall-2027** — server-rendered, readable with curl, lists 34 Fall 2027 ME roles from 23 companies with full posting bodies and post/apply-by dates. It does NOT expose the original apply URL. Good discovery source; every hit still needs a primary-source check.
- **AbbVie own-site scan:** careers.abbvie.com/en/job/x-jid-<N> redirects to the canonical slug for any job ID (HTTP 200 = live, 404 = expired). Scanned jid-29800 to jid-33600. Found 2027 Packaging Co-Op Jul–Dec (jid-30763, live) but no 2027 Mechanical Reliability req.
- **Blocked this run:** Workday tenants for Schneider (schneiderelectric.wd3), MKS (mksinst.wd1) and Emerson (emerson.wd5) all returned HTTP 429. Legrand iCIMS search returned 404.

### Added to `rows` (5, all Partial — aggregator-only, primary ATS blocked or req not found)
- **Schneider Electric — Mechanical Engineering Co-op (Fall 2027), Foxborough MA.** $23–$27.50/hr. Posted ~2026-11-20. Aggregator apply-by **Dec 19**.
- **MKS Inc. — Mechanical Engineer Undergraduate Co-op (Summer + Fall 2027, 6-month), Andover MA.** Sensor Design group. U.S. person required. Aggregator apply-by **Dec 13**.
- **Emerson — Mechanical Engineer Co-op (Jul–Dec 2027), Mansfield MA.** $24–$28/hr, nuclear/Navy pressure-relief valves. Posted ~2026-11-03. Apply-by Jan 31.
- **AbbVie — 2027 Mechanical Reliability Co-Op (Jul–Dec), Worcester MA.** Grad window May–Dec 2028. Posted ~2026-10-23. Apply-by Jan 20.
- **Legrand North America — Mechanical Engineering Co-op (Fall 2027), West Hartford CT.** Aug–Dec 2027. Posted ~2026-12-03. Apply-by Dec 18.

### Added to `checked` (1 batch entry)
- Schneider Cedar Rapids MCB co-op (term span unclear, Workday 429), Persona AI intern (empty page, no ATS found), GE Appliances Louisville ME Fall 2027 (Dice still 410; already logged dead).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 54 → 59. `checked`: 67 → 68. `.xlsx` changed (138038 → 146769 bytes).

### Staged
- None. All 5 new rows are Partial; staging is only for fully verified postings.

### Not re-checked this run
- Existing rows (Hermeus, Anduril, KDP, Lutron, Collins, Re:Build, MetOx, Foth, Lincoln Electric, Cook, QTS, Medical Murray, Alliance, Schaeffler, Boston Scientific, GE Appliances, Qnity, Marathon, Plexus) were not re-fetched.

### Worth re-checking next time
- **Upgrade the 5 new Boston/New England Partials** if the Schneider, MKS or Emerson Workday tenants or Legrand iCIMS become reachable. For AbbVie, keep scanning careers.abbvie.com jid values above 33600 for "2027-mechanical-reliability".
- **Intern Insider non-Boston Fall 2027 ME leads not yet checked:** Charter Manufacturing (Fostoria OH, Cleveland OH), Franklin Electric (Fort Wayne IN x2), Rehlko (Hattiesburg MS, Sheboygan WI), Southern States (Hampton GA x2), Veolia (Beaumont / West Orange TX), Domtar (Ashdown AR), SPIROL (Stow OH), Lubrizol (Wickliffe OH), Marathon Midstream x3 (Canonsburg PA, Findlay OH, Denver CO). Also try the Intern Insider Fall 2027 pages for other roles (e.g. /roles/aerospace-engineering, /roles/industrial-engineering).
- Carry-overs from run 12: careers.rtx.com for Pratt & Whitney / Raytheon MA Fall 2027 co-ops; Plexus own site; Marathon own site before 2027-01-08; GE Appliances REQ-26595; Qnity Workday; Schaeffler Wooster; Rockwell Automation Chelmsford; GE Aerospace Lynn MA; Draper (Feb 2027); MIT Lincoln Lab; Insulet; Locus Robotics; Electric Boat.

---

## Run 14 — 2026-12-24 00:59 UTC (scheduled routine)

First logged run since 2026-12-11.

### What was searched
- **Setup:** repo was not pre-cloned; attached with push access and cloned at start of run.
- **Web searches:** Fall 2027 ME co-op Boston/MA; Fall 2027 aero/robotics/propulsion; "July–December 2027" co-op MA/NH/RI (3 variants); Fall 2027 on Greenhouse/Lever/Ashby/iCIMS/Workday; Fall 2027 industrial/materials/controls/quality; RTX; plus employer follow-ups (Boston Dynamics, Mercury, J&J, Emerson, Schneider, MKS, Saint-Gobain, Amazon Robotics, SGH, Lubrizol, Rehlko, Charter, SPIROL, Southern States, Brunswick).
- **Intern Insider** Fall 2027 pages for ME, chemical, civil, industrial and electrical.
- **Workday JSON search now readable** (it was 429/captcha in runs 10–13): `https://<tenant>.myworkdayjobs.com/wday/cxs/<tenant>/<site>/jobs`. Working: bostondynamics.wd1/Boston_Dynamics, haier.wd3/GE_Appliances, globalhr.wd5/REC_RTX_Ext_Gateway, draper.wd5/Draper_Careers, mksinst.wd1/MKSCareersUniversity, brunswick.wd1/search, insulet.wd5/insuletcareers, amat.wd1/External. Draper, Insulet and Applied Materials showed no Fall 2027 mechanical co-ops in the first 20 results.
- **Other primary sources:** Emerson is on Oracle (hdjq.fa.us2.oraclecloud.com, site CX_1), not Workday. Mercury is on ADP (myjobs.adp.com/mercurysystemscareers; needs a browser). amazon.jobs has a readable search.json.
- **Blocked:** careers.rtx.com (Cloudflare challenge, not worked around); every iCIMS page (proxy 502); Schneider, Bose, Plexus, Marathon, Saint-Gobain and Teradyne Workday (site names not found, 422); careers.se.com.

### Added to `rows` (21: 20 fully verified, 1 Partial)
- **Boston-area:** Boston Dynamics, Waltham x4 (Manipulation ME, Actuation ME, Supplier Development; Atlas Head is **Partial** because its title says ME but its body describes an EE role). Mercury Systems, Hudson NH x2 (ME; Operations/Supply Chain). Amazon Robotics, North Reading/Westborough x2 (Hardware; Industrial).
- **Elsewhere:** Mercury Huntsville AL (ME) and Phoenix AZ (Mfg); GE Appliances Eng/Mfg Fall 2027 x3 (Louisville, LaFayette GA, Decatur AL); Collins IMAT Systems (Cedar Rapids, **posting ends 2026-12-31**); Southern States x2 (Hampton GA); Lubrizol Mechanical Test (Wickliffe OH, graduation 2029+); Brunswick/Mercury Marine x3 (Fond du Lac WI, May–Dec 2027); Emerson Project Engineering (Pittsburgh/Blue Bell/Detroit).
- **Year caveat:** the Boston Dynamics and Emerson Mansfield postings say "July–December" without a year. 2027 is inferred from their posting dates.

### Upgraded
- **Emerson Mechanical Engineer Co-op, Mansfield MA:** Partial → fully verified (req 26012073 on Emerson's own site). Link replaced.

### Moved from `rows` to `checked` (4)
- MetOx 5471476008 (Greenhouse "Job not found"); Foth Mechanical Packaging co-op (Lever 404); GE Appliances MET REQ-26595 and Collins Manufacturing Electrical 01883114 (403 at source and absent from the employer's search). The three that had staged drafts now carry a "no longer listed" banner.

### Added to `checked` (6 more entries)
- Boston Dynamics EE/QMS/Advanced Mfg; RTX misfits; J&J Materials Fall 2027 (404); Mercury off-discipline/wrong season; SGH; a batch of Intern Insider leads not verified at source.

### Re-checked, still live
- 13 Collins rows (RTX Workday search); all 7 Hermeus, Anduril, Re:Build, Foth ME, 10 KDP, 3 Schaeffler, Lincoln Electric and Boston Scientific pages load with the job title. Several Hermeus titles dropped "Spring" (Propulsion is now "Fall 2027"; Manufacturing and Flight Operations are now "Summer/Fall 2027"); tracker titles were left unchanged.
- **Passed deadlines:** the aggregator "apply by" dates for Schneider Foxborough (Dec 19), MKS Andover (Dec 13) and Legrand (Dec 18) are past. All three stay Partial with a "possibly closed" note. MKS's university board shows no co-op reqs.
- **Not confirmed:** Lutron, Cook, QTS and Alliance (iCIMS unreachable); Medical Murray (page shell only); AbbVie, Plexus, Marathon and Qnity (only aggregator or shell pages loaded).

### Spreadsheet regenerated
`node build.mjs` printed `done`. `rows`: 59 → 76. `checked`: 68 → 78. `.xlsx` changed (146769 → 175331 bytes).

### Staged
- 21 new drafts in `staged-applications/`: the 20 fully verified new rows plus Emerson Mansfield. Application forms were not opened, so the checklists list usual items. Nothing was submitted.

### Worth re-checking next time
- **Boston Dynamics Workday:** new co-ops are appearing weekly. Check R3555 (QMS Intern) for a term and R3489 for a corrected body.
- **Intern Insider leads to verify at source:** Charter, Rehlko, SPIROL, Franklin Electric, Veolia, Domtar, Plexus ME/Process, Marathon Midstream, Applied Medical Technology, Cretex Materials R&D, Haskell, Ingredion.
- **Workday site names** for Schneider, Bose, Plexus, Marathon and Saint-Gobain (Northborough MA July–December ME co-op seen in one search snippet only).
- Collins IMAT 01895078 after 2026-12-31; iCIMS rows once reachable; J&J Raynham/Danvers; Draper Fall co-ops (Feb 2027).
- Carry-overs: Rockwell Automation Chelmsford, GE Aerospace Lynn, MIT Lincoln Lab, Electric Boat, Locus Robotics, SharkNinja, Qnity Workday.

import xlsx from "xlsx";
import fs from "fs";

// Distances are straight-line (great-circle) approximations from Boston, MA,
// for quick sorting/reference only — not driving distance.
//
// Reset 2026-12-05: cleared the prior Winter 2026 / Spring 2027 tracker data
// (455 rows / 1978 checked entries as of run 214) to start a fresh Fall 2027
// internship/co-op search. The full prior history remains in git log (see
// commit 92ceb24 and earlier) if ever needed again.
const rows = [
  {
    Company: "Anduril Industries",
    "Role Title": "Fall 2027 Manufacturing Engineer Co-op",
    Discipline: "Manufacturing Engineering",
    Season: "Fall 2027",
    Location: "Ashville, OH / Quincy, MA / Santa Ana, CA (multi-site req — placement to a specific site is not guaranteed)",
    "Distance from Boston, MA (mi, approx.)": 8,
    Pay: "$28–$45/hr (US Hourly Range)",
    "Application Link": "https://job-boards.greenhouse.io/andurilindustries/jobs/5280611007",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Title and body both state 'fall 2027' verbatim (\"Ability to complete an in-person 16-24-week internship in one of our offices in fall 2027\"), active Apply/Submit-application buttons, no closed/filled notice.",
    Notes: "Supports composite/aerospace-structures manufacturing. Posted 2026-10-31. One of three possible sites is Quincy, MA (distance shown assumes Quincy placement) — the other two options are Ashville, OH and Santa Ana, CA; actual site assignment is not stated on the posting. 16–24 week commitment. Not every discipline detail (GPA, citizenship/ITAR) was stated on the page — verify on the live application form.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Mechanical Engineering Intern - Fall 2027",
    Discipline: "Mechanical Engineering",
    Season: "Fall 2027",
    Location: "Los Angeles, CA",
    "Distance from Boston, MA (mi, approx.)": 2591,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/1bc5c858-1b04-4093-80a0-2ba3491afc60",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Title states 'Fall 2027' as the sole term (not a combined multi-season listing), active Apply buttons, no closed/filled notice.",
    Notes: "Hypersonic-aircraft hardtech startup; this req is dedicated to the Fall cohort specifically. Requires GPA 3.0+, currently enrolled (undergrad/Master's/PhD all eligible), and citizenship/export-control language: must be a “U.S. person” under 22 C.F.R. § 120.62 or otherwise eligible for deemed export licensing — flag for Hamza if this affects him. Not Boston-area.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Structures Engineering Intern - Spring/Summer/Fall 2027",
    Discipline: "Structural Engineering",
    Season: "Spring/Summer/Fall 2027 (Fall term explicitly separable: “Fall: Around 16 weeks (September - December)”)",
    Location: "Los Angeles, CA",
    "Distance from Boston, MA (mi, approx.)": 2591,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/6b65768c-a8b2-4c77-8d5f-f407e32bb878",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Body explicitly lists a separate Fall term length (Sep–Dec), active Apply buttons, no closed/filled notice.",
    Notes: "Same company/eligibility pattern as the sibling Mechanical Engineering Intern role above (GPA 3.0+, export-control/citizenship language likely applies — verify on the live form). Not Boston-area.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Structures/Mechanical Engineering Intern - Spring/Fall 2027",
    Discipline: "Structural / Mechanical Engineering",
    Season: "Spring/Fall 2027 (per title; body text only explicitly breaks out Spring/Summer durations, not Fall — flagged inconsistency, not resolved either way)",
    Location: "Atlanta, GA",
    "Distance from Boston, MA (mi, approx.)": 936,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/60b5d40a-1065-4bd2-8c72-6b2fb69d4761",
    "Link Verified": "Partial — independently fetched directly 2026-12-05 (run 1); page is live with active Apply buttons and no closed/filled notice, and the title explicitly states ‘Spring/Fall 2027,’ but the body's term-duration breakdown only lists Spring and Summer, never Fall — could not independently resolve whether Fall is genuinely offered beyond the title's own claim.",
    Notes: "Likely a templating/copy-paste gap in Hermeus's boilerplate (same pattern seen on other Hermeus reqs this run) rather than a real exclusion of Fall, but flagging rather than silently assuming either way. Not Boston-area.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Propulsion Engineering Intern - Spring/Fall 2027",
    Discipline: "Propulsion / Flight Systems",
    Season: "Spring/Fall 2027 (Fall term explicitly separable: “Fall: Around 16 weeks (September - December)”)",
    Location: "Los Angeles, CA",
    "Distance from Boston, MA (mi, approx.)": 2591,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/943f51e4-5b26-432c-ae85-de5f43cadb86",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Body explicitly lists a separate Fall term length (Sep–Dec), active Apply buttons, no closed/filled notice.",
    Notes: "Hypersonic-engine propulsion team. Same eligibility pattern as sibling Hermeus roles (GPA 3.0+, likely export-control/citizenship requirement — verify on the live form). Not Boston-area.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Propulsion Test Engineering Intern - Summer/Fall 2027",
    Discipline: "Propulsion / Flight Systems",
    Season: "Summer/Fall 2027 (per title; body text only explicitly states a Spring duration, and never mentions Summer or Fall — flagged inconsistency, not resolved either way)",
    Location: "Jacksonville, FL",
    "Distance from Boston, MA (mi, approx.)": 1017,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/d2651ecb-9aab-4d84-8e69-cbcf7cece28d",
    "Link Verified": "Partial — independently fetched directly 2026-12-05 (run 1); page is live with active Apply buttons and no closed/filled notice, but the body's only term-duration line is Spring (Jan–Apr) — the title's own 'Summer/Fall 2027' claim is not corroborated anywhere in the body text. Largest title/body mismatch found this run.",
    Notes: "Most ambiguous of the Hermeus batch — confirm directly with Hermeus or on the live application form whether a genuine Fall 2027 slot exists for this specific req before relying on it. Not Boston-area.",
  },
  {
    Company: "Hermeus",
    "Role Title": "Manufacturing Engineering Intern - Spring/Summer/Fall 2027",
    Discipline: "Manufacturing Engineering",
    Season: "Spring/Summer/Fall 2027 (Fall term explicitly separable: “Fall: Around 16 weeks (September - December)”)",
    Location: "Los Angeles, CA",
    "Distance from Boston, MA (mi, approx.)": 2591,
    Pay: "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/5f6a6e79-9836-4c33-b40b-a2bb6c27bd06",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Body explicitly lists a separate Fall term length (Sep–Dec), active Apply buttons, no closed/filled notice.",
    Notes: "Same eligibility pattern as sibling Hermeus roles (GPA 3.0+, likely export-control/citizenship requirement — verify on the live form). Not Boston-area.",
  },
  {
    Company: "Foth",
    "Role Title": "Mechanical Engineering Co-op (Summer/Fall 2027)",
    Discipline: "Mechanical Engineering",
    Season: "Summer/Fall 2027 (“Spanning Summer and Fall 2027”, per posting)",
    Location: "Green Bay, WI",
    "Distance from Boston, MA (mi, approx.)": 862,
    Pay: "Not stated on posting",
    "Application Link": "https://jobs.lever.co/foth/d4e4eaf1-4046-4a8d-ae73-882f39355907",
    "Link Verified": "Yes — independently fetched directly 2026-12-05 (run 1). Body explicitly states “Spanning Summer and Fall 2027, the position may also include travel to client sites,” active Apply buttons, no closed/filled notice.",
    Notes: "Engineering/manufacturing consulting firm. On-site, may include client-site travel. No GPA/class-standing/citizenship text found on the posting — verify on the live application form. Not Boston-area.",
  },
];

const checked = [
  { Company: "Anduril Industries — other Fall 2027 reqs, run 1 (2026-12-05)", "Role(s) Checked": "GE Aerospace — multiple Fall-2027-titled co-ops indexed on careers.geaerospace.com (Unison Engineering Intern, Systems Engineering Co-op x2, Manufacturing Engineering Co-op, Engines Engineering Co-op, Supply Chain Operations Co-op, Environmental/Health/Safety Co-op, Finance Co-op — all ‘US - Fall 2027’; one option for Engines Engineering Co-op is Lynn, MA)", Reason: "2026-12-05 (run 1): every individual job URL opened directly (including the Engines Engineering Co-op — US — Fall 2027 req with a Lynn, MA placement option) returned HTTP 410 Gone. The live careers.geaerospace.com search page is JS-rendered and returns no listings via direct fetch, so no currently-open requisition could be confirmed. Several of the 410'd reqs were also labeled ‘Returning Students’ (past-intern-only), which would exclude a first-time applicant regardless. Treated as closed/expired rather than a live lead — worth re-checking later since GE's own FAQ confirms Fall 2027 is a real, named recruiting cycle for students graduating Aug 2028 or later (careers.geaerospace.com/global/en/us-student-faqs) and GE may repost under new req IDs." },
  { Company: "L3Harris — Fall 2027 reqs, run 1 (2026-12-05)", "Role(s) Checked": "“Mechanical Engineer Intern - Fall 2027” and “Intern, Structural Engineer - Fall 2027” (both Greenville, TX)", Reason: "2026-12-05 (run 1): both independently opened directly on jobs.l3harris.com — both show “Sorry, this position has been filled.” Correct season, wrong status (filled) and wrong location (TX, not Boston) regardless." },
  { Company: "Draper Laboratory — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "Draper's own student-opportunities page (draper.com/careers/student-opportunities)", Reason: "2026-12-05 (run 1): Draper's own page states Fall Co-Op postings go up in February and run early August–late December — Fall 2027 reqs are not expected until Feb 2027. No posting exists yet to evaluate. Worth re-checking starting February 2027." },
  { Company: "MIT Lincoln Laboratory — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "Full careers.ll.mit.edu keyword sweep for co-op/intern postings", Reason: "2026-12-05 (run 1): current postings are Fall 2026, Winter/Spring 2027, and Summer 2027 only (e.g. “Rapid Prototyping Aero/Mech Co-Op (Fall 2026)”) — no Fall 2027 req exists yet. Worth re-checking in a few months once Lincoln Lab opens that cycle." },
  { Company: "Boston Dynamics — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "“Mechanical Engineering Co-Op” (Waltham, MA)", Reason: "2026-12-05 (run 1): the one posting found (career.com mirror) states “This job has expired... CLOSED ON 5/11/2026” and never stated a season to begin with. No current Fall 2027 posting found; third-party tracking suggests Summer 2027 postings aren't expected until Feb–Mar 2027 either. Not added." },
  { Company: "General Dynamics Electric Boat (Groton, CT) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "Current co-op/intern board", Reason: "2026-12-05 (run 1): only a Fall 2026 ‘Engineering CO-OP Trainee’ and various Summer 2027 internships currently exist; no Fall 2027 co-op posting found yet. Worth re-checking — Electric Boat runs recurring seasonal cohorts and is likely to post a Fall 2027 req eventually." },
  { Company: "Insulet (Acton, MA) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "Current mechanical/manufacturing co-op board", Reason: "2026-12-05 (run 1): current cycles posted are Jan–Jun 2026, Jul–Dec 2026, and Jan–Jun 2027 only; no Jul–Dec 2027 (Fall 2027) posting found yet. Worth re-checking — Insulet runs recurring 6-month co-op cohorts and a Fall 2027 (Jul–Dec) req is likely to post eventually." },
  { Company: "Locus Robotics (Wilmington, MA) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "“Mechanical Engineering Co-Op” recurring program", Reason: "2026-12-05 (run 1): currently posted cycle is Fall 2026 only (Jun/Jul–Dec 2026); no Fall 2027 req yet. Worth re-checking — this is a recurring program likely to open a Fall 2027 cycle." },
  { Company: "GE Appliances / BAE Systems / RTX-Collins Aerospace / Alliance Laundry Systems — closed-on-verification batch, run 1 (2026-12-05)", "Role(s) Checked": "GE Appliances ‘Engineering Co-op_Fall 2027’ (LaFayette, GA); BAE Systems ‘Mechanical Engineering Coop (Summer/Fall 2027)’ (Cedar Rapids, IA); RTX/Collins Aerospace ‘Mechanical Design Engineering Co-op (Summer/Fall 2027)’ (Jamestown, ND); Alliance Laundry Systems ‘Mechanical Engineer Co-op - Fall Term’ (Ripon, WI)", Reason: "2026-12-05 (run 1): GE Appliances and BAE Systems both independently opened directly and show ‘no longer accepting applications’; RTX/Collins Aerospace shows the same; Alliance Laundry Systems' direct link returns HTTP 410 Gone. All correct-season but closed/removed, and all wrong-location (not Boston-area) regardless." },
  { Company: "Xona Space Systems — unverifiable, run 1 (2026-12-05)", "Role(s) Checked": "‘Mechanical Engineering Co-op Fall 2027’ (Burlingame, CA), indexed on Welcome to the Jungle", Reason: "2026-12-05 (run 1): the specific WTTJ URL redirects to the WTTJ homepage (posting removed/expired); no working alternate direct link (company site/Ashby) could be located. Unverifiable, likely closed. Not added." },
  { Company: "Boeing / Honeywell Aerospace / Caterpillar / John Deere / SpaceX / Rocket Lab / Northrop Grumman / Textron — wrong-season batch, run 1 (2026-12-05)", "Role(s) Checked": "Current mechanical/aerospace/manufacturing internship postings at each company", Reason: "2026-12-05 (run 1): every mechanical/aerospace/manufacturing internship found at these companies is explicitly Summer 2027 (Boeing Wichita Core Engineering/Structural Analysis/Prestwick; Honeywell Aerospace R&D/manufacturing; Caterpillar '2027 Summer Corporate Intern – Engineering'; SpaceX 'Summer 2027 Engineering Internship/Co-op'; Rocket Lab Summer 2027 multi-discipline; Northrop Grumman Summer 2027), Spring 2027 (Rocket Lab Systems Engineering), generically unspecified '2027' (John Deere), or a continuous non-seasonal program (Caterpillar's 'Engineering Parallel Co-op'). Textron found only Fall 2026 and Summer 2027 reqs (no Boston-area Wilmington, MA posting for either). No Fall 2027 posting found at any of these eight companies. Not added." },
  { Company: "Figure AI / Apptronik — wrong-season/no posting, run 1 (2026-12-05)", "Role(s) Checked": "Current internship postings", Reason: "2026-12-05 (run 1): only Fall 2026 or term-unspecified postings found at either company; no Fall 2027 posting exists yet. Not added." },
  { Company: "Toyota Research Institute (Cambridge, MA) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "‘Robotics Intern, Mechanical Engineering’ (jobs.lever.co/tri)", Reason: "2026-12-05 (run 1): independently fetched directly — explicitly ‘Summer 2027.’ Wrong season. Not added." },
  { Company: "RTX / Collins Aerospace / Raytheon (broader sweep) — unverifiable/wrong-season, run 1 (2026-12-05)", "Role(s) Checked": "Multiple Summer/Fall 2027 and Winter/Spring 2027 co-op titles found via aggregators (WayUp) across Melbourne FL, Cedar Rapids IA, Sterling VA, Jamestown ND, and Marlborough, MA", Reason: "2026-12-05 (run 1): the one Massachusetts-specific listing found (Marlborough) is Summer 2027 only — wrong season. No Massachusetts Fall 2027 req found. careers.rtx.com's own search page returns HTTP 403 Forbidden (bot-protected) and no working official direct link could be found for the other out-of-state Fall-2027-titled reqs — unverifiable, not reported as live leads. Not added." },
  { Company: "BAE Systems (Nashua, NH area) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "NH-area co-op/intern listings", Reason: "2026-12-05 (run 1): NH-area (Nashua) listings found are Summer 2027 only. Could not verify any Fall 2027 req directly on BAE's own career site. Not added." },
  { Company: "Textron Systems (Wilmington, MA) — Fall 2027 check, run 1 (2026-12-05)", "Role(s) Checked": "Current co-op/intern board", Reason: "2026-12-05 (run 1): only stale 2025 Spring co-op and 2026 intern listings found; no Fall 2027 posting. Not added." },
  { Company: "SharkNinja (Needham, MA) / Lexington Medical (Bedford, MA) — wrong-season batch, run 1 (2026-12-05)", "Role(s) Checked": "Mechanical co-op listings at each company", Reason: "2026-12-05 (run 1): SharkNinja's 'Mechanical Systems Engineering Co-op' is for Fall 2026 only; Lexington Medical's co-op is posted for Jul–Dec 2026 only. Neither has a Fall 2027 posting yet. Not added." },
  { Company: "Berkshire Grey (Bedford, MA) — wrong season, run 1 (2026-12-05)", "Role(s) Checked": "'Spring 2027 Mechanical Engineering Co-op'", Reason: "2026-12-05 (run 1): wrong season (Spring, not Fall). Not added." },
  { Company: "Reframe Systems (Billerica, MA) — ambiguous, run 1 (2026-12-05)", "Role(s) Checked": "'Mechanical Engineer (Spring 2027 Co-op)'", Reason: "2026-12-05 (run 1): title explicitly says Spring 2027; a search-engine summary of the description ambiguously referenced ‘this fall’ but the posting was not opened directly to resolve the ambiguity given low likelihood of a real Fall 2027 match. Treated as wrong-season/ambiguous. Not added — worth a direct re-check if time allows." },
  { Company: "Rendezvous Robotics (Golden, CO) / Resonetics (Hutchinson, MN) — wrong season + wrong location, run 1 (2026-12-05)", "Role(s) Checked": "Mechanical/manufacturing intern listings at each company", Reason: "2026-12-05 (run 1): Rendezvous Robotics has Spring 2027 and Summer 2027 listings only; Resonetics has a Spring 2027 'Engineering Co-op' only. Both wrong season and non-Boston-area. Not added." },
  { Company: "Field AI (Boston, MA) — posting removed, run 1 (2026-12-05)", "Role(s) Checked": "'Mechanical Engineer Co-Op, Robotics Hardware'", Reason: "2026-12-05 (run 1): the specific posting URL now returns 404. Could not verify season or current availability. Not added." },
  { Company: "Mercury Systems — wrong location/unverifiable, run 1 (2026-12-05)", "Role(s) Checked": "'2027 Mechanical Engineering Co-Op' (Huntsville, AL) and 'Mechanical Engineering Intern' (Andover/Hudson, MA)", Reason: "2026-12-05 (run 1): the Huntsville, AL req covers a Jul–Dec 2027 (fall-adjacent) timeframe but is wrong location; the Andover/Hudson, MA listings have no season stated and could not be confirmed as Fall 2027 specifically. Not added." },
  { Company: "Moog / Formlabs / Rocket Lab / Specter Aerospace — Boston-area sweep dead ends, run 1 (2026-12-05)", "Role(s) Checked": "Current internship/co-op boards at each company", Reason: "2026-12-05 (run 1): Formlabs' current postings are Fall 2026/Winter-Spring 2027 (wrong season); Rocket Lab's are Spring/Summer 2027 (wrong season) at non-Boston locations (Toronto, Silver Spring MD, Long Beach CA); Specter Aerospace returned no results at all; Moog returned no relevant results. Not added." },
];
const wsChecked = xlsx.utils.json_to_sheet(checked);
wsChecked["!cols"] = [{ wch: 34 }, { wch: 55 }, { wch: 70 }];

const ws = xlsx.utils.json_to_sheet(rows);
ws["!cols"] = [
  { wch: 26 }, // Company
  { wch: 46 }, // Role Title
  { wch: 34 }, // Discipline
  { wch: 26 }, // Season
  { wch: 22 }, // Location
  { wch: 14 }, // Distance
  { wch: 40 }, // Pay
  { wch: 60 }, // Link
  { wch: 55 }, // Link Verified
  { wch: 50 }, // Notes
];

// Preserve manually-curated RESUME/COVER LETTER/QUESTIONS hyperlink columns
// (added outside this script) across regeneration. Rows match on Company + Role Title +
// Application Link first, so sibling reqs with the same title (e.g. Rocket Lab in two cities)
// never share files. If the link changed, fall back to Company + Role Title only when that
// pair is unique in both the old and the new sheet.
const OUTFILE = "Engineering-Internships-Fall2027.xlsx";
const APPLICATION_COLS = ["RESUME", "COVER LETTER", "QUESTIONS"];
let applicationLinkMap = new Map();
let applicationPairMap = new Map();
if (fs.existsSync(OUTFILE)) {
  const oldWb = xlsx.readFile(OUTFILE);
  const oldWs = oldWb.Sheets["Fall2027 Internships"];
  if (oldWs && oldWs["!ref"]) {
    const range = xlsx.utils.decode_range(oldWs["!ref"]);
    const headerCol = {};
    for (let c = range.s.c; c <= range.e.c; c++) {
      const cell = oldWs[xlsx.utils.encode_cell({ r: range.s.r, c })];
      if (cell && cell.v) headerCol[cell.v] = c;
    }
    const companyCol = headerCol["Company"];
    const roleCol = headerCol["Role Title"];
    const linkCol = headerCol["Application Link"];
    if (companyCol !== undefined && roleCol !== undefined) {
      for (let r = range.s.r + 1; r <= range.e.r; r++) {
        const companyCell = oldWs[xlsx.utils.encode_cell({ r, c: companyCol })];
        const roleCell = oldWs[xlsx.utils.encode_cell({ r, c: roleCol })];
        if (!companyCell || !roleCell) continue;
        const linkCell = linkCol === undefined ? undefined : oldWs[xlsx.utils.encode_cell({ r, c: linkCol })];
        const pairKey = `${companyCell.v}|||${roleCell.v}`;
        const fullKey = `${pairKey}|||${linkCell ? linkCell.v : ""}`;
        const cellsForRow = {};
        for (const col of APPLICATION_COLS) {
          const c = headerCol[col];
          if (c === undefined) continue;
          const cell = oldWs[xlsx.utils.encode_cell({ r, c })];
          if (cell && (cell.v || cell.l)) cellsForRow[col] = cell;
        }
        if (!Object.keys(cellsForRow).length) continue;
        applicationLinkMap.set(fullKey, cellsForRow);
        if (!applicationPairMap.has(pairKey)) applicationPairMap.set(pairKey, []);
        applicationPairMap.get(pairKey).push(cellsForRow);
      }
    }
  }
}
if (applicationLinkMap.size) {
  const baseCol = 10; // K = first column after Notes (J)
  ws["!cols"].push({ wch: 14 }, { wch: 16 }, { wch: 14 });
  const newPairCount = new Map();
  rows.forEach((row) => {
    const pk = `${row["Company"]}|||${row["Role Title"]}`;
    newPairCount.set(pk, (newPairCount.get(pk) || 0) + 1);
  });
  rows.forEach((row, i) => {
    const pairKey = `${row["Company"]}|||${row["Role Title"]}`;
    let saved = applicationLinkMap.get(`${pairKey}|||${row["Application Link"]}`);
    if (!saved) {
      const oldForPair = applicationPairMap.get(pairKey);
      if (oldForPair && oldForPair.length === 1 && newPairCount.get(pairKey) === 1) saved = oldForPair[0];
    }
    if (!saved) return;
    APPLICATION_COLS.forEach((col, offset) => {
      if (!saved[col]) return;
      const addr = xlsx.utils.encode_cell({ r: i + 1, c: baseCol + offset });
      ws[addr] = { ...saved[col] };
    });
  });
  const newRange = xlsx.utils.decode_range(ws["!ref"]);
  newRange.e.c = Math.max(newRange.e.c, baseCol + APPLICATION_COLS.length - 1);
  ws["!ref"] = xlsx.utils.encode_range(newRange);
  APPLICATION_COLS.forEach((col, offset) => {
    ws[xlsx.utils.encode_cell({ r: 0, c: baseCol + offset })] = { t: "s", v: col };
  });
}

const wb = xlsx.utils.book_new();
xlsx.utils.book_append_sheet(wb, ws, "Fall2027 Internships");
xlsx.utils.book_append_sheet(wb, wsChecked, "Checked - Not Included");
xlsx.writeFile(wb, OUTFILE);
console.log("done");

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
  {
    "Company": "Lutron Electronics",
    "Role Title": "Fall 2027 - Mechanical Engineering Co-Op - Boston, MA",
    "Discipline": "Mechanical Engineering",
    "Season": "Fall 2027",
    "Location": "Boston, MA",
    "Distance from Boston, MA (mi, approx.)": 0,
    "Pay": "$29.00–$42.50/hr starting pay + transition support (housing resources)",
    "Application Link": "https://studentopportunities-lutron.icims.com/jobs/5380/fall-2027---mechanical-engineering-co-op---boston%2c-ma/job",
    "Link Verified": "Yes — official Lutron student iCIMS portal fetched directly 2026-12-05 (run 2): title states 'Fall 2027', req 2026-5380, 'Apply for this job online' button present, listed in the portal's live search results, no closed/filled notice.",
    "Notes": "BOSTON. Mechanical part design (stress, worst-case, tolerance analysis), modeling/simulation/prototyping, works with RF/EE/manufacturing engineers. Requires BS/MS in ME, Aerospace, or Engineering Science; cumulative GPA ≥ 3.20; rising junior/senior or master's at co-op start; US work authorization with no sponsorship ever; on-site 5 days/week. Posted 2026-08-03 (older than ~3 weeks, but still open). Co-op exact start/end dates not stated."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Mechanical Test and Reliability",
    "Discipline": "Mechanical Engineering (test / reliability)",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Burlington, MA",
    "Distance from Boston, MA (mi, approx.)": 13,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/burlington/fall-2027-co-op-mechanical-test-and-reliability/42849/99763826384",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "BOSTON-AREA. Hybrid (Tue/Wed/Thu in office), full-time 40 hr/wk; reliability & design-validation testing for new Keurig products. Majors: Mechanical Engineering or related. Posted 2026-08-26 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Appliance Engineering (ME/SW/EE/IE)",
    "Discipline": "Mechanical / Industrial Engineering (appliance NPD)",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 13 – Dec 10, 2027)",
    "Location": "Burlington, MA",
    "Distance from Boston, MA (mi, approx.)": 13,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/burlington/fall-2027-co-op-appliance-engineering-me-sw-ee-ie/42849/100040920320",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "BOSTON-AREA. In-person, full-time; new product development (Rapid Learning Cycles) on Keurig brewers. Majors: EE, CS, CompE, ME, or related. Posted 2026-09-01 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Cost Engineering",
    "Discipline": "Industrial / Mechanical Engineering (cost engineering)",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Burlington, MA",
    "Distance from Boston, MA (mi, approx.)": 13,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/burlington/fall-2027-co-op-cost-engineering/42849/100035468864",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "BOSTON-AREA. Hybrid (Tue–Thu in office), full-time; cost engineering on new product development. Majors: Industrial, Mechanical, or similar Engineering; Supply Chain Operations. Posted 2026-09-01 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Quality Engineer",
    "Discipline": "Manufacturing / Quality Engineering",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Essex Junction, VT",
    "Distance from Boston, MA (mi, approx.)": 190,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/essex-junction/fall-2027-co-op-quality-engineer/42849/100489375632",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "Onsite at the Essex, VT plant, full-time. Majors: Engineering or another manufacturing-related field. Posted 2026-09-11 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Mechanical Engineering",
    "Discipline": "Mechanical Engineering (plant equipment)",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 3, 2027)",
    "Location": "Spartanburg, SC",
    "Distance from Boston, MA (mi, approx.)": 790,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/spartanburg/fall-2027-co-op-mechanical-engineering/42849/100506480416",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "Onsite at the Spartanburg plant, full-time; equipment design/selection and modifications. Majors: Mechanical Engineering or related. Posted 2026-09-11 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Process Engineering (Spartanburg, SC)",
    "Discipline": "Process / Manufacturing Engineering",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Spartanburg, SC",
    "Distance from Boston, MA (mi, approx.)": 790,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/spartanburg/fall-2027-co-op-process-engineering-spartanburg-sc/42849/100724766800",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "Onsite at the Spartanburg coffee plant, full-time; safety/quality/efficiency improvement projects. Majors: Chemical or Mechanical Engineering. Posted 2026-09-16 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Manufacturing Engineering (Houston, TX)",
    "Discipline": "Manufacturing Engineering",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Houston, TX",
    "Distance from Boston, MA (mi, approx.)": 1605,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/houston/fall-2027-co-op-manufacturing-engineering-houston-tx/42849/99510863456",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "In-person at the Houston plant, full-time; water-usage / utility-cost reduction projects. Majors: Engineering, Supply Chain, or another manufacturing-related field. Posted 2026-08-20 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op – Manufacturing Engineering (Victorville, CA)",
    "Discipline": "Manufacturing Engineering",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Victorville, CA",
    "Distance from Boston, MA (mi, approx.)": 2560,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/victorville/fall-2027-co-op-manufacturing-engineering-victorville-ca/42849/99852986320",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "In-person at the Victorville facility, full-time. Majors: Supply Chain, Engineering, Material Sciences, or related. Posted 2026-08-28 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Manufacturing Supply Chain Productivity",
    "Discipline": "Manufacturing / Industrial Engineering (productivity)",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: Jul 12 – Dec 10, 2027)",
    "Location": "Frisco, TX",
    "Distance from Boston, MA (mi, approx.)": 1550,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/frisco/fall-2027-co-op-manufacturing-supply-chain-productivity/42849/99852986224",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "Hybrid, up to 25% travel, full-time. Majors: Engineering, Supply Chain, or another manufacturing-related field. Posted 2026-08-28 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Keurig Dr Pepper",
    "Role Title": "Fall 2027 Co-op - Process Engineer (Knoxville, TN)",
    "Discipline": "Process / Industrial / Mechanical Engineering",
    "Season": "Fall 2027 (KDP 2027 Fall Co-op Program: per body: July 2027 – July 2028)",
    "Location": "Knoxville, TN",
    "Distance from Boston, MA (mi, approx.)": 830,
    "Pay": "$31/hr + $5,000 sign-on bonus",
    "Application Link": "https://careers.keurigdrpepper.com/en/job/knoxville/fall-2027-co-op-process-engineer-knoxville-tn/42849/100075698496",
    "Link Verified": "Yes — official careers.keurigdrpepper.com posting fetched directly 2026-12-05 (run 2): page live (HTTP 200), title and body both state the Fall 2027 program with explicit dates, listed in KDP's own live search results for 'Fall 2027', no closed notice. Note: the final Apply step hands off to KDP's separate apply.keurigdrpepper.com portal (JS-rendered), whose req status was not separately tested.",
    "Notes": "In-person at the Knoxville plant, full-time. CAUTION: title says Fall 2027 but body says the program runs July 2027 – July 2028 (a 12-month fall-anchored co-op) — confirm the actual term with KDP before applying. Majors: Chemical, Industrial, or Mechanical Engineering, Supply Chain, or manufacturing-related. Posted 2026-09-02 (older than ~3 weeks — KDP opened its Fall 2027 cycle in Aug–Sep 2026). Must be a currently-enrolled full-time undergrad; must be authorized to work in the US full-time without sponsorship now or in future (cannot hire F-1 holders who need future sponsorship). HireVue automated interview used in campus recruiting. $5,000 sign-on bonus."
  },
  {
    "Company": "Lutron Electronics",
    "Role Title": "Fall 2027 - Supply Chain Engineering Co-Op - Lehigh Valley, PA",
    "Discipline": "Industrial / Operations Engineering (supply chain)",
    "Season": "Fall 2027",
    "Location": "Coopersburg (Lehigh Valley), PA",
    "Distance from Boston, MA (mi, approx.)": 265,
    "Pay": "Not stated on posting ('competitive pay')",
    "Application Link": "https://studentopportunities-lutron.icims.com/jobs/5395/fall-2027---supply-chain-engineering-co-op---lehigh-valley%2c-pa/job",
    "Link Verified": "Yes — official Lutron student iCIMS portal fetched directly 2026-12-05 (run 2): title states 'Fall 2027', req 2026-5395, Apply button present, no closed/filled notice.",
    "Notes": "Industrial-engineering-adjacent (supply chain design/optimization), not core mechanical. Requires BS in Industrial Engineering, Operations Engineering, or related engineering; GPA ≥ 3.20; rising junior/senior or master's at start; no visa sponsorship. Housing resources offered. Posted 2026-08-03."
  },
  {
    "Company": "Lutron Electronics",
    "Role Title": "Fall 2027 - Supply Chain Engineering Co-Op - Austin, TX",
    "Discipline": "Industrial / Operations Engineering (supply chain)",
    "Season": "Fall 2027",
    "Location": "Austin, TX",
    "Distance from Boston, MA (mi, approx.)": 1700,
    "Pay": "Not stated on posting ('competitive pay')",
    "Application Link": "https://studentopportunities-lutron.icims.com/jobs/5398/fall-2027---supply-chain-engineering-co-op---austin%2c-tx/job",
    "Link Verified": "Yes — official Lutron student iCIMS portal fetched directly 2026-12-05 (run 2): title states 'Fall 2027', req 2026-5398, Apply button present, no closed/filled notice.",
    "Notes": "Same requirements as the Lehigh Valley sibling req (IE/Operations Eng, GPA ≥ 3.20, rising junior+, no sponsorship). Posted 2026-08-03. Not Boston-area."
  },
  {
    "Company": "Re:Build Manufacturing",
    "Role Title": "Mechanical Engineering Co-op (Summer-Fall 2027)",
    "Discipline": "Mechanical Engineering",
    "Season": "Summer–Fall 2027 (one continuous six-month full-time co-op)",
    "Location": "Rochester, NY",
    "Distance from Boston, MA (mi, approx.)": 340,
    "Pay": "$25.00–$30.00/hr (+ possible incentive/equity)",
    "Application Link": "https://job-boards.greenhouse.io/rebuildmanufacturing/jobs/4759158005",
    "Link Verified": "Yes — fetched directly via Greenhouse board API and job page 2026-12-05 (run 2): listed on Re:Build's live board, first published 2026-12-01 (FRESH), title states Summer-Fall 2027, body requires 'Availability to work full-time for a six-month co-op'. Exact start/end months not stated.",
    "Notes": "Re:Build is HQ'd in Framingham, MA but this role is in Rochester, NY. Mech design/CAD/analysis/prototyping across aerospace/defense/medical/electrification. Must be US citizen or permanent resident. Junior/senior preferred, sophomores encouraged; GPA 3.0+ preferred; SOLIDWORKS proficiency; ~5–10% travel."
  },
  {
    "Company": "MetOx International",
    "Role Title": "Mechanical Engineering Co-Op/Intern (Summer & Fall 2027)",
    "Discipline": "Mechanical Engineering",
    "Season": "Co-op option: full-time June – December 2027 (continuous summer-into-fall). (Alt. internship option: summer FT + part-time fall.)",
    "Location": "Houston, TX",
    "Distance from Boston, MA (mi, approx.)": 1605,
    "Pay": "Not stated (non-local co-ops may get a monthly living stipend)",
    "Application Link": "https://job-boards.greenhouse.io/metoxinternationalinc/jobs/5471476008",
    "Link Verified": "Yes — fetched directly via Greenhouse board API and job page 2026-12-05 (run 2): live (HTTP 200), body explicitly offers a full-time June–December 2027 co-op, no closed notice.",
    "Notes": "Superconducting-wire manufacturer. SolidWorks design, FEA/CFD interpretation, balance-of-plant equipment. Requires enrollment in a bachelor's (ME/EE/related), sophomore standing or above. No GPA or citizenship text on posting. Posted 2026-11-04 (~1 month old). Not Boston-area."
  },
  {
    "Company": "Hermeus",
    "Role Title": "Flight Operations & Airworthiness Engineering Intern - Spring/Summer/Fall 2027",
    "Discipline": "Flight Systems / Aerospace (flight ops, flight test, airworthiness)",
    "Season": "Spring/Summer/Fall 2027 (Fall term explicitly separable: “Fall: Around 16 weeks (September - December)”)",
    "Location": "Atlanta, GA",
    "Distance from Boston, MA (mi, approx.)": 936,
    "Pay": "$25–$33/hr (general guideline; final pay depends on degree level)",
    "Application Link": "https://jobs.lever.co/hermeus/944918b0-17ca-46ec-9413-5acd7086addf",
    "Link Verified": "Yes — fetched directly via Lever API and job page 2026-12-05 (run 2): live (HTTP 200), body explicitly lists a separate Fall term (Sep–Dec), no closed notice.",
    "Notes": "Quarterhorse aircraft airworthiness/flight-ops docs, operational risk analysis. Requires junior/senior (or grad) in AE/ME/EE/Systems/related, GPA ≥ 3.0; export-control: must be a U.S. person (citizen/green card/asylee/refugee). Pilot/flight-test experience preferred. Lever createdAt 2026-09-08 — not newly posted, but missed by run 1. Not Boston-area."
  },
  {
    "Company": "Lincoln Electric",
    "Role Title": "Engineering Fall 2027 Co-op (Euclid, OH)",
    "Discipline": "Mechanical / Manufacturing / Materials / Industrial Engineering",
    "Season": "Fall 2027 (target program dates Sep 7 – Dec 9, 2027)",
    "Location": "Euclid (Cleveland), OH",
    "Distance from Boston, MA (mi, approx.)": 550,
    "Pay": "Not stated on posting (housing stipend may be available for non-local candidates)",
    "Application Link": "https://jobs.lincolnelectric.com/job/Cleveland-Engineering-Fall-2027-Co-op-%28Euclid%2C-OH%29-OH-44117/1449588133/",
    "Link Verified": "Yes — official jobs.lincolnelectric.com page fetched directly 2026-12-05 (run 2): live (HTTP 200), 'Apply now' present, Req ID 30318, body states Fall 2027 program dates Sep 7 – Dec 9, 2027, listed in the site's live search results.",
    "Notes": "Machine/system design, prototype testing, manufacturing QC, automation, safety controls; learn to weld at Welding Technology Center. Requires pursuing a bachelor's in engineering; US work eligibility without sponsorship. Preferred: ME/EE/ChemE/IE/MatSci/Welding/Packaging, GPA ≥ 3.0. Post date not shown. Not Boston-area."
  },
  {"Company":"Foth","Role Title":"Mechanical Packaging Systems Engineering Co-op (Summer/Fall 2027)","Discipline":"Mechanical Engineering (packaging machinery / automation / material handling)","Season":"Summer–Fall 2027 (continuous co-op: body says “Spanning Summer and Fall 2027”)","Location":"Green Bay, WI","Distance from Boston, MA (mi, approx.)":862,"Pay":"Not stated on posting","Application Link":"https://jobs.lever.co/foth/78374fff-0ecd-4505-9f9d-bbfb0686c51e","Link Verified":"Yes — fetched directly from Lever's public postings API 2026-12-06 (run 3); listed as an active posting; body states “Spanning Summer and Fall 2027.”","Notes":"Sibling of the Foth ME co-op already tracked (run 1), on the Packaging Systems Team. Requires BS in ME/IE/MET (ABET), basic AutoCAD Mechanical 2D, GPA ≥3.0; includes client-site travel. Posted ~2026-09-02 (older than 3 weeks but still open). Drug test after offer."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-op - Open Systems Solutions- Summer/Fall 2027 - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA (additional location listed: US-IN-FT WAYNE-150A)","Distance from Boston, MA (mi, approx.)":1040,"Pay":"$37,000–$82,000 annualized range (per posting)","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-104--400-Collins-Rd-NE--BLDG-104/Systems-Engineering-Co-op---Open-Systems-Solutions--Summer-Fall-2027---Onsite_01887901","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01887901 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 18 Days Ago at time of check.","Notes":"Req 01887901. Eligibility: U.S. citizenship required; DoD Secret clearance required (per posting). Degree: degree in Mechanical, Aerospace Engineering, or related engineering degree and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-op  - Open Systems Solutions - Summer/Fall 2027 - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-121--350-Collins-Rd-NE--BLDG-121/Systems-Engineering-Co-op----Open-Systems-Solutions---Summer-Fall-2027---Onsite_01887902","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01887902 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 18 Days Ago at time of check.","Notes":"Req 01887902. Eligibility: U.S. citizenship required; DoD Secret clearance required (per posting). Degree: degree in Mechanical, Aerospace Engineering, or a related engineering degree and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Manufacturing Electrical Engineering Co-Op (Summer/Fall 2027)","Discipline":"Manufacturing Engineering (electrical/mechanical)","Season":"Summer–Fall 2027 (single continuous co-op per title; body: “June through December”)","Location":"Manchester, IA","Distance from Boston, MA (mi, approx.)":1010,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-MANCHESTER-185--901-S-10th-St--S-10TH/Manufacturing-Electrical-Engineering-Co-Op--Summer-Fall-2027-_01883114","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01883114 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01883114. Eligibility: U.S. citizenship required (per posting). Degree: pursuing a bachelor’s degree in Electrical Engineering, Mechanical Engineering, Manufacturing Systems Engineering, Aerospace Engineering, or a related STEM major through the completion of the . Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Co-op: Systems Engineering Co-op (Summer-Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-105--400-Collins-Rd-NE--BLDG-105/Co-op--Systems-Engineering-Co-op--Summer-Fall-2027----Onsite_01873973","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01873973 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01873973. Eligibility: No immigration sponsorship / no export authorization sought (effectively U.S. person required). Degree: pursuing a Bachelor’s or advanced degree in Aerospace Engineering, Computer Engineering, or a STEM major and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"2027 Co-Op - Summer/Fall Systems Engineer - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title; body: “May/June – December”)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-106--400-Collins-Rd-NE--BLDG-106/XMLNAME-2027-Co-Op---Summer-Fall-Systems-Engineer---Onsite_01871438","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01871438 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01871438. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: degree in Engineering and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineer Co-Op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/Systems-Engineer-Co-Op--Summer-Fall-2027----Onsite_01879966","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01879966 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01879966. Eligibility: U.S. citizenship required (per posting). Degree: major program deliveries. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-Op (2027 Summer/Fall) – SOA CAAS Mainline Platform (Onsite)","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/Systems-Engineering-Co-Op--2027-Summer-Fall----SOA-CAAS-Mainline-Platform--Onsite-_01879934","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01879934 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01879934. Eligibility: U.S. citizenship required (per posting). Degree: degree in Mechanical or Aerospace Engineering or Science, Technology, Engineering, Mathematics major and actively enrolled through the completion of the internship/co-op . Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-105--400-Collins-Rd-NE--BLDG-105/Systems-Engineering-Co-op--Summer-Fall-2027----Onsite_01874003","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01874003 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01874003. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: pursuing a Bachelor’s or Advanced degree in an applicable engineering discipline [Aerospace (preferred), Electrical, Computer, Mechanical] and actively enrolled through completion of the internship / . Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Display Systems Engineering Co-Op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title; body: “May/June – December”)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-106--400-Collins-Rd-NE--BLDG-106/Display-Systems-Engineering-Co-Op--Summer-Fall-2027----Onsite_01868917","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01868917 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01868917. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: degree in Engineering and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineer - Summer/Fall Co-op 2027 - (Onsite)","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-131--5450-C-Ave-NE--BLDG-131/Systems-Engineer---Summer-Fall-Co-op-2027----Onsite-_01871508","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01871508 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01871508. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: pursuing a bachelor’s or master’s degree in science, technology, engineering, or math (STEM) major and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"A2G 2027 Summer/Fall Co-op - Systems Engineering - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-131--5450-C-Ave-NE--BLDG-131/A2G-2027-Summer-Fall-Co-op---Systems-Engineering---Onsite_01869258","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01869258 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01869258. Eligibility: No immigration sponsorship / no export authorization sought (effectively U.S. person required). Degree: degree in Mechanical or Aerospace Engineering or STEM major and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"2027 Summer-Fall Co-op - Systems Engineering (Onsite)","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-131--5450-C-Ave-NE--BLDG-131/XMLNAME-2027-Summer-Fall-Co-op---Systems-Engineering--Onsite-_01868438","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01868438 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01868438. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: pursuing a bachelor's or graduate degree in Systems Engineering, Electrical Engineering, Computer Engineering, Computer Science, Mechanical Engineering, or a related technical discipline and actively . Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-Op (Summer/Fall 2027)","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-105--400-Collins-Rd-NE--BLDG-105/Systems-Engineering-Co-Op--Summer-Fall-2027-_01873117","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01873117 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01873117. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: pursuing a Bachelor’s degree or higher in a Science, Technology, Engineering or Math (STEM) discipline and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Avionics Computer Systems Engineering Co-op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-193--1120-Collins-Rd-NE--BLDG193/Avionics-Computer-Systems-Engineering-Co-op--Summer-Fall-2027----Onsite_01872715","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872715 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872715. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: degree in Engineering and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-130--5350-C-Ave-NE--BLDG-130/Systems-Engineering-Co-op--Summer-Fall-2027----Onsite_01872651","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872651 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872651. Eligibility: U.S. citizenship required (per posting). Degree: degree in an Engineering discipline and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"CH-53K Systems Engineering Co-Op - Summer/Fall 2027 - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/CH-53K-Systems-Engineering-Co-Op---Summer-Fall-2027---Onsite_01872672","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872672 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872672. Eligibility: U.S. citizenship required (per posting). Degree: degree in Mechanical or Aerospace Engineering or STEM major and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"CH-53K Systems Engineering Co-Op - Summer/Fall 2027 - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/CH-53K-Systems-Engineering-Co-Op---Summer-Fall-2027---Onsite_01872917","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872917 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872917. Eligibility: U.S. citizenship required (per posting). Degree: degree in Mechanical or Aerospace Engineering or STEM major and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Head-up Guidance Systems Engineering Co-op (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Wilsonville, OR","Distance from Boston, MA (mi, approx.)":2540,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-OR-WILSONVILLE-596--27500-SW-Parkway-Ave--BLDG-596/Head-up-Guidance-Systems-Engineering-Co-op--Summer-Fall-2027----Onsite_01872243","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872243 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872243. Eligibility: No immigration sponsorship / no export authorization sought (effectively U.S. person required). Degree: pursuing a Bachelor's or advanced degree in an Science, Technology, Engineering, or Mathematics (STEM) and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"Systems Engineering Co-op - Systems Integration (Summer/Fall 2027) - Onsite","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/Systems-Engineering-Co-op---Systems-Integration--Summer-Fall-2027----Onsite_01871552","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01871552 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01871552. Eligibility: U.S. citizenship required (per posting). Degree: degree in Systems or Aerospace Engineering, or Science, Technology, Engineering, Mathematics major and actively enrolled through the completion of the internship/co-op se. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company":"Collins Aerospace (RTX)","Role Title":"2027 Summer/Fall Co-Op - Systems Engineer - AVI MIL FMS/DAS (Onsite)","Discipline":"Aerospace / Systems Engineering","Season":"Summer–Fall 2027 (single continuous co-op per title)","Location":"Cedar Rapids, IA","Distance from Boston, MA (mi, approx.)":1040,"Pay":"Not captured this run — see posting","Application Link":"https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-182--1100-Cimmie-Ave-Ne--BLDG-182/XMLNAME-2027-Summer-Fall-Co-Op---Systems-Engineer---AVI-MIL-FMS-DAS--Onsite-_01872240","Link Verified":"Yes — confirmed 2026-12-06 (run 3) via RTX's own Workday job API (globalhr.wd5.myworkdayjobs.com): req 01872240 returned in the live search results with canApply=true; title states Summer/Fall 2027. Posted 30+ Days Ago at time of check.","Notes":"Req 01872240. Eligibility: Citizenship/clearance line not captured in this run’s excerpt — check posting. Degree: degree in Engineering and actively enrolled through the completion of the internship/co-op session. Co-op format: students take the fall semester off. Not Boston-area."},
  {"Company": "Boston Scientific", "Role Title": "Process Development Co-op - Summer/Fall 2027", "Discipline": "Manufacturing / Process Engineering (ME, BME, ChemE)", "Season": "Summer–Fall 2027 (single continuous 8-month co-op: May 17 or May 24 – Dec 17, 2027)", "Location": "Arden Hills, MN (hybrid, onsite ≥4 days/week)", "Distance from Boston, MA (mi, approx.)": 1120, "Pay": "$43,368–$73,736 annualized (posted range)", "Application Link": "https://jobs.bostonscientific.com/job/Arden-Hills-Process-Development-Co-op-SummerFall-2027-MN-55112/1447225000/", "Link Verified": "Yes — fetched directly 2026-12-06 (run 4). Page is live (no 'no longer posted' notice), title says Summer/Fall 2027, body states the May–Dec 17, 2027 co-op window, Apply link present. datePosted 2026-12-02 (fresh).", "Notes": "Req 634635. Hands-on fixture/tooling/process development (laser processing, bonding, molding, mechanical test). Required: graduate between Fall 2028 and Spring 2030; pursuing BS/grad in ME, BME or ChemE; full 8-month commitment; must be work-authorized in the US without sponsorship now or in future; reliable transport to Arden Hills. Preferred: SolidWorks/CAD, Minitab/JMP, Six Sigma. Relocation/housing assistance may be available. Medical-device manufacturing, not aerospace. Not Boston-area."},
  {"Company": "Collins Aerospace (RTX)", "Role Title": "Mechanical Engineering Co-op (Summer/Fall 2027)", "Discipline": "Mechanical Engineering", "Season": "Summer–Fall 2027 (single continuous co-op, May/June – December per aggregator mirror)", "Location": "Cedar Rapids, IA (Bldg 131, 5450 C Ave NE; onsite)", "Distance from Boston, MA (mi, approx.)": 1040, "Pay": "$37,000–$82,000 annualized (per aggregator mirror of posting; unconfirmed on RTX site)", "Application Link": "https://globalhr.wd5.myworkdayjobs.com/REC_RTX_Ext_Gateway/job/US-IA-CEDAR-RAPIDS-131--5450-C-Ave-NE--BLDG-131/Mechanical-Engineering-Co-op--Summer-Fall-2027-_01887850", "Link Verified": "Partial — 2026-12-06 (run 4): RTX's Workday (globalhr.wd5) returned a Cloudflare 429 challenge for every request this run, so the req could NOT be opened directly and open/closed status is unconfirmed. Title, req ID 01887850, Workday URL, posted date (2026-11-06), dates, pay and citizenship line all come from a zapply.jobs mirror of the posting. Re-verify on RTX's site before applying.", "Notes": "Req 01887850. Displays, Controls, Computing & Networking group. Per mirror: U.S. citizenship required; students take the fall semester off. New this run (not among run 3's 20 Collins reqs). Not Boston-area."},
  {"Company": "Cook Medical (Cook Inc.)", "Role Title": "Manufacturing Engineering Co-op - Fall 2027 - Bloomington, IN", "Discipline": "Manufacturing Engineering", "Season": "Fall 2027", "Location": "Bloomington, IN", "Distance from Boston, MA (mi, approx.)": 830, "Pay": "Not stated on posting (paid internship)", "Application Link": "https://americas-cookmedical.icims.com/jobs/19847/manufacturing-engineering-co-op---fall-2027---bloomington%2c-in/job", "Link Verified": "Yes — fetched directly 2026-12-06 (run 5) from Cook's own iCIMS portal. Title states 'Fall 2027'. The page shows 'Apply for this job online' with no closed or filled notice. Also listed in the portal's live search for '2027'.", "Notes": "Medical-device manufacturing internship (Cook Inc - Bloomington). Duration not stated on this req; the sibling Cook Polymer Technology req is 16 weeks. Prefers students entering junior or senior year (or grad school); spring graduates before the term are also eligible. GPA 3.0 preferred. Proof of enrollment required. No citizenship or sponsorship statement on the posting. Post date not shown. The xtalks.com mirror of this req has expired, but the primary iCIMS page is live."},
  {"Company": "Cook Medical (Cook Polymer Technology)", "Role Title": "Manufacturing Engineering (Fall 2027 Co-op) - Bloomington, IN", "Discipline": "Manufacturing Engineering", "Season": "Fall 2027 (16-week co-op)", "Location": "Bloomington, IN", "Distance from Boston, MA (mi, approx.)": 830, "Pay": "Not stated on posting (paid; 401(k), one-time housing stipend)", "Application Link": "https://americas-cookmedical.icims.com/jobs/19988/manufacturing-engineering--fall-2027-co-op--bloomington%2c-in/job", "Link Verified": "Yes — fetched directly 2026-12-06 (run 5) from Cook's own iCIMS portal. Title states 'Fall 2027 Co-op'. The page shows 'Apply for this job online' with no closed or filled notice. Also listed in the portal's live search for '2027'.", "Notes": "16-week paid onsite co-op in polymer/medical-device manufacturing. Includes a mentor, capstone presentation and a one-time housing stipend. Same eligibility as the Cook Inc. req: prefers rising juniors/seniors, GPA 3.0 preferred, proof of enrollment. No citizenship statement. Post date not shown."},
  {"Company": "Quality Tech Services (Cretex Medical)", "Role Title": "Engineering Co-Op - Summer/Fall 2027 - Quality Tech Services", "Discipline": "Manufacturing / Mechanical / Industrial Engineering", "Season": "Summer–Fall 2027 (single continuous co-op, end of May – December 2027)", "Location": "Bloomington, MN", "Distance from Boston, MA (mi, approx.)": 1125, "Pay": "$25.00/hr", "Application Link": "https://qts-cretex.icims.com/jobs/6526/engineering-co-op---summer-fall-2027---quality-tech-services/job", "Link Verified": "Yes — fetched directly 2026-12-06 (run 5) from QTS's own iCIMS portal (req ID 2026-6526). The body states the co-op 'would run from end of May 2027 to December 2027', which is one continuous term into the fall. Active Apply button, no closed notice.", "Notes": "Medical-device end-of-line services (assembly, packaging, sterilization). Open to Packaging, Manufacturing, Mechanical or Industrial Engineering majors in a 4-year program. CAD and electro-mechanical aptitude wanted. Uses E-Verify; no citizenship or sponsorship statement. Post date not shown."},
  {"Company": "Medical Murray", "Role Title": "Engineering Co-op/Internship Fall 2027 (R&D Engineering Co-op/Internship)", "Discipline": "Mechanical / Biomedical Engineering (medical-device R&D and manufacturing)", "Season": "Fall 2027", "Location": "North Barrington, IL", "Distance from Boston, MA (mi, approx.)": 860, "Pay": "$22.00/hr (ADP posted pay range, min = max)", "Application Link": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=a1c55fdd-ce3e-4aa6-88b9-7d856f012d0f&ccId=274124546795_2&type=JS&lang=en_US&jobId=274389288790_1", "Link Verified": "Yes — 2026-12-07 (run 7): confirmed live on Medical Murray's own ADP Workforce Now career center (the one linked from medicalmurray.com/about-us/careers). ADP's public job-requisitions feed for this company lists req 274389288790_1 / client req #1266, title 'Engineering Co-op/Internship Fall 2027', N Barrington, IL, posted 2026-09-14, pay $22/hr. The body says 'Join us in the Fall of 2027 as an Engineering Intern.' The ADP page itself is JS-rendered, so the check used ADP's JSON feed rather than the rendered page. Also mirrored on jobs.solidprofessor.com (listing 372054).", "Notes": "Contract medical-device developer/manufacturer (catheters, delivery systems, implants). Work: SolidWorks design, prototyping, test fixtures, equipment qualification, pilot/manufacturing transfer. Open to BS/MS Biomedical or Mechanical Engineering students. No GPA, citizenship or term-length statement on the posting. Posted 2026-09-14 (older than 3 weeks, but still listed). Not Boston-area."},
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
  {"Company": "Keurig Dr Pepper — non-engineering / off-discipline Fall 2027 co-ops, run 2 (2026-12-05)", "Role(s) Checked": "Burlington, MA: Quality Systems; Engineering Project Execution Management (PEM); R&D Coffee Process Engineer; plus marketing/IT/procurement Fall 2027 co-ops (Affiliate & Creator Marketplace, Creative Ops, Digital Marketing & CRM, Mobile App Dev, Platform Integrations, Procurement Ops, SEO); Williamson NY Quality Assurance", "Reason": "2026-12-05 (run 2): all live on careers.keurigdrpepper.com and genuinely Fall 2027 (Jul 12 – Dec 10, 2027), but outside Hamza's disciplines: Quality Systems is dashboards/data analytics; PEM is capital-project management open to business/analytics majors; R&D Coffee Process is food-science-led; the rest are marketing/IT/procurement/QA. Not added. (R&D Coffee Process and PEM do accept ME majors — could be revisited if Hamza wants broader Boston-area options.)"},
  {"Company": "Lutron Electronics — other Fall 2027 co-ops, run 2 (2026-12-05)", "Role(s) Checked": "Fall 2027 Supply Chain Specialist Co-op (Lehigh Valley, PA and Austin, TX)", "Reason": "2026-12-05 (run 2): live and Fall 2027 on Lutron's student iCIMS portal, but these are business/specialist roles, not engineering. Not added. (Lutron's Fall 2027 Mechanical Eng Co-op in Boston and Supply Chain Engineering co-ops WERE added.)"},
  {"Company": "Lutron / Keurig Dr Pepper / Lincoln Electric — wrong-season siblings, run 2 (2026-12-05)", "Role(s) Checked": "Lutron Summer 2027 ME interns (Lehigh Valley, Austin), Summer 2027 Manufacturing Eng interns; KDP Winter 2027 Appliance Engineering & Mechanical Test and Reliability co-ops (Burlington, MA); Lincoln Electric Engineering Spring 2027 Co-op and Summer 2027 internships", "Reason": "2026-12-05 (run 2): all live, but Summer 2027 or Winter/Spring 2027 — wrong season. Not added."},
  {"Company": "Hermeus — Test and Operations Engineering Intern, run 2 (2026-12-05)", "Role(s) Checked": "'Test and Operations Engineering Intern - Spring/Summer 2027' (jobs.lever.co/hermeus/d40446ee-...)", "Reason": "2026-12-05 (run 2): title is Spring/Summer 2027 only — no Fall term. Not added."},
  {"Company": "Pratt & Whitney (RTX) / Aerospace Corp / Lincoln Electric Plymouth MI — unconfirmed leads, run 2 (2026-12-05)", "Role(s) Checked": "Aggregator listings (zapply.jobs etc.) for 'Mechanical Engineering Co-op (Fall 2027)' at RTX/Pratt & Whitney East Hartford, CT; The Aerospace Corporation 'Navigation & Positioning Architecture' Fall 2027 internship; Lincoln Electric 'Controls Engineering Fall 2027 Co-op' (Plymouth, MI)", "Reason": "2026-12-05 (run 2): seen only in search-engine/aggregator summaries. RTX's Workday endpoint returned HTTP 429 (rate-limited/bot-protected) and no official direct req URL was located; Aerospace Corp role is software/GNSS architecture (off-discipline) and not opened directly; Lincoln Electric's own careers search showed only the Euclid Fall 2027 co-op, not a Plymouth MI one. Not added — Pratt & Whitney East Hartford (~100 mi from Boston) is worth re-checking via a direct RTX req URL."},
  {"Company": "Ahlstrom / Olin / Hydrite — aggregator-only, run 2 (2026-12-05)", "Role(s) Checked": "Fall 2027 co-op mentions in aggregator search summaries", "Reason": "2026-12-05 (run 2): no official Fall 2027 posting located on any of these companies' sites (Hydrite's Greenhouse hit is Fall 2026). Not added."},
  {"Company":"Keurig Dr Pepper — Fall 2027 QA co-op (Williamson, NY), run 3 (2026-12-06)","Role(s) Checked":"Fall 2027 Co-op - Quality Assurance (Williamson, NY, job 101049742224)","Reason":"2026-12-06 (run 3): live, Fall 2027 (Jul 12–Dec 10, 2027), $31/hr — but requires Food Science/Microbiology/Chemistry/Biology/ChemE/Quality Eng majors and is food-safety focused. Off-discipline for ME/aero. Not added. (All 13 previously tracked KDP Fall 2027 rows still appear in KDP's live search results.)"},
  {"Company":"Collins Aerospace (RTX) — off-discipline / non-US Fall 2027 reqs, run 3 (2026-12-06)","Role(s) Checked":"Software Engineer Co-op (Summer/Fall 2027) req 01871347; 2027 Summer/Fall Co-op - Secure Systems 01877633; 2027 Summer/Fall Co-op, AGS Software Engineering 01871646 (all Cedar Rapids, IA); Structural Systems Intern 12 Months Starting Fall 2027 req 01876358 (Mississauga, ON, Canada)","Reason":"2026-12-06 (run 3): software/cyber roles are off-discipline; the Mississauga structural role is in Canada (search scope is US). Not added."},
  {"Company":"Pratt & Whitney (RTX) East Hartford, CT — re-check, run 3 (2026-12-06)","Role(s) Checked":"'Mechanical Engineering Co-op (Fall 2027)' flagged in run 2 from aggregators","Reason":"2026-12-06 (run 3): RTX's Workday API worked this run. Searches for \"Fall 2027\", \"Summer/Fall 2027\" and \"Pratt Whitney co-op\" returned no Fall 2027 Pratt & Whitney/East Hartford co-op. Only Summer 2027 East Hartford interns are listed. The aggregator lead looks stale or removed. Not added."},
  {"Company":"MIT Lincoln Laboratory — 'Fall CO-OP Student (Mechanical Engineering, 07-71)', run 3 (2026-12-06)","Role(s) Checked":"careers.ll.mit.edu job 1405134600 (dated Aug 28, 2026)","Reason":"2026-12-06 (run 3): fetched directly; page says “Sorry, this position has been filled.” Also a 2026-cycle posting, not Fall 2027. Not added. Still worth re-checking for a new Fall 2027 req."},
  {"Company":"Re:Build Optimation / GE Appliances Louisville / AMCA — closed or wrong season, run 3 (2026-12-06)","Role(s) Checked":"Re:Build Optimation 'Process & Mechanical Engineer Co-op/Intern' (Spring/Summer/Fall 2027, Rochester NY); GE Appliances 'Mechanical Engineering Co-op_Fall 2027' (Louisville, KY, via Dice); AMCA 'Mechanical Engineering Intern (Summer 2027)' (El Segundo, CA)","Reason":"2026-12-06 (run 3): the Re:Build Optimation board mirror says “no longer accepting applications” (not on Re:Build's live Greenhouse board). The GE Appliances Dice listing returns HTTP 410 Gone. AMCA's role is Summer 2027; its “Fall 2027” mention is about returning to school. Not added."},
  {"Company":"Zoox / Scale AI — false-positive 'Fall 2027' hits, run 3 (2026-12-06)","Role(s) Checked":"Zoox [Summer 2027] intern reqs incl. Hardware Engineer Intern (Mfg Ops / Vehicle Development / Vehicle Systems); Scale AI Summer 2027 interns","Reason":"2026-12-06 (run 3): every one is Summer 2027. “Fall 2027” in the text refers to returning to school or graduation timing. Wrong season. Not added."},
  {"Company": "Boston Scientific — closed/off-discipline Fall 2027 co-ops, run 4 (2026-12-06)", "Role(s) Checked": "Packaging Engineering Co-op Fall 2027 (St. Paul, MN, req 635033); Packaging Co-op Winter/Spring 2027 or Summer/Fall 2027 (St. Paul, reqs 1367168500 & 1362055200); Endoscopy R&D Engineering Fall Co-op (Marlborough, MA, 1381411200); R&D Engineering Co-op, Systems (Waltham, MA, 1388379000); R&D Engineering Co-op (Maple Grove, MN, 1427799400)", "Reason": "2026-12-06 (run 4): req 635033 is live and Summer/Fall 2027 (May–Dec 17, 2027) but requires a BS in Packaging specifically — off-discipline. All the others, fetched directly, show 'Sorry this position is no longer posted.' The Marlborough/Waltham MA ones were also not clearly Fall 2027. Not added."},
  {"Company": "GE Aerospace / Applied Materials — no Fall 2027 req, run 4 (2026-12-06)", "Role(s) Checked": "careers.geaerospace.com search 'Fall 2027'; jobs.appliedmaterials.com search 'Fall 2027' (incl. Gloucester & Billerica, MA)", "Reason": "2026-12-06 (run 4): GE's live search returned only Summer 2027 / 2027-program reqs (Hooksett NH, Evendale, Niskayuna, etc.), no Fall 2027. Applied Materials' MA reqs are Spring 2027 or Summer 2027 only. Not added. Worth re-checking both."},
  {"Company": "Bose (Framingham, MA) — Fall 2027 lead, run 4 (2026-12-06)", "Role(s) Checked": "'Agentic AI Engineering Co-op – Active Noise Cancellation | Fall 2027' (seen on Scoutify aggregator)", "Reason": "2026-12-06 (run 4): software/AI role, off-discipline. Bose's Workday API did not return JSON, so it was not opened directly. Other Bose co-ops found were Fall 2026 or Spring 2027. Not added. Worth re-checking Bose for mechanical/hardware Fall 2027 co-ops."},
  {"Company": "RTX / Collins Aerospace — Workday blocked, run 4 (2026-12-06)", "Role(s) Checked": "Re-check of the 20 Collins Summer/Fall 2027 rows; aggregator leads for 'Mechanical Design Engineering Co-op (Summer/Fall 2027)' (zapply fd1c0ea9 / b093210b; freehire)", "Reason": "2026-12-06 (run 4): globalhr.wd5.myworkdayjobs.com returned a Cloudflare 429 challenge for every request, so existing Collins rows could not be re-confirmed this run (left as-is, verified in run 3). The two zapply mirrors now show unrelated listings (expired). The freehire mirrors were not opened. Only req 01887850 had a usable mirror; it was added as Partial."},
  {"Company": "Owens Corning — Fall 2027 co-op, run 5 (2026-12-06)", "Role(s) Checked": "'Manufacturing Engineering Co-Op (Fall 2027)' (Toledo, OH, req 1426910500)", "Reason": "2026-12-06 (run 5): fetched directly on careers.owenscorning.com. The page shows 'Sorry, this position has been filled.' A search of the OC site for 'Fall 2027' found no other open Fall 2027 engineering req (only a Summer 2027 science intern). Correct season, but filled and not Boston-area."},
  {"Company": "TE Connectivity — June 2027 start co-op, run 5 (2026-12-06)", "Role(s) Checked": "'Manufacturing Engineering Co-op (JUNE 2027 START)' (Fuquay-Varina, NC, req 154820, posted 2026-09-02)", "Reason": "2026-12-06 (run 5): fetched directly; live with an Apply button and open to ME/Mfg/IE majors ($20.91–37.41/hr). Not added because the posting gives no end date or term length; it only says candidates should be 'available for more than one co-op assignment'. A Fall 2027 term is plausible but not stated. Worth re-checking if TE posts term dates."},
  {"Company": "Quality Tech Services (Cretex) — off-discipline sibling, run 5 (2026-12-06)", "Role(s) Checked": "'Sterilization Co-Op - Summer/Fall 2027' (Bloomington, MN, req 6527)", "Reason": "2026-12-06 (run 5): fetched directly; correct season (Summer/Fall 2027) but the role wants Biology/Microbiology backgrounds. Off-discipline for ME/aero/manufacturing."},
  {"Company": "GE Aerospace — Fall 2027 co-ops re-check, run 6 (2026-12-06)", "Role(s) Checked": "'Engines Engineering Co-op – US – Fall 2027' (Cincinnati/Evendale, OH or Lynn, MA); 'Systems Engineering Co-op - Mechanical/Aerospace Engineering (Avionics) - US - Fall 2027 - Returning Students'; 'Manufacturing Engineering Co-op - US - Fall 2027 - Returning Students'; 'Unison Engineering Intern - Fall 2027'", "Reason": "2026-12-06 (run 6): re-check of the run 1 GE leads. All three Dice mirrors return HTTP 410 Gone; the UNC Charlotte portal copy of the Manufacturing co-op says the job 'may have been canceled or closed'. A logged-out Handshake preview of the Engines co-op (osu.joinhandshake.com/jobs/11332557) still shows the title and terms (3.0 GPA, grad on/after July 2028, US Person/export control, $20/hr+), but it has no apply link or req ID and does not show open/closed status. careers.geaerospace.com search (server-rendered and via fetch) did not list any Fall 2027 co-op. No open req could be confirmed, so it was not added. The Lynn, MA option makes this worth re-checking: GE's FAQ says September co-op applications typically open in January."},
  {"Company": "GE Vernova / Collins Aerospace (RTX) / CESO / SharkNinja — closed or wrong season, run 6 (2026-12-06)", "Role(s) Checked": "GE Vernova 'CIC Systems Engineer Co-op Summer-Fall 2027' (Rochester, NY, R5051597); Collins 'Industrial Engineering Co-Op (Summer/Fall 2027)' (Melbourne, FL / Cedar Rapids, IA); CESO '2027 Co-Op - Mechanical Engineering' (Lever, Overland Park, KS); SharkNinja full Greenhouse board (Needham, MA)", "Reason": "2026-12-06 (run 6): GE Vernova's job URL returns 404 on careers.gevernova.com. The Collins IE co-op on WayUp (posted 2026-09-24) says 'no longer accepting applications'; it was also a May–Dec co-op. The CESO posting is no longer returned by Lever's API (removed). SharkNinja's board, fetched via the Greenhouse API, lists only Spring 2027 (Jan–Jun) co-ops and Summer 2027 internships; there is no Fall 2027 req yet. Not added."},
  {"Company": "Boston Scientific / Cook Medical / Parker Hannifin — closed or unverifiable leads, run 5 (2026-12-06)", "Role(s) Checked": "Boston Scientific 'Research and Development Engineering Co-op' (Maple Grove, MN, req 1427799400); Cook 'Manufacturing Engineering Co-op – Fall 2027' xtalks.com mirror; Parker Hannifin '2027 Manufacturing Engineering Co-Op' and '2027 Automation Engineering Co-Op' (Manitowoc, WI)", "Reason": "2026-12-06 (run 5): Boston Scientific Maple Grove page says 'Sorry this position is no longer posted.' The xtalks Cook mirror returned 410 (the primary Cook iCIMS reqs are live and were added to rows). Parker: search snippets mention a May–Dec 2027 option, but Monster returned 403 and Parker's Workday API did not answer, so no primary posting or term could be confirmed. Worth re-checking Parker via its careers site."},
  {"Company": "Hydrite — Fall 2027 co-ops, run 7 (2026-12-07)", "Role(s) Checked": "'Engineering Co-Op (Fall 2027)' (Brookfield, WI) and 'Engineering Co-Op (Spring OR Fall 2027)' (Cottage Grove, WI), seen on the jobs.solidprofessor.com mirror", "Reason": "2026-12-07 (run 7): Hydrite's own Greenhouse board (hydritechemicalco), pulled via the Greenhouse API, lists no Fall 2027 req. Its only 2027 engineering co-op is 'Engineering Co-Op (Spring 2027)' in Lubbock, TX (Jan–Aug 2027). The Fall 2027 reqs appear only on the mirror, so they are probably closed or removed. Also chemical-plant engineering, adjacent at best. Worth re-checking if Hydrite reposts."},
  {"Company": "Extreme Engineering Solutions (X-ES) — Summer/Fall 2027 co-op, run 7 (2026-12-07)", "Role(s) Checked": "'Technology Development Co-Op' (Verona, WI), described in search snippets as offered Spring/Summer 2027 (Jan–Aug) or Summer/Fall 2027 (May–Dec), materials / thermal-mechanical modeling", "Reason": "2026-12-07 (run 7): could not reach a primary posting. The xes-inc.com post URLs from search (?p=6403, 13690, 13693, 13726, 13727) all return 404, and xes-inc.com/careers/ shows 'No posts were found.' The other X-ES 2027 ME co-op mirror found (tealhq) is Spring/Summer 2027 (Jan–Aug) only. Not added. Worth re-checking: the X-ES careers page may repost."},
  {"Company": "Mercury Systems / Alliance Laundry / GE Appliances (Louisville) / GM / Safran — closed or wrong season, run 7 (2026-12-07)", "Role(s) Checked": "Mercury '2027 Mechanical Engineering Co-Op' (Huntsville, AL; Jul–Dec 2027 per snippet); Alliance Laundry 'Mechanical Engineer Co-op - Fall Term' (Ripon, WI, iCIMS 13037) and Handshake 11395294/11395320; Dice 'Mechanical Engineering Co-op_Fall 2027' (Louisville, KY, Aug 16 – Dec 10, 2027); GM '2027 Co-Op Mechanical Engineer' (JR-202619290); Safran Electrical & Power Handshake 11414861", "Reason": "2026-12-07 (run 7): the Mercury listing on interndock says 'This internship has closed'. Alliance's iCIMS req 13037 returns 410; its other Handshake listing is a Spring/Summer 2027 (Jan–Aug) co-op. The Louisville Dice listing (likely GE Appliances) returns 410. The GM req returns 404. Safran's is Spring 2027. None added."},
  {"Company": "Lutron / KDP / Cook Medical / QTS / Boston Scientific / Electric Boat — portal re-crawl, run 7 (2026-12-07)", "Role(s) Checked": "Lutron student iCIMS (keyword 2027, 3 pages); KDP search 'Fall 2027' (4 pages); Cook Medical iCIMS (2027); QTS iCIMS (2027); Boston Scientific search (co-op, 2027); Electric Boat iCIMS (fall, co-op)", "Reason": "2026-12-07 (run 7): no new Fall 2027 engineering reqs. All tracked Lutron (5380, 5395, 5398), KDP (10), Cook (19847, 19988), QTS (6526) and Boston Scientific (Arden Hills) reqs are still listed. Lutron 5380 (Boston ME co-op) still shows 'Apply for this job online'. KDP's untracked Fall 2027 co-ops are the marketing/IT/QA/PEM/R&D-coffee reqs already excluded in runs 2–3. Electric Boat has no co-op reqs listed."},
  {"Company": "Caterpillar (Remanufacturing Division, Corinth / Booneville, MS) — Fall-2027-start rotation, run 8 (2026-12-07)", "Role(s) Checked": "'Engineering Co-Op' (Reman), aggregator snippet lists a rotation sequence starting Fall 2027 (Fall 2027 / Summer 2028 / Spring 2029)", "Reason": "2026-12-07 (run 8): could not reach a primary posting. The hiringourheroes mirror returns 404; the joinrunway mirror shows an older req whose rotations begin Fall 2026 (posting window May 18–25, 2026); careers.caterpillar.com search shows no Reman co-op; cat.wd5 Workday returned a captcha page (not worked around). Unverifiable. Worth re-checking — it is a real recurring Fall-start alternating co-op."},
  {"Company": "Lila Sciences (Cambridge, MA) / RTX-Collins Rockford / Textron Aviation / SRC / Allen Control Systems / Midwest Aerospace Casting — run 8 (2026-12-07)", "Role(s) Checked": "Lila 'Co-op, Mechatronics Engineer', 'Co-Op, Automated Systems Engineer', 'Co-Op, Robot Perception & State Estimation' (Greenhouse); Collins 'Chemical/Materials Engineering Co-op' Summer+Fall 2027 (Rockford, IL, via Simplify); Textron Aviation 'Fall Co-Op - Design Engineer' (Wichita, req 343849); SRCTec 'Manufacturing Engineering (Intern - Summer 2027)'; ACS 'Manufacturing Engineering Co-op / Intern, 2027'; Midwest Aerospace Casting '2026/2027 Engineering Co-Op' (Paylocity 4355682)", "Reason": "2026-12-07 (run 8): Lila co-ops state no term (Robot Perception says spring term; Automated Systems is BME-only) — Fall 2027 not confirmed, worth re-checking for Boston. Collins Rockford is marked inactive (apply-by Sep 9). Textron Wichita is closed and states no year. SRC is Summer 2027 only. ACS was removed Oct 12, 2026. Midwest Aerospace Casting gives no term dates. GE Aerospace Fall 2027 reqs (Handshake 11332557/11332565, Dice) still 410 / no apply link; careers.geaerospace.com search shows no results server-side."},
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

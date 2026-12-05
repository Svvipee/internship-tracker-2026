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
];

const checked = [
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

// One Line From a Houseplant That Has Given Up — make.fun one-liner entry
// "Moved On to the Vacuum".
// Live verify 14:08 VN 20/12/2026: accepting, entry fee null, can_submit,
// entries_made 0, field 2,860, 10 paid places. Scanned 2,000 readable
// field titles. Crowded clusters: fern (96), stopped (67), water/watering
// (56/45), plastic/fake plant (54/21), low-maintenance (52), wall (49),
// brown leaves (47), leaning (46), light (42), dust (42), guests (41),
// March (40), windowsill/window (34/32), peace (33), corner (21),
// resignation (21), replacement (21), Sunday routines (24),
// photosynthesis-out-of-spite (24), rent (25), wills (8), coffee/tea (8
// each). Zero of the 2,000 titles mention a vacuum or Roomba, and none
// use an invite, a review score, or an emergency contact.
// Ten candidates, each a different comic mechanism, exact counts:
//  88 calendar-invite decline: "I've declined your recurring Sunday
//     watering invite, since you never attended it either."
// 114 loyalty transferred to an appliance (PICKED, below).
//  87 sublet/landlord: "I've sublet my pot to the fungus gnats; at
//     least they pay rent by showing up every day."
//  88 lowered standards: "I've lowered my standards to shower steam
//     and the condensation on your abandoned coffee."
//  84 emergency-contact update: "Please update my emergency contact
//     to the rain; you've been unreachable since March."
// 117 redirected growth: "I've stopped growing toward the light and
//     started growing toward the Wi-Fi router — it's the only thing
//     you maintain."
//  88 last will: "My will leaves the pot to the plastic plant; it's
//     the only one of us with a future here."
//  80 spite photosynthesis: "I no longer photosynthesize for you;
//     anything green left is purely out of spite."
//  86 host review: "Two stars: host was lovely at purchase, then
//     vanished; would not be rooted here again."
//  90 identity demotion: "I've accepted I'm not a houseplant anymore,
//     just a twig collection with a sentimental pot."
// Picked the vacuum line: it is not a watering plea, a dying joke, or
// fake-plant envy. The plant has quietly done the most human thing
// possible — emotionally moved on to the one household member who
// actually shows up every day, and that member is an appliance that
// bumps into its pot on a schedule. Instantly recognisable, one twist.
// Revision pass (20/12/2026): kept the line at 114/160 characters.
// "Forget watering me" opens already resigned rather than pleading,
// "visits daily" gives the vacuum the one virtue the owner lacks, and
// "emotionally moved on" lands the breakup the brief asks for without
// a windowsill, a cat, or a single brown leaf. No word cut, none added.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Forget watering me — the robot vacuum visits daily, so I've emotionally moved on to someone who actually shows up.";

// Gate: a single line of 1-160 characters.
const LIMIT = 160;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);

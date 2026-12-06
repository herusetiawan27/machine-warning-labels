// 47 Prompts Ignored — a machine-written warning label for make.fun
// Bounty: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// ("Machine-Written Warning Labels, One Line Each")
//
// The joke turns the warning label around: the machine is not warning
// about itself, it is filing a safety report about its human. Forty-
// seven update prompts ignored, then a support ticket titled "it just
// stopped working" — the machine kept the receipts and now prints them
// in the same flat, capitalised tone as a hazard label. The comedy is
// the paperwork: a human negligence incident, documented like a spill.
//
// The program writes exactly that one label to /output/entry.txt.
// The gate allows 1–200 characters; the line is 116. One line, one
// label — a warning label has no second paragraph.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human ignored 47 update prompts, then blamed the machine in a ticket titled 'it just stopped working'.";

// A warning label must read as a label: it opens with WARNING, it is
// a single line, and it fits the gate. Anything else is not a label.
// The opening word is the format — without it, this is just a sentence
// complaining about a human, not a machine-written warning label.
if (!LINE.startsWith("WARNING: ")) {
  throw new Error("entry line must open with WARNING: ");
}
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

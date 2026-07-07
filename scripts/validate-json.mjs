import { readFileSync } from "node:fs";

const files = [
  "rubric/agent-era-maturity-rubric.json",
  "rubric/assessment-schema.json",
  "examples/room-os-assessment.json",
  "data/agent-era-history-timeline.json",
  "data/agent-markdown-artifact-catalog.json",
  "data/agent-control-plane-primitives.json"
];

for (const file of files) {
  JSON.parse(readFileSync(file, "utf8"));
  console.log(`valid ${file}`);
}

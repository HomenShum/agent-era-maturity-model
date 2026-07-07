import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const krokiUrl = process.env.KROKI_URL || "https://kroki.io";

const diagrams = [
  { type: "graphviz", source: "diagrams/maturity-ladder.dot", output: "assets/maturity-ladder.svg" },
  { type: "plantuml", source: "diagrams/control-plane-stack.puml", output: "assets/control-plane-stack.svg" },
  { type: "graphviz", source: "diagrams/assessment-flow.dot", output: "assets/assessment-flow.svg" },
  { type: "d2", source: "diagrams/context-harness-loop.d2", output: "assets/context-harness-loop.svg" },
  { type: "d2", source: "diagrams/agent-control-plane-primitives.d2", output: "assets/agent-control-plane-primitives.svg" },
  { type: "graphviz", source: "diagrams/agent-era-history.dot", output: "assets/agent-era-history.svg" }
];

mkdirSync(join(root, "assets"), { recursive: true });

for (const diagram of diagrams) {
  const source = readFileSync(join(root, diagram.source), "utf8");
  const response = await fetch(`${krokiUrl}/${diagram.type}/svg`, {
    method: "POST",
    headers: { "content-type": "text/plain; charset=utf-8" },
    body: source
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Kroki failed for ${diagram.source}: ${response.status} ${response.statusText}\n${body}`);
  }

  const svg = await response.text();
  writeFileSync(join(root, diagram.output), svg);
  console.log(`rendered ${diagram.source} -> ${diagram.output}`);
}

# Agent Era Maturity Model

> A practical rubric for judging whether an app or codebase is ready for the agent era.

Most AI apps can answer. Fewer can work. Fewer still can be interrupted, audited,
budgeted, delegated, and trusted after the user changes the mission mid-run.

This repo gives teams a shared language for that gap. Use it to classify a codebase
from **L0 Prompt Wrapper** to **L5 Governed Agent Organization**, with receipts:
state JSON, traces, evals, policies, artifacts, and production behavior.

<p align="center">
  <img src="assets/maturity-ladder.svg" alt="Agent Era Maturity Model ladder from L0 Prompt Wrapper to L5 Governed Agent Organization" width="960">
</p>

## The Core Idea

The agent era is not a single capability jump. It is a sequence of visible agency
fragments:

| Level | Name | What the app can prove | Typical failure receipt |
|---|---|---|---|
| L0 | Prompt Wrapper | It can answer. | Confident prose, no progress. |
| L1 | Tool User | It can call tools. | Unsafe or brittle tool calls. |
| L2 | Workflow Agent | It can finish bounded tasks. | Breaks when goals change. |
| L3 | Stateful Workroom | It can share durable state with humans and agents. | Coordinates one workstream but not a fleet. |
| L4 | Agent OS | It can govern parallel agent work. | Needs org-level governance. |
| L5 | Governed Organization | It can make agent labor accountable. | Legal, procurement, and institutional risk become central. |

The maturity question is not "does it use an LLM?" The question is:

> Can the system own work in a way humans can steer, inspect, bound, and trust?

## History Timeline

The rubric is grounded in a dated source timeline: Transformer foundations,
ChatGPT, plugins, Auto-GPT, function calling, Assistants API, Devin, computer
use, MCP, agent engineering guidance, Responses API, METR task horizons, AI
2027, GitHub Copilot coding agent, Replit incident reporting, context
engineering, AAIF, AI Index, IEA, and Epoch scaling.

<p align="center">
  <img src="assets/agent-era-history.svg" alt="Agent era history timeline through the projected 2027 and 2028 moments" width="960">
</p>

Read the full cited digest in
[`docs/agent-era-history-timeline.md`](docs/agent-era-history-timeline.md) and
the machine-readable source ledger in
[`data/agent-era-history-timeline.json`](data/agent-era-history-timeline.json).

## Control Plane Stack

An agent-era app needs more than a chat surface. The mature shape looks like a
control plane around models, humans, tools, and state.

<p align="center">
  <img src="assets/control-plane-stack.svg" alt="Agent-era control plane stack showing human intent, intent router, reducer, durable state, worker harness, policy, observability, and external world" width="960">
</p>

## The 12 Dimensions

Score each dimension from `0` to `5`. The overall level is not the average. The
overall level is constrained by the lowest critical control surface.

| Dimension | Maturity question | Receipts that count |
|---|---|---|
| Goal ownership | Can the system hold, update, split, and complete goals? | Goal graph, retarget logs, completion criteria |
| State and memory | Is progress durable state, not inferred prose? | Room state JSON, database schema, reducers |
| Tool authority | Are tool actions typed, scoped, and replayable? | Tool schemas, permissions, sandbox logs |
| Context engineering | Does each step receive the right facts and tools? | Context bundles, retrieval traces, prompt contracts |
| Harness engineering | Are model calls wrapped with schemas and evals? | Structured outputs, validators, retries |
| Loop engineering | Can it act, observe, revise, and stop safely? | Scheduler, turn caps, loop-risk detection |
| Human steering | Can humans interrupt, constrain, approve, or cancel? | Mid-run retargets, approval gates, stale checks |
| Observability and audit | Can reviewers reconstruct what happened? | Traces, raw JSON, provenance, artifact ledger |
| Cost and latency | Are cost and runtime governed before fan-out? | Budget policy, model routing, token logs |
| Security and permissions | Are unsafe writes and leaks bounded? | Secrets boundaries, capability scopes, red-team tests |
| Parallel delegation | Can work split across agents safely? | Worker queue, task lanes, artifact ownership |
| Deployment reliability | Does it survive real prod constraints? | Durable scheduler, race tests, mobile/live proof |

## Assessment Flow

Use this flow for a codebase review, a PR gate, or a product maturity audit.

<p align="center">
  <img src="assets/assessment-flow.svg" alt="Assessment flow: read codebase, collect evidence, score dimensions, set maturity floor, find upgrade path, decide readiness" width="960">
</p>

## Context, Harness, Loop

Three engineering disciplines define whether agent work becomes reliable enough
to govern.

<p align="center">
  <img src="assets/context-harness-loop.svg" alt="Context engineering, harness engineering, loop engineering, and control plane relationships" width="960">
</p>

## JSON Source Of Truth

The diagrams are the readable layer. The JSON is the source of truth.

| File | Purpose |
|---|---|
| [`rubric/agent-era-maturity-rubric.json`](rubric/agent-era-maturity-rubric.json) | Levels, dimensions, evidence requirements, maturity rules |
| [`rubric/assessment-schema.json`](rubric/assessment-schema.json) | JSON Schema for a maturity assessment |
| [`examples/room-os-assessment.json`](examples/room-os-assessment.json) | Example assessment for [Room OS](https://github.com/HomenShum/room-os) |
| [`data/agent-era-history-timeline.json`](data/agent-era-history-timeline.json) | Source-backed agent-era history, news, and projection ledger |

Minimal assessment shape:

```json
{
  "target": {
    "name": "Your App",
    "repo": "https://github.com/org/repo",
    "appType": "agent workflow"
  },
  "assessedAt": "2026-07-07",
  "overallLevel": "L3",
  "confidence": 0.8,
  "dimensionScores": {
    "goal_ownership": {
      "score": 3,
      "rationale": "Goals are durable and retargetable.",
      "receipts": ["goal graph", "retarget traces"]
    }
  },
  "evidence": [
    {
      "kind": "state-json",
      "pathOrUrl": "assets/state.json",
      "whyItMatters": "Shows durable work state."
    }
  ],
  "upgradePath": [
    {
      "priority": 1,
      "gap": "No worker budget policy.",
      "nextBuild": "Add cost/latency gates before agent fan-out."
    }
  ]
}
```

<details><summary><b>Room OS example assessment JSON</b></summary>

```json
{
  "target": {
    "name": "Room OS",
    "repo": "https://github.com/HomenShum/room-os",
    "appType": "live multi-agent room"
  },
  "assessedAt": "2026-07-07",
  "overallLevel": "L4",
  "confidence": 0.82,
  "dimensionScores": {
    "goal_ownership": {
      "score": 4,
      "rationale": "V3 exposes a goal graph and retargeted foreground reducer state.",
      "receipts": ["V3 agentOsState.goalGraph", "intent_interpreted traces"]
    },
    "observability_audit": {
      "score": 5,
      "rationale": "The live proof exposes state JSON, traces, artifacts, costs, latency, and version-specific receipts.",
      "receipts": ["feature-proof-studio assets", "raw JSON state snapshots"]
    },
    "parallel_delegation": {
      "score": 4,
      "rationale": "V3 schedules research and execution workers per goal with a worker budget.",
      "receipts": ["workers array", "taskQueue array"]
    }
  },
  "evidence": [
    {
      "kind": "state-json",
      "pathOrUrl": "https://raw.githubusercontent.com/HomenShum/feature-proof-studio/main/assets/room-os-v3-state.json",
      "whyItMatters": "Shows the full V3 control plane, not just a screenshot crop."
    }
  ],
  "upgradePath": [
    {
      "priority": 1,
      "gap": "External actions are intentionally disabled.",
      "nextBuild": "Add scoped approval workflows for write-capable tools."
    }
  ]
}
```

</details>

## How To Use This In A Review

1. Read the codebase for the work boundary: chat UI, agent loop, backend state,
   tool calls, workers, deployment.
2. Collect receipts before scoring: state JSON, traces, evals, tests, docs,
   production URLs, incident notes.
3. Score every dimension from `0` to `5`.
4. Set the overall level by the maturity rules in
   [`rubric/agent-era-maturity-rubric.json`](rubric/agent-era-maturity-rubric.json).
5. Write an upgrade path with the smallest next control layer that would unlock
   the next level.

## Kroki Rendering

This repo uses [Kroki](https://kroki.io/) as a build-time renderer so diagram
sources stay reviewable and the README embeds stable committed SVG assets.

Sources:

| Source | Renderer | Output |
|---|---|---|
| [`diagrams/maturity-ladder.dot`](diagrams/maturity-ladder.dot) | Graphviz via Kroki | [`assets/maturity-ladder.svg`](assets/maturity-ladder.svg) |
| [`diagrams/control-plane-stack.puml`](diagrams/control-plane-stack.puml) | PlantUML via Kroki | [`assets/control-plane-stack.svg`](assets/control-plane-stack.svg) |
| [`diagrams/assessment-flow.dot`](diagrams/assessment-flow.dot) | Graphviz via Kroki | [`assets/assessment-flow.svg`](assets/assessment-flow.svg) |
| [`diagrams/context-harness-loop.d2`](diagrams/context-harness-loop.d2) | D2 via Kroki | [`assets/context-harness-loop.svg`](assets/context-harness-loop.svg) |
| [`diagrams/agent-era-history.dot`](diagrams/agent-era-history.dot) | Graphviz via Kroki | [`assets/agent-era-history.svg`](assets/agent-era-history.svg) |

Render locally:

```bash
npm run render:diagrams
```

Use a self-hosted Kroki server:

```bash
KROKI_URL=http://localhost:8000 npm run render:diagrams
```

Validate JSON:

```bash
npm run validate
```

## License

MIT. Use it as a rubric, PR checklist, architecture review guide, or product
positioning reference.

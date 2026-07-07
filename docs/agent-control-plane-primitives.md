# Agent Control Plane Primitives

These are the first-class concepts a mature agent system should expose as
state, policy, receipts, or reviewable artifacts. They are separate from the
model itself: they are the operating surface around model calls.

Last reviewed: 2026-07-07.

| Primitive | Job | Receipts that prove it exists | Failure if missing |
|---|---|---|---|
| Goal and task graph | Represent intent as durable goals, subgoals, dependencies, completion criteria, cancellation, and retarget history. | Goal graph JSON, task queue, dependency edges, completion criteria, retarget log | Every user message becomes a fresh prompt, or the agent declares done without a durable objective. |
| Tool authority and capability model | Define what the agent can do, which tools are available, what each tool can touch, and when humans or policy must approve. | Tool schemas, capability scopes, allow/ask/deny rules, approval records, tool replay logs | Natural-language instructions become de facto permissions. |
| MCP and connector layer | Standardize how agents reach external data and tools through typed resources, prompts, tools, transports, and connector trust boundaries. | MCP server list, resource inventory, tool schemas, connector auth policy, transport logs | Every integration becomes bespoke, and data/tool authority is hard to audit. |
| State, memory, and compaction | Separate durable product state, session history, episodic memory, semantic memory, working context, and summaries. | State reducer, session store, memory records, summary snapshots, compaction policy | The transcript becomes the database, and long tasks drift after trimming. |
| Context assembly and retrieval | Build the right context window for each step: task state, retrieved facts, tool affordances, constraints, recency, and known unknowns. | Context bundle, retrieval traces, freshness metadata, prompt contract, source ledger | The agent sees too little to act correctly or too much to reason reliably. |
| Harness, schemas, guardrails, and retries | Wrap model calls with typed inputs, structured outputs, validators, guardrails, retries, fallbacks, and explicit failure handling. | Structured output schema, validator logs, guardrail decisions, retry policy, golden traces | Plausible prose violates the real contract. |
| Lifecycle hooks and policy-as-code | Run deterministic code at prompt, tool, stop, subagent, and compaction lifecycle events. | Hook config, hook execution log, blocked action, post-edit validator, stop gate | Critical checks depend on the model remembering to do them. |
| Evals, verifiers, and done gates | Prove progress and completion through tests, state assertions, golden traces, regression suites, and evaluator loops. | Eval suite, unit and integration tests, state assertions, visual checks, done gate log | The agent says finished because the text sounds finished. |
| Observability, traces, and receipts | Record intent, model calls, tool calls, state diffs, errors, retries, cost, and latency. | Trace timeline, state snapshots, tool-call log, error/retry log, raw JSON receipts | A failure becomes a screenshot and a guess. |
| Cost, latency, and budget policy | Expose expected and observed cost, latency, timeout, token use, fan-out budget, and model routing. | Budget policy, token logs, model routing table, latency SLO, worker budget ledger | Parallel agents silently burn money or exceed latency expectations. |
| Artifact ledger and provenance | Track outputs with owner, inputs, generating activity, version, review state, trace links, and downstream use. | Artifact manifest, provenance record, review status, source links, version history | Generated code, docs, and plans cannot be trusted or reproduced. |
| Sandbox, workspace, and rollback | Define where the agent runs, what it can read/write, how network and secrets are bounded, and how work can be checkpointed or rolled back. | Sandbox mode, writable roots, network policy, worktree/branch strategy, rollback checkpoint | The agent can damage production or leave half-applied changes. |
| Parallel delegation and worker lanes | Split work across agents or workers with role-specific context, dependencies, artifact ownership, fan-in, and budget limits. | Worker queue, handoff records, lane ownership, dependency graph, fan-in summary | More agents create duplicated work, overlapping writes, and hidden cost. |
| Governance, identity, and accountability | Attach actions to identities, policies, approvals, procurement rules, organization standards, and audit retention. | Agent identity, policy bundle, approval actor, audit retention, organization standard | No one can tell who acted, under whose authority, or whether it complied. |

Use the machine-readable source in
[`data/agent-control-plane-primitives.json`](../data/agent-control-plane-primitives.json)
when building automated assessments or README generators.

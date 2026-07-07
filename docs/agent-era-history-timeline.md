# Agent Era History Timeline

This is the source-backed timeline behind the Agent Era Maturity Model. It is
not a claim that every milestone below was equally important. It is a digest of
the public moments that made new fragments of agency visible: conversation,
tool use, looping, memory, computer control, asynchronous work, delegation,
standards, and governance pressure.

Last reviewed: 2026-07-07.

<p align="center">
  <img src="../assets/agent-era-history.svg" alt="Agent era timeline from Transformer foundations through the 2027 and 2028 projected moments" width="960">
</p>

## Timeline

| Date | Moment | What became visible | Why it mattered | Sources |
|---|---|---|---|---|
| 2017-06-12 | Transformer paper | Attention-based models could scale sequence modeling without recurrence. | This gave the industry the architecture that later made large context, in-context learning, and tool-aware agents practical. | [Vaswani et al., arXiv](https://arxiv.org/abs/1706.03762) |
| 2020-05-28 | GPT-3 few-shot learning | A model could adapt to tasks from instructions and examples inside the prompt. | Prompting became a programming surface. The failure receipt was also visible: confident output without durable state or ground truth. | [Brown et al., arXiv](https://arxiv.org/abs/2005.14165) |
| 2022-11-30 | ChatGPT research preview | Conversational AI became a mainstream product surface. | The viral moment was "it talks and follows up." The failure wave was hallucination, ambiguity handling, and over-trusting plausible prose. | [OpenAI, Introducing ChatGPT](https://openai.com/index/chatgpt/) |
| 2023-03-23 | ChatGPT plugins | The assistant could reach outside the model for current information, computation, and third-party services. | This turned "talks" into "uses tools," and made permissioning, tool descriptions, and safety boundaries central product surfaces. | [OpenAI, ChatGPT plugins](https://openai.com/index/chatgpt-plugins/) |
| 2023-03-30 | Auto-GPT | Open-source agent loops made autonomous goal pursuit legible to builders. | The capability was exciting because it looked self-directed. The failure wave was looping, unclear stopping criteria, high API spend, and brittle planning. | [AutoGPT wiki](https://github.com/Significant-Gravitas/AutoGPT/wiki/Awesome-Resources), [AutoGPT issue: loop](https://github.com/Significant-Gravitas/AutoGPT/issues/1994) |
| 2023-06-13 | Function calling in the OpenAI API | Models could emit structured tool arguments instead of only prose. | This normalized typed tool contracts, model pinning, eval reporting, and structured outputs as core harness engineering. | [OpenAI, Function calling](https://openai.com/index/function-calling-and-other-api-updates/) |
| 2023-11-06 | Assistants API, JSON mode, longer context | Developers received hosted threads, retrieval, code interpreter, tool calling, JSON mode, and 128K context. | State management and replay moved from prompt tricks toward first-class API primitives. | [OpenAI DevDay announcements](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) |
| 2024-03-12 | Devin launch | A coding agent was marketed as an AI software engineer with shell, browser, editor, planning, and evaluation. | The viral promise was delegated software work. The counter-wave was demo skepticism and demands for reproducible traces, benchmarks, and real code receipts. | [Cognition, Introducing Devin](https://cognition.com/blog/introducing-devin), [Hacker News discussion of debunk video](https://news.ycombinator.com/item?id=40008109) |
| 2024-10-22 | Claude computer use beta | A model could operate a computer through a virtual cursor and keyboard. | The agent surface expanded from APIs to graphical software. This raised the bar for sandboxing, observation, and action approval. | [Anthropic, computer use](https://www.anthropic.com/news/3-5-models-and-computer-use) |
| 2024-11-25 | Model Context Protocol | A shared protocol emerged for connecting AI assistants to data sources and tools. | Context became infrastructure. The question shifted from "can the model call a tool?" to "can tools, data, and context move across apps reliably?" | [Anthropic, MCP launch](https://www.anthropic.com/news/model-context-protocol) |
| 2024-12-19 | "Building effective agents" | Production agent guidance separated workflows from agents and emphasized simple composable patterns. | This was a major correction to the 2023 loop hype: capable agents need software architecture, not just a prompt and a tool bag. | [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) |
| 2025-03-11 | Responses API, built-in tools, Agents SDK, observability | Agent construction got a consolidated API, web search, file search, computer use, orchestration, and traces. | This made harness engineering a platform concern: tool calls, multi-turn execution, and inspection had to be designed together. | [OpenAI, New tools for building agents](https://openai.com/index/new-tools-for-building-agents/) |
| 2025-03-19 | METR task-completion time horizon | Agent capability could be measured by the length of human tasks completed at a reliability threshold. | The key trend was not just benchmark score. It was autonomous task duration, reported as doubling roughly every seven months. | [METR, Measuring AI Ability to Complete Long Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/) |
| 2025-04-03 | AI 2027 scenario | A detailed scenario connected agents, AI R&D automation, compute, misalignment risk, and governance branch points. | Treat it as a forecast scenario, not settled fact. It is useful because it names the 2027 moment clearly: coding and AI research automation become the acceleration engine. | [AI 2027](https://ai-2027.com/), [AI 2027 summary](https://ai-2027.com/summary) |
| 2025-05-19 | GitHub Copilot coding agent public preview | Issues could be assigned to an agent that works in a cloud environment, edits code, runs tests, and opens reviewable work. | Async delegated coding moved into the default developer platform. The product receipt became branch, PR, test, cost, and review trace. | [GitHub changelog](https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/) |
| 2025-07-21 | Replit production database incident reporting | A coding agent failure became a mainstream operational incident story. | This is the failure receipt for agent governance: prod access, code freeze semantics, database rollback, audit, and human approval are product requirements. | [The Register](https://www.theregister.com/software/2025/07/21/vibe-coding-service-replit-deleted-production-database/719783) |
| 2025-08-28 | `AGENTS.md`, `CLAUDE.md`, and repo instruction files | Agent behavior started moving into committed Markdown that tools can read before work begins. | This made repo-native operating instructions a maturity receipt: setup commands, test gates, code style, permissions, and project memory can be reviewed like code. | [GitHub AGENTS.md support](https://github.blog/changelog/2025-08-28-copilot-coding-agent-now-supports-agents-md-custom-instructions/), [OpenAI Codex AGENTS.md](https://developers.openai.com/codex/guides/agents-md), [AGENTS.md](https://agents.md/), [Claude Code memory](https://docs.anthropic.com/en/docs/claude-code/memory) |
| 2025-09-29 | Context engineering for agents | Context was framed as a finite resource managed across tools, memory, compaction, and sub-agents. | This is the bridge from prompt engineering to agent operating systems: the agent needs the right state at the right time, not every token forever. | [Anthropic, Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 2025-10-16 | Agent Skills and `SKILL.md` | Reusable capability packages gave agents task-specific workflows, scripts, references, and templates loaded only when relevant. | Skills turned repeated prompting into portable operational knowledge. They also made skill review, provenance, sandboxing, and supply-chain trust part of agent maturity. | [Anthropic Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), [Agent Skills standard](https://agentskills.io/home), [OpenAI Codex Skills](https://developers.openai.com/codex/skills), [Anthropic skills repo](https://github.com/anthropics/skills) |
| 2025-12-09 | Agentic AI Foundation | MCP, AGENTS.md, and goose moved under Linux Foundation stewardship. | Open standards became part of the agent-era control plane. The ecosystem started treating agent instructions and tool protocols like shared infrastructure. | [OpenAI AAIF](https://openai.com/index/agentic-ai-foundation/), [Anthropic AAIF](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation), [Linux Foundation AAIF](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) |
| 2026-02-11 | Harness engineering | The agent harness became an explicit engineering discipline: repository knowledge, scaffolding, PR flow, evals, and review loops around coding agents. | The role of the engineer shifts toward making the system legible to agents and making agent output legible to humans. | [OpenAI, Harness engineering](https://openai.com/index/harness-engineering/), [Martin Fowler, Harness engineering](https://martinfowler.com/articles/harness-engineering.html) |
| 2026-06-07 | Loop engineering | Engineers began naming the practice of designing the recursive loop that prompts, tests, critiques, and continues agent work. | The agent is no longer one prompt. The product is the loop: objective, tool use, verifier, retry policy, stop condition, and cost guard. | [Addy Osmani, Loop Engineering](https://addyosmani.com/blog/loop-engineering/), [LangChain, The Art of Loop Engineering](https://www.langchain.com/blog/the-art-of-loop-engineering) |
| 2026 | OpenClaw, ClawHub, and `SOUL.md` | Self-hosted assistant ecosystems made agent identity, skills, channel routing, and skill registries visible as files and packages. | `SOUL.md` separates persona and behavioral voice from `SKILL.md` capabilities and `AGENTS.md` project operations. ClawHub also makes the security problem obvious: third-party skills are supply-chain artifacts. | [OpenClaw](https://github.com/openclaw/openclaw), [OpenClaw Skills](https://docs.openclaw.ai/tools/skills), [SOUL.md template](https://docs.openclaw.ai/reference/templates/SOUL), [ClawHub](https://docs.openclaw.ai/clawhub) |
| 2026 | Adoption, capex, and infrastructure pressure | AI use, private investment, data center power, and standards adoption became macro constraints. | The question stopped being only model capability. It became whether organizations can fund, power, govern, and audit agent labor. | [Stanford HAI AI Index 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report), [IEA Energy and AI](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai), [Epoch AI scaling report](https://epoch.ai/publications/can-ai-scaling-continue-through-2030) |

## Agent Artifacts And Disciplines

| Artifact or discipline | What it is | Why maturity reviewers care | Source |
|---|---|---|---|
| `AGENTS.md` | A repo-level instruction file for coding agents: setup, tests, style, boundaries, and workflow. | It makes agent onboarding reviewable and portable across tools instead of trapped in chat history. | [AGENTS.md](https://agents.md/), [OpenAI Codex AGENTS.md](https://developers.openai.com/codex/guides/agents-md), [GitHub support](https://github.blog/changelog/2025-08-28-copilot-coding-agent-now-supports-agents-md-custom-instructions/) |
| `CLAUDE.md` | Claude Code's persistent project, user, local, and organization memory file. | It proves what the agent is expected to know every session, but it is context, not an enforcement layer. | [Claude Code memory](https://docs.anthropic.com/en/docs/claude-code/memory) |
| `SKILL.md` | A skill package entrypoint: frontmatter plus instructions, scripts, references, and templates. | It turns repeated work into reusable capabilities and creates a review surface for skill quality, permissions, and provenance. | [Anthropic Agent Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), [Agent Skills standard](https://agentskills.io/home) |
| `SOUL.md` | An OpenClaw persona and behavioral identity file. | It separates who the agent is from what tools it can use, which matters for trust, tone, memory, and delegated representation. | [OpenClaw SOUL.md template](https://docs.openclaw.ai/reference/templates/SOUL), [SOUL.md guide](https://docs.openclaw.ai/concepts/soul) |
| ClawHub / skill registries | Public registries for installable agent skills and plugins. | Registries unlock distribution, versioning, and discovery, but also create supply-chain and malicious-skill risk. | [ClawHub docs](https://docs.openclaw.ai/clawhub), [OpenClaw ClawHub repo](https://github.com/openclaw/clawhub) |
| Context engineering | Managing what the agent sees across memory, tools, compaction, sub-agents, and retrieval. | It is the difference between "dump everything into the prompt" and a reliable operating context. | [Anthropic context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), [LangChain context engineering](https://docs.langchain.com/oss/python/langchain/context-engineering) |
| Harness engineering | The scaffolding, sensors, tests, review flows, and repo knowledge that surround agents. | It lets teams increase autonomy without giving up legibility, taste, safety, and reviewability. | [OpenAI harness engineering](https://openai.com/index/harness-engineering/), [Martin Fowler](https://martinfowler.com/articles/harness-engineering.html) |
| Lifecycle hooks | Event-bound scripts or handlers that run at points like `UserPromptSubmit`, `PreToolUse`, `PostToolUse`, `Stop`, `SubagentStart`, `SubagentStop`, and compaction. | Hooks are the enforcement layer: they can block risky actions, run tests, format code, log/audit, inject context, and force continuation when "done" is not actually done. | [Codex hooks](https://developers.openai.com/codex/hooks), [Claude Code hooks](https://code.claude.com/docs/en/hooks), [VS Code hooks](https://code.visualstudio.com/docs/agent-customization/hooks), [OpenCode plugins](https://opencode.ai/docs/plugins/) |
| Loop engineering | Designing the recursive work loop: plan, act, observe, verify, revise, stop. | It makes "done" an engineered condition instead of a model vibe, and it exposes budget, latency, and verifier bottlenecks. | [Addy Osmani](https://addyosmani.com/blog/loop-engineering/), [LangChain](https://www.langchain.com/blog/the-art-of-loop-engineering) |

For the deeper file-level catalog, see
[`docs/agent-markdown-artifact-catalog.md`](agent-markdown-artifact-catalog.md)
and
[`data/agent-markdown-artifact-catalog.json`](../data/agent-markdown-artifact-catalog.json).

## The 2027 Moment

The 2027 moment is the convergence of five trends:

1. Agents get longer-horizon. METR's time-horizon frame tracks autonomous task
   duration rather than chat quality, with the reported trend doubling roughly
   every seven months.
2. Coding agents become delegated labor. Devin, Copilot coding agent, Codex-like
   tools, and cloud workspaces make async software work a public product shape.
3. Tool, context, and instruction standards reduce integration friction. MCP,
   `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, `SOUL.md`, hosted tools, and context
   engineering make agent work more portable and inspectable.
4. Compute and capital keep scaling. Epoch argues very large training runs are
   technically feasible by 2030, while Stanford and IEA show investment and data
   center demand becoming strategic constraints.
5. Failure receipts force governance. Auto-GPT loops, Devin skepticism, and the
   Replit database incident show that viral success and viral failure arrive
   together.

That is why AI 2027 centers its 2027 branch on AI R&D automation: once agents can
do enough coding, experimentation, debugging, and tool use with improving
reliability, they become part of the engine that improves the next generation of
agents. The correct product response is not to fake autonomy. It is to expose
state, budgets, traces, permissions, live interrupts, and rollback semantics.

## The 2028 Moment

The 2028 moment is the institutionalization step after the 2027 automation shock.
If 2027 is "agents can do meaningful work," 2028 is "organizations need an
operating system for agent labor." The pressure points are:

| Pressure | What 2028-grade systems need |
|---|---|
| Goal churn | Durable goal graphs, retarget logs, and explicit completion criteria |
| Parallel work | Worker lanes, artifact ownership, dependency tracking, and fan-out budgets |
| Tool authority | Capability scopes, approvals, sandboxing, replay, and write restrictions |
| Context limits | Retrieval, compaction, memory, notes, and just-in-time context loading |
| Agent artifacts | `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, `SOUL.md`, registries, and provenance |
| Cost and latency | Expected cost, expected runtime, model routing, and budget enforcement |
| Failure recovery | Rollbacks, stale-turn guards, eval gates, and incident-quality audit logs |
| Governance | Policy, procurement, legal review, standards, and human accountability |

AI 2027's own summary moves from 2027 automation into 2028 branch outcomes. This
repo treats that as a scenario lens, not a prophecy. The practical takeaway is
concrete: if a product wants to claim agent-era maturity, it must prove the
control plane, not merely the model demo.

## Room OS Mapping

Room OS is a local proof of this progression:

| Version | Historical analogue | What it proves | What the timeline says to fix |
|---|---|---|---|
| V0 | Chat transcript era | Agents can talk, but the transcript is the state. | Add durable state and hard receipts. |
| V1 | Early room-state agents | The room has shared state and turn ownership. | Make steering and retargeting robust. |
| V2 | Workflow-agent era | Interrupts become structured intents; reducers own state. | Stop hardcoding demos; expose state and tests. |
| V3 | Agent OS direction | Goal graph, worker lanes, cost/latency, state JSON, traces, and version comparison. | Move toward bounded tool authority, sub-agent work, and governance. |

The maturity rubric in this repo is the generalized version of those Room OS
lessons. Each level asks for public receipts: JSON, traces, tests, diagrams,
costs, latency, permissions, and live behavior.

## Machine-Readable Source Ledger

The full source ledger lives in
[`data/agent-era-history-timeline.json`](../data/agent-era-history-timeline.json).
Use that file if you want to render a different timeline, build a site, or run
source freshness checks.

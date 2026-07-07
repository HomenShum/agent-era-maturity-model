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

## Repository Map

Read this repo in layers:

| Section | What it answers |
|---|---|
| [History Timeline](#history-timeline) | How the agent era emerged, including the viral failures that forced better control planes. |
| [Agent Markdown Artifact Catalog](#agent-markdown-artifact-catalog) | Which repo files, rules, skills, memories, hooks, and docs agents now read. |
| [The 2027 Moment](#the-2027-moment) / [The 2028 Moment](#the-2028-moment) | Why the next jump is from agent demos to agent labor infrastructure. |
| [Control Plane Stack](#control-plane-stack) | The operating surface around humans, models, tools, state, and policy. |
| [First-Class Agent Primitives](#first-class-agent-primitives) | The concrete concepts a mature codebase should expose as state, policy, or receipts. |
| [The 12 Dimensions](#the-12-dimensions) | The scoring rubric for judging a real codebase. |

## History Timeline

The rubric is grounded in a dated source timeline. This is the public history
behind the model: the moments when new fragments of agency became visible, and
the failure waves that forced better control planes.

<p align="center">
  <img src="assets/agent-era-history.svg" alt="Agent era history timeline through the projected 2027 and 2028 moments" width="960">
</p>

Last reviewed: 2026-07-07.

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

### Agent Artifacts And Disciplines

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

### Agent Markdown Artifact Catalog

The ecosystem has more than one instruction file. The mature pattern is to keep
portable truth in `AGENTS.md`, then use vendor-specific files as adapters or
specialized capability packages.

| Family | Files | Native or compatible readers | Why it matters | Sources |
|---|---|---|---|---|
| Universal repo instructions | `AGENTS.md`, nested `AGENTS.md`, `agents.md` | Codex, Copilot coding agent, Cursor, Windsurf/Devin, Zed, Junie, Qodo, Factory, OpenHands, Roo, Amp | Shared setup/test/style/safety instructions become reviewable repo state. | [AGENTS.md](https://agents.md/), [OpenAI](https://developers.openai.com/codex/guides/agents-md), [GitHub](https://github.blog/changelog/2025-08-28-copilot-coding-agent-now-supports-agents-md-custom-instructions/), [Zed](https://zed.dev/docs/ai/instructions.html) |
| Legacy singular instructions | `AGENT.md` | Amp legacy, Zed, Roo | Shows the migration from singular `AGENT.md` toward plural `AGENTS.md`. | [Amp](https://ampcode.com/news/AGENT.md), [AGENT.md RFC](https://github.com/agentmd/agent.md), [Roo](https://docs.roocode.com/features/custom-instructions) |
| Vendor memory files | `CLAUDE.md`, `GEMINI.md` | Claude Code, Gemini CLI, OpenHands, Zed | Model-specific persistent project memory. | [Claude](https://docs.anthropic.com/en/docs/claude-code/memory), [Gemini](https://geminicli.com/docs/cli/gemini-md/), [OpenHands](https://docs.openhands.dev/overview/skills), [Zed](https://zed.dev/docs/ai/instructions.html) |
| Claude commands and subagents | `.claude/commands/*.md`, `.claude/agents/*.md` | Claude Code, Claude Code SDK | Repeated procedures and worker roles become versioned operational files. | [skills/commands](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/agent-sdk/subagents), [slash commands](https://code.claude.com/docs/en/agent-sdk/slash-commands) |
| Copilot / VS Code instructions | `.github/copilot-instructions.md`, `.github/instructions/*.instructions.md`, `.github/prompts/*.prompt.md` | GitHub Copilot, VS Code, Visual Studio, Zed | Separates repo-wide policy from glob-scoped instructions and invokable prompts. | [GitHub](https://docs.github.com/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot), [VS Code instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions), [prompt files](https://code.visualstudio.com/docs/agent-customization/prompt-files) |
| Cursor rules | `.cursor/rules/*.mdc`, `.cursorrules` | Cursor, Zed, Amp import paths | Early scoped project-rule system for AI IDEs. | [Cursor](https://cursor.com/docs/rules), [Zed](https://zed.dev/docs/ai/instructions.html), [Amp](https://ampcode.com/news/AGENT.md) |
| Windsurf / Devin rules | `.devin/rules/*.md`, `.windsurf/rules/*.md`, `.windsurfrules`, `global_rules.md`, `/etc/devin/rules/*.md` | Windsurf, Devin Desktop, Cascade | Rules become global, workspace, enterprise, and directory-scoped policy. | [rules](https://docs.windsurf.com/windsurf/cascade/memories), [AGENTS.md](https://docs.windsurf.com/windsurf/cascade/agents-md), [workflows](https://docs.devin.ai/desktop/cascade/workflows) |
| Cline / Roo / Kilo rule families | `.clinerules/`, `.clinerules`, `.roo/rules/*.md`, `.roo/rules-{modeSlug}/*.md`, `.roorules`, `.kilocode/rules/` | Cline, Roo Code, Kilo Code | Local agent tools expose team rules, mode rules, and legacy rule compatibility. | [Cline](https://docs.cline.bot/customization/cline-rules), [Roo](https://docs.roocode.com/features/custom-instructions), [Kilo](https://kilo.ai/docs/customize/custom-rules) |
| Continue / Amazon Q / Tabnine rules | `.continue/rules/*.md`, `.continue/prompts/*.md`, `.amazonq/rules/*.md`, `.tabnine/guidelines/*.md` | Continue, Amazon Q Developer, Tabnine Agents | Open-source, cloud-provider, and enterprise agents all converge on Markdown policy files. | [Continue](https://docs.continue.dev/customize/rules), [Amazon Q](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/context-project-rules.html), [Tabnine](https://docs.tabnine.com/main/getting-started/tabnine-agent/guidelines) |
| Kiro / Junie spec artifacts | `.kiro/steering/*.md`, `requirements.md`, `design.md`, `tasks.md`, `bugfix.md`, `.junie/AGENTS.md`, `.junie/guidelines.md` | Kiro IDE/CLI, Junie | Prompts become durable product, design, task, and steering artifacts. | [Kiro steering](https://kiro.dev/docs/cli/steering/), [Kiro specs](https://kiro.dev/docs/specs/), [Junie](https://junie.jetbrains.com/docs/guidelines-and-memory.html) |
| OpenHands / Aider repo context | `.openhands/microagents/*.md`, `.openhands/microagents/repo.md`, `CONVENTIONS.md` | OpenHands, aider | Repository context, microagents, and conventions become explicit files. | [OpenHands](https://docs.openhands.dev/sdk/guides/agent-file-based), [OpenHands skills](https://docs.openhands.dev/overview/skills), [aider](https://aider.chat/docs/usage/conventions.html) |
| Skills and identity | `SKILL.md`, `SOUL.md`, ClawHub packages | Claude Code, Codex, VS Code Copilot, OpenClaw, compatible agents | Capabilities and persona separate from project instructions. | [Anthropic Skills](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), [OpenAI Skills](https://developers.openai.com/codex/skills), [VS Code Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills), [OpenClaw](https://docs.openclaw.ai/reference/templates/SOUL) |
| Agent-readable documentation | `/llms.txt`, `/llms-full.txt`, Markdown docs exports, `install.md` | Web agents, coding agents, RAG/MCP doc tools | Public docs and setup instructions become agent-facing interfaces. | [llms.txt](https://llmstxt.org/), [Answer.AI](https://www.answer.ai/posts/2024-09-03-llmstxt.html), [Mintlify llms.txt](https://www.mintlify.com/docs/ai/llmstxt), [install.md](https://github.com/mintlify/install-md) |
| Lifecycle hooks and policy-as-code | `.codex/hooks.json`, `.codex/config.toml`, `.github/hooks/*.json`, `.claude/settings.json`, `.opencode/plugins/*.ts` | Codex, Claude Code, VS Code Copilot, OpenCode | Deterministic scripts and handlers run around prompts, tools, subagents, stopping, and compaction. | [Codex hooks](https://developers.openai.com/codex/hooks), [Claude hooks](https://code.claude.com/docs/en/hooks), [VS Code hooks](https://code.visualstudio.com/docs/agent-customization/hooks), [OpenCode plugins](https://opencode.ai/docs/plugins/) |

Full machine-readable catalog:
[`data/agent-markdown-artifact-catalog.json`](data/agent-markdown-artifact-catalog.json).
Standalone digest:
[`docs/agent-markdown-artifact-catalog.md`](docs/agent-markdown-artifact-catalog.md).

### The 2027 Moment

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

### The 2028 Moment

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

### Room OS Mapping

Room OS is a local proof of this progression:

| Version | Historical analogue | What it proves | What the timeline says to fix |
|---|---|---|---|
| V0 | Chat transcript era | Agents can talk, but the transcript is the state. | Add durable state and hard receipts. |
| V1 | Early room-state agents | The room has shared state and turn ownership. | Make steering and retargeting robust. |
| V2 | Workflow-agent era | Interrupts become structured intents; reducers own state. | Stop hardcoding demos; expose state and tests. |
| V3 | Agent OS direction | Goal graph, worker lanes, cost/latency, state JSON, traces, and version comparison. | Move toward bounded tool authority, sub-agent work, and governance. |

The same content is mirrored in
[`docs/agent-era-history-timeline.md`](docs/agent-era-history-timeline.md). The
machine-readable source ledger lives in
[`data/agent-era-history-timeline.json`](data/agent-era-history-timeline.json).

## Control Plane Stack

An agent-era app needs more than a chat surface. The mature shape looks like a
control plane around models, humans, tools, and state.

<p align="center">
  <img src="assets/control-plane-stack.svg" alt="Agent-era control plane stack showing human intent, intent router, reducer, durable state, worker harness, policy, observability, and external world" width="960">
</p>

## First-Class Agent Primitives

These are the control-plane concepts that should become explicit in a mature
agent codebase. They are not model features. They are the state, policy,
execution, and evidence surfaces around the model.

<p align="center">
  <img src="assets/agent-control-plane-primitives.svg" alt="Agent control plane primitive map showing goals, delegation, tools, connectors, state, context, harnesses, hooks, evals, traces, artifacts, sandboxing, and governance" width="960">
</p>

| Primitive | What it controls | Receipts that prove it exists |
|---|---|---|
| Goal and task graph | Durable user intent, subgoals, dependencies, cancellation, retargeting, and done criteria. | Goal graph JSON, task queue, dependency edges, completion criteria, retarget log |
| Tool authority and capability model | Which tools exist, what each can touch, and when human or policy approval is required. | Tool schemas, capability scopes, allow/ask/deny rules, approvals, tool replay logs |
| MCP and connector layer | Standardized access to external data and tools through resources, prompts, tools, transports, and trust boundaries. | MCP server list, resource inventory, connector auth policy, transport logs |
| State, memory, and compaction | Durable product state, session history, working context, semantic memory, episodic memory, and summaries. | State reducer, session store, memory records, summary snapshots, compaction policy |
| Context assembly and retrieval | The right facts, tools, constraints, recency, and known unknowns for each step. | Context bundle, retrieval traces, freshness metadata, prompt contract, source ledger |
| Harness, schemas, guardrails, and retries | Typed inputs, structured outputs, validators, guardrails, fallbacks, and failure handling around model calls. | Structured output schema, validator logs, guardrail decisions, retry policy, golden traces |
| Lifecycle hooks and policy-as-code | Deterministic handlers at prompt, tool, stop, subagent, and compaction lifecycle events. | Hook config, hook execution log, blocked action, post-edit validator, stop gate |
| Evals, verifiers, and done gates | External proof that work progressed or completed. | Eval suite, tests, state assertions, visual checks, done gate log |
| Observability, traces, and receipts | Reconstructable execution history across intent, model calls, tool calls, state diffs, errors, cost, and latency. | Trace timeline, state snapshots, tool-call log, error/retry log, raw JSON receipts |
| Cost, latency, and budget policy | Expected and observed spend, token use, timeout, model routing, fan-out, and worker budgets. | Budget policy, token logs, model routing table, latency SLO, worker budget ledger |
| Artifact ledger and provenance | Outputs with owner, inputs, generating activity, version, review state, trace links, and downstream use. | Artifact manifest, provenance record, review status, source links, version history |
| Sandbox, workspace, and rollback | Runtime isolation, writable roots, network policy, secrets boundaries, checkpoints, and recovery. | Sandbox mode, writable roots, network policy, worktree/branch strategy, rollback checkpoint |
| Parallel delegation and worker lanes | Role-specific workers, handoffs, dependencies, artifact ownership, fan-in, and budget limits. | Worker queue, handoff records, lane ownership, dependency graph, fan-in summary |
| Governance, identity, and accountability | Who or what acted, under whose authority, according to which policy, with what audit retention. | Agent identity, policy bundle, approval actor, audit retention, organization standard |

Full primitive ledger:
[`data/agent-control-plane-primitives.json`](data/agent-control-plane-primitives.json).
Standalone digest:
[`docs/agent-control-plane-primitives.md`](docs/agent-control-plane-primitives.md).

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
| [`data/agent-markdown-artifact-catalog.json`](data/agent-markdown-artifact-catalog.json) | Catalog of agent-facing Markdown, rules, skills, memory, and spec artifacts |
| [`data/agent-control-plane-primitives.json`](data/agent-control-plane-primitives.json) | First-class agent control-plane primitives, receipts, failure modes, and sources |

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
| [`diagrams/agent-control-plane-primitives.d2`](diagrams/agent-control-plane-primitives.d2) | D2 via Kroki | [`assets/agent-control-plane-primitives.svg`](assets/agent-control-plane-primitives.svg) |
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

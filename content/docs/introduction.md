---
title: Teamtrail docs: verified work from AI coding agents
description: How Teamtrail works: your agents map and do big work, you make the calls that matter, and nothing counts as done until it's verified. Start here.
---

# Introduction

Teamtrail is a coordination and verification tool for AI coding agents. It breaks big work into a map of tickets with dependencies between them. Agents claim tickets over MCP, several in parallel, and ask you when a decision is yours to make.

Before implementation starts, the agent writes acceptance criteria for each implementation ticket and you confirm them. When an agent says a ticket is finished, Teamtrail itself runs the check commands you approved and records the results with the git evidence. Depending on the ticket's level, another agent reviews the work or you approve it. Each finished ticket gets a signed proof of what was checked. The proof is a record of those checks, not a guarantee that the code has no bugs.

Teamtrail runs on your machine, alongside Claude Code, Codex or any MCP agent. On your machine it doesn't start agents or call a model: your agents do the work, with their own AI providers. [Teamtrail Cloud](/docs/cloud/), in early access, is the hosted version, and it does run agents for you.

## How it works

Prefer a picture? See [how Teamtrail works on one page](https://claude.ai/artifact/4qqWGFL9Ecf2w2EcmJyzkX): a simple view, and a detailed one where every part says what it is on hover.

1. You describe a trail, usually from your agent's chat with `/scout new "<idea>"`.
2. The agent frames it with you, studies the repo, and charts a **trail map**: tickets of different types (research, junction, prototype, task, execute, review), each listing the tickets it waits for.
3. Agents claim tickets over [MCP](/docs/mcp-tools/), ask you questions, record decisions with evidence, and prove their work against the checks and criteria you agreed on.
4. You follow the work and answer agents in the **Lookout**, a web app that `teamtrail` serves on your machine, or from the chat with [`/scout`](/docs/scout-commands/). The Lookout opens in [Hands-off](/docs/hands-off/), which lists only what needs you while agents keep working; Hands-on shows the full map. Check commands, the risk policy and the other settings that control how work is checked take effect only once you approve them on your machine: see [Approvals and security](/docs/security/).

## What matters for developers

- **Local-first.** Trails are plain files in your repo's [`.teamtrail/` folder](/docs/teamtrail-folder/), or issues in your [GitHub or Linear tracker](/docs/trackers/). Running Teamtrail locally needs no Teamtrail server. The one exception is optional [Slack](/docs/slack/): questions, answers and digests pass through Teamtrail's Scout service, while your trails, decisions and approvals stay on your machine or in your tracker.
- **Agent-agnostic.** Everything goes through MCP tools. Claude Code and Codex are the primary agents, and any MCP client works.
- **No model calls.** The local engine never calls a model. Agents write briefs, knowledge and criteria; Teamtrail gives them structure and enforces the gates in code.
- **Deterministic.** Lifecycle, gates, ranking and selection are code, not prompts. The same inputs give the same result, and every automated choice comes with a reason.
- **You decide.** Teamtrail never answers a question or approves anything on your behalf. Agents may make small calls themselves when your [risk policy](/docs/policy-json/) allows it, and every one is recorded for you to review.
- **Paced to your review.** Agents write code faster than anyone reviews it. The [review limit](/docs/review-capacity/), if you set one, stops new implementation work while finished work waits for you, and the scope check shows the reviewer what changed beyond what the agent said it would change.
- **Not an executor, locally.** Teamtrail on your machine doesn't start or schedule agents, and never merges, pushes or deletes branches. It can prepare [git worktrees](/docs/parallel-work/) for agents that ask. [Teamtrail Cloud](/docs/cloud/) runs agents in sandboxes and can merge verified pull requests.

## Where to go next

| If you want to              | Read                                                                                                                                                                 |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install and run it          | [Install](/docs/install/), [Connect your agent](/docs/connect-your-agent/), [Your first trail](/docs/first-trail/)                                                   |
| Understand the model        | [Trails and tickets](/docs/trails-and-tickets/), [The .teamtrail folder](/docs/teamtrail-folder/)                                                                    |
| Shape how agents work       | [Guides](/docs/guides/), [Model matching](/docs/model-matching/), [Parallel work](/docs/parallel-work/), [Review capacity](/docs/review-capacity/)                   |
| Run agents in the cloud     | [Teamtrail Cloud](/docs/cloud/), the hosted version, in early access                                                                                                 |
| Supervise several repos     | [All projects](/docs/all-projects/)                                                                                                                                  |
| Know what's protected       | [Sign in to the Lookout](/docs/sign-in/), [Approvals and security](/docs/security/)                                                                                  |
| Configure it without the UI | [verification.json](/docs/verification-json/), [policy.json](/docs/policy-json/), [attention.json](/docs/attention-json/), [workspaces.json](/docs/workspaces-json/) |
| Look something up           | [CLI commands](/docs/cli/), [MCP tools](/docs/mcp-tools/), [File formats](/docs/file-formats/), [Environment variables](/docs/environment-variables/)                |

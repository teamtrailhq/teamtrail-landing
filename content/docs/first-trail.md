# Your first trail

Go from an idea to a charted trail, an approved plan and the first verified ticket.

## 1. Start the Lookout

```bash
cd your-repo
teamtrail
```

Your browser opens on the Lookout's sign-in page: click **Sign in this browser**. If it opens signed out instead, use the one-time **Sign in** link printed in the terminal. See [Sign in to the Lookout](/docs/sign-in/).

First you pick where trails live: files in the repo, [GitHub Issues or Linear](/docs/trackers/). Then setup has three steps. Every step can be skipped, **Finish later** (top right) closes setup for this repo, and **Settings → Project → Setup** opens it again. A step turns green with a ✓ once it is set up in the repo; click any step's name to see and change it. Each repo gets its own setup:

| Step               | What it asks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · What must pass | What must pass before work counts as done. Teamtrail reads the repo and suggests checks, the usual ones ticked, the rest under **Also in your repo**, and **Add your own**. **Use these N checks** saves and approves exactly the ticked ones. When a package needs its dependencies installed for them, it then offers the install step (such as `npm ci`): checks on main run in a fresh copy of the repo where nothing is installed yet. **Add and continue** or **Skip**. See [Verification](/docs/verification/). |
| 2 · Your agent     | **Connect** sets up Claude Code (or Codex) for this repo in one click. **Options** holds Claude Code's sandbox and the command to run it yourself. The step ticks once it is set up for the repo, and stays ticked, with **Connect again** beside it. See [Connect your agent](/docs/connect-your-agent/).                                                                                                                                                                                                             |
| 3 · First trail    | **What should this trail deliver?**: a name, the goal, and the sources it starts from (files and links). **Create trail**, then **Start the trail** or copy the command that opens your agent on it. See [step 2](#2-describe-the-trail) below.                                                                                                                                                                                                                                                                        |

Where agents work (a [worktree per ticket](/docs/parallel-work/) or this checkout) and [Slack](/docs/slack/) are in **Settings → Basics**, whenever you want them.

If the repo already has trails or checks committed, **Settings → Project → Approvals** asks you to adopt them on this machine first: see [Approvals and security](/docs/security/#the-first-run).

## 2. Describe the trail

**New trail** (in the trail menu under the title, and setup's third step) is the form **What should this trail deliver?**, an editor sized for documents, full screen on a phone:

| Field        | What goes in it                                                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name         | The trail's name.                                                                                                                                                                                     |
| Goal         | What is true when the trail is done, in markdown: the trail's destination. Its first sentence is the one-line summary in the header; Plan → Destination shows it whole. Up to 10,000 characters.      |
| Sources      | What you already have: drop PDFs, Word files, slides, spreadsheets, call transcripts and text files, or paste Linear, GitHub, Notion or Google Docs links. See [Trail sources](/docs/trail-sources/). |
| More details | **Notes** (optional: a spec, a design doc, in markdown, up to 50,000 characters) and **Assumptions** (one per line, each a sentence the plan relies on; up to 100, of up to 500 characters each).     |

**Write** and **Preview** switch the goal and the notes between the text and how it renders. **Load from file** (or drop a file on the field) puts a `.md`, `.markdown` or `.txt` file in the field, to edit before you create; when the field already has text, choose **Replace** or **Append**. That file is read in your browser and goes nowhere until you create the trail. A file or an append that would pass the field's limit is refused, with the reason. On GitHub Issues, a trail whose issue body would pass GitHub's 65,536 characters is refused before anything is sent.

Text you've typed is never lost to a stray click or **Esc**: only **Close** leaves a dialog with something in it.

**Create trail** puts the trail on the map and sends its sources. Then **Start the trail** runs Claude Code on the trail in the background and takes you to the map, where a banner shows the model, whether it runs on your Claude plan or an API key, what the agent last said, and **Stop**. The model beside it picks Opus, Sonnet or Haiku for the run (Claude Code's default otherwise), remembered in this browser. Every ticket that is ready and nobody's gets its own agent, as tickets get ready, so a trail in discovery runs one and an approved plan runs its ready tickets side by side. This machine runs at most one agent per 1.5 GB of memory at once (`TEAMTRAIL_MAX_AGENTS` sets it). Without a worktree per ticket (Settings → Where agents work), build tickets run one at a time, so no two agents change the same checkout. The banner says how many are at work, and **Stop all** ends them together. It waits until the first two steps are green (checks approved, Claude Code connected) and links to whichever is missing; **Go to the trail** works either way. Claude Code runs in its auto permission mode, under your project's own settings and sandbox, and anything that would wait for a permission prompt is refused instead. It stops when you stop `teamtrail`. Or paste the command shown in any terminal in the repo:

```bash
claude '/scout resume <trail-id>'
```

Until an agent is on the trail, the map's banner says **Waiting for an agent**, with the same command and **Start the trail**. Going back in setup keeps the trail you made, so it is never made twice.

In Codex, type `/prompts:scout resume <trail-id>`. The agent reads the goal and every source, then asks you what it can't tell from them. Answer in the chat or in the Lookout's **Needs you** list. A chat answer guides the agent, but a call that is yours to make needs your answer in the Lookout or Slack, and a high-risk call needs it in the Lookout.

### Or start in the chat

In Claude Code (Codex: `/prompts:scout new …`):

```text
/scout new "Let field researchers edit notes offline for a week"
```

The agent first checks the work is trail-sized: a bug fix or a single endpoint doesn't need a trail. Then it asks 3–4 framing questions (who it's for, what done looks like, what's out of scope, what's already decided) and creates the trail. Add sources later in **Plan → Sources**.

## 3. Review the discovery brief

`start_trail` charts the map and adds a **discovery ticket**. Until you accept the brief, agents can only claim `research`, `junction` and `review` tickets. The agent studies the repo and calls `submit_brief` with:

- what the trail changes, and the product context;
- the existing files and modules involved, with real paths;
- conventions, data model and API impact, risks;
- the assumptions it relies on, and open questions.

When the brief is in, **Needs you** on the [Hands-off](/docs/hands-off/) home shows **Approve the plan**: open it to read the brief and every charted ticket's acceptance criteria on one page, then approve them all in one step. Agents start once you do. If the trail still has open decisions, answer them first: an answer may change the plan, and the banner on the map says so too. To look at the brief on its own, **Review it first** (or, in Hands-on, the banner on the map) opens it, to **Accept** it or **Request changes** with a note. On accept, the brief's assumptions are added to the trail. See [Discovery and knowledge](/docs/discovery-and-knowledge/).

Criteria an agent charted with a ticket are yours to confirm before any agent starts that ticket: Approve the plan does that for the whole trail. See [Done means verified](/docs/verification/#done-means-verified).

## 4. Let agents work

```text
/scout resume
```

Each agent claims the next ready ticket, works to its [acceptance criteria](/docs/verification/), asks you only the calls your [risk policy](/docs/policy-json/) says are yours, and closes the ticket with a resolution, a decision record and evidence. Run more agents in parallel; see [Parallel work](/docs/parallel-work/).

## 5. Follow the work

- **Hands-off** (the default) opens on what needs you, most urgent first: answer or approve it right in the list. **Since you were away** tells you what agents decided and finished meanwhile. See [Hands-off and Hands-on](/docs/hands-off/).
- **Hands-on** is the map: **N need you** in the header opens the most urgent thing in a bubble beside its ticket, and **More** in the trail bar lists everything that needs you, ranked. See [The Lookout](/docs/the-lookout/) and [Waiting on you](/docs/waiting-on-you/).
- `/scout status` and `/scout inbox` do the same from the chat. See [/scout commands](/docs/scout-commands/).
- When the facts change, agents propose a reroute for you to approve. See [Assumptions and reroutes](/docs/adaptive-trails/).

## Skip discovery

For small, well-understood trails, ask the agent to skip it. The agent passes `discovery: false` to `start_trail`, and you get a request to **Approve** or **Decline**. Approve it in the Lookout (in Slack you can only decline it). Saying yes in the chat doesn't approve it. Once you approve, implementation tickets are claimable right away.

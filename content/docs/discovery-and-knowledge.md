# Discovery and knowledge

Agents learn your project before they build: a discovery brief you approve, and project knowledge that every later agent receives.

## The discovery brief

Every new trail starts with a **discovery ticket** (`research`, "Discovery brief: map the existing system"). Until you accept the brief, agents can only claim `research`, `junction` and `review` tickets; claiming anything else returns the reason, for example that the brief is still waiting for your review.

The agent investigates and calls `submit_brief` with:

| Section            | Required |                                                                               |
| ------------------ | -------- | ----------------------------------------------------------------------------- |
| `summary`          | Yes      | What the trail changes, in three to five lines.                               |
| `productContext`   |          | Who it's for and the product rules that apply.                                |
| `existing`         | Yes      | Files, services and modules involved, each with its path.                     |
| `conventions`      |          | Conventions and abstractions to follow.                                       |
| `dataModel`, `api` |          | Data model and API impact.                                                    |
| `risks`            |          | Risks and possible regressions, one list item each (numbered `RK-1`, `RK-2`). |
| `assumptions`      |          | What the plan relies on (numbered `A-1`, `A-2`, …).                           |
| `openQuestions`    |          | What the repo and docs can't say (numbered `Q-1`, `Q-2`).                     |

Every open question is taken up by a ticket, so none stays open for ever. A ticket already on the trail, such as a junction charted with the trail, is named in `submit_brief`'s `takenUpBy` (`{ question: 'Q-2', ticket: '#13' }`); a new one takes it with `add_ticket`'s `settles`. The brief then shows each question as open, answered once its ticket closes, ruled out, or not taken up yet. A question id the brief hasn't got is refused.

Every risk should be checked by something. When an agent writes acceptance criteria (`set_criteria`, or `add_ticket`'s `criteria`), it names the risks each criterion checks with `covers` (`covers: ['RK-1']`); both calls say which risks nothing covers yet. A risk counts as covered by a criterion its ticket still has, or by an approved [diff rule](/docs/verification/#diff-rules) whose reason is the risk's text. The links are display only and never change the criteria themselves, so criteria you already confirmed stay confirmed.

An agent that closes the discovery ticket before it submitted the brief is told to call `submit_brief` (no claim needed), so the trail doesn't stall. Agents waiting for implementation work [wait for it](/docs/mcp-tools/#waiting-for-work) and start as soon as you accept.

The brief's status moves `draft` → `submitted` → `accepted`, or `changes-requested` with your note, which the agent reads with `get_brief`. On accept, the brief's assumptions become the trail's [assumptions](/docs/adaptive-trails/). To skip discovery, an agent passes `discovery: false` with a reason to `start_trail`. That's a request to you, not a switch: the trail still starts with discovery, and the request waits in the Lookout for you to **Approve** or **Decline** (in Slack you can decline it; approving is done in the Lookout). Once you approve, implementation tickets can be claimed without a brief. A trail with no brief that you never approved this way (an older trail, or one whose brief file went missing) waits in **Settings → Project → Approvals** as "runs without discovery", on its own.

In the Lookout: the banner on the map, then **Accept** or **Request changes**. While decisions are still open, the banner says to answer them first, then approve the plan, and the brief's item in Needs you ranks lower until they're settled. The brief reads at a glance: the summary, the open questions with where each stands, the assumptions, and the other sections folded under their first sentence, with **Read more**. Sections can be saved as knowledge with one click. While decisions are still open, or questions nobody took up, **Accept** first says which, with **Answer first** or **Accept anyway**. The risks are listed with what covers each. One nothing covers offers **Accept the risk…**, with your reason (kept on your machine, with **Undo**), and **Make it a rule…**, which opens Diff rules with the paths the risk names and the risk as the reason. **Approve the plan** says which risks nothing covers yet, with **Approve anyway**: a warning, never a block.

Accepting records the brief exactly as you read it, on your machine. A brief marked accepted in the file by an agent, or in a teammate's push, opens no gate here until you approve it in **Settings → Project → Approvals**. The same goes for confirmed criteria and knowledge.

## Project knowledge

Knowledge entries are short, reviewed facts about the codebase and product, stored in `knowledge/K-<n>.md` and committed so teammates share them.

| Status       | Meaning                             | Reaches agents?              |
| ------------ | ----------------------------------- | ---------------------------- |
| `suggested`  | Proposed by an agent, not reviewed. | No                           |
| `confirmed`  | You confirmed it. Binding.          | Yes                          |
| `assumption` | Accepted, but unverified.           | Yes, marked as an assumption |
| `outdated`   | Retired.                            | No                           |

Kinds: `architecture`, `convention`, `gotcha`, `dead-end`, `glossary`, `fact` (engineering) and `business-rule`, `product-decision`, `persona`, `ux-principle`, `pricing` (product).

### How agents get it

When an agent claims a ticket, Teamtrail picks the relevant live entries (by path globs in `scope`, by words in the ticket, by trail), each with the reason it was picked, within a fixed size budget. Discovery tickets get product knowledge first. Business rules are also suggested as [acceptance criteria](/docs/verification/).

Agents can `search_knowledge`, `propose_knowledge` (always lands as `suggested`) and `flag_knowledge` when an entry looks outdated. Only you confirm, edit or retire entries, in the **Field guide** (Records → Field guide).

### Build and test notes

Agents waste attempts guessing how a repo installs and runs its tests. In the Field guide, **Suggest build and test notes** (on the machine Teamtrail runs on) reads your repo's manifests, lockfiles, scripts and Makefile targets, plus your approved checks, and writes one `suggested` entry per package, such as "How to build and test apps/web":

```markdown
node, npm · package.json in apps/web

- Install: `npm ci` in the top folder (the workspace installs it)
- Test: `npm test` in apps/web
- Run: `npm run dev` in apps/web
- Checks on completion: web-test (`npm test` in apps/web)
- Tests need: a browser (karma), DATABASE_URL
```

Nothing reaches agents until you confirm a note. Once you do, every claim whose `touches` or ticket paths fall in that package carries it under `commands`, with the setup steps and checks Teamtrail runs there and what its tests need. Variables are listed by name only, with whether checks on your machine get them; agents are told to ask you, never to hard-code a value. Until a note is confirmed, the claim says it waits and points the agent at the package's manifest.

Each note is anchored to the package's manifest and lockfile. Suggest again after the repo changes: a suggestion is rewritten to match, and a confirmed note goes back to `suggested` only when its manifests changed (otherwise your edits stay). Teamtrail never writes an `AGENTS.md`.

### Staleness

An entry can name the files it's about (`anchors`). When you confirm it, Teamtrail keeps each file's git blob hash; if a file changes later, the entry reaches agents marked `mayBeOutdated` with the changed paths.

### Import an existing spec

```bash
teamtrail knowledge import docs/product-spec.md
```

Each `##` section becomes a `suggested` entry for you to review. See [CLI commands](/docs/cli/).

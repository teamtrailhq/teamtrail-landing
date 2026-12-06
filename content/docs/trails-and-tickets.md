# Trails and tickets

A trail is a map of decision tickets with blocking edges; agents work the ready ones and you make the calls that need you.

## The trail map

Every trail has a **destination** (what done looks like) and these sections, stored in the trail's `map.md`:

| Section           | What it holds                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| Destination       | What done looks like, in markdown (up to 10,000 characters). Its first sentence is the header's summary.  |
| Notes             | Context worth keeping: a spec or design doc, in markdown (up to 50,000 characters).                       |
| Assumptions       | What the plan relies on and could turn out wrong. See [Assumptions and reroutes](/docs/adaptive-trails/). |
| Decisions so far  | One line per decision, added as tickets close.                                                            |
| Not yet specified | Known unknowns. A line can be promoted to a ticket later.                                                 |
| Out of scope      | What the trail won't do, with the reason.                                                                 |

A trail runs in one of two modes: `plan+execute` (default) or `plan-only`, which disables `execute` tickets.

## Archive and Start over

The trail lead can put a trail away from the trail menu (the trail title in the Lookout's header):

- **Archive** keeps the trail as history. It gives agents no more work, but anything from it that already waits on you stays in [Waiting on you](/docs/waiting-on-you/). Agents can still read it by name.
- **Start over** archives the trail and opens **New trail** with its idea filled in, for when the map went wrong. The old trail's tickets and decisions don't carry over.
- **Restore** makes an archived trail active again.

An archived trail has `archived: true` in its [`map.md`](/docs/file-formats/#trail-trailmapmd), or the `teamtrail:archived` label on GitHub and Linear.

## Ticket types

| Type        | Used for                                                                                          | Needs you?  |
| ----------- | ------------------------------------------------------------------------------------------------- | ----------- |
| `research`  | Things an agent can find out alone.                                                               | No          |
| `junction`  | Decisions only you can make. The agent researches, then asks with its recommendation; you answer. | Yes         |
| `prototype` | Something to try before deciding. You judge the result.                                           | Yes         |
| `task`      | Checks and chores. `hitl: true` when you must do or approve it.                                   | When `hitl` |
| `execute`   | Implementation, once its decisions are made.                                                      | When `hitl` |
| `review`    | An independent review of another ticket's work, created by verification.                          | No          |

`blockedBy` wires tickets together: a ticket is ready only when everything it's blocked by is closed.

A ticket can also ask for a [guide](/docs/guides/) (`guide`), such as `qa` or `security`: the agent that claims it gets that guide's instructions and a checklist to answer. A trail's team lists the guides its tickets use.

## Ticket phases

| Phase       | Meaning                                                                            |
| ----------- | ---------------------------------------------------------------------------------- |
| `backlog`   | Waiting on blockers, or parked on a `plan-only` trail.                             |
| `ready`     | Nothing blocks it; any agent can claim it.                                         |
| `working`   | Claimed by an agent.                                                               |
| `verifying` | Completed and being checked. See [Verification and criteria](/docs/verification/). |
| `rework`    | Checks failed; back to an agent with the output.                                   |
| `blocked`   | Waiting on you (failed too often, can't verify, or needs your approval).           |
| `done`      | Closed with a resolution and a decision record.                                    |
| `cancelled` | Ruled out of scope, or cancelled by an approved reroute.                           |

Every phase change goes through one transition table in code and is appended to the trail's journal.

## Claims are leases

A claim lasts 15 minutes, and every tool call from the claiming agent renews it, including waits on `ask_human`. If the agent goes silent, the lease expires and the ticket goes back to the queue with a **Returned to queue** comment holding the agent's progress notes and decisions. The next agent gets it as a `resume`. Change the length with `--lease-minutes` or `$TEAMTRAIL_LEASE_MINUTES`. In the Lookout, tickets close to expiry show as **Stalled**, and you can release them by hand.

## Decisions

Closing a ticket records a **decision record**: the question, the decision, a summary, the alternatives, the rationale, who decided and, for HITL tickets, the transcript. Agents can also keep other decisions with `record_decision`. Every decision shows in the **Logbook** (Records → Logbook) and in the briefing, marked as made by you or by an agent, and a later decision can supersede an earlier one. A call you made shows your name: from git's `user.name` on your machine, or the person signed in to a hosted Lookout. **By area** groups them by the folder or risk category they're about, the most cited first. Before an agent asks you something you already decided, Teamtrail gives it your earlier decision instead: see [Decision memory](/docs/decision-memory/). For the record format, see [File formats](/docs/file-formats/).

## Where it's stored

As markdown in [`.teamtrail/<trail>/`](/docs/teamtrail-folder/), or as issues in [GitHub or Linear](/docs/trackers/), with the same body format.

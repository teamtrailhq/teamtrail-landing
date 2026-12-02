# Teamtrail brand voice

How Teamtrail writes on the site, in the docs and anywhere else people read about it. Read this before you change copy, whether you're a person or an agent. The product's own vocabulary and rules are in the product repo's `AGENTS.md`; this file doesn't repeat them.

**The short version:** the personality is in the visuals; the copy is engineering. Write like an experienced engineer telling another engineer about a tool they use every day.

## Personality

- **Direct.** Say what it does. One idea per sentence, with sentence lengths that vary the way speech does.
- **Specific.** Name the agent, the command, the file, the check. "Runs `tsc --noEmit` itself" beats "ensures quality".
- **Friendly, and a little playful.** Contractions are fine. A joke is fine when it's short and true.
- **Opinionated where it's earned.** "Done means proven" is a position, so say it plainly and back it up.
- **Honest about size.** Teamtrail is a young tool built by a small team. Never make it sound bigger, older or more widely used than it is.

## Writing principles

1. **Lead with what happens.** Each feature line says what the product does, then why that matters. Show it with a scene or a screenshot rather than describing it.
2. **Say it once.** Each section answers a different question. If two sections sell the same benefit, merge them and keep the stronger demonstration.
3. **Engineering words first.** Use ticket, agent, check, worktree, pull request, MCP and decision. A visitor should never need hiking terms to understand a feature.
4. **Cut before you add.** Clearer usually means shorter. Move depth into the docs and link to it.
5. **Read it aloud.** If a developer wouldn't say it to a colleague, rewrite it.

## Terminology

| Use                                   | Means                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| **Teamtrail**                         | The product. In running text it's "Teamtrail"; in layouts, the wordmark.               |
| **trail**                             | One piece of big work and its map of tickets. A product noun; use it.                  |
| **ticket**                            | One unit of work an agent claims: research, task, junction, review, …                  |
| **the Lookout**                       | The local web app where you see the map and answer agents.                             |
| **Scout**                             | Teamtrail's voice: briefings, `/scout`, the Slack app. Not the thing that checks work. |
| **checks**                            | The commands in `verification.json` that Teamtrail runs itself.                        |
| **proof** / **Verified by Teamtrail** | The signed record of what was checked for a ticket.                                    |
| **MCP**                               | How agents connect. Say "any MCP agent", not "any agent".                              |

Name supported agents exactly: **Claude Code**, **Codex**, "any agent that speaks MCP".

## Outdoor metaphors

The trail look (the map, the dot grid, the walking line, the destination square) is the identity. The words don't have to keep repeating it.

- **Keep** product nouns that are metaphors: trail, the Lookout, Scout, junction (as a ticket type), destination.
- **Use** one metaphor per page at most, only where it's memorable and still clear to someone who has never hiked. A 404 that sends you "back to the trailhead" is fine.
- **Don't** put metaphors in feature headings, technical explanations or calls to action.

| Avoid                                | Prefer                                     |
| ------------------------------------ | ------------------------------------------ |
| Start at the trailhead               | Run in your project folder                 |
| You step in only at the junctions    | They come to you when they need a decision |
| Each on the right stretch            | Agents work side by side                   |
| Bring a guide for the hard stretches | Specialist know-how for every ticket       |
| Ready to hit the trail?              | Try it on your own repo.                   |

## Good and bad copy

**Bad:** "Teamtrail seamlessly orchestrates your AI agents, empowering you to unlock unprecedented productivity."
**Good:** "Each agent claims the next ready ticket, in its own git worktree if you want one."

**Bad:** "It's not just a task tracker, it's a command center for the agentic era."
**Good:** "Teamtrail isn't a coding agent, and on your machine it never starts one."

**Bad:** "Total confidence in every change."
**Good:** "A pass doesn't count if the work edited its own checks or skipped tests."

## Banned

Words: seamless(ly), effortless(ly), supercharge, unlock, revolutionize, empower, unleash, transform your workflow, next-generation, game-changing, cutting-edge, AI-powered productivity, intelligent orchestration, agentic era.

Shapes:

- "It's not just X, it's Y." and other set-up-and-reveal contrasts.
- "Whether you're a solo developer or a growing team…", "In today's fast-paced world…", "Imagine a world where…".
- Three-item lists in every sentence. One is fine; a page of them reads machine-made.
- Rhetorical questions as headings (the FAQ is the exception: those are real questions).
- Dramatic fragments. Like this. For effect.
- An eyebrow label above every heading. Use one only when it carries information, such as a step number.
- Em dashes as the default punctuation. Use a colon, a comma or a new sentence.
- Repeating "control", "confidence", "clarity" and "collaboration" as benefits.

## Showing the product

- Prefer the animated scenes (`partials/scene-*.html`) and real captures (`npm run media`, which uses a real project and real agents) to new cards or icons.
- Scenes are stylised but must only show what the product does: real tool names, real check names, real states.
- Example data (ticket titles, model names, numbers) should be plausible and clearly an example, never presented as a customer's or a benchmark.

## Claims

Every claim must be true of the shipped product today. Check it against the code or the docs before you write it.

- **Never invent** testimonials, customer logos, user counts, star counts, benchmarks, security certifications, verification results or quotes.
- **Say "can" or "if you want"** for anything opt-in (worktrees, proof on pull requests, model matching, review limits).
- **Label the future.** Anything not shipped is marked Early access or Coming, and only on the pages that already do that.
- **Never claim** that Teamtrail runs agents locally, merges code locally, or answers for the human. It doesn't.
- **Compatibility** is exactly what `connect` supports and what MCP allows. Nothing broader.

## Review checklist

Before you merge copy, check every item:

- [ ] Each section answers a question no other section answers.
- [ ] Every claim is true of the shipped product (code or docs checked).
- [ ] No banned word or shape.
- [ ] No metaphor in feature headings, explanations or CTAs.
- [ ] Commands, file names and agent names are exact.
- [ ] Opt-in features say so.
- [ ] Read aloud, it sounds like a person.
- [ ] Nothing got longer that didn't need to.
- [ ] User-visible text is at least 14px, except hints.

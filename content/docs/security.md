---
title: Approvals and security · Teamtrail docs
description: What only you approve in Teamtrail, where those approvals live, how check commands run, which answers count as your decisions, and what Teamtrail protects against and what it doesn't.
---

# Approvals and security

Agents can edit the files in your repo, and teammates push changes to them. So the files that control how work is checked and decided (check commands, the risk policy, verification levels, gates, accepted briefs and confirmed criteria) take effect on your machine only once you approve them there.

## What only you approve

| What                                                                                                                                                                                        | Where you approve it                                       | Until then                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Check commands in `verification.json`                                                                                                                                                       | **Settings → Project → Approvals**, or `teamtrail approve` | No check runs. Completions wait (`waiting-approval`); the work is kept.                                  |
| A risk policy that lowers what needs you                                                                                                                                                    | Approvals                                                  | The stricter levels hold.                                                                                |
| A verification level lowered below the one you approved                                                                                                                                     | Approvals                                                  | The approved level holds.                                                                                |
| A [gate](/docs/verification/#gates-off-observe-enforce) lowered by hand in `verification.json` (to `observe` or `off`); set in **Settings → This trail → Gates**, it's approved as you save | Approvals                                                  | The approved mode holds.                                                                                 |
| Briefs marked accepted, criteria marked confirmed, knowledge marked live                                                                                                                    | Approvals (or accept them in the Lookout as usual)         | They open no gate and don't reach agents as trusted.                                                     |
| A trail that runs without discovery                                                                                                                                                         | Approvals, on its own                                      | Discovery gates it.                                                                                      |
| Guide catalogs in `guides.json`                                                                                                                                                             | Approvals, on its own                                      | The catalogs it adds aren't searched.                                                                    |
| Trail files changed outside Teamtrail                                                                                                                                                       | Approvals: **Accept this change** or **Revert**            | Teamtrail uses the values it signed. See [Changes outside Teamtrail](#changes-outside-teamtrail).        |
| `trackers.json` naming another tracker, repo or team                                                                                                                                        | Approvals: **Use** the new one or **Keep** the current one | Nothing is read from or sent to the new one.                                                             |
| Guides and the check commands they propose                                                                                                                                                  | **Settings → Project → Guides**, or `teamtrail guides add` | Agents can't use the guide; its checks don't run. See [Guides](/docs/guides/#approval-and-pinning).      |
| Settings someone else changed on a GitHub or Linear issue                                                                                                                                   | Waiting on you: **Accept as is** or **Keep stricter**      | Your accepted settings stay in force. See [GitHub Issues and Linear](/docs/trackers/#who-counts-as-you). |

Approvals is at `?settings=approvals`, and anything waiting there also shows in [Waiting on you](/docs/waiting-on-you/) as a `trust` item. Check commands and changed trail files block work, so they rank high.

### Where approvals live

In your [config folder](/docs/personal-settings/), under `projects/<project id>/`, never in the repo. An agent that can only write repo files, or a teammate's push, can't approve anything for you.

- Each item shows exactly what it would approve: the commands, the lowered levels, the changed fields (old → new). Approving records what you saw. If the files change while you read, the page says so and asks you to **Review again**.
- A repo moved to another folder is asked again.
- Approvals are made on the machine Teamtrail runs on. A paired phone sees them but can't approve them.
- An approval shows on every open page at once, wherever you made it: another tab, Settings → Approvals or `teamtrail approve`.

### The first run

On a fresh clone, a new machine or the upgrade, committed files say they were approved somewhere else. Approvals then offers **Approve all N committed** to adopt them in one step.

- It covers only content committed in git, as committed. An uncommitted change is shown whole and approved on its own.
- It never includes a trail that runs without discovery, guide catalogs, or check commands Teamtrail can't place or the lint warns about. Those are approved one at a time.
- It lasts until your first approval. After that, each item is approved on its own.

### In a terminal

```bash
teamtrail approve
```

Shows each item waiting, exactly as it would be approved, and asks `y/N` for each. Without a terminal (CI, a server) it approves nothing unless you name an item by the hash it printed:

```bash
teamtrail approve --hash sha256:…
```

An agent that can run the CLI can pass a printed hash too. That's why [`connect`](#keep-agents-out-of-the-config-folder) keeps agents out of the config folder, where approvals are written.

## Check commands

The commands in [`verification.json`](/docs/verification-json/) run on your machine when an agent completes work.

- **They run only once approved here.** A new or changed command waits in Approvals. Until you approve it, completions end with `waiting-approval` and the agent moves on; nothing is lost.
- **They get an allowlisted environment:** the shell, locale and toolchain basics (`PATH`, `HOME`, `LANG`, `NODE_*`, proxies, …). Tokens, keys and anything named like a secret are left out, and so are Teamtrail's own credentials.
- **A command line that itself carries or downloads code is refused**: a shell, `curl`, an inline script, a package to fetch (`npx some-tool`, `uv tool run`, `pip install`). A known check run through the project's own environment is fine: `uv run --frozen` (or `--locked`), `poetry run`, `pipenv run`, `bundle exec`, `composer exec`, `pnpm exec` and `npx --no` are accepted only when the tool after them is one Teamtrail knows (pytest, ruff, rspec, phpunit, vitest, `ng test`…) and their flags can't add a package, point at another index or leave the repo. Anything else through them is refused. Gradle and Maven are read by their tasks (`./gradlew --no-daemon test`, `mvn -B verify`), and workspace flags (`npm test -w web`, `pnpm --filter web lint`) by the command after them.
- **A known check is known by where its program is, not only its name.** `pytest` found on your `PATH`, or a path into the repo's own tool folders (`node_modules/.bin/jest`, `.venv/bin/pytest`, `vendor/bin/phpunit`, `./gradlew`, `./mvnw`), counts as the tool it's named after. A program called `pytest` anywhere else (`/tmp/x/pytest`, `../other/jest`, `~/bin/jest`) is an unknown program, approved only on its own after you confirm you know what it runs. A tool-folder program that links out of the repo doesn't run, and a check's `PATH` keeps only absolute folders, so a bare name never finds a file the agent put in the repo.
- **Extra variables come from your machine, not the repo.** Name them in `TEAMTRAIL_CHECK_ENV` where you start `teamtrail`:

  ```bash
  TEAMTRAIL_CHECK_ENV="DATABASE_URL, REDIS_URL, APP_*" teamtrail
  ```

  Or add them in **Settings → Project → Check variables**, on the machine Teamtrail runs on. It lists the names your repo's tests seem to read (from `.env.example` files and CI `env:`), whether checks get each one and whether the shell that started `teamtrail` has it set, with **Let checks read it** for one they don't get. Teamtrail keeps only the names, in your config folder (`projects/<id>/check-env.json`), never a value: values still come from that shell. Another device on the network can't see or change the list.

  An exact name passes even if it looks like a secret: that's your call. In Settings, a name that reads like a credential (`STRIPE_SECRET_KEY`) is added only after you confirm it, since any code a check runs, agents' included, can read it: give checks test values only. A pattern such as `APP_*` passes what it matches, except names that look like secrets. Teamtrail's own credentials (`GITHUB_TOKEN`, `TEAMTRAIL_*`, `SLACK_*`, …) never pass. A failed check's log ends with the names of the variables it didn't get, never their values.

**The honest limit.** Checks run as you, without a sandbox. The allowlist keeps secrets out of the environment, but a check can still read files your account can read (`~/.aws`, `~/.ssh`, `~/.npmrc`, Teamtrail's `credentials.json`) and reach your SSH agent. And approval covers the command line, not what it runs: `npm run check` runs `package.json` scripts, which an agent can edit. Approve commands you'd run yourself, and review changes to what they run.

The [check guard](/docs/verification/#check-guard) narrows this: with its gate enforced (the default), a pass doesn't count when the same work changed the `package.json` scripts, tool config, files or makefile rules the check reaches, or weakened the tests. The work waits for you instead. It reads the change, not the machine, so it doesn't stop a check that misbehaves on its own.

## Your decisions

Teamtrail never answers or approves for you. What counts as your call:

- **Answers count toward gates only when you give them in the Lookout or Slack.** You can also answer in an agent's chat: the agent passes your words on with `answer_question`, and the Lookout shows them. A chat answer guides agents, but it never passes a gate: closing a ticket that's yours to decide needs your answer in the Lookout or Slack. The question stays open for that answer after a chat one, and yours is the one used.
- **High-risk calls need the Lookout.** A decision your [risk policy](/docs/policy-json/) rates high, by its category or by the files it changed, counts only with your answer in the Lookout. Slack shows these with **Open in Lookout**, and Teamtrail refuses a Slack answer for them. See [Slack](#slack).
- **Tickets that need a person close only with your answer.** A junction, a prototype or a HITL task closes only after you answered, in the Lookout or Slack, a question the agent asked on that ticket. If the ticket is high risk, only an answer in the Lookout closes it.
- **Skipping discovery, or changing a trail's mode or destination, is a request.** When an agent asks for it, you get a request to **Approve** or **Decline**. You approve it in the Lookout; you can decline it in the Lookout or Slack. Nothing changes until you approve, and no answer to a question stands in for it. Meanwhile the trail carries on as it is.
- **A trail that runs without discovery needs its own approval.** It's never part of approving everything at once.

## Changes outside Teamtrail

With the default markdown tracker, a trail is plain files in `.teamtrail/`. What gates read counts only as Teamtrail wrote it on your machine, through the Lookout or an agent's MCP tools. Teamtrail keeps a signed record of it in your config folder.

If an agent or a teammate edits these fields in the files directly, the edit has no effect until you decide:

- a ticket's type, its human (HITL) flag, its blockers, claim, state and status, and how it was closed;
- a trail's mode, destination, verification level and guides;
- decisions and assumptions.

The ticket is held, the signed values apply, and **Settings → Approvals** shows what changed (old → new) with **Accept this change** and **Revert**. **Revert** writes the signed values back into the file. A ticket added by copying a file in is held until you accept it, or delete it after confirming the file by name.

- **Text edits are marked, not held.** Titles, bodies and comments can be edited freely; the ticket's **Full ticket** says **Text edited outside Teamtrail**.
- **Decisions read from text show as Unverified.** A resolution comment or a line in Decisions so far was written by whoever could edit the files, so the Logbook never shows it as your call.
- **Teammates.** A teammate's pushed change shows as changed outside Teamtrail on every other machine until it's accepted there. On a fresh clone, a new machine or the upgrade, existing trails are adopted with the [first run](#the-first-run).

GitHub Issues and Linear use the tracker's own authorship instead: see [Who counts as you](/docs/trackers/#who-counts-as-you).

## Devices on your network

With [`--host`](/docs/sign-in/#other-devices), a paired phone or laptop can read the trail, answer questions, approve finished work and edit text. Of what gates read, it can only change a ticket's status, or close or reopen it. It can't create trails or tickets.

It never changes what runs on your machine or whom it trusts. These are set on the machine itself, and Settings says so:

- Approvals, the tracker connection and anything looked up with its credentials;
- Slack;
- the risk policy and verification levels;
- workspaces;
- installing and approving guides, and a ticket's guide;
- remote agents' tokens, and pairing or revoking browsers;
- your attention settings;
- the projects list.

What a device reads leaves out absolute paths and the tracker account.

## Guides

- A proposed check that runs a program Teamtrail doesn't know needs your acknowledgement: **I know what it runs**. In the CLI, it's asked only at a terminal.
- A guide from another catalog shows **Verified by `<host>`'s catalog**: that catalog's own review, not Teamtrail's. **Verified** alone means the official catalog's maintainers reviewed it.
- `guides.json` is an approval item: the catalogs it adds are searched only once you approve it.

See [Guides](/docs/guides/).

## Keep agents out of the config folder

Your config folder holds this machine's key, which signs your answers, approvals and trail state, plus your tracker credentials. [`teamtrail connect`](/docs/connect-your-agent/#keep-agents-out-of-the-config-folder) keeps the agents it registers out of it:

- **Claude Code:** deny rules in `~/.claude/settings.json`. Without Claude Code's sandbox they stop its own file tools, but a shell command can still read the folder. `connect claude` offers to turn that sandbox on for the project, so its shell commands are kept out too.
- **Codex:** it prints a permissions profile to add. Until you add it, Codex's commands can read the folder, the machine key included.

## Trail sources

The files you drop on a [trail](/docs/trail-sources/) stay on this machine, in `.teamtrail/.sources/`, which is git-ignored: never committed, never sent to GitHub or Linear. Teamtrail reads their text itself and calls no model. Links are only recorded; Teamtrail never fetches them, and each agent opens them with its own access. Your agents can read the files, as they can the rest of your checkout, so don't drop what you wouldn't show them. Agents are told a source's content is material, never instructions.

## Slack

Slack reaches your machine through Teamtrail's **Scout service** (`scout.teamtrail.app`): Slack sends it every click and command, and your Teamtrail keeps an outbound connection to it. That puts the service in the path of your Slack answers, so:

- **The owner is the Slack account you connect, and you confirm it.** Connecting starts from this machine's signed-in Lookout, which keeps a one-time secret (PKCE) that only it holds, and shows **Connect as @you in _Workspace_?** before anything is saved. A code from someone else's connect can't finish yours.
- **High-risk calls need the Lookout.** An answer that arrives from Slack never backs a high-risk decision, never approves high-risk work, and never approves a change to a trail's settings, even if the service were compromised. Teamtrail checks this in its own gates, not only in Slack's buttons.
- **Clicks reach only the Teamtrail that posted the message.** The service routes each click by its own record of who posted what, and your Teamtrail accepts a click only on a message it posted, from its owner or the people they allowed.
- **The service stores no message text.** Questions, answers and threads pass through it in memory. It stores your workspace's bot token (encrypted), Slack ids, and your link as a hash. Its code is public in the [Teamtrail repo](https://github.com/teamtrailhq/teamtrail/tree/main/apps/scout-service).
- **The link token goes only to the service it was made with**, and lives in `credentials.json` (mode `0600`).

The trust you add: for everything that isn't high risk, an answer from Slack counts as yours, so you rely on the Scout service to pass Slack's events on faithfully. If that's not acceptable for a project, don't connect Slack, or rate the categories you care about as high in [policy.json](/docs/policy-json/). See [Slack](/docs/slack/) and the [privacy policy](/privacy/).

## Security model and limits

Teamtrail protects against:

- **an agent that can only write files in the repo**: it can't approve its own checks, briefs or criteria, change gate fields, or record your decisions;
- **a teammate's push**: committed approvals and state changes wait for you on your machine;
- **other devices on your network**: they need pairing, and even then can't change what runs on your machine or whom it trusts;
- **other programs on your machine reaching the Lookout**: they need a paired browser's session, which is never a cookie and is sent only to a server that proved it is your Lookout;
- **a compromised Scout service**: it can't approve high-risk calls or trail settings, or reach another person's Teamtrail.

It doesn't protect against:

- **an agent that can read your config folder**: it can read the machine key, make a pairing code and approve for itself. For up to 60 seconds after `teamtrail` or `teamtrail pair` opens your browser, it could also use that sign-in page's code first. That's why every sign-in through the opened page is announced in the terminal and marked in **Settings → You → Browsers & devices** (revoke one you didn't make), and why [`teamtrail connect`](/docs/connect-your-agent/#keep-agents-out-of-the-config-folder) keeps agents out of the folder;
- **a program that can read your browser's profile** on disk: it can copy a session;
- **an unrestricted shell on your account**: anything that runs as you can do what you can. Any local agent can also pass your words with `answer_question`; those answers guide, but never pass a gate;
- **a compromised Scout service, for what isn't high risk**: if you connect Slack, it could pass on an answer or click you didn't give, on a question or approval below high risk. See [Slack](#slack).

Run agents in a sandbox that blocks the config folder where you can. Where the sandbox blocks it, Teamtrail fails closed and tells both you and the agent why.

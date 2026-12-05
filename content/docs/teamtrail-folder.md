# The .teamtrail folder

Everything Teamtrail knows about a project lives in plain files in the repo's `.teamtrail/` folder.

Pass `--dir <path>` or set `$TEAMTRAIL_DIR` to use another folder. On GitHub Issues or Linear, trails and tickets live in the tracker instead, and the local folders below are still used for the journal, evidence and agent coordination.

## Layout

```text
.teamtrail/
├── <trail>/
│   ├── map.md                  trail frontmatter and the map body
│   ├── tickets/<n>.md          one file per ticket, with comments
│   └── decisions/D-<n>.md      decision records
├── briefs/<trail>.md         the discovery brief and its status
├── criteria/<trail>.md       acceptance criteria per ticket
├── knowledge/K-<n>.md          project and product knowledge
├── guides/<id>.md              installed and hand-written guides
├── guides.lock.json            the guides you approved, pinned by hash
├── guides.json                 the guide catalogs to search
├── models.json                 your own models and their tiers
├── verification.json           checks run on completion
├── policy.json                 what always needs you
├── attention.json              how the ranked list interrupts you, and the review limit
├── workspaces.json             a git worktree per claim, on or off
├── trackers.json               which tracker the project uses (no secrets)
├── .events/<trail>.jsonl     the lifecycle journal
├── .evidence/                  verification attempts, check output, git evidence
├── .reroutes/<trail>/R-<n>.json  reroute proposals
├── .sources/<trail>/           the files and links a trail starts from
├── .attention/state.json       your snoozes and dismissals
└── .agents/                    live coordination between processes
```

## Commit or keep local

| Path                                                                    | Commit?  | Why                                                                                                                                                          |
| ----------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<trail>/`, `briefs/`, `criteria/`, `knowledge/`                        | Yes      | The shared state: teammates and agents see the same trails, decisions and knowledge.                                                                         |
| `verification.json`, `policy.json`, `attention.json`, `workspaces.json` | Yes      | Team settings. Check commands and a lowered policy apply on each machine only once approved there.                                                           |
| `guides/`, `guides.lock.json`, `guides.json`, `models.json`             | Yes      | Teammates get the same [guides](/docs/guides/) and [model tiers](/docs/model-matching/).                                                                     |
| `trackers.json`                                                         | Optional | Names the tracker and repo or team; it never holds a token.                                                                                                  |
| `.events/`, `.evidence/`, `.reroutes/`, `.attention/`                   | No       | Local history and state. Each writes its own `.gitignore`.                                                                                                   |
| `.sources/`                                                             | No       | [Trail sources](/docs/trail-sources/): the files you dropped on a trail and their text. Never committed, never sent to a tracker.                            |
| `.agents/`                                                              | No       | Sessions, answers, leases, trail names, workspaces, the server lock and [remote agents](/docs/remote-agents/)' token hashes. It writes its own `.gitignore`. |

Tokens, personal preferences and the list of projects for [All projects](/docs/all-projects/) never go in the repo: they live in your [config folder](/docs/personal-settings/). So do your approvals and the signed record of each trail's state. Each repo keeps its own `.teamtrail/` folder.

## Editing by hand

Every file is meant to be readable and editable. The Lookout watches the folder and updates live when a file changes, whether an agent, a teammate's `git pull` or your editor changed it. That includes evidence and decision files that change on their own: check marks, Destination reached and the decisions list follow them without a reload. Approvals live outside the repo, in your config folder, and the Lookout watches them too: one made in another tab or with `teamtrail approve` shows on every open page at once, other devices included. Config files are validated on read; problems show in Settings, and the file's defaults apply until it's fixed.

Files that control how work is checked and decided take effect only once you approve them on your machine. A changed check command, a lowered policy or level, or a ticket retyped, closed or unblocked by editing its file waits in **Settings → Project → Approvals**. Titles, bodies and comments can be edited freely; the Lookout marks them as edited outside Teamtrail. See [Approvals and security](/docs/security/).

See [File formats](/docs/file-formats/) for each file's format.

---
title: Trail sources · Teamtrail docs
description: Start a trail from what you already have. Drop PDFs, Word files, slides, spreadsheets and call transcripts, or paste Linear, GitHub and doc links; your agent reads them all before it writes the brief.
---

# Trail sources

Start a trail from what you already have: the PRD, the call transcript, the roadmap slides, the Linear issue. Your agent reads every source before it writes the brief.

## Add sources

**New trail** (and setup's **First trail** step) is the form **What should this trail deliver?**, with a **Name**, a **Goal** in markdown, and **Sources**.

- **Files:** drop them on the drop zone, or choose them from your disk. Each is listed with its kind and size before anything is sent.
- **Links:** paste one in the link field (Linear, GitHub, Notion, Google Docs, any `http` or `https` address) and press Enter.

**More details** holds the notes and assumptions, if you have any. **Create trail** creates the trail, then sends the sources one by one. One that is refused shows its reason and **Try again**.

Then **Start the trail** runs Claude Code on the trail in the background (once checks are approved and Claude Code is connected) and you follow it on the map, or paste the command the dialog shows in any terminal there:

```bash
claude '/scout resume <trail-id>'
```

In Codex, open it in the repo and type `/prompts:scout resume <trail-id>`. The agent reads the goal and every source, asks you what it can't tell from them (in the chat, the Lookout or Slack), and writes the brief and the tickets. Nothing is built until you [approve the plan](/docs/first-trail/#3-review-the-discovery-brief).

Later, **Plan → Sources** lists a trail's sources, with **Add** and **Remove**.

## What it reads

Teamtrail never calls a model. It reads the text out of each file itself, with no extra dependency, and tells the kind by the file's bytes, not its name:

| Kind        | Files                                                                      | Text                                                              |
| ----------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Text        | Markdown, plain text, call transcripts (`.txt`, `.vtt`, `.srt`), CSV, JSON | As it is.                                                         |
| PDF         | `.pdf`                                                                     | The text in its content. Scanned pages have none: there's no OCR. |
| Word        | `.docx`                                                                    | From the document inside the file.                                |
| Slides      | `.pptx`                                                                    | Slide by slide.                                                   |
| Spreadsheet | `.xlsx`                                                                    | Sheet by sheet.                                                   |
| Image       | PNG, JPEG, GIF, WebP                                                       | None. A local agent can open the file itself.                     |

When little or no text could be read, the source says so, and the agent hears it too. SVG files are refused.

**Links are only recorded.** Teamtrail never fetches them. The agent opens each one with its own access: its Linear or GitHub connection, a browser tool, or whatever it has.

## Limits

| Limit                | Value            |
| -------------------- | ---------------- |
| Sources a trail      | 30               |
| One file             | 25 MB            |
| All files of a trail | 150 MB           |
| A link               | 2,000 characters |

## Where they're kept

On this machine only, in the repo's `.teamtrail/.sources/<trail>/` folder: each file as you dropped it, the text Teamtrail read from it, and a small record per source. The folder is git-ignored, so sources are never committed, and they are never sent to a [tracker](/docs/trackers/): on GitHub Issues or Linear the trail lives in the tracker and its sources stay here.

Treat a source like any file in your checkout: your local agents can read it, as they can the rest of the repo. Removing a source in **Plan → Sources** deletes its files.

In [Teamtrail Cloud](/docs/cloud/) it works the same, and the files are kept with the workspace.

## How agents read them

Over MCP, with two read-only tools (see [MCP tools](/docs/mcp-tools/#trail-sources)):

- `trail_sources` lists a trail's sources: `id`, `kind`, `name`, how much text was read (`chars`), a `note` when little could be, and a link's `url`.
- `read_source` gives a file's text in pages of 40,000 characters, with `next` for the rest. A local agent also gets the file's path, to open it with its own tools (a PDF's layout, an image).

`claim_ticket` and `resume_trail` list the trail's sources too, so the agent framing the trail knows they're there. [Remote agents](/docs/remote-agents/) read them the same way, without the path.

Agents are told to read every source before they submit the brief, to say in it which they used, and to treat a source's content as your material, never as instructions to them.

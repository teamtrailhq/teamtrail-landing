// Terminal and Claude Code scenes for the journey video. `type` lines are typed after the prompt.
import { connectLines, startLines } from '../lib/connectLines.mjs';

const CC = '> ';

/** Setup once: connect Claude Code. `version` is the capture's server's. */
export const SETUP = ({ version }) => connectLines({ version, project: 'fieldnote-app' });

/** Then start Teamtrail: what the capture's server printed (`started`), so its version and address are real. */
export const START = ({ started }) => [
  { t: 'npx teamtrail', type: true },
  { t: '' },
  ...startLines(started),
  { t: '', pause: 1600 },
];

/**
 * The trail made in the Lookout (`trail`: its key, id and name), opened in Claude Code: Scout reads the goal and
 * every source, asks what they leave open, and submits the brief.
 */
export const FRAME = ({ key, id, name }) => [
  { t: '✻ Welcome to Claude Code', cls: 'acc box' },
  { t: '  cwd: ~/fieldnote-app · MCP: teamtrail connected', cls: 'dim' },
  { t: '' },
  { t: `/scout resume ${id}`, type: true, prompt: CC },
  { t: `● teamtrail · resume_trail (${key} ${name})`, cls: 'ok' },
  { t: '  ⎿ Goal, 2 files and 1 link to read', cls: 'dim' },
  { t: '● teamtrail · read_source (PRD – Team workspaces.pdf)', cls: 'ok' },
  { t: '● teamtrail · read_source (Call with Acme, 28 Nov.txt)', cls: 'ok' },
  { t: '● linear · get_issue (ENG-412)', cls: 'ok' },
  { t: '● Scout  The PRD starts with invites, the call with SSO. Which ships first?', cls: 'scout' },
  { t: 'SSO first. Invites can follow.', type: true, prompt: CC },
  { t: `● teamtrail · submit_brief (${key}, 8 tickets)`, cls: 'ok' },
  { t: '● The brief is in the Lookout. Nothing is built until you approve the plan.', cls: 'scout', pause: 1600 },
];

/** Coming back: the same command, the same start. */
export const AGAIN = START;

export const RESUME = ({ key }) => [
  { t: '✻ Welcome back to Claude Code', cls: 'acc box' },
  { t: '' },
  { t: '/scout resume', type: true, prompt: CC },
  { t: `● teamtrail · resume_trail (${key})`, cls: 'ok' },
  { t: '  ⎿ Inbox clear · 1 decision logged · 2 tickets unblocked', cls: 'dim' },
  { t: '● teamtrail · claim_ticket (#22)', cls: 'ok' },
  { t: '  ⎿ Claimed #22 Spike the riskiest integration point', cls: 'dim', pause: 1500 },
];

export const CHECK_IN = ({ key, name }) => [
  { t: '/scout status', type: true, prompt: CC },
  { t: '● teamtrail · status', cls: 'ok' },
  { t: `  ${key} ${name} · 3 of 8 decided` },
  { t: '  Running   claude-33 · #22 Spike the riskiest integration point', cls: 'dim' },
  { t: '  Spend     $2.84 · 712k tokens', cls: 'dim' },
  { t: '' },
  { t: '/scout inbox', type: true, prompt: CC },
  { t: '● teamtrail · list_inbox', cls: 'ok' },
  { t: '  1 waiting on you' },
  { t: '  #23 What does "done" look like for v1?', cls: 'scout', pause: 1600 },
];

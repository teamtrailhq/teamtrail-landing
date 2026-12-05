// The journey's New trail: a trail started from what is already at hand, a spec, call notes and a Linear issue, in
// the real Lookout (Teamtrail 0.89 and later keep files and links with the trail as its sources).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SOURCE_FILES = ['PRD – Team workspaces.pdf', 'Call with Acme, 28 Nov.txt'];
const LINK = 'https://linear.app/fieldnote/issue/ENG-412/team-workspaces';
const NAME = 'Ship team workspaces';
const GOAL =
  'A team shares notebooks with roles, and admins sign in with SSO. Existing personal notebooks keep working.';

/** A one-page PDF with real text in it, so the Lookout reads it as a PDF with words, not a picture. */
function pdf(lines) {
  const text = lines.map((l, i) => `BT /F1 12 Tf 72 ${720 - i * 18} Td (${l.replace(/[()\\]/g, '')}) Tj ET`).join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${Buffer.byteLength(text)} >>\nstream\n${text}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let out = '%PDF-1.4\n';
  const offsets = objects.map((body, i) => {
    const at = Buffer.byteLength(out);
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return at;
  });
  const xref = Buffer.byteLength(out);
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  out += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return out;
}

/** Writes the files the trail starts from into `dir`. */
export function writeSources(dir) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, SOURCE_FILES[0]),
    pdf([
      'Team workspaces: product requirements',
      '1. Admins invite people to a workspace by email.',
      '2. Notebooks are shared with a role: viewer, editor or owner.',
      '3. Admins can require SSO for everyone in the workspace.',
      '4. Personal notebooks stay personal unless moved.',
    ]),
  );
  writeFileSync(
    join(dir, SOURCE_FILES[1]),
    [
      'Call with Acme, 28 Nov',
      'Dana (Acme IT): We cannot roll anything out without SSO. Okta first, then Google.',
      'Sam (Fieldnote): Invites by email are already designed.',
      'Dana: Fine, as long as SSO is there on day one.',
    ].join('\n'),
  );
}

/**
 * New trail from the trail menu: the name and goal typed, the files dropped in, the Linear issue pasted, then Create
 * trail. Returns the trail as the Lookout made it: its key (`#19`), id and name.
 */
export async function newTrailWithSources({ page, wait, caption, dir }) {
  await page.locator('.trail-btn').click();
  await wait(700);
  await page.getByText('+ New trail').click();
  const dialog = page.locator('.dialog.new-trail');
  await dialog.waitFor({ timeout: 10000 });
  await caption(
    'New trail · bring what you have',
    'Say what done looks like. Drop in the specs, call notes and links.',
  );
  await wait(900);
  await dialog.locator('.new-trail-title input').pressSequentially(NAME, { delay: 45 });
  await dialog.locator('.doc-destination textarea').pressSequentially(GOAL, { delay: 18 });
  await wait(500);
  for (const file of SOURCE_FILES) {
    await dialog.locator('.src-drop input[type=file]').setInputFiles(join(dir, file));
    await wait(900);
  }
  await dialog.locator('.src-link input').pressSequentially(LINK, { delay: 14 });
  await dialog.getByRole('button', { name: 'Add link' }).click();
  await wait(1400);
  await dialog.getByRole('button', { name: 'Create trail' }).click();
  const made = dialog.locator('.created');
  await made.getByText(/is on the map/).waitFor({ timeout: 20000 });
  await caption('New trail · bring what you have', 'Files stay on your machine. Your agent opens the links itself.');
  await wait(2600);
  const said = await made.innerText();
  const key = said.match(/Trail (#\d+)/)?.[1] ?? '#19';
  const id =
    (await made.locator('.agent-cmd code').innerText()).match(/resume ([\w-]+)/)?.[1] ?? 'ship-team-workspaces';
  await dialog.getByRole('button', { name: 'Go to the trail' }).click();
  await dialog.waitFor({ state: 'detached', timeout: 10000 });
  return { key, id, name: NAME };
}

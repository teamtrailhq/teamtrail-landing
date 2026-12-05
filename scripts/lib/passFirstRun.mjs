/**
 * The Lookout's first run, passed as someone who sets things up later: Get started (the tracker), then Finish later
 * in the setup wizard Teamtrail 0.86 and later shows after it (in 0.89: checks, your agent, the first trail). An older build
 * has no wizard: then the Get started click is all. `beat` waits between the two, for a recorded run.
 */
export async function passFirstRun(page, { beat = 0 } = {}) {
  await page.getByRole('button', { name: 'Get started' }).click();
  const wizard = page.locator('.setup-wizard');
  const shown = await wizard.waitFor({ timeout: 5000 }).then(
    () => true,
    () => false,
  );
  if (!shown) return;
  if (beat) await page.waitForTimeout(beat);
  await wizard.getByRole('button', { name: 'Finish later' }).click();
  await wizard.waitFor({ state: 'detached', timeout: 5000 });
}

import { all, countUp, one, set, swap } from './kit';
import type { Scene, SceneCtx } from './sequencer';

/**
 * Done means proven: a completion comes in, Teamtrail runs each check itself, walks the agreed user flow in the running
 * app (its steps, then its own screenshot), and the proof is verified and signed.
 */
const FLOW = ['Open /sync', 'Choose “failed”', 'See “Failure rate”', 'AC-2 walked by Teamtrail'];
const flowStep = (n: number) => (ctx: SceneCtx) => swap(ctx, one(ctx.root, '.proof__flow'), FLOW[n]);
const check = (root: HTMLElement, name: string) => one(root, `[data-check="${name}"]`);
const run =
  (name: string) =>
  ({ root }: SceneCtx) =>
    check(root, name).classList.add('is-running');
const pass =
  (name: string) =>
  ({ root }: SceneCtx) => {
    check(root, name).classList.toggle('is-running', false);
    check(root, name).classList.add('is-done');
  };

export const proofScene: Scene = {
  length: 11000,
  fade: true,
  reset: ({ root }) => {
    for (const el of all(root, '.sk-check')) {
      el.classList.toggle('is-running', false);
      el.classList.toggle('is-done', false);
    }
    set(root, '.proof__done, .proof__card', 'is-on', false);
    set(root, '.proof__card', 'is-verified', false);
    one(root, '.proof__count').textContent = '0';
    one(root, '.proof__state-text').textContent = 'verifying';
    set(root, '.proof__digest', 'is-on', false);
    set(root, '.proof__shot', 'is-on', false);
    one(root, '.proof__flow').textContent = 'AC-2 · user flow';
  },
  steps: [
    [300, ({ root }) => set(root, '.proof__done', 'is-on')],
    [1000, ({ root }) => set(root, '.proof__card', 'is-on')],
    [1600, run('lint')],
    [2200, (ctx) => [pass('lint'), run('types')].forEach((f) => f(ctx))],
    [2900, (ctx) => [pass('types'), run('tests')].forEach((f) => f(ctx))],
    [2950, (ctx) => countUp(ctx, one(ctx.root, '.proof__count'), 412, 1000)],
    [4100, (ctx) => [pass('tests'), run('flow'), flowStep(0)].forEach((f) => f(ctx))],
    [4600, flowStep(1)],
    [5100, flowStep(2)],
    [
      5700,
      (ctx) => {
        pass('flow')(ctx);
        flowStep(3)(ctx);
        set(ctx.root, '.proof__shot', 'is-on');
      },
    ],
    [6300, run('review')],
    [7200, (ctx) => [pass('review'), run('guard')].forEach((f) => f(ctx))],
    [7800, pass('guard')],
    [
      8300,
      (ctx) => {
        set(ctx.root, '.proof__card', 'is-verified');
        swap(ctx, one(ctx.root, '.proof__state-text'), 'verified');
      },
    ],
    [8900, ({ root }) => set(root, '.proof__digest', 'is-on')],
  ],
};

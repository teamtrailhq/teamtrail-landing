import { all, one, set, swap, type } from './kit';
import type { Scene, SceneCtx } from './sequencer';

/**
 * A trail from its sources: the name and goal are typed, three files drop into Sources and a Linear link is pasted,
 * Create trail folds the form into the trail, and the agent reads them into a brief with its first tickets, which
 * waits for the plan's approval. The still is the end: the trail with its sources and the brief.
 */
const NAME = 'Order export';
const GOAL = 'Admins export a month of orders as CSV.';

const form = (root: HTMLElement) => one(root, '.src__form');
const rows = (root: HTMLElement) => all(root, '.src__row');
const tickets = (root: HTMLElement) => all(root, '.src__t');

/** Drops the `n`th source (0-based) into the list and counts it. */
const drop =
  (n: number) =>
  ({ root }: SceneCtx) => {
    rows(root)[n]?.classList.add('is-on');
    one(root, '.src__count').textContent = String(n + 1);
  };

const ticket =
  (n: number) =>
  ({ root }: SceneCtx) =>
    tickets(root)[n]?.classList.add('is-on');

export const sourcesScene: Scene = {
  length: 10400,
  fade: true,
  reset: ({ root }) => {
    const f = form(root);
    f.classList.remove('is-made', 'is-folding', 'is-pressed');
    one(root, '.src__title').textContent = 'New trail';
    one(root, '.src__name').textContent = '';
    one(root, '.src__goal').textContent = '';
    one(root, '.src__count').textContent = '0';
    set(root, '.src__field', 'is-typing', false);
    set(root, '[data-field="name"]', 'is-typing');
    for (const el of [...rows(root), ...tickets(root)]) el.classList.remove('is-on');
    set(root, '.src__status, .src__brief', 'is-on', false);
    set(root, '.src__brief', 'is-urgent', false);
    one(root, '.src__status-text').textContent = 'claude-02 · reading 3 files and 1 link';
  },
  steps: [
    [300, (ctx) => type(ctx, one(ctx.root, '.src__name'), NAME, 40)],
    [
      900,
      (ctx) => {
        set(ctx.root, '.src__field', 'is-typing', false);
        set(ctx.root, '[data-field="goal"]', 'is-typing');
        type(ctx, one(ctx.root, '.src__goal'), GOAL, 24);
      },
    ],
    [2000, ({ root }) => set(root, '.src__field', 'is-typing', false)],
    [2200, drop(0)],
    [2650, drop(1)],
    [3100, drop(2)],
    [3650, drop(3)],
    [4300, ({ root }) => form(root).classList.add('is-pressed')],
    [4500, ({ root }) => form(root).classList.add('is-folding')],
    [
      4800,
      ({ root }) => {
        const f = form(root);
        f.classList.remove('is-pressed', 'is-folding');
        f.classList.add('is-made');
        one(root, '.src__title').textContent = `Trail · ${NAME}`;
      },
    ],
    [5200, ({ root }) => set(root, '.src__status', 'is-on')],
    [
      6500,
      (ctx) => swap(ctx, one(ctx.root, '.src__status-text'), 'claude-02 · read 3 files and 1 link · wrote the brief'),
    ],
    [6700, ({ root }) => set(root, '.src__brief', 'is-on')],
    [7000, ticket(0)],
    [7250, ticket(1)],
    [7500, ticket(2)],
    [7950, ({ root }) => set(root, '.src__brief', 'is-urgent')],
  ],
};

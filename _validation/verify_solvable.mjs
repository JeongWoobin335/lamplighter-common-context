// verify_solvable.mjs — a VAULT script that verifies the game code.
//
// BATTLE (solvability clause): a battle is solvable when, from its opening
// state and using only the stated rules, at least one ordering of actions
// wins — and whoever made it must KNOW that ordering. This script produces
// that ordering by search, so the obligation is discharged by a walked line
// rather than by a judgement.
//
// Dependency direction, deliberately one-way:
//   this vault script  ->  reads the game     OK
//   the game           ->  reads the vault    NEVER
// The game imports nothing from here and does not know this file exists.
//
//   node _validation/verify_solvable.mjs

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GAME = path.resolve(
  HERE, '..', '..',
  'demo_play_puzzle_battle_game_supporter', 'runs', '20260808_game', 'game'
);

const { openBattle, announce, act, endTurn, actionById } =
  await import(new URL('file:///' + path.join(GAME, 'engine.js').replace(/\\/g, '/')));
const { ACTIONS, OPPONENTS, PLAYER } =
  await import(new URL('file:///' + path.join(GAME, 'rules.js').replace(/\\/g, '/')));

// Every multiset of actions whose total cost fits one turn's capacity.
function turnPlans(capacity) {
  const out = [];
  const walk = (i, left, chosen) => {
    if (i === ACTIONS.length) { out.push(chosen.slice()); return; }
    const a = ACTIONS[i];
    const max = Math.floor(left / a.cost);
    for (let n = 0; n <= max; n++) {
      for (let k = 0; k < n; k++) chosen.push(a.id);
      walk(i + 1, left - n * a.cost, chosen);
      for (let k = 0; k < n; k++) chosen.pop();
    }
  };
  walk(0, capacity, []);
  // Search the forceful plans first. A depth-first search that tries the empty
  // plan first will find a stalling line and stop, which satisfies "a winning
  // line exists" while telling the maker nothing about the intended one.
  const weight = plan => plan.reduce((n, id) => {
    const a = actionById(id);
    if (a.kind === 'harm') return n + a.value + (a.bypassesGuard ? 2 : 0);
    if (a.kind === 'linger') return n + a.value * a.count;
    if (a.kind === 'cancel') return n + 3;
    if (a.kind === 'guard') return n + 1;
    return n; // heal weighted 0: it never shortens a battle
  }, 0);
  out.sort((a, b) => weight(b) - weight(a));
  return out;
}

const clone = s => JSON.parse(JSON.stringify(s));

function key(s) {
  const l = x => x.lingering.map(e => `${e.value}x${e.count}`).sort().join(',');
  return [
    s.player.life, s.player.guard, l(s.player),
    s.foe.life, s.foe.guard, l(s.foe),
    s.orderCursor % OPPONENTS[s.opponentIndex].order.length,
    s.prepare ? s.prepare.remaining : '-',
    s.announced ? `${s.announced.kind}:${s.announced.value ?? ''}` : '-',
  ].join('|');
}

function solve(opponentIndex, maxTurns) {
  const plans = turnPlans(PLAYER.capacity);
  const seen = new Set();
  const start = announce(openBattle(opponentIndex));

  const dfs = (state, depth, line) => {
    if (state.outcome === 'won') return line;
    if (state.outcome === 'lost' || depth > maxTurns) return null;
    const k = key(state) + '@' + depth;
    if (seen.has(k)) return null;
    seen.add(k);

    for (const plan of plans) {
      const s = clone(state);
      for (const id of plan) act(s, id);
      if (s.outcome === 'won') return [...line, plan];
      if (s.outcome === 'lost') continue;
      endTurn(s);
      if (s.outcome === 'won') return [...line, plan];
      if (s.outcome === 'lost') continue;
      const found = dfs(s, depth + 1, [...line, plan]);
      if (found) return found;
    }
    return null;
  };

  return dfs(start, 1, []);
}

// Replay a found line and print the state at each step, so the record is a
// walked ordering rather than a claim that one exists.
function replay(opponentIndex, line) {
  const s = announce(openBattle(opponentIndex));
  const rows = [];
  for (let t = 0; t < line.length; t++) {
    const before = `you ${s.player.life} / foe ${s.foe.life}`;
    const announced = s.announced
      ? (s.announced.kind === 'prepare'
          ? `prepare(${s.announced.remaining}) ${s.announced.value}`
          : `${s.announced.kind} ${s.announced.value ?? ''}`)
      : 'nothing';
    for (const id of line[t]) act(s, id);
    if (s.outcome === null) endTurn(s);
    rows.push({
      turn: t + 1,
      announced,
      played: line[t].length ? line[t].join(' + ') : '(pass)',
      before,
      after: `you ${s.player.life} / foe ${s.foe.life}`,
    });
    if (s.outcome) break;
  }
  return { rows, outcome: s.outcome };
}

let allOk = true;
const report = [];

for (let i = 0; i < OPPONENTS.length; i++) {
  const spec = OPPONENTS[i];
  const line = solve(i, 8);
  if (!line) {
    allOk = false;
    console.log(`\n[${i + 1}] ${spec.name} — NO WINNING LINE FOUND within 8 turns`);
    report.push({ name: spec.name, ok: false });
    continue;
  }
  const { rows, outcome } = replay(i, line);
  console.log(`\n[${i + 1}] ${spec.name} — SOLVABLE in ${rows.length} turns (asks: ${spec.asks})`);
  for (const r of rows) {
    console.log(
      `   T${String(r.turn).padStart(2)}  announced: ${r.announced.padEnd(22)}` +
      `you play: ${r.played.padEnd(26)} -> ${r.after}`
    );
  }
  if (outcome !== 'won') { allOk = false; console.log('   replay did not reproduce the win'); }
  report.push({ name: spec.name, ok: outcome === 'won', turns: rows.length });
}

console.log('\n' + '-'.repeat(64));
console.log(allOk
  ? `PASS — all ${OPPONENTS.length} battles have a known winning line.`
  : 'FAIL — at least one battle has no known winning line. It must not ship.');
process.exit(allOk ? 0 : 1);

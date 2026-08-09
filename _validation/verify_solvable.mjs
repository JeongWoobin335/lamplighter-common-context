// verify_solvable.mjs — a VAULT script that verifies the game code.
//
// TWO verdicts per battle, run one after the other and never folded together:
//
//   1. SOLVABILITY — a battle is solvable when, from its opening state and
//      using only the stated rules, at least one ordering of actions wins —
//      and whoever made it must KNOW that ordering. This script produces that
//      ordering by search, so the obligation is discharged by a walked line
//      rather than by a judgement.
//
//   2. INESCAPABILITY — whether the battle's NAMED ACT can be dodged: of all
//      the orderings that win, is there one that never once takes it? The
//      property is the emptiness of the AVOIDANCE SET, and it is strictly
//      stronger than "some winning ordering takes it", which a battle can
//      satisfy while still being dodgeable. Answers to
//      _skill/QUESTION_INESCAPABILITY/SKILL.md, whose procedure the second
//      half of this file follows step by step.
//
//      Solvability is not run again inside it and no solvability test appears
//      anywhere in it (SKILL step 14): the ledger already answers it, and a
//      second pass would fold in exactly the check the separation keeps out.
//
// Dependency direction, deliberately one-way:
//   this vault script  ->  reads the game     OK
//   the game           ->  reads the vault    NEVER
// The game imports nothing from here and does not know this file exists.
//
//   node _validation/verify_solvable.mjs

import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GAME = path.resolve(
  HERE, '..', '..',
  'demo_play_puzzle_battle_game_supporter', 'runs', 'game'
);

const { openBattle, announce, act, endTurn, actionById, canAfford } =
  await import(new URL('file:///' + path.join(GAME, 'engine.js').replace(/\\/g, '/')));
const { ACTIONS, OPPONENTS, PLAYER } =
  await import(new URL('file:///' + path.join(GAME, 'rules.js').replace(/\\/g, '/')));

const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 16);

// ═════════════════════════════════════════════════════════════════════════════
// MAKER-SUPPLIED HEAD TABLE — the supply side of the inescapability check's
// head block (QUESTION_INESCAPABILITY, procedure step 1).
//
// It is written HERE, at the top of the file, above every line of walking code,
// and it is closed — deep-frozen and hashed — before the first ordering is
// walked. Nothing below computes any of it, and nothing below re-opens it.
//
// Why the question is supplied here rather than read out of the game: the check
// first asks rules.js for a DECLARATION of the named act (see
// declaredQuestionInRules() below, which looks for an explicit field on the
// opponent spec). rules.js declares none today. Its `asks` string is PROSE
// naming the battle's APPARENT SUBJECT, not a declaration; parsing it would
// make the walker the supplier of its own question, which is Gate H's stop. So
// the question is supplied by the maker, in this table, and `asks` is used for
// exactly one thing: recording whether the supply and the apparent subject
// DISAGREE. Where they disagree the supply stands and the disagreement is
// recorded, not resolved (SKILL step 2).
//
// The named act is an INPUT. It is not read off which actions turn up in the
// winning lines — that reflex is Q1's failing shape and leaves the check unable
// ever to come back `no`.
// ═════════════════════════════════════════════════════════════════════════════

// `supplied_by` is a DECLARED ROLE, not a sentence to be sniffed for words.
// Gate H has to be able to tell "the walker supplied this to itself" from "a
// maker supplied it", and a regex over free prose cannot: the honest sentence
// "written above the walk" contains the word it would stop on. The role is
// declared; the sentence beside it is for the reader.
const ROLE_MAKER_TABLE = 'maker — head table';
const ROLE_GAME_MAKER = 'game maker — rules.js';
const ROLE_WALKER = 'walker';
const SUPPLIER_ROLES = {
  [ROLE_MAKER_TABLE]: true,
  [ROLE_GAME_MAKER]: true,
  [ROLE_WALKER]: false,
};

const MAKER = {
  role: ROLE_MAKER_TABLE,
  how: 'the table at the top of verify_solvable.mjs, above every line of walking code, ' +
       'closed before the first ordering is enumerated',
};

const MAKER_SUPPLIED_HEAD = {
  bound: {
    verbatim:
      '4 turns. The bound bounds THE LENGTH OF ONE LINE: every line is walked out ' +
      'to its fourth turn unless it settles sooner. It does not bound the breadth ' +
      'of the enumeration — every turn-plan is taken at every turn.',
    turns: 4,
    bounds: "one line's length",
    supplied_by: MAKER,
  },
  grain: {
    verbatim:
      'An ordering is a sequence of turns. One turn is one multiset of the six ' +
      'actions whose total cost is within the capacity, taken in the fixed order ' +
      'turnPlans() lays them out in. A line that settles before the bound is one ' +
      'ordering of that length and has no continuations. The acts an ordering ' +
      'NAMES are the acts the battle admitted; a plan\'s remaining acts after the ' +
      'battle has settled are named by no ordering.',
    supplied_by: MAKER,
  },
  // Keyed by the opponent id in rules.js. Each value is a LIST so that a supply
  // naming more than one question for one battle is visible to Gate H as a
  // multiplicity rather than silently collapsing into one.
  questions: {
    repeats: [{
      acts: ['hold'],
      text: 'Hold — the named act',
      supplied_by: MAKER,
    }],
    winds_up: [{
      acts: ['rattle'],
      text: 'Rattle — the named act',
      supplied_by: MAKER,
    }],
    wraps: [{
      acts: ['pierce', 'rot'],
      text: 'the PAIR Pierce and Rot — jointly, so that no winning line avoids BOTH',
      supplied_by: MAKER,
    }],
  },
};

// Fields on an opponent spec that would count as a named-act DECLARATION in the
// game itself. `asks` is deliberately NOT among them: it is prose.
const DECLARATION_FIELDS = ['namedAct', 'namedActs', 'inescapableAct', 'question'];

function declaredQuestionInRules(spec) {
  for (const f of DECLARATION_FIELDS) {
    if (spec[f] !== undefined) return { field: f, value: spec[f] };
  }
  return null;
}

// ─────────────────────────────────────────────────────────── SHARED ENUMERATION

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

// ═════════════════════════════════════════════════════════════════════════════
// VERDICT 1 — SOLVABILITY
// ═════════════════════════════════════════════════════════════════════════════

console.log('═'.repeat(72));
console.log('VERDICT 1 of 2 — SOLVABILITY (can each battle be won at all?)');
console.log('═'.repeat(72));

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

// ═════════════════════════════════════════════════════════════════════════════
// VERDICT 2 — INESCAPABILITY
//
// A SECOND, separate verdict per battle, run after solvability and never folded
// into it. Every numbered step below is a step of
// _skill/QUESTION_INESCAPABILITY/SKILL.md.
// ═════════════════════════════════════════════════════════════════════════════

// SKILL step 4 (part) — the battle's fixed object, and the game source it is
// read out of, are hashed at head-closure and re-hashed after the ledger
// closes. A record made across a change is a record of a battle that no longer
// exists, so a changed hash VOIDS the ledger.
const GAME_SOURCE_FILES = ['engine.js', 'rules.js'];
const gameSourceHash = () =>
  sha(GAME_SOURCE_FILES.map(f => readFileSync(path.join(GAME, f), 'utf8')).join(' '));

function battleObject(i) {
  const spec = OPPONENTS[i];
  return {
    opponent_id: spec.id,
    opponent_life: spec.life,
    opponent_order: spec.order.map(a => ({ ...a })),
    player_life: PLAYER.life,
    capacity_the_turns_costs_are_drawn_against: PLAYER.capacity,
    acts_closed_to_change: ACTIONS.map(a => ({ ...a })),
  };
}

function deepFreeze(v) {
  if (v && typeof v === 'object' && !Object.isFrozen(v)) {
    Object.freeze(v);
    for (const k of Object.keys(v)) deepFreeze(v[k]);
  }
  return v;
}

// A GENERIC clone. It is written this way on purpose: a hand-listed clone that
// names the state's fields silently drops any field the engine gains, and a
// dropped field turns into NaN arithmetic several turns later. The engine owns
// the shape of its state; this walk must not have an opinion about it.
const deepCopy = v => {
  if (Array.isArray(v)) return v.map(deepCopy);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = deepCopy(v[k]);
    return o;
  }
  return v;
};

// SKILL step 10 / Q4 — the enumeration the declared grain yields for ONE turn,
// counted a second and different way: a knapsack DP over the action types,
// rather than turnPlans()'s recursive construction. Two constructions agreeing
// is the check; one construction reporting its own length is not.
function countPlansIndependently(capacity) {
  let ways = new Array(capacity + 1).fill(0);
  ways[0] = 1;
  for (const a of ACTIONS) {
    const next = ways.slice();
    for (let c = a.cost; c <= capacity; c++) next[c] += next[c - a.cost];
    ways = next;
  }
  return ways.reduce((n, x) => n + x, 0);
}

// ── SKILL step 1 — open the head block and CLOSE it before the first ordering.

function openHead(i) {
  const spec = OPPONENTS[i];
  const declared = declaredQuestionInRules(spec);
  const supplied = MAKER_SUPPLIED_HEAD.questions[spec.id] || [];

  const questions = declared
    ? [{
        acts: Array.isArray(declared.value) ? declared.value : [declared.value],
        text: `declared in rules.js as \`${declared.field}\``,
        supplied_by: { role: ROLE_GAME_MAKER, how: `the opponent spec's \`${declared.field}\` field` },
      }]
    : supplied;

  return {
    battle: {
      value: `${spec.name} (id ${spec.id}) as it stands now — ${spec.life} life, order ` +
             spec.order.map(a => a.kind + (a.value !== undefined ? ' ' + a.value : '')).join(' / '),
      supplied_by: { role: ROLE_GAME_MAKER, how: 'the built battle under check, as rules.js has it' },
    },
    questions,
    question_source: declared
      ? `a declaration in rules.js (field \`${declared.field}\`)`
      : 'no declaration exists in rules.js — taken from the maker-supplied table at the top of this file',
    apparent_subject: spec.asks,
    bound: MAKER_SUPPLIED_HEAD.bound,
    grain: MAKER_SUPPLIED_HEAD.grain,
  };
}

function closeHead(head) {
  deepFreeze(head);
  return {
    closed_at: new Date().toISOString(),
    hash: sha(JSON.stringify(head)),
    battle_object_hash: null,   // filled by the caller, before the walk
    game_source_hash: null,
  };
}

// ── SKILL step 2 — Gate H. Run on the block ALONE, before anything is walked.

function gateH(head) {
  const stops = [];
  const notes = [];

  const four = [
    ['battle', head.battle && head.battle.value, head.battle && head.battle.supplied_by],
    ['question', head.questions.length === 1 ? head.questions[0].text : null,
                 head.questions.length === 1 ? head.questions[0].supplied_by : null],
    ['bound', head.bound.verbatim, head.bound.supplied_by],
    ['grain', head.grain.verbatim, head.grain.supplied_by],
  ];

  if (head.questions.length === 0) {
    stops.push('`question` is empty — no named act was supplied for this battle. ' +
               'No default is quietly supplied here.');
  }
  if (head.questions.length > 1) {
    stops.push(`the supply names ${head.questions.length} questions for this one battle. ` +
               'Whether a battle may carry more than one, and how the condition would ' +
               'compose across two, are carried forward unfilled; walking anyway would ' +
               'settle them by accident.');
  }

  for (const [name, value, by] of four) {
    if (value === null || value === undefined || value === '') {
      if (name !== 'question') stops.push(`\`${name}\` is empty — stop at the head.`);
    } else if (!by || !by.role) {
      stops.push(`\`${name}\` names no supplier — stop at the head.`);
    } else if (SUPPLIER_ROLES[by.role] !== true) {
      stops.push(`\`${name}\` was supplied by "${by.role}" — the walker supplying its own ` +
                 'head, or a role this gate does not recognise. A bound the walker chose is ' +
                 'a private decision to stop rather than a declared bound, and a grain each ' +
                 'line settles for itself makes the avoidance set a set of incomparable ' +
                 'members.');
    }
  }

  // SKILL step 3 — the second stop: what the bound bounds must be distinguished
  // by the supplier, never picked here.
  const readings = ["one line's length", "the enumeration's breadth"];
  if (!readings.includes(head.bound.bounds)) {
    stops.push('the supplied bound leaves both readings live — whether it bounds one ' +
               "line's length or the enumeration's breadth — and the walk cannot proceed " +
               'until they are distinguished. Returned to the supplier; no reading is ' +
               'picked here.');
  }

  // The supplied question against the battle's apparent subject. The supply
  // STANDS; the disagreement is recorded, not resolved.
  if (head.questions.length === 1) {
    const askText = String(head.apparent_subject || '').toLowerCase();
    const missing = head.questions[0].acts.filter(id => {
      const a = actionById(id);
      return !a || !askText.includes(a.name.toLowerCase());
    });
    if (missing.length) {
      notes.push('the supplied question and the battle\'s apparent subject DISAGREE — ' +
                 `apparent subject "${head.apparent_subject}" does not name ` +
                 `${missing.join(', ')}. The supply stands; recorded, not resolved.`);
    } else {
      notes.push(`agrees with the battle's apparent subject ("${head.apparent_subject}").`);
    }
  }

  return { passed: stops.length === 0, stops, notes };
}

// ── SKILL step 5 — the walked ledger. One row per ordering, as the walk meets
//    it: ordering_id, ordering_written_out, took, won. Four columns and no
//    fifth: no column, note or filter asks whether the act did work (Q3).

const ROW_SCHEMA = ['ordering_id', 'ordering_written_out', 'took', 'won'];
const SAMPLE_ROWS = 5;

function writeOut(line) {
  return line
    .map((turnActs, n) => `T${n + 1}: ${turnActs.length ? turnActs.join(' + ') : '(pass)'}`)
    .join('  |  ');
}

// `took` is read off the ordering's OWN written-out form and from nothing else
// (Q2, first half). One occurrence sets it (Q3).
function readTook(written, namedActs) {
  const tokens = written.split(/[^a-zA-Z]+/);
  return namedActs.some(id => tokens.includes(id));
}

function walkOrderings(i, head) {
  const plans = turnPlans(PLAYER.capacity);
  const named = head.questions[0].acts;
  const isPair = named.length > 1;
  const boundTurns = head.bound.turns;

  const ledger = {
    schema: ROW_SCHEMA,
    rows: 0,
    first_row_at: null,
    closed_at: null,
    cells: { won_took: 0, won_avoided: 0, notwon_took: 0, notwon_avoided: 0 },
    sample: [],
    witness: null,
    // Q4 bookkeeping. `skipped` is incremented nowhere: there is no branch in
    // this walk that passes over an ordering for a reason.
    internal: 0, leaves: 0, skipped: 0,
    plans: plans.length,
  };

  const record = (line, state) => {
    const written = writeOut(line);
    const took = readTook(written, named);                 // off the line's own acts
    const won = state.outcome === 'won';                   // off resolving THAT line
    ledger.rows += 1;
    if (ledger.first_row_at === null) ledger.first_row_at = new Date().toISOString();
    const cell = won ? (took ? 'won_took' : 'won_avoided')
                     : (took ? 'notwon_took' : 'notwon_avoided');
    ledger.cells[cell] += 1;
    const row = {
      ordering_id: ledger.rows,
      ordering_written_out: written,
      took: isPair ? (took ? 'took_at_least_one' : 'took_neither')
                   : (took ? 'took' : 'did_not_take'),
      won: won ? 'won' : 'not_won_by_bound',
    };
    if (ledger.sample.length < SAMPLE_ROWS) ledger.sample.push(row);
    // SKILL step 11 — the avoidance set: `won` and `did_not_take` / `took_neither`.
    if (won && !took && ledger.witness === null) ledger.witness = row;
  };

  const walk = (state, depth, line) => {
    // A settled line, or one that has reached the bound, is one ordering.
    if (state.outcome !== null || depth > boundTurns) {
      ledger.leaves += 1;
      record(line, state);
      return;
    }
    ledger.internal += 1;
    for (const plan of plans) {
      const s = deepCopy(state);
      const performed = [];
      for (const id of plan) {
        if (canAfford(s, id)) { act(s, id); performed.push(id); }
      }
      if (s.outcome === null) endTurn(s);
      walk(s, depth + 1, [...line, performed]);
    }
  };

  walk(announce(openBattle(i)), 1, []);
  ledger.closed_at = new Date().toISOString();
  return ledger;
}

// Q5 — replay the named witness from its WRITTEN-OUT FORM alone and confirm the
// identical pair of findings.
function replayWitness(i, written, namedActs) {
  const turns = written.split('  |  ').map(seg => {
    const body = seg.replace(/^T\d+:\s*/, '');
    return body === '(pass)' ? [] : body.split(' + ');
  });
  const s = announce(openBattle(i));
  const performed = [];
  for (const turnActs of turns) {
    const done = [];
    for (const id of turnActs) {
      if (canAfford(s, id)) { act(s, id); done.push(id); }
    }
    if (s.outcome === null) endTurn(s);
    performed.push(done);
  }
  const rewritten = writeOut(performed);
  return {
    took: readTook(rewritten, namedActs),
    won: s.outcome === 'won',
    rewritten,
  };
}

// ── SKILL step 6 — each check's failing shape, written down BEFORE it is run.

const FAILING_SHAPES = {
  Q1: 'a `question` field written, widened, narrowed or amended at any moment when a ' +
      'ledger row already exists; a question whose wording matches what the winning rows ' +
      'turned out to share; a head block with no closure to compare against.',
  Q2: 'a `won` filled from a class of lines, from resemblance to another row, from an ' +
      'argument that the act must be needed, or from anything other than a resolution of ' +
      'that line.',
  Q3: 'a `did_not_take` row annotated "took it, but it did nothing"; a `took` decided by ' +
      'weighing what the occurrence achieved; any column, note or filter in the ledger ' +
      'that asks whether the act did work.',
  Q4: 'any absent ordering, and in particular one absent with a reason attached — ' +
      '"obviously loses", "obviously uses it", "same as the row above".',
  Q5: 'the two findings differ on replay, or the written-out form is not complete enough ' +
      'to replay from.',
  Q6: '`passes`; `no dodge found`; the bound or the grain in a footnote, an appendix, a ' +
      'covering note or a separate file; a yes emitted while the head block\'s `bound` ' +
      'field stands empty.',
};

const OPEN_LINES = [
  'horizon — not settled by the corpus',
  '  what the bound bounds (one line\'s length or the enumeration\'s breadth) — not separated by the corpus',
  'general rule fixing a battle\'s named act — not settled by the corpus',
  'occurrence grain versus load-bearing grain — not settled by the corpus',
  'more than one question per battle — not settled by the corpus',
  'grain of "an ordering" — not settled by the corpus',
  'the record\'s destination and its obliged reader — not settled by the corpus',
];

console.log('\n\n' + '═'.repeat(72));
console.log('VERDICT 2 of 2 — INESCAPABILITY (can each battle\'s named act be dodged?)');
console.log('═'.repeat(72));
console.log('Per _skill/QUESTION_INESCAPABILITY/SKILL.md. A second, separate verdict:');
console.log('it is not solvability, it does not re-run solvability, and it is not folded');
console.log('into solvability\'s PASS/FAIL above.');

// SKILL step 4 — freeze what is being walked. The values are frozen for real,
// so a write from any step of the walk throws rather than passing unnoticed.
deepFreeze(OPPONENTS); deepFreeze(ACTIONS); deepFreeze(PLAYER);

// Gate H must be able to STOP, or it is decoration that emits verdicts. Four
// synthetic heads go through it before any real one, each carrying one of the
// shapes step 2 and step 3 say to stop on.
{
  const goodHead = () => ({
    battle: { value: 'a synthetic battle', supplied_by: { role: ROLE_GAME_MAKER, how: 'rules.js' } },
    questions: [{ acts: ['cut'], text: 'Cut', supplied_by: MAKER }],
    apparent_subject: 'when Cut is a gain',
    bound: { ...MAKER_SUPPLIED_HEAD.bound },
    grain: { ...MAKER_SUPPLIED_HEAD.grain },
  });
  const probes = [
    ['a bound the walker supplied to itself',
      h => { h.bound.supplied_by = { role: ROLE_WALKER, how: 'chosen by the walk' }; }],
    ['an empty question', h => { h.questions = []; }],
    ['two questions for one battle',
      h => { h.questions = [h.questions[0], { acts: ['rot'], text: 'Rot', supplied_by: MAKER }]; }],
    ['a bound leaving both readings live', h => { h.bound.bounds = ''; }],
  ];
  const results = probes.map(([label, break_]) => {
    const h = goodHead(); break_(h);
    return `${label}: ${gateH(h).passed ? 'NOT STOPPED — the gate is decoration' : 'stopped'}`;
  });
  const cleanPasses = gateH(goodHead()).passed;
  console.log('\nGate H self-test (the gate must be able to come back no):');
  for (const r of results) console.log('  ' + r);
  console.log(`  a head supplied whole: ${cleanPasses ? 'passes' : 'STOPPED — the gate cannot pass anything'}`);
  if (!cleanPasses || results.some(r => r.includes('NOT STOPPED'))) {
    console.log('  The gate does not discriminate. No head below is trustworthy.');
  }
}

let checksOk = true;
const inescapability = [];

for (let i = 0; i < OPPONENTS.length; i++) {
  const spec = OPPONENTS[i];

  // step 1 — head block, closed before the first ordering is walked.
  const head = openHead(i);
  const closure = closeHead(head);
  closure.battle_object_hash = sha(JSON.stringify(battleObject(i)));
  closure.game_source_hash = gameSourceHash();

  console.log(`\n\n[${i + 1}] ${spec.name} — INESCAPABILITY`);
  console.log('  ' + '─'.repeat(68));
  console.log(`  HEAD BLOCK (closed ${closure.closed_at}, sha ${closure.hash})`);
  const by = s => s && s.role ? `${s.role} (${s.how})` : '(none named)';
  console.log(`    battle    : ${head.battle.value}`);
  console.log(`                supplied_by: ${by(head.battle.supplied_by)}`);
  const qtext = head.questions.length === 1 ? head.questions[0].text
              : head.questions.length === 0 ? '(none supplied)'
              : head.questions.map(q => q.text).join(' AND ');
  console.log(`    question  : ${qtext}`);
  console.log(`                supplied_by: ${head.questions.length === 1 ? by(head.questions[0].supplied_by) : '(see stop)'}`);
  console.log(`                source     : ${head.question_source}`);
  console.log(`    bound     : ${head.bound.verbatim}`);
  console.log(`                supplied_by: ${by(head.bound.supplied_by)}`);
  console.log(`    grain     : ${head.grain.verbatim}`);
  console.log(`                supplied_by: ${by(head.grain.supplied_by)}`);

  // step 2 — Gate H, on the block alone.
  const gate = gateH(head);
  console.log(`  GATE H    : ${gate.passed ? 'passed — the head is supplied whole' : 'STOP AT THE HEAD'}`);
  for (const n of gate.notes) console.log(`              note: ${n}`);
  for (const s of gate.stops) console.log(`              stop: ${s}`);
  if (!gate.passed) {
    console.log('  No ordering is walked and no verdict is written past a stop at the head.');
    checksOk = false;
    inescapability.push({ name: spec.name, verdict: 'no verdict — stop at Gate H', asks: spec.asks, forced: 'unsettled' });
    continue;
  }

  // step 4 — the frozen battle object.
  console.log(`  FROZEN    : battle object sha ${closure.battle_object_hash}, game source sha ${closure.game_source_hash}`);
  console.log(`              opponent order, its values, the capacity the turns' costs are`);
  console.log(`              drawn against, and the six acts closed to change — deep-frozen,`);
  console.log(`              so a write from any step of the walk throws.`);

  // step 5 — the walk.
  const named = head.questions[0].acts;
  const isPair = named.length > 1;
  const t0 = Date.now();
  let ledger, walkError = null;
  try {
    ledger = walkOrderings(i, head);
  } catch (e) {
    walkError = e;
  }
  if (walkError) {
    console.log(`  LEDGER    : VOID — a step of the walk threw: ${walkError.message}`);
    console.log('              (a write to the frozen battle object throws here by design)');
    checksOk = false;
    inescapability.push({ name: spec.name, verdict: 'no verdict — the walk wrote to the frozen battle object', asks: spec.asks, forced: 'unsettled' });
    continue;
  }
  const secs = ((Date.now() - t0) / 1000).toFixed(1);

  const c = ledger.cells;
  const tookLabel = isPair ? 'took_at_least_one' : 'took';
  const avoidLabel = isPair ? 'took_neither' : 'did_not_take';
  console.log(`  LEDGER    : ${ledger.rows} rows, walked in ${secs}s — columns ${ROW_SCHEMA.join(', ')}`);
  console.log(`              won             + ${tookLabel.padEnd(17)} : ${c.won_took}`);
  console.log(`              won             + ${avoidLabel.padEnd(17)} : ${c.won_avoided}`);
  console.log(`              not_won_by_bound + ${tookLabel.padEnd(16)} : ${c.notwon_took}`);
  console.log(`              not_won_by_bound + ${avoidLabel.padEnd(16)} : ${c.notwon_avoided}`);
  console.log('  ROWS AS THEY CAME (first ' + SAMPLE_ROWS + ' of ' + ledger.rows + '):');
  for (const r of ledger.sample) {
    console.log(`      #${String(r.ordering_id).padEnd(3)} ${r.ordering_written_out.padEnd(46)} ${r.took.padEnd(18)} ${r.won}`);
  }

  // step 11 — the avoidance set.
  console.log(`  AVOIDANCE SET (won + ${avoidLabel}): ${c.won_avoided} member(s)`);

  // ── steps 7-10, 12-13 — the six checks, each against its failing shape.
  const checks = {};

  // Q1 — the question was fixed before the walk, not read off it.
  const headUnchanged = sha(JSON.stringify(head)) === closure.hash;
  const closedFirst = ledger.first_row_at !== null && closure.closed_at <= ledger.first_row_at;
  checks.Q1 = {
    ok: headUnchanged && closedFirst && Object.isFrozen(head),
    why: `head hash at closure ${closure.hash} = head hash now ${sha(JSON.stringify(head))}; ` +
         `closed ${closure.closed_at} before the first row ${ledger.first_row_at}; head frozen ${Object.isFrozen(head)}. ` +
         'The named act is an input to this file, read from a declaration in rules.js when ' +
         'one exists and otherwise from the maker table above the walk — never off which ' +
         'actions turn up in the winning rows.',
  };

  // Q2 — the two findings were reached two different ways.
  const audit = [...ledger.sample, ...(ledger.witness ? [ledger.witness] : [])].map(r => {
    const rp = replayWitness(i, r.ordering_written_out, named);
    const tookAgain = isPair ? (rp.took ? 'took_at_least_one' : 'took_neither')
                             : (rp.took ? 'took' : 'did_not_take');
    return { id: r.ordering_id, ok: tookAgain === r.took && (rp.won ? 'won' : 'not_won_by_bound') === r.won };
  });
  checks.Q2 = {
    ok: audit.every(a => a.ok),
    why: '`took` is computed by readTook() from the ordering\'s own written-out form and ' +
         'reaches nothing else; `won` is read from the engine\'s outcome after THAT line was ' +
         'resolved to its settling instant. Neither function can see the other\'s value. ' +
         `Re-derived independently on ${audit.length} retained rows (the sample and the witness): ` +
         `${audit.filter(a => a.ok).length}/${audit.length} agree. ` +
         'The other rows are audited structurally, not row by row — see the record.',
  };

  // Q3 — occurrence grain, no effect clause.
  const schemaOk = JSON.stringify(ledger.schema) === JSON.stringify(ROW_SCHEMA);
  checks.Q3 = {
    ok: schemaOk,
    why: `the ledger carries exactly ${ROW_SCHEMA.length} columns (${ROW_SCHEMA.join(', ')}) and no ` +
         'fifth: no column, note or filter in it asks whether the act did work. One occurrence ' +
         'in the written-out form sets `took`. THIS IS AN OCCURRENCE-GRAIN VERDICT — the mark ' +
         'is made because the two grains can come apart, and it leaves open which grain the ' +
         'property is properly stated at.',
  };

  // Q4 — nothing was skipped.
  const plansIndependently = countPlansIndependently(PLAYER.capacity);
  const treeComplete = ledger.leaves === 44 * ledger.internal + 1;
  const rowsMatch = ledger.rows === ledger.leaves;
  checks.Q4 = {
    ok: plansIndependently === ledger.plans && treeComplete && rowsMatch && ledger.skipped === 0,
    why: `turn-plans the grain yields: ${ledger.plans} enumerated vs ${plansIndependently} counted a ` +
         `second way (knapsack DP) — ${plansIndependently === ledger.plans ? 'agree' : 'DISAGREE'}. ` +
         `Tree completeness: ${ledger.leaves} leaves vs 44x${ledger.internal}+1 = ${44 * ledger.internal + 1} — ` +
         `${treeComplete ? 'agree' : 'DISAGREE'} (every unsettled node took all ${ledger.plans} plans; ` +
         'no memoisation, no pruning, no ordering passed over). ' +
         `Ledger rows ${ledger.rows} vs leaves ${ledger.leaves} — ${rowsMatch ? 'agree' : 'DISAGREE'}. ` +
         `Orderings absent with a reason attached: ${ledger.skipped}.`,
  };

  // step 4 again — the battle object must not have changed across the ledger.
  const objNow = sha(JSON.stringify(battleObject(i)));
  const srcNow = gameSourceHash();
  const frozenHeld = objNow === closure.battle_object_hash && srcNow === closure.game_source_hash;
  if (!frozenHeld) {
    console.log(`  FROZEN    : CHANGED ACROSS THE LEDGER (object ${objNow}, source ${srcNow}) — the ledger is void.`);
    checksOk = false;
    inescapability.push({ name: spec.name, verdict: 'no verdict — the battle changed before the ledger closed', asks: spec.asks, forced: 'unsettled' });
    continue;
  }

  // steps 12/13 — the verdict, in the one form its evidence can carry.
  let verdictLine, verdictKind, forced;
  if (ledger.witness) {
    // NO — one named ordering, written out in full, carrying NO bound.
    verdictKind = 'no';
    forced = false;
    const rp = replayWitness(i, ledger.witness.ordering_written_out, named);
    const rpTook = isPair ? (rp.took ? 'took_at_least_one' : 'took_neither')
                          : (rp.took ? 'took' : 'did_not_take');
    checks.Q5 = {
      ok: rpTook === ledger.witness.took && (rp.won ? 'won' : 'not_won_by_bound') === ledger.witness.won,
      why: `replayed from the written-out form alone: ${rpTook} / ${rp.won ? 'won' : 'not_won_by_bound'} ` +
           `against the recorded ${ledger.witness.took} / ${ledger.witness.won}.`,
    };
    checks.Q6 = { ok: true, why: 'not applicable — Q6 tests a yes, and this verdict is a no.' };
    const names = named.map(id => actionById(id).name);
    verdictLine =
      'NO — the avoidance set is not empty. The ordering below wins without ever taking ' +
      (isPair ? `either of ${names.join(' or ')} (the union, never the intersection).`
              : `${names[0]}.`);
  } else {
    // YES — a bounded emptiness that carries its bound and its grain in its own
    // sentence. Nothing shorter is admitted.
    verdictKind = 'yes';
    forced = true;
    checks.Q5 = { ok: true, why: 'not applicable — Q5 tests a named witness, and there is none.' };
    verdictLine =
      'YES — the avoidance set was found empty over the orderings walked, to the stated ' +
      `bound (${head.bound.verbatim}), under the stated grain (${head.grain.verbatim})`;
    checks.Q6 = {
      ok: verdictLine.includes(head.bound.verbatim) && verdictLine.includes(head.grain.verbatim) &&
          head.bound.verbatim !== '',
      why: 'the bound and the grain stand inside the verdict sentence itself, not in a ' +
           'footnote, an appendix, a covering note or a separate file.',
    };
  }

  console.log('  CHECKS (each with the failing shape it was looking for):');
  for (const q of ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6']) {
    console.log(`    ${q} ${checks[q].ok ? 'ok  ' : 'NO  '} looking for: ${FAILING_SHAPES[q]}`);
    console.log(`         found: ${checks[q].why}`);
  }

  const stopRuleHit = !checks.Q1.ok || !checks.Q4.ok || !checks.Q6.ok;
  if (stopRuleHit) {
    checksOk = false;
    console.log('  VERDICT   : VOID — a defect at Q1, Q4 or Q6 is reported and stops the build,');
    console.log('              and it voids the run\'s verdict rather than downgrading it.');
    inescapability.push({ name: spec.name, verdict: 'VOID (defect at Q1/Q4/Q6)', asks: spec.asks, forced: 'unsettled' });
  } else {
    console.log(`  VERDICT   : ${verdictLine}`);
    if (verdictKind === 'no') {
      console.log('              WITNESS (carries no bound — no horizon can unmake it):');
      for (const seg of ledger.witness.ordering_written_out.split('  |  ')) {
        console.log(`                  ${seg}`);
      }
      console.log(`              ordering #${ledger.witness.ordering_id}: ${ledger.witness.took} / ${ledger.witness.won}`);
      if (!checks.Q5.ok) console.log('              Q5 came back NO on this witness — reported, repaired nowhere here.');
    } else {
      const vacuous = c.won_took + c.won_avoided === 0;
      console.log(`              ${vacuous ? 'VACUOUS — no row in the `won` column reads `won`: an empty winning set, true and worthless.' : 'NON-VACUOUS — rows read `won` and none of those avoided.'}`);
      if (vacuous) forced = 'vacuously';
    }
    inescapability.push({
      name: spec.name, asks: spec.asks, verdict: verdictKind,
      forced, witness: ledger.witness ? ledger.witness.ordering_written_out : null,
      question: head.questions[0].text,
    });
  }
}

// ── SKILL step 16 — the open lines, each in its own state, none of them closed.

console.log('\n\n  OPEN LINES (honest states — gaps in the corpus, not faults in the battle');
console.log('  or in the walk; carried forward, closed by nothing here):');
for (const l of OPEN_LINES) console.log('    ' + l);

// ── The intended question against what is actually forced.

console.log('\n' + '-'.repeat(64));
console.log('INTENDED QUESTION vs WHAT IS ACTUALLY FORCED');
for (const r of inescapability) {
  const f = r.forced === true ? 'YES — forced'
          : r.forced === 'vacuously' ? 'yes, but VACUOUSLY (nothing won)'
          : r.forced === false ? 'NO — dodgeable'
          : 'unsettled';
  console.log(`  ${r.name}`);
  console.log(`     intended question : ${r.asks}`);
  console.log(`     actually forced   : ${f}`);
  if (r.witness) console.log(`     dodged by         : ${r.witness}`);
}

console.log('\n' + '-'.repeat(64));
console.log(checksOk
  ? 'The inescapability checks stand — no defect at Gate H, Q1, Q4 or Q6.'
  : 'FAIL — a defect at Gate H, Q1, Q4 or Q6. Reported, and it voids the verdict.');
console.log('A `no` verdict is a FINDING, not a defect: its address is the opponent — its');
console.log('order, the values it walks, how much it can take — and the acts are closed to');
console.log('it. No correction is proposed, made or licensed here. The exit code below');
console.log('carries solvability and the integrity of the checks, and folds in neither');
console.log('inescapability verdict.');

process.exit(allOk && checksOk ? 0 : 1);

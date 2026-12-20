// Run with:  node tests/parser-test.js
// Checks the notation rules in parser.js and that every tune in tunes.js reads cleanly.
'use strict';
const assert = require('assert');
const path = require('path');
const FT = require(path.join(__dirname, '..', 'parser.js'));

let passed = 0;
function test(name, fn) {
  try { fn(); passed++; }
  catch (e) { console.error('FAIL ' + name + '\n  ' + e.message); process.exitCode = 1; }
}
const durs = text => { const c = FT.parseChunk(text); return c.ok ? c.notes.map(n => n.label + '=' + +n.dur.toFixed(3)).join(' ') : 'ERR'; };

/* chunks */
test('single note is one beat', () => assert.strictEqual(durs('A2'), 'A2=1'));
test('dot and slur split the beat', () => {
  assert.strictEqual(durs('A1.A2'), 'A1=0.5 A2=0.5');
  assert.strictEqual(durs('A1-A2'), 'A1=0.5 A2=0.5');
  assert.strictEqual(durs('A1A2'), 'A1=0.5 A2=0.5'); // old style still reads
});
test('slur is recorded on the note', () => {
  const c = FT.parseChunk('D2-D4');
  assert.deepStrictEqual(c.notes.map(n => n.slurNext), [true, false]);
});
test('_n sizes the whole chunk', () => {
  assert.strictEqual(durs('A1.A1_2'), 'A1=1 A1=1');
  assert.strictEqual(durs('E0_2'), 'E0=2');
  assert.strictEqual(durs('A1_1/2'), 'A1=0.5');
});
test('long-short inside a sized chunk', () => assert.strictEqual(durs('D3>A0_2'), 'D3=1.5 A0=0.5'));
test('short-long', () => assert.strictEqual(durs("A0<A2'_2"), "A0=0.5 A2'=1.5"));
test('triplet', () => assert.strictEqual(durs('A3.E0.E1'), 'A3=0.333 E0=0.333 E1=0.333'));
test('low finger', () => assert.strictEqual(FT.parseChunk("E2'").notes[0].low, true));
test('slur into the next beat', () => {
  assert.strictEqual(durs('A1_2-'), 'A1=2');
  assert.strictEqual(FT.parseChunk('A1_2-').notes[0].slurNext, true);
  assert.strictEqual(FT.parseChunk('A1.A2-').notes[1].slurNext, true);
  assert.strictEqual(FT.parseChunk('A1-_2').ok, false);  // - goes after _n
  assert.strictEqual(FT.parseChunk('A1.').ok, false);    // . needs a note after it
  assert.strictEqual(FT.parseChunk('z-').ok, false);     // rests can't be slurred
  assert.deepStrictEqual(FT.parseDocument('D1_2- D0 | A1- |\nA2 |').errors, []); // across bars and lines
  assert.strictEqual(FT.parseDocument('A1- z |').errors.length, 1);
  assert.strictEqual(FT.parseDocument('A1 A2- |').errors.length, 1);
  assert.strictEqual(FT.timeline('A1_2- A2 |').length, 3);
});
test('joins can\'t clash or double up as --', () => {
  for (const c of ['A1--A2', 'A1--', 'A1_2--', 'A1.-A2', 'A1-.A2', 'A1.>-A2']) assert.strictEqual(FT.parseChunk(c).ok, false, c);
  for (const c of ['A1.>A2', 'A1->A2', 'A0-<<A3_3']) assert.strictEqual(FT.parseChunk(c).ok, true, c);
});
test('a doubled dot is a warning, not an error', () => {
  const c = FT.parseChunk('A1..A2');
  assert.strictEqual(c.ok, true); assert.strictEqual(c.warnings.length, 1);
  assert.strictEqual(durs('A1..A2'), 'A1=0.5 A2=0.5');
  const d = FT.parseDocument('A0 A1..A2 |');
  assert.strictEqual(d.errors.length, 0); assert.strictEqual(d.warnings.length, 1);
  assert.strictEqual(d.systems[0].notices[0].level, 'warning');
  assert.strictEqual(FT.parseDocument('A1- z |').systems[0].notices[0].level, 'error');
});
test('high finger', () => {
  const n = FT.parseChunk('G3"_2').notes[0];
  assert.strictEqual(n.high, true); assert.strictEqual(n.low, false); assert.strictEqual(n.dur, 2);
  assert.strictEqual(FT.parseChunk('G0"').ok, false); // open strings can't be raised
  assert.strictEqual(FT.classifyLine('G2_2 G3" D0_2 D1 |').type, 'sequence');
});
test('rests', () => { assert.strictEqual(durs('z_3'), 'z=3'); assert.strictEqual(FT.parseChunk('z').rest, true); });
test('bad chunks are refused', () => {
  for (const bad of ["A0'", "z'", 'A1_2A1', '.A1', 'A1>', 'Q5', '_2']) assert.strictEqual(FT.parseChunk(bad).ok, false, bad);
});

/* line kinds */
test('line kinds', () => {
  assert.strictEqual(FT.classifyLine('── Verse ──').type, 'section');
  assert.strictEqual(FT.classifyLine('-- Chorus --').type, 'section');
  assert.strictEqual(FT.classifyLine('D2 D2 D2 D0-D1 | D2 D1 D0 z |').type, 'sequence');
  assert.strictEqual(FT.classifyLine('|: D3>A0 A1.D3 :|').type, 'sequence');
  assert.strictEqual(FT.classifyLine('[time for] [us to]').type, 'lyrics');
  assert.strictEqual(FT.classifyLine('time for  us to').type, 'text');
  assert.strictEqual(FT.classifyLine('   ').type, 'blank');
});

/* lyrics */
const sys = text => FT.parseDocument(text).systems[0];
test('one cell per chunk, rests included', () => {
  const s = sys('D2 D1 D0 z\n[Old] [Man] [say,] []');
  assert.deepStrictEqual(s.lyrics[0].match.cells, ['Old', 'Man', 'say,', '']);
  assert.strictEqual(s.lyrics[0].match.problems.length, 0);
});
test('rests can be skipped', () => {
  const s = sys('D2-D4 D4 z A3-A2\n[leave] [her.] [To-]');
  assert.deepStrictEqual(s.lyrics[0].match.cells, ['leave', 'her.', null, 'To-']);
});
test('a chunk with two notes takes one cell', () => {
  const s = sys('A1 A1 A0 D2.D3\n[voy-] [-age] [is] [long and the]');
  assert.deepStrictEqual(s.lyrics[0].match.cells, ['voy-', '-age', 'is', 'long and the']);
});
test('bars keep a mistake from spreading', () => {
  const s = sys('D1 D1 D1>D0_2 | D2>D2_2 D2>D1_2 | D1 D0 z_2\n[Leave] [her,] [John-ny,] | [time] [for] [us to] | [leave] [her.]');
  const m = s.lyrics[0].match;
  assert.deepStrictEqual(m.problems.map(p => p.bar), [2]);
  assert.deepStrictEqual(m.cells.slice(0, 3), ['Leave', 'her,', 'John-ny,']);
  assert.deepStrictEqual(m.cells.slice(5), ['leave', 'her.', null]);
});
test('without bars a mismatch covers the whole line', () => {
  const s = sys('D2>D2_2 D2>D1_2\n[time] [for] [us to]');
  assert.strictEqual(s.lyrics[0].match.problems.length, 1);
  assert.strictEqual(s.lyrics[0].match.problems[0].bar, null);
});
test('unbracketed lyrics are flagged', () => {
  const doc = FT.parseDocument('D2>D2_2 D2>D1_2\ntime for  us to');
  assert.strictEqual(doc.systems[0].lyrics[0].unbracketed, true);
  assert.ok(doc.errors.some(e => /brackets/.test(e.message)));
});
test('text outside brackets is flagged', () => {
  const s = sys('D2 D2\n[a] oops [b]');
  assert.ok(s.lyrics[0].match.problems.some(p => /outside/.test(p.message)));
});

/* repeats */
test('colons count the repeats', () => {
  assert.strictEqual(FT.timeline('A0 A1').events.length, 2);
  assert.strictEqual(FT.timeline('|: A0 A1 :|').events.length, 4);
  assert.strictEqual(FT.timeline('|:: A0 A1 ::|').events.length, 6);
  assert.strictEqual(FT.timeline('|::: A0 :::|').events.length, 4);
});
test('repeat across lines', () => {
  const doc = FT.parseDocument('|: A0 A1 |\n   A2 A3 :|\nE0');
  assert.deepStrictEqual(doc.systems.map(s => s.passes), [2, 2, 1]);
  assert.strictEqual(FT.timeline(doc).events.length, 9);
});
test('lyric lines: first n, round-robin, extras ignored', () => {
  const doc = FT.parseDocument('|:: A0 A1 ::|\n[a] [b]\n[c] [d]');
  const s = doc.systems[0];
  assert.deepStrictEqual([0, 1, 2].map(k => FT.lyricsForPass(s, k).raw), ['[a] [b]', '[c] [d]', '[a] [b]']);
  const once = FT.parseDocument('A0 A1\n[a] [b]\n[c] [d]').systems[0];
  assert.deepStrictEqual(once.lyrics.map(l => l.ignored), [false, true]);
  const chorus = FT.parseDocument('|: A0 A1 :|\n[same] [words]').systems[0];
  assert.strictEqual(FT.lyricsForPass(chorus, 1).raw, '[same] [words]');
});
test('an unclosed repeat is reported', () => {
  assert.ok(FT.parseDocument('|: A0 A1').errors.some(e => /never ends/.test(e.message)));
});
test('sections and lyrics do not play', () => {
  const t = FT.timeline('── Verse ──\nA0 A1\n[a] [b]');
  assert.deepStrictEqual(t.events.map(e => e.label), ['A0', 'A1']);
});

/* every tune in the book */
global.window = {};
require(path.join(__dirname, '..', 'tunes.js'));
for (const tune of window.TUNES) {
  test('tune ' + tune.id, () => {
    const text = tune.text || tune.seq;
    const doc = FT.parseDocument(text);
    assert.deepStrictEqual(doc.errors, [], JSON.stringify(doc.errors));
    const t = FT.timeline(doc);
    const bars = t.length / tune.beats;
    assert.ok(Math.abs(bars - Math.round(bars)) < 1e-6, `${t.length} beats is not whole bars of ${tune.beats}`);
  });
}

console.log(process.exitCode ? 'Some tests failed.' : `All ${passed} tests passed.`);

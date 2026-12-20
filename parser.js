/*
 * parser.js — the fiddle tab notation, in one place.
 *
 * Pure functions only (text in, data out): no page, no drawing, no timing.
 * Every page loads it with <script src="parser.js"></script> and uses window.FiddleTab.
 * It also works in node (require('./parser.js')), which is how tests/parser-test.js runs.
 *
 * Notation summary
 *   A2      string + finger (0 = open string)          A2'   low finger   A2"  high finger
 *   A1 A2   space = next beat (a "chunk" is one beat)  A1.A2 two notes in a beat, separate bows
 *   A1-A2   two notes in a beat, slurred               E0_2  the whole chunk lasts 2 beats
 *   A1- A2  a - at the very end of a chunk slurs into the next beat (A1_2- A2: _n first, then -)
 *   A0>A1   long-short (3/4 + 1/4), < short-long       z     silence
 *   |       bar line            |: ... :|  play twice   |:: ... ::|  play three times (one more per colon)
 *   ── Name ──                  section heading
 *   [Old] [Man] [say,] | ...    lyrics: one [cell] per chunk; rests may be skipped; | keeps bars apart
 *
 * The sequence is authoritative: lyrics follow the tab and its repeats, never the other way round.
 */
(function (root) {
  'use strict';

  const RATIOS = { '>': 0.75, '>>': 0.875, '<': 0.25, '<<': 0.125 };
  const SECTION_RE = /^\s*(─{2,}|-{2,}|={2,})\s*(.*?)\s*(─{2,}|-{2,}|={2,})\s*$/;
  // Loose shape of a chunk, used to recognise a tab line even when one chunk has a typo
  const CHUNK_SHAPE = /^(?:[GDAE][0-4]|z)[GDAEz0-4'".\-<>_\/\d]*$/i;

  /* ---------- bar markers ---------- */

  function barMarker(tok) {
    if (tok === '|' || tok === '||') return { kind: 'bar', text: tok };
    let m = tok.match(/^\|(:+)$/);
    if (m) return { kind: 'open', colons: m[1].length, text: tok };
    m = tok.match(/^(:+)\|$/);
    if (m) return { kind: 'close', colons: m[1].length, text: tok };
    return null;
  }

  // Split a tab line into tokens; bar markers glued to a chunk ("|:D0") are separated
  function tokenize(line) {
    return line.replace(/(:+\||\|:+|\|\|?)/g, ' $1 ').split(/\s+/).filter(Boolean);
  }

  /* ---------- one chunk (one beat, or _n beats) ---------- */

  function parseChunk(text) {
    const fail = msg => ({ ok: false, text, error: msg, notes: [], beats: 0, rest: false });
    // a - at the very end (after any _n) slurs into the first note of the next chunk
    if (/--/.test(text)) return fail('-- isn\'t used: to slur into a note in its own beat, end the chunk with - and put a space (A1- A2)');
    const slurOut = /-$/.test(text);
    const sized = slurOut ? text.slice(0, -1) : text;
    let body = sized, beats = 1;
    const lm = sized.match(/^(.*?)_(\d+(?:\.\d+)?)(?:\/(\d+))?$/);
    if (lm) {
      body = lm[1];
      beats = parseFloat(lm[2]);
      if (lm[3]) beats /= parseInt(lm[3], 10);
      if (!(beats > 0)) return fail('length must be more than 0');
    }
    if (!body) return fail('no notes before _');
    if (body.includes('_')) return fail('_n is only allowed once, at the end');

    const re = /([GDAE][1-4]['"]|[GDAE][0-4]|z)|(>>|<<|>|<)|([.\-])/giy;
    const notes = [], marks = {};
    let join = null; // the . or - already written since the last note
    const warnings = [];
    re.lastIndex = 0;
    while (re.lastIndex < body.length) {
      const at = re.lastIndex;
      const m = re.exec(body);
      if (!m) return fail(`can't read "${body.slice(at)}"`);
      if (m[2]) {
        if (!notes.length) return fail(`${m[2]} needs a note before it`);
        marks[notes.length - 1] = m[2];
        continue;
      }
      if (m[3]) {
        if (!notes.length) return fail(`${m[3]} needs a note before it`);
        if (join && join !== m[3]) return fail('. and - can\'t join the same two notes: . is separate bows, - is one bow');
        if (join === '.' && !warnings.length) warnings.push('.. is doubled: one . is enough');
        join = m[3];
        notes[notes.length - 1].slurNext = m[3] === '-';
        continue;
      }
      join = null;
      const raw = m[1];
      if (raw.toLowerCase() === 'z') {
        notes.push({ label: 'z', rest: true, slurNext: false });
      } else {
        const label = raw[0].toUpperCase() + raw.slice(1);
        notes.push({ label, string: label[0], finger: +label[1], low: label.endsWith("'"), high: label.endsWith('"'), rest: false, slurNext: false });
      }
    }
    if (!notes.length) return fail('no notes');
    if (/[.\-]$/.test(body)) {
      const j = body.slice(-1);
      return fail(j === '-' && lm ? '- goes at the very end, after _n (like A1_2-)' : `${j} needs a note after it`);
    }
    if (slurOut) {
      if (notes[notes.length - 1].rest) return fail('a rest can\'t be slurred');
      notes[notes.length - 1].slurNext = true;
    }
    const k = notes.length;
    const d = notes.map(() => beats / k);
    for (const key of Object.keys(marks)) {
      const j = Number(key);
      if (j >= k - 1) return fail(`${marks[key]} needs a note after it`);
      const total = d[j] + d[j + 1];
      d[j] = total * RATIOS[marks[key]];
      d[j + 1] = total - d[j];
    }
    notes.forEach((n, i) => { n.dur = d[i]; });
    return { ok: true, text, notes, beats, rest: notes.every(n => n.rest), slurOut, warnings };
  }

  /* ---------- what kind of line is this? ---------- */

  function classifyLine(line) {
    if (!line.trim()) return { type: 'blank' };
    const s = line.match(SECTION_RE);
    if (s && s[2]) return { type: 'section', title: s[2] };
    if (/\[[^\]]*\]/.test(line)) return { type: 'lyrics' };
    const toks = tokenize(line);
    const chunks = toks.filter(t => !barMarker(t));
    if (chunks.length) {
      const shaped = chunks.filter(t => CHUNK_SHAPE.test(t)).length;
      if (shaped / chunks.length >= 0.75 && chunks.some(t => parseChunk(t).ok)) return { type: 'sequence' };
    }
    return { type: 'text' };
  }

  /* ---------- a tab line ---------- */

  function parseSequenceLine(raw, lineNo) {
    const items = [], chunks = [], bars = [[]];
    for (const tok of tokenize(raw)) {
      const mk = barMarker(tok);
      if (mk) {
        items.push(mk);
        if (bars[bars.length - 1].length) bars.push([]);
        continue;
      }
      const c = parseChunk(tok);
      c.index = chunks.length;
      chunks.push(c);
      items.push({ kind: 'chunk', chunk: c });
      bars[bars.length - 1].push(c.index);
    }
    if (!bars[bars.length - 1].length) bars.pop();
    return { line: lineNo, raw, items, chunks, bars };
  }

  /* ---------- a lyric line: [cells], optional | between bars ---------- */

  function parseLyricLine(raw, lineNo) {
    const groups = [[]];
    let usesBars = false, stray = '';
    const re = /\[([^\]]*)\]|(\|)|(\S)/g;
    let m;
    while ((m = re.exec(raw))) {
      if (m[1] !== undefined) groups[groups.length - 1].push(m[1].trim());
      else if (m[2]) { usesBars = true; groups.push([]); }
      else stray += m[3];
    }
    // a leading or trailing | makes an empty group at the edge: drop those
    while (groups.length > 1 && !groups[0].length) groups.shift();
    while (groups.length > 1 && !groups[groups.length - 1].length) groups.pop();
    return { line: lineNo, raw, groups, usesBars, stray };
  }

  // Pair cells with chunks. Same count: one each (rests take their [] cells).
  // Count equal to the chunks that aren't rests: rests are skipped. Anything else: a mismatch.
  function assignCells(cells, idxs, chunks, out) {
    if (!idxs.length) return cells.length ? `${cells.length} lyrics but no tab to go with them` : null;
    if (cells.length === idxs.length) { idxs.forEach((ix, n) => { out[ix] = cells[n]; }); return null; }
    const sounding = idxs.filter(ix => !chunks[ix].rest);
    if (cells.length === sounding.length) { sounding.forEach((ix, n) => { out[ix] = cells[n]; }); return null; }
    if (!cells.length) return null; // a bar with no words is fine
    out[idxs[0]] = cells.join(' ');  // keep the words visible, flagged
    const rests = idxs.length - sounding.length;
    return `${cells.length} lyric${cells.length === 1 ? '' : 's'} for ${idxs.length} chunks` +
      (rests ? ` (${sounding.length} without the rests)` : '');
  }

  function matchLyrics(seq, lyr) {
    const cells = new Array(seq.chunks.length).fill(null);
    const problems = []; // {bar (1-based) or null, message}
    const badBars = new Set();
    if (lyr.stray) problems.push({ bar: null, message: `text outside [brackets]: "${lyr.stray}"` });
    if (lyr.usesBars) {
      const n = Math.max(lyr.groups.length, seq.bars.length);
      for (let b = 0; b < n; b++) {
        const group = lyr.groups[b] || [];
        const bar = seq.bars[b];
        if (!bar) { if (group.length) problems.push({ bar: b + 1, message: 'more bars of lyrics than of tab' }); continue; }
        const msg = assignCells(group, bar, seq.chunks, cells);
        if (msg) { problems.push({ bar: b + 1, message: msg }); badBars.add(b); }
      }
    } else {
      const all = [].concat(...lyr.groups);
      const msg = assignCells(all, seq.chunks.map(c => c.index), seq.chunks, cells);
      if (msg) { problems.push({ bar: null, message: msg }); seq.bars.forEach((_, b) => badBars.add(b)); }
    }
    return { cells, problems, badBars };
  }

  /* ---------- the whole text ---------- */

  function parseDocument(text) {
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    const items = [];
    const errors = [];   // {line (1-based), bar (1-based or null), message, kind?}: things that are wrong
    const warnings = []; // same shape: harmless, but worth tidying
    let current = null;

    lines.forEach((raw, i) => {
      const cls = classifyLine(raw);
      if (cls.type === 'blank') { current = null; return; }
      if (cls.type === 'section') { current = null; items.push({ type: 'section', title: cls.title, line: i }); return; }
      if (cls.type === 'sequence') {
        current = { type: 'system', line: i, seq: parseSequenceLine(raw, i), lyrics: [], passes: 1, notices: [] };
        items.push(current);
        return;
      }
      if (cls.type === 'lyrics') {
        if (current) { current.lyrics.push(parseLyricLine(raw, i)); return; }
        items.push({ type: 'text', line: i, text: raw, warning: 'lyrics without a tab line above them' });
        errors.push({ line: i + 1, bar: null, message: 'lyrics without a tab line above them' });
        return;
      }
      // plain text right under a tab line: lyrics that forgot their brackets
      if (current) {
        current.lyrics.push({ line: i, raw, groups: [], usesBars: false, stray: '', unbracketed: true });
        return;
      }
      items.push({ type: 'text', line: i, text: raw });
    });

    const systems = items.filter(it => it.type === 'system');

    // chunk errors
    for (const sys of systems) {
      sys.seq.bars.forEach((bar, b) => bar.forEach(ix => {
        const c = sys.seq.chunks[ix];
        if (!c.ok) errors.push({ line: sys.line + 1, bar: b + 1, message: `"${c.text}": ${c.error}`, kind: 'chunk' });
        else for (const w of c.warnings) {
          warnings.push({ line: sys.line + 1, bar: b + 1, message: `"${c.text}": ${w}` });
          sys.notices.push({ level: 'warning', bar: b + 1, message: `"${c.text}" ${w}` });
        }
      }));
    }

    // a slur out of a chunk (A1- A2) needs a note to land on: not a rest, not the end
    const flat = [];
    for (const sys of systems) sys.seq.bars.forEach((bar, b) => bar.forEach(ix => flat.push({ sys, b, c: sys.seq.chunks[ix] })));
    flat.forEach((f, i) => {
      if (!f.c.ok || !f.c.slurOut) return;
      const next = flat[i + 1];
      const msg = !next ? 'nothing after it to slur into'
        : (next.c.ok && next.c.notes[0].rest) ? 'slurs into a rest' : null;
      if (msg) {
        errors.push({ line: f.sys.line + 1, bar: f.b + 1, message: `"${f.c.text}": ${msg}` });
        f.sys.notices.push({ level: 'error', bar: f.b + 1, message: `"${f.c.text}" ${msg}` });
      }
    });

    // repeats: how many times each tab line is played
    let regionStart = 0; // index into systems
    let open = false;
    systems.forEach((sys, s) => {
      for (const it of sys.seq.items) {
        if (it.kind === 'open') { regionStart = s; open = true; }
        else if (it.kind === 'close') {
          for (let k = regionStart; k <= s; k++) systems[k].passes = Math.max(systems[k].passes, it.colons + 1);
          regionStart = s + 1;
          open = false;
        }
      }
    });
    if (open) {
      const sys = systems[regionStart];
      errors.push({ line: sys.line + 1, bar: null, message: 'a repeat starts here but never ends (played once)' });
    }

    // lyrics: first n lines for n passes, handed out round-robin; extra lines are ignored
    for (const sys of systems) {
      sys.lyrics.forEach((lyr, n) => {
        lyr.ignored = n >= sys.passes;
        if (lyr.unbracketed) {
          lyr.match = { cells: new Array(sys.seq.chunks.length).fill(null), problems: [{ bar: null, message: 'lyrics need [brackets]' }], badBars: new Set() };
        } else {
          lyr.match = matchLyrics(sys.seq, lyr);
        }
        if (!lyr.ignored) {
          for (const p of lyr.match.problems) errors.push({ line: lyr.line + 1, bar: p.bar, message: p.message });
        }
      });
    }

    return { items, systems, errors, warnings };
  }

  // Which lyric line is sung on pass k (0-based) of a tab line: round-robin over the first n
  function lyricsForPass(sys, k) {
    const used = sys.lyrics.slice(0, sys.passes);
    return used.length ? used[k % used.length] : null;
  }

  /* ---------- playback: repeats unpacked into a flat list of notes ---------- */

  function timeline(textOrDoc) {
    const doc = typeof textOrDoc === 'string' ? parseDocument(textOrDoc) : textOrDoc;
    const groups = [], bad = [];
    let repStart = 0;
    for (const sys of doc.systems) {
      for (const it of sys.seq.items) {
        if (it.kind === 'open') { repStart = groups.length; continue; }
        if (it.kind === 'close') {
          const seg = groups.slice(repStart);
          for (let r = 0; r < it.colons; r++) groups.push(...seg);
          repStart = groups.length;
          continue;
        }
        if (it.kind === 'bar') continue;
        if (!it.chunk.ok) { bad.push(it.chunk.text); continue; }
        groups.push(it.chunk);
      }
    }
    const events = [];
    let t = 0;
    for (const c of groups) {
      for (const n of c.notes) {
        if (!n.rest) events.push({ label: n.label, start: t, dur: n.dur });
        t += n.dur;
      }
    }
    return { events, length: t, bad, errors: doc.errors, warnings: doc.warnings };
  }

  const api = { parseChunk, classifyLine, tokenize, barMarker, parseDocument, lyricsForPass, timeline };
  root.FiddleTab = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/*
 * pretty.js — draws a tune's text as a formatted sheet. Shared by tabpad.html and index.html.
 * Needs parser.js loaded first. Usage: FiddleTabPretty.render(containerElement, text)
 *
 * Section lines become headings; each tab line becomes a row of columns (one per chunk), with
 * its lyric lines lined up underneath automatically. Lyric lines that won't be sung (more lines
 * than the repeat plays) are dimmed; mismatches get a warning. Styles live in pretty.css
 * (classes .ft-*), and sizes are in em so the page's font size scales everything.
 */
(function (root) {
  'use strict';

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Colour each part of a chunk: notes by string, low-finger mark, rests, joins, lengths
  function chunkNode(chunk) {
    const box = el('span', 'ft-chunk' + (chunk.ok ? '' : ' ft-bad'));
    if (!chunk.ok) box.title = chunk.error;
    else if (chunk.warnings && chunk.warnings.length) { box.classList.add('ft-iffy'); box.title = chunk.warnings.join('; '); }
    const re = /([GDAE])([0-4])(['"])?|(z)|(>>|<<|>|<)|(\.)|(-)|(_[\d.\/]+)|([\s\S])/gi;
    let m;
    while ((m = re.exec(chunk.text))) {
      if (m[1]) {
        const n = el('span', 'ft-n ft-' + m[1].toUpperCase(), m[1].toUpperCase() + m[2]);
        box.append(n);
        if (m[3]) box.append(el('span', m[3] === '"' ? 'ft-high' : 'ft-low', m[3]));
      } else if (m[4]) box.append(el('span', 'ft-rest', 'z'));
      else if (m[5]) box.append(el('span', 'ft-op', m[5]));
      else if (m[6]) box.append(el('span', 'ft-dot', '.'));
      else if (m[7]) box.append(el('span', 'ft-slur', '-'));
      else if (m[8]) box.append(el('span', 'ft-len', m[8]));
      else box.append(el('span', 'ft-x', m[9]));
    }
    return box;
  }

  function render(container, text) {
    const FT = root.FiddleTab;
    container.textContent = '';
    if (!FT) { container.append(el('p', 'ft-warn', 'parser.js did not load.')); return; }
    const doc = FT.parseDocument(text);
    let any = false;

    for (const item of doc.items) {
      any = true;
      if (item.type === 'section') { container.append(el('div', 'ft-sec', item.title)); continue; }
      if (item.type === 'text') {
        const t = el('div', 'ft-text', item.text);
        container.append(t);
        if (item.warning) container.append(el('div', 'ft-warn', '⚠ ' + item.warning));
        continue;
      }

      // a tab line with its lyric lines
      const sys = el('div', 'ft-sys');
      const row = el('div', 'ft-row');
      const lyr = item.lyrics.filter(l => !l.unbracketed);
      const barOf = []; // chunk index -> bar index
      item.seq.bars.forEach((bar, b) => bar.forEach(ix => { barOf[ix] = b; }));

      for (const it of item.seq.items) {
        if (it.kind !== 'chunk') {
          const mk = el('div', 'ft-mark ft-' + it.kind);
          mk.append(el('span', 'ft-marktext', it.kind === 'bar' ? '' : ':'.repeat(it.colons)));
          row.append(mk);
          continue;
        }
        const col = el('div', 'ft-col');
        col.append(chunkNode(it.chunk));
        for (const l of lyr) {
          const word = l.match.cells[it.chunk.index];
          const cell = el('div', 'ft-lyr' + (l.ignored ? ' ft-ignored' : '') +
            (l.match.badBars.has(barOf[it.chunk.index]) ? ' ft-mismatch' : ''), word || ' ');
          col.append(cell);
        }
        row.append(col);
      }
      sys.append(row);

      // chunks that can't be read
      item.seq.bars.forEach((bar, b) => bar.forEach(ix => {
        const c = item.seq.chunks[ix];
        if (!c.ok) sys.append(el('div', 'ft-warn', '⚠ bar ' + (b + 1) + ': "' + c.text + '" ' + c.error));
      }));
      // slurs that can't land (errors) and harmless tidy-ups (warnings)
      for (const n of item.notices || []) {
        sys.append(el('div', n.level === 'error' ? 'ft-warn' : 'ft-caution',
          (n.level === 'error' ? '⚠ ' : 'ⓘ ') + 'bar ' + n.bar + ': ' + n.message));
      }
      // lyric lines that couldn't be lined up, and warnings
      for (const l of item.lyrics) {
        if (l.unbracketed) sys.append(el('div', 'ft-text ft-mismatch', l.raw));
        if (l.ignored) continue;
        for (const p of l.match.problems) {
          sys.append(el('div', 'ft-warn', '⚠ ' + (p.bar ? 'bar ' + p.bar + ': ' : '') + p.message));
        }
      }
      if (item.lyrics.some(l => l.ignored)) {
        sys.append(el('div', 'ft-note', 'Dimmed lyrics aren\'t sung: this line is played ' +
          (item.passes === 1 ? 'once.' : item.passes + ' times.')));
      }
      container.append(sys);
    }
    for (const e of doc.errors.filter(e => /never ends/.test(e.message))) {
      container.append(el('div', 'ft-warn', '⚠ line ' + e.line + ': ' + e.message));
    }
    if (!any) container.append(el('p', 'ft-empty', 'Nothing to show yet.'));
  }

  // Width of the widest line, in px at the current font size (for "fit width")
  function widestLine(container) {
    let w = 0;
    for (const r of container.querySelectorAll('.ft-row, .ft-text')) w = Math.max(w, r.offsetWidth);
    return w;
  }

  root.FiddleTabPretty = { render, widestLine };
})(typeof window !== 'undefined' ? window : globalThis);

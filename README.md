# fiddle-tab

A small tune book for the fiddle, written in my own tab notation.

## What's here

| File | What it is |
|---|---|
| `index.html` | The tune book: every tune, with links to read it or play it. Start here. |
| `tunes.js` | **All the tunes**, in one file. The other pages read from it. |
| `tabpad.html` | Tab Pad: a tune in big, scalable text. **Pretty** shows sections, colours and lined-up lyrics; **Raw** is the plain text to edit or paste. |
| `metronome.html` | Colour metronome with a scrolling lane that plays any tune from the book. |
| `parser.js` | The notation itself: every page reads tunes through this one file. |
| `pretty.js`, `pretty.css` | Draws the formatted sheet (used by Tab Pad and the tune book). |
| `tests/parser-test.js` | Checks the notation rules and every tune: `node tests/parser-test.js` |

Everything works by opening `index.html` in a browser, either from a downloaded copy of this folder or from GitHub Pages.

## Adding or changing a tune

Edit `tunes.js` (GitHub's web editor works fine, also on a tablet). Each tune is one block:

```js
  {
    id: "songofthewind",          // short name, no spaces
    name: "Song of the Wind",
    origin: "Folk song",
    beats: 2, bpm: 60, strings: "A & E strings",
    notes: "Optional remarks.",   // optional
    text: `
── Verse ──
A0.A1 A2.A3 | E0.E0 E0.E0 | E1.A3 E3.E1 | E0 z |
[Lyr-] [-ics] [go] [here] | ...
`,
  },
```

Keep the backticks around the text, and don't use backticks inside it. Section lines and lyric lines are optional.

## Notation

| Write | Means |
|---|---|
| `A2` | A string, 2nd finger (`0` = open string) |
| `A2'` | low finger: moved back half a step |
| `G3"` | high finger: moved up half a step (e.g. C# on the G string) |
| `A1 A2 E0` | each space-separated chunk is one beat |
| `A1.A2` | two notes sharing a beat, separate bows |
| `A1-A2` | two notes sharing a beat, slurred in one bow |
| `A1- A2` | a `-` at the very end of a chunk slurs into the next beat; with a length, `_n` first: `D1_2- D0` |
| `E0_2` | the whole chunk lasts 2 beats (`A1.A1_2` = two notes of 1 beat) |
| `A0>A1` | long-short (¾ + ¼); `<` is short-long |
| `z` | silence (`z_2` = two beats) |
| `\|`, `\|: :\|` | bar line (for reading only); play the part between `\|:` and `:\|` twice |
| `\|:: ::\|` | one more colon, one more time round (three times in total) |
| `── Verse ──` | section heading |
| `[Old] [Man] [say,]` | lyrics, on the line(s) under a tab line: one `[cell]` per chunk |

### Lyrics

- One `[cell]` per chunk (beat). A chunk with two notes still gets one cell: `D2.D3` → `[long and the]`.
- Rests can have an empty `[]`, or be skipped: both `[Old] [Man] [say,] []` and `[Old] [Man] [say,]` fit `D2 D1 D0 z`.
- `|` in a lyric line is optional; when it's there, each bar is matched on its own, so a mistake in one bar doesn't spread.
- **The tab is in charge.** Several lyric lines under a tab line are sung in turn on the repeats: with `|: :|` (played twice) the first two lines are used, `|:: ::|` (three times) the first three, and so on, round-robin. A single line is sung every time. Lines beyond that are ignored (Tab Pad dims them).
- Different endings are written out as their own lines.

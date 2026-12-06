# fiddle-tab

A small tune book for the fiddle, written in my own tab notation.

## What's here

| File | What it is |
|---|---|
| `index.html` | The tune book: every tune, with links to read it or play it. Start here. |
| `tunes.js` | **All the tunes**, in one file. The other pages read from it. |
| `tabpad.html` | Tab Pad: shows a tune in big, scalable text for reading while playing. |
| `metronome.html` | Colour metronome with a scrolling lane that plays any tune from the book. |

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
    seq: `
A0.A1 A2.A3 | E0.E0 E0.E0 | E1.A3 E3.E1 | E0 z |
`,
  },
```

Keep the backticks around the tab, and don't use backticks inside it.

## Notation

| Write | Means |
|---|---|
| `A2` | A string, 2nd finger (`0` = open string) |
| `A2'` | low finger: moved back half a step |
| `A1 A2 E0` | each space-separated chunk is one beat |
| `A1.A2` | two notes sharing a beat, separate bows |
| `A1-A2` | two notes sharing a beat, slurred in one bow |
| `E0_2` | the whole chunk lasts 2 beats (`A1.A1_2` = two notes of 1 beat) |
| `A0>A1` | long-short (¾ + ¼); `<` is short-long |
| `z` | silence (`z_2` = two beats) |
| `\|`, `\|: :\|` | bar line (for reading only); play the part between `\|:` and `:\|` twice |

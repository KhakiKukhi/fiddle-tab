// Fiddle tab tune book — every tune in one place.
// Both tabpad.html and metronome.html read this file.
//
// Each tune:  id (short name, no spaces), name, origin, beats (per bar), bpm (suggested),
//             strings, notes (optional), text (tab, plus optional ── sections ── and [lyrics]).
// To add a tune: copy a block below, change the fields, keep the backticks around text.
// The notation is read by parser.js; the tab is authoritative, lyrics follow it.

window.TUNES = [
  {
    id: "hushabye",
    name: "Hush-a-bye Baby",
    origin: "English cradle song",
    beats: 4, bpm: 80, strings: "A & E strings",
    text: `
A1 A2 E0_2 | A1 A2 E0_2 | A1 A2 E0 E0 | A2 A1 A0_2 |
A1 A2 E0 E0 | A1 A2 E0_2 | A1 A2 E0 E0 | A2 A1 A0_2 |
`,
  },
  {
    id: "hotcross",
    name: "Hot Cross Buns",
    origin: "English traditional",
    beats: 4, bpm: 80, strings: "A string",
    text: `
A2 A1 A0_2 | A2 A1 A0_2 |
A0.A0 A0.A0 A1.A1 A1.A1 | A2 A1 A0_2 |
`,
  },
  {
    id: "mary",
    name: "Mary Had a Little Lamb",
    origin: "American traditional",
    beats: 4, bpm: 80, strings: "A & E strings",
    text: `
A2 A1 A0 A1 | A2 A2 A2_2 | A1 A1 A1_2 | A2 E0 E0_2 |
A2 A1 A0 A1 | A2 A2 A2 A2 | A1 A1 A2 A1 | A0_4 |
`,
  },
  {
    id: "twinkle",
    name: "Twinkle Twinkle Little Star",
    origin: "French traditional",
    beats: 4, bpm: 80, strings: "A & E strings",
    text: `
A0 A0 E0 E0 | E1 E1 E0_2 | A3 A3 A2 A2 | A1 A1 A0_2 |
E0 E0 A3 A3 | A2 A2 A1_2 | E0 E0 A3 A3 | A2 A2 A1_2 |
A0 A0 E0 E0 | E1 E1 E0_2 | A3 A3 A2 A2 | A1 A1 A0_2 |
`,
  },
  {
    id: "ode",
    name: "Ode to Joy",
    origin: "Beethoven",
    beats: 4, bpm: 80, strings: "D string, one G1",
    notes: "Played on the D string: the A is D4 rather than open A0. Ends with Beethoven's sneaky early note (the D2_2 held over the bar line into the last line).",
    text: `
D2 D2 D3 D4 | D4 D3 D2 D1 | D0 D0 D1 D2 | D2>D1_2 D1_2 |
D2 D2 D3 D4 | D4 D3 D2 D1 | D0 D0 D1 D2 | D1>D0_2 D0_2 |
|: D1 D1 D2 D0 | D1 D2.D3 D2 D0 | D1 D2.D3 D2 D1 | D0 D1 G1 D2_2 |
   D2 D3 D4 | D4 D3 D2 D1 | D0 D0 D1 D2 | D1>D0_2 D0_2 :|
`,
  },
  {
    id: "frere",
    name: "Frère Jacques",
    origin: "French traditional",
    beats: 4, bpm: 80, strings: "D & A strings, one G1",
    text: `
D0 D1 D2 D0 | D0 D1 D2 D0 | D2 D3 A0_2 | D2 D3 A0_2 |
A0.A1 A0.D3 D2 D0 | A0.A1 A0.D3 D2 D0 | D0 G1 D0_2 | D0 G1 D0_2 |
`,
  },
  {
    id: "britchesA",
    name: "Britches Full of Stitches (A)",
    origin: "Irish polka · usual fiddle key",
    beats: 2, bpm: 70, strings: "D, A & E strings",
    notes: "The usual fiddle setting, in A.",
    text: `
|: A0>A1 A2.A0 | A1.A0 A2.E0 | A0>A1 A2.A0 | A1.A0 D2.D1 |
   A0>A1 A2.A0 | A1.A0 A2.E0 | A0>A1 A0.D2 | D2.D1 D1 :|
|: E0>E1 E0.A2 | A1.A0 A1.A2 | E0>E1 E0.A2 | A1.A0 D2 |
   E0>E1 E0.A2 | A1.A0 A1.A2 | A0>A1 A0.D2 | D2.D1 D1 :|
`,
  },
  {
    id: "britchesG",
    name: "Britches Full of Stitches (G)",
    origin: "Irish polka · your whistle version",
    beats: 2, bpm: 70, strings: "D, A & E strings",
    notes: "Your whistle version of the A part, turned into fiddle tab; standard B part.",
    text: `
|: D3>A0 A1.D3 | A0.D3 A1.D3 | D3>A0 A1.D3 | A0.D3 D1 |
   D3>A0 A1.D3 | A0.D3 A1.A3 | D3>A0 D3.D1 | D1.D0 D0 :|
|: A3>E0 A3.A1 | A0.D3 A0.A1 | A3>E0 A3.A1 | A0.D3 D1 |
   A3>E0 A3.A1 | A0.D3 A0.A1 | D3>A0 D3.D1 | D1.D0 D0 :|
`,
  },
  {
    id: "southwind",
    name: "The South Wind",
    origin: "Irish waltz",
    beats: 3, bpm: 120, strings: "D, A & E strings",
    notes: "Transcribed from a recording (YouTube 5h50ybl-bzM). A part twice, then the B part. Low 2s: A2' is C natural, E2' is G natural.",
    text: `
z_2 A2' |
A1_1.5 A0.D3_1.5 | A1 A2' A3 | A0_3 | z_2 A2' |
A1_1.5 A0.D3_1.5 | D1 D0 D1 | D3_3 | D3 z A2' |
A1_1.5 A0.D3_1.5 | A1 A2' A3 | A0_3 | z_2 A2' |
A1_1.5 A0.D3_1.5 | D1 D0 D1 | D3_3 | D3 z A3 |
E2'_2 E2' | E2'>E1_2 E0 | A3_2 A3 | A3_2 A2' |
A1_1.5 A0.D3_1.5 | A1 A2' A3 | A0_3 | A0_2 A3 |
E2'_2 E2' | E2'>E1_2 E0 | A3_2 A3 | A3_2 A2' |
A1_1.5 A0.D3_1.5 | A0<A2'_2 D2 | D3_3 | D3 z_2 |
`,
  },
  {
    id: "songofthewind",
    name: "Song of the Wind",
    origin: "Folk song · Suzuki book 1",
    beats: 2, bpm: 60, strings: "A & E strings",
    notes: "Lines 5–8 repeat lines 1–4.",
    text: `
A0.A1 A2.A3 | E0.E0 E0.E0 | E1.A3 E3.E1 | E0 z |
E1.A3 E3.E1 | E0 z |
E0.A3 A3.A3 | A3.A2 A2.A2 | A2.A1 A1.A1 | A0.A2 E0 |
E0.A3 A3.A3 | A3.A2 A2.A2 | A2.A1 A1.A1 | A0 z |
A0.A1 A2.A3 | E0.E0 E0.E0 | E1.A3 E3.E1 | E0 z |
E1.A3 E3.E1 | E0 z |
E0.A3 A3.A3 | A3.A2 A2.A2 | A2.A1 A1.A1 | A0.A2 E0 |
E0.A3 A3.A3 | A3.A2 A2.A2 | A2.A1 A1.A1 | A0 z |
`,
  },
  {
    id: "leaveherjohnny",
    name: "Leave Her, Johnny",
    origin: "Sea shanty",
    beats: 4, bpm: 90, strings: "D & A strings",
    notes: "Both verses written out in full. Lyrics in [brackets], one per beat; rests can be skipped.",
    text: `
── Pickup ──
z_3 D0-D1 |
[] [I]

── Verse 1 ──
D2 D2 D2 D0-D1 | D2 D1 D0 z | D1 D1 D1>D0_2 | D2-D4 D4 z A3-A2 |
[thought] [I] [heard] [the] | [Old] [Man] [say,] | ["Leave] [her,] [John-ny,] | [leave] [her."] [To-]
A1 A1 A0 D2-D3 | D3 D1-D2 D2 D0.D1 | D2>D2_2 D2>D1_2 | D1 D0 z_2 |
[-mor] [-row] [ye] [will] | [get] [yer] [pay,] [and it's] | [time for] [us to] | [leave] [her.]

── Chorus ──
D1 D1 D1>D0_2 | D2-D4 D4 z A3-A2 | A1 A1 A1>A0_2 | A1-A0 A0 z A3.A2 |
[Leave] [her,] [John-ny,] | [leave] [her!] [Oh,] | [leave] [her,] [John-ny,] | [leave] [her,] [for the]
A1 A1 A0 D2.D3 | D3 D1-D2 D2 D0.D1 | D2>D2_2 D2>D1_2 |
[voy-] [-age] [is] [long and the] | [winds] [don't] [blow,] [and it's] | [time for] [us to]
D1 D0 z D0.D1 |
[leave] [her!] [Oh, the]

── Verse 2 ──
D2 D2 D2 D0-D1 | D2 D1 D0 z | D1 D1 D1>D0_2 | D2-D4 D4 z A3-A2 |
[wind] [was] [foul] [and the] | [sea] [ran] [high,] | [Leave] [her,] [John-ny,] | [leave] [her.] [She]
A1 A1 A0 D2-D3 | D3 D1-D2 D2 D0.D1 | D2>D2_2 D2>D1_2 | D1 D0 z_2 |
[shipped] [it] [green] [and] | [none] [ran] [by,] [and it's] | [time for] [us to] | [leave] [her.]

── Chorus ──
D1 D1 D1>D0_2 | D2-D4 D4 z A3-A2 | A1 A1 A1>A0_2 | A1-A0 A0 z A3.A2 |
[Leave] [her,] [John-ny,] | [leave] [her!] [Oh,] | [leave] [her,] [John-ny,] | [leave] [her,] [for the]
A1 A1 A0 D2.D3 | D3 D1-D2 D2 D0.D1 | D2>D2_2 D2>D1_2 |
[voy-] [-age] [is] [long and the] | [winds] [don't] [blow,] [and it's] | [time for] [us to]
D1 D0 z_2 |
[leave] [her!]
`,
  },
  {
    id: "overthehills",
    name: "Over the Hills and Far Away",
    origin: "Traditional · from a guitar score",
    beats: 4, bpm: 120, strings: "D, A & E strings",
    notes: "In D. E2' is the E string's normal 2nd finger in this key (G natural). The guitar's quick passing A's are left out.",
    text: `
z_3 z.A0 | A3.E0 E1.E0 A3.E0 E1.E0 | A3 A1 A1_2 | A3.E0 E1.E0 A3.E0 E1.E0 | E2' E0 E0_2 |
A3.E0 E1.E0 A3.E0 E1.E0 | A3 A1 E2'_2 | A1 A0.D3 A0 E1 | E2' E0 E0 E1.E2' | E3>E4_2 E3.E2' E1.E0 | A3 A1 E2'_2 |
A1 A0.D3 A0 E1 | E2' E0 E0 E1.E2' | E3>E2'_2 E1 E0 | A3 A1 A1 E1.E2' | E3>E2'_2 E1 E0.A3 | E2' E3 E2' A0 |
A3.E0 E1.E0 A3.E0 E1.E0 | A3 A1 A1 A0 | A3.E0 E1.E0 A3.E0 E1.E0 | A3_4 |
`,
  },
  {
    id: "lotm",
    name: "LotM",
    origin: "From a score · 6/8",
    beats: 6, bpm: 150, strings: "G, D, A & E strings",
    notes: "6/8 counted in eighths: each eighth is one beat, so _3 is half a bar (the score's dotted crotchet = 50 becomes 150). E2' is G natural; G3\" is C# (high 3). Lines 9 and 10 drop an octave onto the G and D strings. One slur, bar 59. Lyrics follow the score: one [cell] per note, [] where the voice holds or rests; bars 33–48 and the ending are instrumental.",
    text: `
A1_2 E1 E1_3 | A3_2 A2 A1_3 | A1_2 A2 A3_2 E0 | A3_2 A2 A2_3 |
[Cast] [and] [Cry] | [Cast] [and] [Cry] | [raise] [the] [mil-] [-lion] | [py-] [-lons] [high]
A1_2 E1 E1_2 E1 | E2'_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
[all] [our] [kin] [were] | [bound] [to] [fly] | [for] [that] [far] [sho-] [-re] [for-] | [-lorn] []
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | E2'_2 E1 E0_2 A3 | A2_2 A1 A2_3 |
[on] [ward] [high] [] | [on] [ward] [high] | [who] [but] [we] [may] | [tame] [the] [sky]
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
[who] [but] [we] [shall] | [dis-] [-tant] [die] | [on] [that] [far] [sho-] [-re] [for-] | [-lorn] []
A1_2 E1 E1_3 | A3_2 A2 A1_3 | A1_2 A2 A3_2 E0 | A3_2 A2 A2_3 |
[vel-] [-vet] [blue the] | [mea-] [-dows] [lie] | [though] [the] [haugh-] [-ty] | [ones] [de-] [-fy]
A1_2 E1 E1_2 E1 | E2'_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
[gold] [shall] [ne-] [-ver] | [break] [our] [tie] | [to] [that] [far] [sho-] [-re] [for-] | [-lorn] []
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | E2'_2 E1 E0_2 A3 | A2_2 A1 A2_3 |
[on] [ward] [hie] [] | [on] [ward] [hie] | [who] [but] [we] [may] | [tame] [the] [sky]
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_2 A1 D3_2 D1 |
[who] [but] [we] [shall] | [dis-] [-tant] [die] | [on] [that] [far] [sho-] [-re] [for-] | [-lorn] [] [] []
G2_2 D2 D2_3 | D0_2 G3" G2_3 | G2_2 G3" D0_2 D1 | D0_2 G3" G3"_3 |
G2_2 D2 D2_2 D2 | D3_2 D1 D2_3 | G2 G3" D0 D0 G3" G1 | G2_3 D1_3 |
A1_2 E1 E1_3 | A3_2 A2 A1_3 | A1_2 A2 A3_2 E0 | A3_2 A2 A2_3 |
A1_2 E1 E1_2 E1 | E2'_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
A1_2 E1 E1_3 | A3_2 A2 A1_3 | A1_2 A2 A3_2 E0 | A3_2 A2 A2_3 |
[mouth] [to] [mouth] | [eye] [to] [eye] | [sleep] [where] [co-] [-mets] | [whis-] [-per] [by]
A1_2 E1 E1_2 E1 | E2'_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
[sleep] [while] [con-] [-stel-] | [-la-] [-tions] [sigh] | [of] [that] [far] [sho-] [-re] [for-] | [-lorn] []
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | E2'-E1_2 E0 A3_2 E0 | A2_2 A1 A2_3 |
[on] [ward] [hie] [] | [on] [ward] [hie] | [who] [but] [we] [may] | [tame] [the] [sky]
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_3 E1_3 |
[who] [but] [we] [shall] | [dis-] [-tant] [die] | [on] [that] [far] [sho-] [-re] [for-] | [-lorn] [Ooh]
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | E2'_2 E1 E0_2 A3 | A2_2 A1 A2_3 |
[on] [ward] [high] [] | [on] [ward] [high] | [who] [but] [we] [may] | [tame] [the] [sky]
A3_2 A2 A3_2 E0 | E1_2 E0 E1_3 | A1 A2 A3 A3 A2 A0 | A1_2 A1 A1_2 A1 |
[who] [but] [we] [shall] | [dis-] [-tant] [die] | [on] [that] [far] [sho-] [-re] [for-] | [-lorn] [] [] []
A1 A2 E0 E3_2 E2' | E1_2 E0 A3_2 A3 | A1 A2 A3 E0_2 A2 | A3_2 A3 A3_2 A3 |
[on] [that] [far] [shore] [for-] | [-lorn] [] [] []
A3 E0 E1 E3_2 E2' | E1_6 | z_6 |
`,
  },
];

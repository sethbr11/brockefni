# ENGL 2600 intro scenes — plan

Status: **all built 2026-11-25** (kit, then wave A ×15 and wave B ×19). Final choices: Moi = two
frames (revised: she refuses both frames and keeps writing); Fanon = the mirror; Lacan = "thirty
sails"; Baldwin = concept scene (no portrait); Althusser = switched to the school-bell alternative;
The Husband Stitch keeps the fallback.

## Context

ENGL 2600 (Critical Introduction to Literature) has 35 entries in
`app/assets/data/commonplace/engl2600/`, and none of them has a `scene` yet, so every page plays
`FallbackScene`. Four are literary works (Jekyll and Hyde, Doctor Moreau, Goblin Market, The
Husband Stitch); the other 31 are theory readings. The goal: give every entry except **The
Husband Stitch** (skipped at the user's request; it keeps the fallback) a short animation that
shows the core of the work. The theory scenes act out each theorist's central idea, using the
theorist's own example or image wherever one exists.

The scenes follow the same rules as ENGL 2850/2870 (`kit/README.md` plus the style memory):

- No on-screen text. That rules out word diagrams such as Saussure's *arbor*, Lacan's door labels
  and Baldwin's vocabulary, so each idea has to be shown as an action.
- About 2.6 s of action, one memorable moment, final pose above y ≈ 600.
- Dress and props fit each scene's period.
- Nothing explicit or controversial. Where a reading's best-known example is violent or sexual
  (Foucault's regicide opening, Spivak's sati example, the "repression" content of *History of
  Sexuality*), the scene uses a different image from the same text.

The portrait idea from *Of Robert Frost* stays as a **fallback only**. Concrete scenes worked for
all 34 entries. Note that `scripts/trace-portrait.py` traces a real photo, so it should only be
used on **public-domain photos**: Saussure (the Jullien photo already used as a cover), Freud,
Marx and Engels, and possibly Baldwin (Carl Van Vechten, Library of Congress; rights still need
checking). Photos of living or recent theorists (Butler, Spivak, Sedgwick, hooks, Moi and others)
are under copyright, so they shouldn't be traced.

★ = strong, iconic moment · ◐ = workable, you might prefer the alternative · ⚠ = sensitive, see
Decisions.

---

## Scene options

### Literary works

| # | work | recommended scene | alternative | why it fits |
|---|---|---|---|---|
| 1 | **Jekyll and Hyde** ★ | Jekyll's cabinet, by lamplight. He mixes the draught, which goes red, then purple, then watery green (the colours the text gives), and drinks. In the cheval glass his reflection shrinks into the smaller, hunched Hyde while Jekyll's own outline wavers. | Utterson and Enfield on their Sunday walk stop at the blistered, knockerless door; Hyde's shadow slips inside. | the double self |
| 2 | **The Island of Doctor Moreau** ◐ | Firelit ravine hut. The Beast Folk sway as they chant the Law in rhythm, hands lifting together; Prendick, among them, starts swaying too so he won't stand out. | End of the novel: back in London, Prendick sees animal shadows flicker behind the faces in a crowd. | law makes the "human"; the human/animal line |
| 3 | **Goblin Market** ★ | Dusk glen. The goblin men, with cat, rat and wombat faces, come trooping down with trays of fruit. Lizzie covers her ears and turns away; Laura clips a golden curl and trades it for the fruit. | Lizzie comes home smeared with juice and Laura runs to her (the rescue, kept chaste). | temptation, exchange, sisterhood |
| — | The Husband Stitch | **skipped**; keeps `FallbackScene` | | |

### Structuralism & post-structuralism

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 4 | **Saussure, Course in General Linguistics** ★ | Saussure's own chess analogy. Two men play chess in a Geneva parlor, c. 1910. A knight rolls off the table and is lost, so one player puts a coat button on its square, and the game carries on exactly as before. | Saussure's sheet of paper: thought on the front, sound (a wave) on the back. Scissors cut it, and every piece keeps both sides. | value comes from relations, not substance; the sign is arbitrary |
| 5 | **Barthes, The Death of the Author** ★ | A reader in a lamplit room opens a novel. Threads spin out of the books all along the shelves and weave into her one book. Meanwhile the author's framed portrait above the mantel fades until the frame is empty. | The author hands his manuscript to the press; as it leaves his hand he fades into the paper, and the printed copies scatter out to many readers. | the text is a "tissue of quotations"; the reader is born as the author dies |
| 6 | **Derrida, Structure, Sign, and Play** ★ | A 1960s gallery with a Calder-style mobile hanging from one central hook. A hand lifts the hook away. The mobile doesn't fall: its pieces keep circling and balance one another, and the hook itself drifts in to join the ring. | A carousel whose central pole lifts out while the horses keep going round. | the decentred structure; freeplay |
| 7 | **Baudrillard, The Precession of Simulacra** ★ | His opening image, the Borges map. Surveyors unroll a 1:1 map over the land until it covers everything. The land under it then fades and crumbles while the map stays bright: the territory rots under the map. | A stage-set town with crowds queueing for the replica while the real town beside it stands empty. | the simulacrum comes before the real |

### Psychoanalytic

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 8 | **Freud, The Interpretation of Dreams** ★ | A sleeper in a Vienna bedroom, 1899. A dream cloud rises showing Freud's own rebus example: a house with a boat on its roof and a running man with no head. The pieces shuffle, then lock into a hidden picture. | A bowler-hatted censor at a gate lets dream images pass only in disguise. | manifest vs latent content; the dream as a rebus |
| 9 | **Freud, The Uncanny** ★ | Freud's own anecdote. He sits in a sleeping-car compartment when the washroom door swings and an elderly man in a dressing gown seems to walk in. Freud jumps up, then realises it is his own reflection in the door's mirror. | His Italian-town anecdote: he keeps turning corners and ending up back in the same street. | the familiar made strange; the double |
| 10 | **Lacan, The Mirror Stage** ★ | An infant in a baby walker (the *trotte-bébé* in Lacan's text), limbs flailing, faces a mirror. The reflection is whole and steady. The baby turns to the adult behind, turns back, and beams. | | the ideal, unified "I" formed from an outside image |
| 11 | **Lacan, The Agency of the Letter** ◐⚠ | His train anecdote. A boy and a girl sit facing each other as the train pulls in beside two identical doors. Each sees a different door through the window and they argue by gesture. *Needs door pictograms; see Decisions.* | His metonymy example, "thirty sails": only sails show on the horizon, then they close in and turn out to be thirty ships. Text-free. | the signifier, not the thing, makes the difference |

### Feminist

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 12 | **Gilbert & Gubar, Infection in the Sentence** ★ | A 19th-century woman sits at a writing desk under a wall of male authors' portraits that seem to lean over her, and her pen hesitates. She takes down a small portrait of a woman writer and props it on the desk; the big portraits dim and her pen starts to move. | Ink spreads from her pen like frost on a pane, the "infection" turning into her own handwriting pattern. | anxiety of authorship; the need for a female precursor |
| 13 | **Cixous, The Laugh of the Medusa** ★ | A man creeps toward a classical Medusa bust behind a mirrored shield, eyes averted. He finally looks straight at her: nothing turns to stone, she laughs, and her snakes uncurl into flowing white-ink ribbons. | | "look at the Medusa straight on… she's beautiful and she's laughing"; *écriture féminine* |
| 14 | **Moi, "I am not a woman writer"** ★ (chosen 2026-11-25) | Two frames are held up to a writer at her desk: one shows a gown and the other a quill, as if she has to step into one of them. She looks from one to the other, then steps out between them holding the quill, still herself. | (dropped) the bookshop shelving tug-of-war | the forced choice between "woman" and "writer"; Moi (after Beauvoir) refuses to choose |

### Marxist

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 15 | **Marx & Engels, Manifesto of the Communist Party** ★ | A rural worker in a tunic and brim hat stands beside a farmhouse and trees on a hillside. A brick factory and smokestacks rise behind them and the rural scene disappears; he takes off his brim hat, tucks it behind his back where it vanishes, and pulls out a factory cap to put on as his tunic becomes a coat. Two more workers join him on the paved floor while a top-hatted bourgeois figure walks in from the right on the same ground. | | bourgeoisie and proletariat; displacement of rural life |
| 15b | **Marx, Capital, Vol. 1** ★ | Marx's own table from *Capital*. A carpenter builds a plain table, and it goes into a shop window with a price tag. Then it turns on its head and starts to dance, gleaming, while the carpenter behind it fades to a grey silhouette. | | commodity fetishism; labour hidden in the thing |
| 16 | **Althusser, On the Reproduction of Capitalism** ★ | Paris street, 1960s. A policeman blows his whistle and raises his hand at the crowd. One passer-by stops and turns right round, and a spotlight falls on them; that turn makes them a subject. | A school bell rings and children file in, out of the same mould as the factory workers walking past. | interpellation; ideological state apparatuses |
| 17 | **Bourdieu, Distinction** ◐ | Gallery. Two visitors, one in a suit and one in work clothes, each stop at a different picture (an abstract canvas, a sunset). As each one chooses, the floor under them rises or sinks to a different level. | Two dinner tables: generous family-style plates versus tiny formal courses, the cutlery placing each table on a social ladder. | taste classifies, and it classifies the classifier |

### Foucauldian

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 18 | **Foucault, Discipline and Punish** ★ | The Panopticon from above, matching the Reveley plan on the cover: a ring of backlit cells around a tower. The tower window darkens, and the inmates straighten up anyway. Pull back: the same ring is now a schoolroom and a factory floor. | | discipline internalised; the carceral continuum |
| 19 | **Foucault, History of Sexuality, Vol. 1** ◐ | A 19th-century confessional booth. A whisper (sound rings, no words) goes into the grille and comes out as a sheet of paper. The paper is copied and passed to a doctor, a schoolmaster and a clerk, until the archive towers over the little booth. | | the "repressive hypothesis" overturned: talk multiplies |

### Gender & sexuality

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 20 | **Butler, Gender Trouble** ◐ | 1920s dance studio. Pupils follow painted footprints, two different patterns, and with every repetition the prints wear deeper until they look natural. One dancer misses a step and improvises, and a new path appears. Under the paint there is only bare floor. | Actors run the same scene again and again until the stage marks are worn into the boards, then one actor varies the move. | gender as repeated stylised acts; no original underneath |
| 21 | **Sedgwick, Between Men** ★ | Regency drawing room. Two suitors compete for a woman with bows and gifts, and lines show the triangle. The line between the two men glows brighter while hers fade, and they end by shaking hands and walking off together, leaving her holding the gifts. | | the erotic triangle; women as the conduit of bonds between men |
| 22 | **Sedgwick, Epistemology of the Closet** ★ | A person opens a door and steps out into light, only to find another closed door ahead, and then another. Each opening is a fresh step. | Party guests glance at a lit doorway and look away: the open secret. | coming out is never done once; the closet as a structure of knowing and not knowing |
| 23 | **Showalter, Dr. Jekyll's Closet** ★ | Jekyll's house in a cutaway. Out front is the respectable square; round the back, the blistered door on a by-street. Utterson and Enfield walk past the back door, then the cutaway shows both doors open into the same house. The cast is entirely men: no women anywhere. | A gentlemen's club with every chair taken by a bachelor. | fin-de-siècle bachelor culture; double lives |

### Postcolonial

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 24 | **Said, Culture and Imperialism** ★ | *Mansfield Park* drawing room. Tea is poured and sugar dropped in the cup. Pan through the window: the view becomes the ocean, then a ship, then cane fields on Antigua, and the sugar's route draws a line back to the cup. Objects and landscape only, no figures in the fields. | Said's musical image: a melody plays in the drawing room while a counter-melody rises from the sea. | contrapuntal reading; empire behind the English novel |
| 25 | **Spivak, Can the Subaltern Speak?** ⚠ | A woman speaks (sound rings) in a crowded hall. Two men, a colonial official and a local notable, step in front and speak over her, each claiming to translate, until their large rings swallow her small one. | Portrait fallback isn't possible (no public-domain photo). | speaking *for* vs speaking; the silenced subaltern |
| 26 | **Fanon, The Fact of Blackness** ★ (chosen 2026-11-25) | A Black man in early-1950s dress stands at a wall mirror in a modest Lyon room, a winter street visible through the window. His reflection is his own. Then the glass clouds with the outlines of strangers' faces at the window, looking in, and a second, imposed outline settles over his reflection. He raises a hand, touches his face and then the glass; the outline wipes away and his own face looks back, steady. Dignified: no caricature on screen. | (dropped) café / corporeal-schema version; train-and-child version | being made an "object" by others' gaze, and reclaiming the self |
| 27 | **Achebe, An Image of Africa** ★ | A toy-theatre stage. A steamer chugs up a river past painted jungle flats full of menacing shadow (Conrad's backdrop). The flats lift away to show a sunlit river town: a market, fishermen, children. The steamer passengers stare ahead and never notice. | | Africa reduced to backdrop; Africans denied humanity |

### Race & ethnic studies

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 28 | **Anzaldúa, Borderlands** ★ | Her own image: the border fence runs down the beach and into the sea. Waves wash right through it, a gull flies over, and flowers grow on both sides. No people and no enforcement. | | "the sea cannot be fenced"; the borderland as a third space |
| 29 | **hooks, Loving Blackness** ★ | 1990s living room. A girl watches TV and the ads show no one who looks like her. She switches it off and looks in the mirror; her reflection smiles back, and the empty frames on the wall fill with family photographs. | | self-love as resistance; decolonising images |
| 30 | **Baldwin, If Black English Isn't a Language…** ◐ | Harlem stoop. Conversation (sound rings coloured like notes) floats off the stoop, turns into a horn line in a club, and spreads across the skyline into radios in every window. | **Portrait fallback**: Van Vechten's 1955 Baldwin photo, painted in watercolour like *Of Robert Frost*, if the rights check out. | language as identity; Black English shaping American English |

### Ecocriticism

| # | work | recommended scene | alternative | core idea |
|---|---|---|---|---|
| 31 | **Nixon, Slow Violence** ★ | Time-lapse of a riverside village with a distant refinery as suns and moons whir past. Nothing dramatic happens, but the river dulls, the fish thin out, the trees bare and the children grow up. A news van drives through looking for a spectacle and leaves. | | violence too gradual to make the news |
| 32 | **Marland, Ecocriticism** ◐ | A reader of nature writing sits in an idyllic meadow. Pull back: the meadow was a framed print in a city flat, and outside are traffic, a factory and a community garden. Vines spread out of the book into all of it. | Successive "waves" of ecocriticism roll in, each wave carrying a wider scene: wilderness, then city, then the globe. | from nature writing to environmental justice |
| 33 | **Chakrabarty, The Climate of History** ★ | A cliff face. Rock strata settle slowly, layer by layer, until the top layer forms in a rush out of brick, plastic, bones and a city skyline. Human history has become a geological layer. | | humans as a geological agent; natural and human history collapse together |
| 34 | **Morton, The Ecological Thought** ★ | Picks up the Cole cover: a framed sublime waterfall in a gallery. The frame dissolves and a glowing mesh of threads links the viewer, the painted trees, the city outside, a bird and the air, all of it. | | the mesh; letting go of "Nature" as a place apart |

---

## Kit additions (shared, used by 3+ scenes)

| addition | used by |
|---|---|
| `props/Mirror.vue`: cheval or wall glass whose reflection is a clipped slot | Jekyll, Uncanny, Mirror Stage, hooks, Fanon, Cixous (shield) |
| `props/Threads.vue`: glowing lines between points, drawn on with `draw()` | Barthes, Sedgwick triangle, Fanon, Said, Morton |
| `props/Door.vue`: panel door with an opening `leaf` part and an optional light spill | Showalter, Epistemology, Lacan, Moreau hut |
| `Figure`: short-skirt and modern (mid/late 20th-c) dress, and a child or infant scale | hooks, Moi, Althusser, Bourdieu, Mirror Stage, Goblin Market |
| sound rings: reuse the expanding rings from *Song of Myself* as a shared helper | Spivak, Baldwin, History of Sexuality, Althusser |

Everything else (chessboard, mobile, map, strata, fence, toy theatre, panopticon) is drawn inline in
its one scene, as in earlier batches.

## Build order (one commit per batch)

0. Copy this plan into the repo as `app/components/Commonplace/scenes/PLAN-engl2600.md`, matching
   `PLAN-engl2870.md`.
1. **Kit additions** above, added to the `?id=kit` preview and the README tables.
2. **Literary works (3)**: Jekyll, Moreau, Goblin Market.
3. **Structuralism, post-structuralism, psychoanalysis (8)**: Saussure, Barthes, Derrida,
   Baudrillard, Freud ×2, Lacan ×2.
4. **Feminist, Marxist, Foucault (8)**: Gilbert & Gubar, Cixous, Moi, Marx, Althusser, Bourdieu,
   Foucault ×2.
5. **Gender, postcolonial, race (11)**: Butler, Sedgwick ×2, Showalter, Said, Spivak, Fanon,
   Achebe, Anzaldúa, hooks, Baldwin.
6. **Ecocriticism (4)**: Nixon, Marland, Chakrabarty, Morton.

## Delegation (subagents, by model and effort)

**Ground rule:** subagents write **only their own `SceneXxx.vue` files**. I make every edit to a
shared file myself, after each agent reports back: `scenes/index.ts`, the `scene:` line in each
`engl2600/*.ts`, the kit, the README and the plan file. That way parallel agents can share this
checkout without conflicts, and no worktrees are needed. Each agent previews its scenes in **its
own browser tab** against the one dev server.

| step | who | model / effort | scope |
|---|---|---|---|
| 0 | me | — | Copy the plan into the repo; start the dev server |
| 1 | 1 agent | **Opus, high** | Kit additions: Mirror, Threads, Door, Figure modern dress and child/infant scale, sound-ring helper, `?id=kit` preview, README. Nothing else starts until this lands, because every scene depends on it. |
| 2 | me | — | Review the kit in the preview; commit "kit" |
| 3 | **wave A**, 4 agents in parallel | see below | 15 scenes |
| 4 | me | — | Register wave A, add `scene:` ids, scrub each scene; send fixes back to the same agent via SendMessage; commit |
| 5 | **wave B**, 4 agents in parallel | see below | 19 scenes |
| 6 | me | — | Same as step 4; final pass over all 34 (mid-action, `t=99`, dark mode); check Husband Stitch still shows the fallback; commit |

Scenes go to **Opus, medium** when they hinge on delicate figure acting or sensitive staging, and
to **Sonnet, medium** when they are mostly objects, landscape or simple figure moves:

| agent | model | scenes |
|---|---|---|
| A1 | Opus | Jekyll and Hyde · Island of Doctor Moreau · Goblin Market · Showalter |
| A2 | Opus | The Uncanny · Mirror Stage · hooks · Fanon (both mirror scenes in one agent, so they can make them look different) |
| A3 | Opus | Gilbert & Gubar · Cixous · Sedgwick, Between Men · Butler |
| A4 | Opus | Said · Spivak · Achebe |
| B1 | Sonnet | Saussure · Barthes · Derrida · Baudrillard · Freud, Dreams |
| B2 | Sonnet | Lacan (thirty sails) · Moi · Marx & Engels · Althusser · Bourdieu |
| B3 | Sonnet | Discipline and Punish · History of Sexuality · Epistemology of the Closet · Baldwin |
| B4 | Sonnet | Anzaldúa · Nixon · Marland · Chakrabarty · Morton |

Each agent's brief includes:

- its rows from the tables above
- the style rules: no text on stage, period dress, plausible staging, about 2.6 s, final pose
  above y ≈ 600, colours by role only, only details the text itself gives
- `kit/README.md` and one exemplar scene to copy (`SceneMendingWall.vue`, or `SceneMyLastDuchess.vue`
  for interiors)
- the rule to touch only its own files
- the check: scrub each scene at `/commonplace/_scenes?id=<id>` mid-action, at `&t=99` and with
  `&dark=1` (the agent registers its scene locally only by passing me the `index.ts` line, which I
  apply before it checks)
- a report back listing the file paths, one line per scene, and anything it couldn't make work

Registration detail: `_scenes` needs the registry entry before it can preview a scene. So at the
start of each wave I add **all of that wave's registry lines and `scene:` ids myself**, pointing at
the file names I assign. Each agent then just creates its assigned file.

## Per-scene checklist

For each scene: write `SceneXxx.vue` (copy the structure of an existing scene such as
`SceneMendingWall.vue`), register it in `scenes/index.ts`, and add `scene: '<id>'` to its entry file
in `engl2600/`.

## Decisions to confirm (my default in brackets)

- **Lacan, Agency of the Letter**: door pictograms aren't lettering, but they are anachronistic
  for 1957 [use the "thirty sails" alternative so the no-text rule holds].
- **Fanon**: mirror scene (user's idea, 2026-11-25). The strangers' outline in the glass is what
  keeps it tied to Fanon's argument rather than being a generic mirror moment. Stage it
  differently from **hooks** (#29), which also ends at a mirror: hooks is a bright 1990s living
  room and the reflection affirms her; Fanon is a cold 1950s room and the reflection is contested.
- **Moi**: the two-frames version (user's choice, 2026-11-25).
- **Spivak**: [build as written, tasteful and with no reference to sati], or leave it on the
  fallback.
- **Baldwin**: [concept scene]; the portrait only if the Van Vechten rights are clear.
- **Portrait fallback**: only for theorists with a public-domain photo; none of the 34 needs it
  as things stand.

## Verification

After each batch, scrub every scene at `/commonplace/_scenes?id=<id>`, at mid-action, at `&t=99`
(final frame plus banner, key pose clear of y > 630) and with `&dark=1`. Then open a couple of
real ENGL 2600 entry pages on `/commonplace` and check the scene plays before the reader. Check
that The Husband Stitch still shows `FallbackScene`.

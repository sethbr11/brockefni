# ENGL 2870 intro scenes — plan

Status: **reviewed 2026-11-23; batches 1 (kit), 2 (Frost, 9) 3 (Franklin, Hawthorne, Whitman, 7) 4 (Victorian & Realism, 9) 5 (Hemingway, 5) and 6 (Hughes, Brooks, Snyder, Morrison, 9) built.** 40 scenes in all; _Of Robert Frost_ (added 2026-11-25) is a deliberate departure: a watercolour portrait traced from a photo.

Same rules as the 2850 scenes (see `kit/README.md`): ~3.5 s, flat vector, one memorable moment,
strong final pose above y ≈ 600, title card appended automatically, colors only by role.
Each entry also needs `scene: '<id>'` added to its data file.

---

## 1. Why the kit needs a small extension

The 2850 kit is medieval / early modern: robes, tunics, crowns, mead halls, chapels. ENGL 2870 runs
1771 → 1977 and is mostly **19th–20th c. America**: coats and trousers, city streets, parlors,
snowy woods, rivers, boats. About 60% of the scenes can already be built from existing pieces
(Horse, Tree, Fire, Table, Goblet, Ship, Tent, Apple, Wolf, Note, Book, Quill, Candle, Celestial,
Chapel, sea/forest/hills). The rest need a handful of **shared** additions, each used by 3+ scenes.

### 1a. Extend existing pieces (no new files)

| change                                                                                                                                                                                                  | used by                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Figure body="coat"` — knee-length coat over trousers (reuses the tunic legs + lapel path)                                                                                                              | ~25 scenes: every man after 1800                                                                                    |
| `Figure` hats: `top-hat` (= today's `hat` minus the gold band), `bowler`, `fedora`, `brim` (wide farm/safari hat), `fur-cap` (ear-flapped), `bonnet`, `veil` (black crape over the face, `face` hidden) | Hawthorne ×3, London, Crane, Hemingway, Frost, Wilde, Franklin                                                      |
| `Outdoor` gets `season: 'summer' \| 'autumn' \| 'winter'` — swaps foliage/ground roles; winter adds snow caps and a `snowfall` part                                                                     | Road Not Taken, After Apple-Picking (autumn); Stopping by Woods, To Build a Fire, Birches, Song of Solomon (winter) |
| `Outdoor` new variants: `city` (brick row + skyline, windows lit at night via `cp-night`), `river` (hills with a river band across the floor), `mountains` (granite + pines), `savanna`                 | city ×7, river ×4, mountains ×2, savanna ×1                                                                         |
| `Tree kind`: `birch` (white trunk, black marks, `trunk` part bends), `acacia`; Tree also honours `season`                                                                                               | Birches, Nothing Gold, Road Not Taken, Macomber                                                                     |
| `Ship kind`: `ferry` (side-wheel steamer + smokestack, `smoke` part), `dinghy` (rowboat + oars, `oar-l/oar-r` parts)                                                                                    | Brooklyn Ferry; Open Boat, Indian Camp, Ulysses' mariners                                                           |
| `Cat mane` → lion (same rig, bigger scale) · `Wolf color` → husky                                                                                                                                       | Macomber · To Build a Fire                                                                                          |
| Timeline helper `fall(sel, at)` — ambient loop for drifting particles (snow, leaves, petals)                                                                                                            | 6 scenes                                                                                                            |

### 1b. New shared components (~9 small files)

| component                                                                   | what                                                                                                                                                      | used by                                                                                                                                |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `backdrops/Parlor.vue` (`variant="parlor"`)                                 | interior wall + wainscot + floor, window (day/night), `wall` color prop (cream, red, green), optional doorway                                             | Duchess, Earnest, I Too, Kitchenette, Bronzeville, Emmett Till, Theme for English B, Mrs. Spring Fragrance                             |
| `props/Particles.vue`                                                       | seeded field of snow / leaf / petal shapes, `kind` + `color` + `count`                                                                                    | Build a Fire, Stopping by Woods, Road Not Taken, Nothing Gold, Birches, Song of Solomon                                                |
| `props/Lettering.vue`                                                       | kinetic type: a line of words, each its own part (`word-0…n`) in the hand-lettered serif, pops/draws in on beat. The most "Crash Course" piece in the set | We Real Cool, Harlem, I Too, Theme for English B, Riprap, Song of Myself (YAWP), Deal in Wheat ($ prices), Out of the Cradle ("death") |
| `props/Bird.vue`                                                            | `kind: 'songbird' \| 'gull'`, perched or flying, `wing-l/wing-r` parts flap                                                                               | Out of the Cradle, Come In, Brooklyn Ferry, Open Boat                                                                                  |
| `props/Lamp.vue`                                                            | `kind: 'street' \| 'hanging' \| 'table'`, `halo` part (off → on, flicker)                                                                                 | Clean Well-Lighted Place, Wakefield, Kitchenette, Indian Camp (lantern)                                                                |
| `props/Frame.vue`                                                           | picture frame with a slot and a `curtain` part that draws aside                                                                                           | My Last Duchess, Franklin's virtue chart (could be inlined if those are the only two)                                                  |
| `props/Wall.vue`                                                            | dry-stone wall, each boulder its own part (so one can tumble)                                                                                             | Mending Wall, Directive (cellar hole)                                                                                                  |
| `props/Tools.vue` (`kind`: `scythe` `ladder` `rod` `rifle` `handbag` `cup`) | small one-off hand props kept in one file instead of six                                                                                                  | Mowing, After Apple-Picking, Big Two-Hearted River, Macomber, Earnest, Emmett Till                                                     |
| `cast.ts`                                                                   | **recurring character presets**: `v-bind="cast.frost"` gives the same costume every time, like a recurring Crash Course character                         | Frost (in all 9 Frost scenes), Whitman (×3), Nick Adams (boy in Indian Camp → man in Big Two-Hearted River), Hughes' speaker (×3)      |

Everything else (bridge, grasshopper, elephant hills, fish, raisin…) is drawn inline in the one scene
that needs it, like the 2850 scenes do.

Rough cost: kit additions ≈ 900 lines; scenes avg ≈ 150 lines (2850 averaged ≈ 250 because more
was drawn inline). Each scene stays a lazy chunk, so page weight doesn't change.

---

## 2. Scene choices

★ = strong, iconic moment · ◐ = workable but you might prefer something else · ⚠ = sensitive or thin,
see section 3.

### Revolutionary & American Renaissance

| #   | work                                      | scene                                                                                                                                                                                                                                                                          | built from                                                         |
| --- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| 1   | **Franklin, Autobiography** ★             | (Changed in review.) Franklin's Philadelphia printing house: in shirtsleeves and apron he inks the type with ink balls, folds the sheet down, runs the carriage under the platen and pulls the bar; the sheet comes up printed. Sheets dry overhead, type cases by the window. | `parlor`, inline press, Figure coat (shirtsleeves)                 |
| 2   | **Young Goodman Brown** ★                 | Night forest. Brown walks beside the old traveler, whose staff writhes into a serpent. A pink ribbon flutters down out of the dark; Brown catches it, recoils (mood → alarmed).                                                                                                | `forest` night, Figure ×2 (top-hat), Serpent as staff              |
| 3   | **Wakefield** ★                           | (Changed in review.) Seen from behind Wakefield in a dark alley mouth, looking out with him across the street to his lit front door; his wife steps out and walks along the pavement while he shrinks back into the shadow, then leans out to watch her go.                    | `city` night (no skyline), inline back-view Wakefield, alley walls |
| 4   | **The Minister's Black Veil** ★           | Meetinghouse. The congregation sits facing the door; Hooper walks in wearing the veil. Heads whip round, moods flip to alarmed, a candle gutters. Ends on the veiled face up close.                                                                                            | Chapel backdrop, Figure veil, Candle, `zoom`                       |
| 5   | **Song of Myself** ★                      | Whitman loafs in summer grass "observing a spear of summer grass", hat over eyes. A single blade shoots up; he springs to the frontispiece pose (hand on hip) and a big **YAWP** bursts over the rooftops.                                                                     | `hills`, cast.whitman, Lettering, Burst                            |
| 6   | **Crossing Brooklyn Ferry** ★             | Sunset on the East River. Whitman at the ferry rail, gulls wheeling. Ghostly passengers in later clothing fade in beside him at the rail, "It avails not, time nor place".                                                                                                     | `sea` + skyline strip, Ship ferry, Bird gull, cast.whitman         |
| 7   | **Out of the Cradle Endlessly Rocking** ★ | Moonlit Long Island shore. Two mockingbirds at a nest; one vanishes. The other sings to the moon (Notes rise). A boy listening on the sand; the waves whisper "death… death" in Lettering.                                                                                     | `sea` night, Bird ×2, Note, Figure (boy), Lettering                |

### Victorian

| #   | work                                  | scene                                                                                                                                                                                                                  | built from                                                                    |
| --- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 8   | **Ulysses** ★                         | Old Ulysses on the rocks at sunset, mariners at the ship. He raises his arm; the ship slides toward the setting sun, "to sail beyond the sunset".                                                                      | `sea`, Ship, Figure (beard long, cape), reuse of Oroonoko's dusk tween        |
| 9   | **My Last Duchess** ★                 | Gallery. The Duke draws back a curtain on the Duchess's portrait, smiling; the envoy leans in. The Duke's smile hardens, and the portrait's smile fades to neutral: "all smiles stopped together". Curtain falls back. | Parlor (gallery), Frame + curtain, Figure ×3 (portrait = Figure inside Frame) |
| 10  | **The Importance of Being Earnest** ★ | Drawing room. Algernon gobbles the cucumber sandwiches; Lady Bracknell sweeps in, a handbag drops onto the table, and her eyebrows hit the ceiling: "A **handbag**?"                                                   | Parlor, Table, Tools handbag, Figure ×2–3, Lettering                          |

### Realism & Naturalism

| #   | work                                      | scene                                                                                                                                                                                                                        | built from                                                |
| --- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 11  | **An Occurrence at Owl Creek Bridge** ◐⚠ | Railroad bridge, soldiers at either end, Farquhar on the plank. The plank tips; splash; he swims, runs home, his wife opens her arms… white flash, cut back to the empty plank and a swaying rope shadow.                    | `river`, inline trestle, Figure ×4, flash rect            |
| 12  | **Mrs. Spring Fragrance** ◐               | Seattle parlor. Mrs. Spring Fragrance writes a letter; the Tennyson line "'Tis better to have loved and lost…" floats off the page. Across the stage Mr. Spring Fragrance reads it and scowls; the scene ends with her wink. | Parlor ×2 halves, Figure ×2, Lettering                    |
| 13  | **Criticism and Fiction** ★               | Howells's grasshopper. An artist proudly shows a wire-and-cardboard "ideal" grasshopper; a real, scrappy grasshopper hops onto the easel and the cardboard one collapses.                                                    | `study`, Figure, inline grasshoppers ×2                   |
| 14  | **The Open Boat** ★                       | Four men in a dinghy on enormous waves, the lighthouse tiny on shore. A gull lands on the captain's head; he can't swat it without upsetting the boat; it flaps off.                                                         | `sea`, Ship dinghy, Figure ×4 (busts), Bird gull          |
| 15  | **To Build a Fire** ★                     | Yukon, −75°. The man kneels under a spruce, gets a fire going while the husky watches. The spruce bough shudders and dumps its snow; the fire goes out; the dog tilts its head.                                              | `forest` winter, Tree pine, Fire, Wolf (husky), Particles |
| 16  | **A Deal in Wheat** ★                     | Split stage: Chicago pit traders shouting, price Lettering climbs $1.00 → $2.00 with a chart line drawing up; on the other side the price tag on a loaf of bread doubles and a man in the breadline is turned away.          | `city`, Figure ×4, Lettering, `draw()`                    |

### Modernism (Hemingway, Frost, Hughes)

| #   | work                                           | scene                                                                                                                                                                                                  | built from                                                           |
| --- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 17  | **Indian Camp** ◐                              | Dawn. Nick and his father row back across the lake; Nick trails a hand in the water, the sun comes up, a bass jumps. (The return, not the birth scene.)                                                | `river`/lake, Ship dinghy, cast.nickBoy, Celestial rise              |
| 18  | **The Short Happy Life of Francis Macomber** ◐ | Savanna. The lion roars out of the grass; Macomber bolts behind the car; Wilson stands steady. Ends on Margot's raised eyebrow.                                                                        | `savanna`, Cat + mane, Figure ×3 (brim), Tools rifle                 |
| 19  | **Big Two-Hearted River** ★                    | Nick walks out of the burned country (black stumps) into green; wades the river, a trout leaps, he lands it. The dark swamp stays off to the side.                                                     | `river`, cast.nick, Tools rod, inline trout                          |
| 20  | **Hills Like White Elephants** ★               | Station bar in the Ebro valley: bead curtain, two beers. The girl looks out; the white hills across the valley morph into white elephants. The American taps the table.                                | `hills` (dry palette), Table, Goblet, Figure ×2, path morph on hills |
| 21  | **A Clean, Well-Lighted Place** ★              | Night café under an electric light, leaves' shadow on the table. The old man leaves; the younger waiter stacks chairs; the older waiter switches off the lamp and stands alone. "nada" fades in.       | `city` night, Lamp, Table, Figure ×3, Lettering                      |
| 22  | **The Road Not Taken** ★                       | Yellow wood, path forks. The traveler pauses, leans to look down each, then takes the right fork; leaves drift down over the other.                                                                    | `forest` autumn, cast.frost, Particles                               |
| 23  | **Mending Wall** ★                             | Stone wall between apple orchard and pines. Two farmers lift stones back on. A boulder tumbles off on its own; the neighbor hoists one "like an old-stone savage armed".                               | `hills`, Wall, Tree apple + pine, cast.frost                         |
| 24  | **Stopping by Woods** ★                        | Snowfall at night, horse and sleigh at the wood's edge. The rider pauses; the horse gives its harness bells a shake; rider looks to the woods, then flicks the reins on.                               | `forest` winter night, Horse, cast.frost, Particles                  |
| 25  | **Birches** ★                                  | A boy climbs a birch, swings out, and the trunk bends him down to the ground; he lets go and it springs back. Ice-glazed birches arc in the background.                                                | `hills` winter→summer, Tree birch ×4, Figure (boy)                   |
| 26  | **Mowing** ◐                                   | A farmer's scythe whispers through tall grass; flowers fall, a bright green snake slips away.                                                                                                          | `hills`, cast.frost, Tools scythe, Serpent (green)                   |
| 27  | **Nothing Gold Can Stay** ★                    | Time-lapse on one tree: a gold bud, it greens, leaves flutter off, the sun arcs from dawn gold to plain day.                                                                                           | `hills`, Tree, Particles, Celestial                                  |
| 28  | **After Apple-Picking** ★                      | A ladder pointing toward heaven through an apple tree, barrels below. The farmer yawns, holds up a pane of ice; the world frosts over; an apple drops and he dozes off.                                | `hills` autumn, Tree apple, Tools ladder, cast.frost                 |
| 29  | **Come In** ★                                  | Dusk at the edge of dark woods. A thrush sings inside (Notes rise from the dark); the speaker leans in… then looks up at the stars and walks on.                                                       | `forest` dusk, Bird, Note, cast.frost                                |
| 30  | **Directive** ◐                                | Up a road to a vanished farm: cellar hole, a broken toy dish. The traveler finds the goblet hidden in a cedar by the spring and drinks.                                                                | `hills`, Wall (cellar hole), Goblet, cast.frost                      |
| 31  | **I, Too** ★                                   | Dining room with company at the table; the speaker is sent out to the kitchen, eats, grows (scale up), walks back and takes a seat. "I, too, am America."                                              | Parlor, Table, cast.hughes, Lettering                                |
| 32  | **Harlem** ★                                   | A glowing "dream" sphere: it shrivels to a raisin in the sun, crusts over like candy, sags like a heavy load… then **explodes**. Pure CC kinetic metaphor.                                             | `city`, inline sphere, Celestial, Burst, Lettering                   |
| 33  | **Theme for English B** ★                      | The speaker walks down the hill from the college into Harlem, up to his room at the Y, sits at the desk; a record spins (Bessie, bop, Bach notes) and his page fills with "this page will be colored". | `city` + hill, Parlor, cast.hughes, Note, Book                       |

### Contemporary (Brooks, Snyder, Morrison)

| #   | work                                               | scene                                                                                                                                                                                                                                                                                                                           | built from                                                               |
| --- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 34  | **We Real Cool** ★                                 | Night outside the Golden Shovel, seven pool players in a row. The lines snap in on the beat, each "We" hanging at the line's end, pool cues tapping in rhythm; the last "We / Die soon." lands and the neon sign flickers.                                                                                                      | `city` night, Figure ×7 (silhouette-ish), Lettering                      |
| 35  | **Kitchenette Building** ★                         | A cramped kitchenette. A dream floats up from a sleeper like a white-violet balloon; onion fumes and fried-potato smoke curl up and pop it.                                                                                                                                                                                     | Parlor (dingy), inline balloon, Lamp                                     |
| 36  | **Of Robert Frost** ◐                              | **Watercolour portrait, not flat vector** (added 2026-11-25). Washes bloom on bare paper, then a portrait of Frost traced from a photo paints itself in, light to dark, through growing bloom masks; ink detail sweeps in, splatter flies, and his eyes catch two glints ("a little lightning in his eyes") under a warm glaze. | no Backdrop; `kit/portraits/frost.ts` (from `scripts/trace-portrait.py`) |
| 37  | **The Last Quatrain of the Ballad of Emmett Till** | **Objects only, no figures.** A red room: a cup of black coffee on a table, steam rising; through the window a gray wind blows over a red prairie. Nothing else moves.                                                                                                                                                          | Parlor (red wall), Table, Tools cup, window view                         |
| 38  | **A Bronzeville Mother Loiters in Mississippi…**   | **Objects only, no figures.** A stove, bacon smoking in a skillet; storybook pages (maiden, dark villain, fine prince) flutter up out of the smoke and curl to ash.                                                                                                                                                             | Parlor (kitchen), Fire, inline skillet + storybook pages                 |
| 39  | **Riprap & Cold Mountain** ★                       | Sierra granite. Words drop one by one onto a trail and settle as cobbles: "Lay down these words / Before your mind like rocks." On the peak above, a Cold Mountain hermit in a cloud.                                                                                                                                           | `mountains`, Lettering → stones, Figure                                  |
| 40  | **Song of Solomon** ◐⚠                            | Mercy Hospital roof. A man in blue silk wings, crowd below, a woman singing, red velvet petals in the snow. He spreads his arms and the scene ends with him lifting into the air — the novel's flight motif, not the fall.                                                                                                      | `city` winter, Figure wings (cloth-b), Particles petals, Note            |

---

## 3. Review decisions (2026-11-23)

- **Of Robert Frost**: kept the fallback at first; on 2026-11-25 changed to the watercolour portrait (row 36), a deliberate break from the flat style.
- **Emmett Till quatrain, Bronzeville Mother**: objects only, no figures (as written above).
- **Owl Creek Bridge**: as planned; never show a body, end on the white flash and the empty plank.
- **Song of Solomon**: as planned; end on the man lifting into the air (flight), not the fall.
- **Wakefield**: changed to Wakefield hiding across the street as his wife leaves the townhouse.
- **Mrs. Spring Fragrance, Macomber**: no better moment suggested; build as planned.

---

## 4. Build order (each batch = one commit)

1. ✅ **Kit** (done; as built: `Boat.vue` instead of Ship kinds, `Frame` dropped — inline it in Duchess/Franklin, `Tools` also has `skillet`): coat body + hats, `season`, Parlor, `city`/`river`/`mountains`/`savanna`, Particles,
   Lettering, Bird, Lamp, Frame, Wall, Tools, Ship kinds, Tree kinds, lion mane, `fall()`, `cast.ts`.
   Add each to the `?id=kit` preview page and the README tables.
2. ✅ **Frost (9 scenes)** — exercises season, Particles, Tree, Wall, Tools, cast in one go.
3. ✅ **Hawthorne + Whitman + Franklin (7)** (Song of Myself's yawp is shown as sound rings and scattering birds, not lettering).
4. ✅ **Victorian + Realism/Naturalism (9)**.
5. ✅ **Hemingway (5)**.
6. ✅ **Hughes + Brooks + Snyder + Morrison (9)** (built without lettering: Harlem's dream is an object that withers, crusts, weighs him down and bursts; Riprap is one scene showing the trail crew with Cold Mountain on a far peak).

After each batch: check every scene at `/commonplace/_scenes?id=<id>`, `&t=99` (final frame above the
title card), and `&dark=1` (night skies via `cp-night`).

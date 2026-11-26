<!--
  Althusser, On the Reproduction of Capitalism — the school as the chief Ideological State
  Apparatus. A French town street, c. 1969, on a morning: a stone école on the left, a brick
  factory on the right. The school bell and the factory whistle sound together. A stream of lively,
  odd-sized children comes along the pavement (one skips, one drags his satchel, one hops, two hold
  hands, one gazes after a bird); at the school gate each one is pressed into the same grey smock,
  the same height and the same step, and marches in. Through the classroom windows they fill a row
  of desks and recite in unison. Out of the school's far door come grown-ups in the same step: most
  in blue overalls with caps and lunch tins, straight through the factory gate; two in suits with
  briefcases, up the iron stair to the office; one policeman, who takes his post at the gate. The
  workers' heads bob at their machines in time with the pupils'. Bell and whistle sound again, and a
  new lot of children skips up to the gate.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[150, 128]" />

    <!-- the far town: roofs and a church spire over the hills -->
    <g :fill="c('far')">
      <path
        v-for="(h, i) in farHouses"
        :key="i"
        :d="`M ${h.x} 600 L ${h.x} ${h.top} L ${h.x + h.w / 2} ${h.top - 34} L ${h.x + h.w} ${h.top} L ${h.x + h.w} 600 Z`"
      />
      <rect x="944" y="380" width="34" height="220" />
      <path d="M 938 384 L 961 290 L 984 384 Z" />
    </g>
    <path
      v-for="(h, i) in farHouses"
      :key="`r${i}`"
      :d="`M ${h.x} ${h.top} L ${h.x + h.w / 2} ${h.top - 34} L ${h.x + h.w} ${h.top}`"
      fill="none"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.1"
    />

    <!-- pavement, kerb and the cobbled road -->
    <rect x="0" y="584" width="1600" height="30" :fill="c('stone')" />
    <g :stroke="c('ink')" stroke-width="2" opacity="0.12">
      <path v-for="i in 27" :key="i" :d="`M ${i * 60 - 20} 586 L ${i * 60 - 26} 612`" />
    </g>
    <rect x="0" y="612" width="1600" height="11" :fill="c('stone-3')" />
    <rect x="0" y="623" width="1600" height="277" :fill="c('stone-2')" />
    <g :fill="c('ink')" opacity="0.08">
      <ellipse v-for="(cb, i) in cobbles" :key="i" :cx="cb[0]" :cy="cb[1]" rx="22" ry="7" />
    </g>

    <!-- a plane tree and a lamp between the school and the factory -->
    <Tree kind="round" :x="958" :y="588" :scale="0.54" leaves="green-4" />
    <Lamp kind="street" :x="928" :y="596" :scale="0.58" />

    <!-- ======================= THE SCHOOL (back layer) ======================= -->
    <g>
      <!-- yard railing behind the pavement, from the gate to the school -->
      <g :stroke="c('ink')" stroke-width="3" opacity="0.75">
        <path d="M 212 532 L 340 532 M 212 548 L 340 548" />
        <path v-for="i in 12" :key="i" :d="`M ${212 + i * 10} 528 L ${212 + i * 10} 588`" />
      </g>
      <!-- the gate's far pillar -->
      <rect x="188" y="436" width="24" height="152" :fill="c('stone-3')" />
      <rect x="188" y="436" width="24" height="152" :fill="c('ink')" opacity="0.1" />
      <rect x="184" y="428" width="32" height="10" :fill="c('stone')" />
      <circle cx="200" cy="420" r="8" :fill="c('stone')" />

      <!-- walls: light stone, brick quoins and bands -->
      <rect x="340" y="190" width="560" height="398" :fill="c('stone-3')" />
      <g :fill="c('brick')">
        <rect v-for="i in 10" :key="`ql${i}`" x="340" :y="190 + (i - 1) * 40" :width="i % 2 ? 26 : 16" height="20" />
        <rect v-for="i in 10" :key="`qr${i}`" :x="i % 2 ? 874 : 884" :y="190 + (i - 1) * 40" :width="i % 2 ? 26 : 16" height="20" />
        <rect x="340" y="352" width="560" height="10" />
        <rect x="340" y="186" width="560" height="8" />
      </g>
      <rect x="340" y="562" width="560" height="26" :fill="c('stone-2')" />

      <!-- roof and bell-cote -->
      <path d="M 326 192 L 914 192 L 862 140 L 378 140 Z" :fill="c('metal-2')" />
      <path d="M 326 192 L 914 192 L 908 186 L 332 186 Z" :fill="c('ink')" opacity="0.2" />
      <g :stroke="c('ink')" stroke-width="2" opacity="0.15">
        <path v-for="i in 3" :key="i" :d="`M ${378 - i * 13} ${140 + i * 13} L ${862 + i * 13} ${140 + i * 13}`" />
      </g>
      <rect x="598" y="80" width="10" height="62" :fill="c('stone-3')" />
      <rect x="632" y="80" width="10" height="62" :fill="c('stone-3')" />
      <rect x="592" y="134" width="56" height="10" :fill="c('stone')" />
      <path d="M 588 84 L 620 56 L 652 84 Z" :fill="c('metal-2')" />
      <rect x="590" y="80" width="60" height="6" :fill="c('stone')" />
      <!-- the bell: pivot at its yoke -->
      <KitPlace part="bell" :x="620" :y="90">
        <rect x="-3" y="-4" width="6" height="8" :fill="c('ink')" />
        <path d="M -12 26 Q -12 4 0 3 Q 12 4 12 26 L 16 31 L -16 31 Z" :fill="c('gold')" />
        <path d="M 4 6 Q 10 10 10 26 L 14 31 L 8 31 Z" :fill="c('ink')" opacity="0.18" />
        <circle cx="0" cy="33" r="4" :fill="c('gold-2')" />
      </KitPlace>

      <!-- first floor: the classroom behind three tall windows -->
      <rect x="412" y="200" width="416" height="154" :fill="c('stone')" />
      <g :clip-path="`url(#${uid}-class)`">
        <rect x="420" y="206" width="400" height="140" :fill="c('paper-2')" />
        <rect x="420" y="206" width="400" height="140" :fill="c('ink')" opacity="0.08" />
        <!-- blackboard with chalk scribble (no letters) -->
        <rect x="430" y="222" width="96" height="66" rx="3" :fill="c('wood-2')" />
        <rect x="434" y="226" width="88" height="58" :fill="c('green-4')" />
        <path
          v-for="(d, i) in chalk"
          :key="i"
          :data-part="`chalk-${i}`"
          :d="d"
          pathLength="1"
          fill="none"
          :stroke="c('highlight')"
          stroke-width="2.5"
          stroke-linecap="round"
          opacity="0.85"
        />
        <!-- the teacher, pointing at the board -->
        <Figure
          part="teacher"
          :x="508"
          :y="392"
          :scale="0.48"
          body="dress"
          robe="green-2"
          trim="ink"
          hair="long"
          hair-color="ink"
          :arm-l="118"
          :look="-0.8"
          mood="neutral"
        >
          <template #hand-l>
            <rect x="-3" y="0" width="6" height="70" rx="2" :fill="c('wood-3')" />
          </template>
        </Figure>
        <!-- the pupils fill a row of identical desks -->
        <g data-part="pupils">
          <g v-for="(k, i) in kids" :key="i" :data-part="`pupil-${i}`">
            <Figure
              :x="seats[i]"
              :y="353"
              :scale="0.38"
              age="child"
              body="tunic"
              robe="metal"
              trim="metal-2"
              :legs="k.skin"
              :skin="k.skin"
              :skin2="k.skin2"
              :hair="k.hair"
              :hair-color="k.hairColor"
              :look="-1"
              mood="neutral"
            />
          </g>
        </g>
        <g v-for="(x, i) in seats" :key="`d${i}`">
          <rect :x="x - 18" y="316" width="36" height="7" :fill="c('wood')" />
          <rect :x="x - 14" y="323" width="28" height="24" :fill="c('wood-2')" />
        </g>
      </g>
      <!-- window piers, glazing bars and sills -->
      <rect x="544" y="200" width="14" height="154" :fill="c('stone')" />
      <rect x="682" y="200" width="14" height="154" :fill="c('stone')" />
      <g :stroke="c('highlight')" stroke-width="3" opacity="0.7">
        <path d="M 420 262 L 820 262 M 482 206 L 482 262 M 620 206 L 620 262 M 758 206 L 758 262" />
      </g>
      <rect x="408" y="344" width="424" height="10" :fill="c('stone')" />
      <path d="M 412 200 L 828 200 L 828 210 L 412 210 Z" :fill="c('brick')" />

      <!-- ground floor, left of the entrance: a tall window -->
      <rect x="370" y="402" width="54" height="134" :fill="c('stone')" />
      <rect x="376" y="408" width="42" height="122" :fill="c('sky-2')" />
      <path d="M 397 408 L 397 530 M 376 470 L 418 470" :stroke="c('stone-3')" stroke-width="4" />

      <!-- the entrance (children in) and the far door (grown-ups out): dark doorways -->
      <g v-for="dx in [450, 800]" :key="dx">
        <path :d="`M ${dx - 10} 588 L ${dx - 10} 418 Q ${dx + 30} 380 ${dx + 70} 418 L ${dx + 70} 588 Z`" :fill="c('brick')" />
        <path :d="`M ${dx} 588 L ${dx} 422 Q ${dx + 30} 394 ${dx + 60} 422 L ${dx + 60} 588 Z`" :fill="c('ink')" opacity="0.88" />
        <path :d="`M ${dx} 588 L ${dx} 422 L ${dx + 12} 428 L ${dx + 12} 580 Z`" :fill="c('wood')" opacity="0.8" />
      </g>
    </g>

    <!-- ======================= THE FACTORY (back layer) ======================= -->
    <g>
      <!-- chimney and its smoke -->
      <rect x="1524" y="44" width="44" height="260" :fill="c('brick-2')" />
      <rect x="1518" y="36" width="56" height="14" :fill="c('ink')" opacity="0.6" />
      <g data-part="smoke" :fill="c('stone-3')" opacity="0.75">
        <circle cx="1548" cy="20" r="18" />
        <circle cx="1528" cy="-4" r="24" />
        <circle cx="1500" cy="-30" r="30" />
      </g>
      <!-- the shed: brick wall under a sawtooth roof -->
      <rect x="1000" y="298" width="600" height="290" :fill="c('brick')" />
      <g :stroke="c('ink')" stroke-width="2" opacity="0.1">
        <path v-for="i in 14" :key="i" :d="`M 1000 ${298 + i * 20} L 1600 ${298 + i * 20}`" />
      </g>
      <g v-for="i in 5" :key="`t${i}`">
        <path :d="`M ${880 + i * 120} 300 L ${904 + i * 120} 228 L ${1000 + i * 120} 300 Z`" :fill="c('metal-2')" />
        <path :d="`M ${883 + i * 120} 298 L ${905 + i * 120} 232`" :stroke="c('sky-2')" stroke-width="7" />
      </g>
      <rect x="996" y="294" width="608" height="9" :fill="c('stone')" />
      <!-- the steam whistle above the gate -->
      <rect x="1076" y="236" width="8" height="62" :fill="c('metal-2')" />
      <rect x="1071" y="216" width="18" height="22" rx="3" :fill="c('gold')" />
      <rect x="1068" y="212" width="24" height="6" rx="2" :fill="c('gold-2')" />
      <!-- windows into the shop floor: the workers at their machines -->
      <rect x="1008" y="308" width="146" height="58" :fill="c('stone')" />
      <rect x="1448" y="308" width="146" height="58" :fill="c('stone')" />
      <g :clip-path="`url(#${uid}-shed)`">
        <rect x="1000" y="300" width="600" height="80" :fill="c('wood-3')" />
        <rect x="1000" y="300" width="600" height="80" :fill="c('ink')" opacity="0.45" />
        <g data-part="shed-crew">
          <g v-for="w in crew" :key="w.j" :data-part="`crew-${w.j}`">
            <Figure
              :x="w.x"
              :y="438"
              :scale="0.38"
              body="suit"
              robe="cloth-b"
              legs="cloth-b"
              shirt="cloth-b"
              trim="cloth-b"
              hat="cap"
              hat-color="ink"
              :skin="adults[w.j]!.skin"
              :skin2="adults[w.j]!.skin2"
              hair-color="hair"
              :look="0.6"
              mood="neutral"
            />
          </g>
        </g>
        <rect x="1000" y="358" width="600" height="20" :fill="c('metal-2')" />
      </g>
      <g :stroke="c('stone')" stroke-width="4">
        <path d="M 1062 314 L 1062 360 M 1104 314 L 1104 360 M 1500 314 L 1500 360 M 1544 314 L 1544 360" />
      </g>
      <!-- the gate: stone surround, dark shop floor beyond, the time-clock inside -->
      <rect x="1003" y="372" width="154" height="216" :fill="c('stone-3')" />
      <rect x="1025" y="386" width="110" height="202" :fill="c('ink')" opacity="0.9" />
      <rect x="1025" y="386" width="110" height="202" :fill="c('glow-2')" opacity="0.12" />
      <path d="M 1060 440 L 1100 440 L 1100 470 L 1060 470 Z M 1110 420 L 1130 420 L 1130 500 L 1110 500 Z" :fill="c('metal-2')" opacity="0.4" />
      <rect x="1032" y="462" width="22" height="32" rx="2" :fill="c('wood')" />
      <circle cx="1043" cy="474" r="7" :fill="c('highlight')" />
      <path d="M 1043 474 L 1043 469 M 1043 474 L 1047 476" :stroke="c('ink')" stroke-width="1.5" stroke-linecap="round" />
      <rect x="1074" y="374" width="12" height="14" :fill="c('stone')" />
    </g>

    <!-- ======================= THE CHILDREN ======================= -->
    <!-- each child: a lively self (`free`) and the drilled pupil (`drill`), crossfaded at the gate -->
    <KitPlace v-for="(k, i) in kids" :key="`k${i}`" :part="`kid-${i}`" :x="k.x0" :y="598">
      <g data-part="free">
        <!-- the satchel dragged along the ground -->
        <g v-if="k.gait === 'drag'">
          <path d="M -38 -38 L -50 -20" :stroke="c('wood-2')" stroke-width="3" />
          <g transform="translate(-58 -2) rotate(-14)">
            <rect x="-14" y="-18" width="28" height="18" rx="3" :fill="c('wood-2')" />
            <rect x="-14" y="-18" width="28" height="7" rx="2" :fill="c('wood')" />
          </g>
        </g>
        <Figure
          part="fig"
          :scale="k.s"
          age="child"
          :body="k.body"
          :robe="k.robe"
          :trim="k.trim"
          :legs="k.skin"
          :skin="k.skin"
          :skin2="k.skin2"
          :hair="k.hair"
          :hair-color="k.hairColor"
          :arm-l="k.armL"
          :arm-r="k.armR"
          :lean="k.lean"
          :tilt="k.tilt"
          :look="k.look"
          :mood="k.mood"
        />
      </g>
      <Figure
        part="drill"
        :scale="0.6"
        age="child"
        body="tunic"
        robe="metal"
        trim="metal-2"
        :legs="k.skin"
        :skin="k.skin"
        :skin2="k.skin2"
        :hair="k.hair"
        :hair-color="k.hairColor"
        mood="neutral"
      >
        <template #hand-r>
          <path d="M -10 14 Q 0 0 10 14" fill="none" :stroke="c('wood-2')" stroke-width="5" />
          <rect x="-28" y="12" width="56" height="40" rx="6" :fill="c('wood-2')" />
          <rect x="-28" y="12" width="56" height="16" rx="5" :fill="c('wood')" />
        </template>
      </Figure>
    </KitPlace>

    <!-- ======================= THE WORKERS ======================= -->
    <template v-for="(a, j) in adults" :key="`w${j}`">
      <Figure
        v-if="a.role === 'worker'"
        :part="`adult-${j}`"
        :x="746"
        :y="584"
        :scale="0.54"
        body="suit"
        robe="cloth-b"
        legs="cloth-b"
        shirt="cloth-b"
        trim="cloth-b"
        hat="cap"
        hat-color="ink"
        :skin="a.skin"
        :skin2="a.skin2"
        hair-color="hair"
        :look="0.5"
        mood="neutral"
      >
        <template #hand-r>
          <path d="M -12 12 Q 0 -2 12 12" fill="none" :stroke="c('metal-2')" stroke-width="5" />
          <rect x="-24" y="10" width="48" height="30" rx="6" :fill="c('metal')" />
          <rect x="-24" y="10" width="48" height="8" rx="4" :fill="c('metal-2')" />
        </template>
      </Figure>
    </template>

    <!-- ======================= THE FACTORY (front layer) ======================= -->
    <g>
      <!-- the gate's near pier and the shed wall past it -->
      <rect x="1157" y="372" width="443" height="216" :fill="c('brick')" />
      <g :stroke="c('ink')" stroke-width="2" opacity="0.1">
        <path v-for="i in 10" :key="i" :d="`M 1157 ${378 + i * 20} L 1600 ${378 + i * 20}`" />
      </g>
      <rect x="1135" y="372" width="22" height="216" :fill="c('stone-3')" />
      <rect x="1135" y="372" width="22" height="216" :fill="c('ink')" opacity="0.08" />
      <rect x="1003" y="364" width="154" height="10" :fill="c('stone')" />

      <!-- the office block, upstairs from the shop floor -->
      <rect x="1180" y="196" width="266" height="392" :fill="c('stone-3')" />
      <rect x="1180" y="196" width="266" height="392" :fill="c('ink')" opacity="0.05" />
      <rect x="1172" y="188" width="282" height="12" :fill="c('stone')" />
      <rect x="1180" y="418" width="266" height="8" :fill="c('stone')" />
      <!-- office windows: who sits upstairs -->
      <rect x="1192" y="232" width="84" height="112" :fill="c('stone')" />
      <rect x="1288" y="232" width="84" height="112" :fill="c('stone')" />
      <g :clip-path="`url(#${uid}-office)`">
        <rect x="1196" y="236" width="76" height="104" :fill="c('paper-2')" />
        <rect x="1292" y="236" width="76" height="104" :fill="c('paper-2')" />
        <g v-for="b in bosses" :key="b.j" :data-part="`boss-${b.j}`">
          <Figure
            :x="b.x"
            :y="430"
            :scale="0.54"
            body="suit"
            :robe="adults[b.j]!.robe"
            :legs="adults[b.j]!.robe"
            :trim="adults[b.j]!.trim"
            :skin="adults[b.j]!.skin"
            :skin2="adults[b.j]!.skin2"
            :hair-color="adults[b.j]!.hairColor"
            :look="b.look"
            mood="neutral"
          />
        </g>
        <rect x="1192" y="320" width="180" height="24" :fill="c('wood-2')" />
        <rect x="1206" y="312" width="22" height="8" :fill="c('paper')" />
        <rect x="1328" y="312" width="22" height="8" :fill="c('paper')" />
      </g>
      <path d="M 1196 262 L 1272 262 M 1292 262 L 1368 262" :stroke="c('stone')" stroke-width="4" />
      <!-- the office door at the top of the stair -->
      <rect x="1380" y="222" width="56" height="198" :fill="c('stone')" />
      <rect x="1386" y="228" width="44" height="190" :fill="c('ink')" opacity="0.88" />
      <path d="M 1386 228 L 1398 234 L 1398 412 L 1386 418 Z" :fill="c('wood')" opacity="0.85" />
      <!-- ground floor of the office block -->
      <rect x="1372" y="456" width="56" height="70" :fill="c('stone')" />
      <rect x="1378" y="462" width="44" height="58" :fill="c('sky-2')" />
      <!-- the iron stair and landing -->
      <path :d="stairPath" :fill="c('metal-2')" />
      <rect x="1312" y="418" width="134" height="8" :fill="c('metal-2')" />
    </g>

    <!-- ======================= MANAGEMENT AND THE POLICEMAN ======================= -->
    <template v-for="(a, j) in adults" :key="`s${j}`">
      <Figure
        v-if="a.role === 'suit'"
        :part="`adult-${j}`"
        :x="746"
        :y="584"
        :scale="0.54"
        body="suit"
        :robe="a.robe"
        :legs="a.robe"
        :trim="a.trim"
        :hat="a.hat"
        hat-color="ink"
        :skin="a.skin"
        :skin2="a.skin2"
        :hair-color="a.hairColor"
        :look="0.5"
        mood="neutral"
      >
        <template #hand-r>
          <path d="M -10 12 Q 0 0 10 12" fill="none" :stroke="c('ink')" stroke-width="5" />
          <rect x="-36" y="10" width="72" height="48" rx="5" :fill="c(a.case)" />
          <rect x="-36" y="10" width="72" height="8" rx="4" :fill="c('ink')" opacity="0.25" />
        </template>
      </Figure>
      <Figure
        v-else-if="a.role === 'cop'"
        :part="`adult-${j}`"
        :x="746"
        :y="584"
        :scale="0.54"
        body="coat"
        robe="night-2"
        legs="night-2"
        trim="ink"
        cape="night-2"
        hat="kepi"
        hat-color="night-2"
        :skin="a.skin"
        :skin2="a.skin2"
        hair-color="hair"
        :look="0.5"
        mood="neutral"
      />
    </template>
    <!-- stair railing, in front of whoever climbs it -->
    <g :stroke="c('ink')" stroke-width="3" opacity="0.7" fill="none">
      <path d="M 1196 536 L 1312 356 L 1446 356" />
      <path v-for="i in 4" :key="i" :d="`M ${1196 + i * 29} ${536 - i * 45} L ${1196 + i * 29} ${598 - i * 45}`" />
      <path d="M 1360 356 L 1360 418 M 1446 356 L 1446 418" />
    </g>

    <!-- ======================= THE SCHOOL (front layer) ======================= -->
    <!-- the wall between the two doors: children vanish behind it, grown-ups emerge from it -->
    <g>
      <rect x="510" y="362" width="290" height="226" :fill="c('stone-3')" />
      <rect x="510" y="562" width="290" height="29" :fill="c('stone-2')" />
      <path d="M 510 588 L 510 418 Q 505 404 500 398 L 520 398 L 520 588 Z" :fill="c('brick')" />
      <path d="M 800 588 L 800 418 Q 805 404 810 398 L 790 398 L 790 588 Z" :fill="c('brick')" />
      <g v-for="wx in [552, 636, 720]" :key="wx">
        <rect :x="wx" y="402" width="54" height="134" :fill="c('stone')" />
        <rect :x="wx + 6" y="408" width="42" height="122" :fill="c('sky-2')" />
        <path :d="`M ${wx + 27} 408 L ${wx + 27} 530 M ${wx + 6} 470 L ${wx + 48} 470`" :stroke="c('stone-3')" stroke-width="4" />
      </g>
    </g>

    <!-- the gate's near pillar, the iron arch, and the yard's front railing -->
    <g :stroke="c('ink')" stroke-width="3" opacity="0.8">
      <path d="M 262 578 L 440 578 M 262 596 L 440 596" />
      <path v-for="i in 18" :key="i" :d="`M ${262 + i * 10} 574 L ${262 + i * 10} 618`" />
    </g>
    <g fill="none" :stroke="c('ink')" opacity="0.8">
      <path d="M 200 412 C 202 352 254 348 257 402" stroke-width="5" />
      <path d="M 206 400 C 212 368 248 366 251 394" stroke-width="3" />
      <path d="M 222 372 L 220 360 M 236 371 L 238 359" stroke-width="3" />
    </g>
    <rect x="244" y="428" width="26" height="190" :fill="c('stone-3')" />
    <rect x="258" y="428" width="12" height="190" :fill="c('ink')" opacity="0.1" />
    <rect x="240" y="418" width="34" height="12" :fill="c('stone')" />
    <circle cx="257" cy="410" r="9" :fill="c('stone')" />

    <!-- the bird that the dreamer watches -->
    <Bird part="bird" kind="songbird" :x="257" :y="401" :scale="0.5" color="cloth-b" breast="cloth-a" flip />

    <!-- calls: bell and whistle together, at the start and again at the end -->
    <SoundRings part="bell-rings" :x="620" :y="104" :rings="4" :radius="30" :gap="0" :spread="360" color="highlight" :width="6" />
    <SoundRings part="whistle-rings" :x="1080" :y="210" :rings="4" :radius="30" :gap="0" :spread="360" color="highlight" :width="6" />
    <SoundRings part="bell-rings-2" :x="620" :y="104" :rings="4" :radius="30" :gap="0" :spread="360" color="highlight" :width="6" />
    <SoundRings part="whistle-rings-2" :x="1080" :y="210" :rings="4" :radius="30" :gap="0" :spread="360" color="highlight" :width="6" />
    <KitPlace v-for="n in 8" :key="`p${n}`" :part="`puff-${n}`" :x="1080" :y="208">
      <circle cx="0" cy="-10" r="14" :fill="c('highlight')" />
      <circle cx="-10" cy="-2" r="10" :fill="c('highlight')" />
      <circle cx="11" cy="-3" r="11" :fill="c('highlight')" />
    </KitPlace>

    <!-- the next lot -->
    <Figure
      v-for="(k, i) in newKids"
      :key="`n${i}`"
      :part="`new-${i}`"
      :x="k.x0"
      :y="598"
      :scale="k.s"
      age="child"
      :body="k.body"
      :robe="k.robe"
      :legs="k.skin"
      :skin="k.skin"
      :skin2="k.skin2"
      :hair="k.hair"
      :hair-color="k.hairColor"
      :arm-l="k.armL"
      :arm-r="k.armR"
      :tilt="k.tilt"
      :look="k.look"
      mood="happy"
    />

    <defs>
      <clipPath :id="`${uid}-class`">
        <rect x="420" y="206" width="124" height="140" />
        <rect x="558" y="206" width="124" height="140" />
        <rect x="696" y="206" width="124" height="140" />
      </clipPath>
      <clipPath :id="`${uid}-shed`">
        <rect x="1012" y="312" width="138" height="50" />
        <rect x="1452" y="312" width="138" height="50" />
      </clipPath>
      <clipPath :id="`${uid}-office`">
        <rect x="1196" y="236" width="76" height="104" />
        <rect x="1292" y="236" width="76" height="104" />
      </clipPath>
    </defs>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Backdrop, Bird, Figure, KitPlace, Lamp, SceneStage, SoundRings, Tree, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const uid = useId()

/* ---- timing: everyone who marches is on one grid of steps ---- */
/** one marching step (s); also the gap between marchers */
const STEP = 0.2
/** the first child reaches the gate */
const T0 = 0.44
/** marching speed (px/s) and the children's own ambling speed before the gate */
const MARCH = 520
const AMBLE = 340
/** the school gate (threshold), the entrance, the far door and the factory gate */
const GATE_X = 232
const ENTRY_X = 480
const EXIT_X = 830
const WORKS_X = 1080
/** where grown-ups wait, hidden behind the school wall */
const HIDE_X = 746

type Mood = 'neutral' | 'happy' | 'stern' | 'alarmed' | 'sad' | 'cool'
interface Kid {
  gait: 'skip' | 'drag' | 'hop' | 'pair' | 'gaze'
  s: number
  body: 'tunic' | 'dress'
  robe: string
  trim?: string
  skin: string
  skin2: string
  hair: 'short' | 'long'
  hairColor: string
  armL?: number
  armR?: number
  lean?: number
  tilt?: number
  look?: number
  mood: Mood
  x0: number
}

/** gate time of child i (on the grid) */
const gateAt = (i: number) => T0 + i * STEP
const kidBase: Omit<Kid, 'x0'>[] = [
  { gait: 'skip', s: 0.6, body: 'dress', robe: 'cloth-a', trim: 'highlight', skin: 'skin', skin2: 'skin-2', hair: 'long', hairColor: 'gold-2', armL: 40, armR: -40, look: 0.4, mood: 'happy' },
  { gait: 'drag', s: 0.55, body: 'tunic', robe: 'green', trim: 'green-2', skin: 'skin', skin2: 'skin-2', hair: 'short', hairColor: 'hair', armL: 30, lean: -6, look: -0.4, mood: 'neutral' },
  { gait: 'hop', s: 0.64, body: 'tunic', robe: 'cloth-d', trim: 'gold', skin: 'skin-3', skin2: 'skin-3-shade', hair: 'short', hairColor: 'ink', armL: 70, armR: -12, mood: 'happy' },
  { gait: 'pair', s: 0.58, body: 'dress', robe: 'gold', trim: 'cloth-a', skin: 'skin', skin2: 'skin-2', hair: 'long', hairColor: 'autumn-2', armL: 21, look: -0.7, mood: 'happy' },
  { gait: 'pair', s: 0.58, body: 'tunic', robe: 'cloth-b', trim: 'cloth-c', skin: 'skin-4', skin2: 'skin-4-shade', hair: 'short', hairColor: 'ink', armR: -21, look: 0.7, mood: 'happy' },
  { gait: 'gaze', s: 0.52, body: 'dress', robe: 'pink', trim: 'highlight', skin: 'skin', skin2: 'skin-2', hair: 'long', hairColor: 'hair', tilt: -14, look: -1, mood: 'happy' },
]
/** each child starts where an amble at AMBLE px/s brings it to the gate on its beat */
const kids: Kid[] = kidBase.map((k, i) => ({ ...k, x0: Math.round(GATE_X - AMBLE * gateAt(i)) }))
/** desks in the classroom, nearest the teacher first */
const seats = [583, 620, 657, 721, 758, 795]

/** chalk scribble on the blackboard: loops, no letters */
const chalk = [
  'M 440 238 c 4 -6 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0',
  'M 440 254 c 4 -6 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0',
  'M 440 270 c 4 -6 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0 s 8 6 12 0',
]

/* ---- the grown-ups, in the order they come out of the far door ---- */
interface Adult {
  role: 'worker' | 'suit' | 'cop'
  skin: string
  skin2: string
  robe?: string
  trim?: string
  hat?: 'none' | 'fedora'
  hairColor?: string
  case?: string
}
const adults: Adult[] = [
  { role: 'worker', skin: 'skin', skin2: 'skin-2' },
  { role: 'suit', skin: 'skin', skin2: 'skin-2', robe: 'metal-2', trim: 'cloth-a', hat: 'fedora', hairColor: 'hair', case: 'wood-2' },
  { role: 'worker', skin: 'skin-3', skin2: 'skin-3-shade' },
  { role: 'suit', skin: 'skin-4', skin2: 'skin-4-shade', robe: 'wood-2', trim: 'gold', hat: 'none', hairColor: 'ink', case: 'ink' },
  { role: 'worker', skin: 'skin', skin2: 'skin-2' },
  { role: 'cop', skin: 'skin', skin2: 'skin-2' },
  { role: 'worker', skin: 'skin-4', skin2: 'skin-4-shade' },
]
/** grown-up j steps out of the far door on the beat after the last child goes in */
const outAt = (j: number) => T0 + (kids.length + j) * STEP
/** workers at the machines (shed windows) and managers at the office windows */
const crewX = [1050, 1112, 1492, 1556]
const crew = adults.flatMap((a, j) => (a.role === 'worker' ? [j] : [])).map((j, n) => ({ j, x: crewX[n]! }))
const bosses = adults
  .flatMap((a, j) => (a.role === 'suit' ? [j] : []))
  .map((j, n) => ({ j, x: n ? 1330 : 1236, look: n ? -0.6 : 0.6 }))
const COP_X = 1172

/** the iron stair: 8 treads from the pavement up to the office landing */
const STAIR = { x: 1196, y: 598, run: 14.5, rise: 22.5, n: 8 }
const stairPath = (() => {
  let d = `M ${STAIR.x} ${STAIR.y + 4}`
  for (let i = 0; i < STAIR.n; i++) d += ` h ${STAIR.run} v ${-STAIR.rise}`
  return `${d} h 6 L ${STAIR.x + 6} ${STAIR.y + 4} Z`
})()

/** the next lot, arriving at the end */
const newKids = [
  { s: 0.6, body: 'tunic' as const, robe: 'cloth-a', skin: 'skin-3', skin2: 'skin-3-shade', hair: 'short' as const, hairColor: 'ink', armL: 150, armR: 0, tilt: 0, look: 0.6, x0: -90, x1: 176 },
  { s: 0.54, body: 'dress' as const, robe: 'cloth-b', skin: 'skin', skin2: 'skin-2', hair: 'long' as const, hairColor: 'gold-2', armL: 0, armR: -30, tilt: 8, look: -0.5, x0: -170, x1: 112 },
  { s: 0.5, body: 'tunic' as const, robe: 'green-3', skin: 'skin', skin2: 'skin-2', hair: 'short' as const, hairColor: 'autumn-2', armL: 20, armR: -20, tilt: -10, look: 0.3, x0: -250, x1: 50 },
]

/** dressing */
const farHouses = [
  { x: -20, w: 130, top: 470 },
  { x: 100, w: 110, top: 440 },
  { x: 200, w: 150, top: 480 },
  { x: 860, w: 120, top: 470 },
  { x: 970, w: 100, top: 450 },
]
const cobbles = Array.from({ length: 60 }, (_, i) => [((i * 167) % 1640) - 20, 640 + ((i * 53) % 250)])

function build({ tl, p, establish, ripple, draw, bob }: SceneApi) {
  establish()

  /* ---- helpers ---- */
  const odd = (n: number) => (Math.max(1, n) % 2 ? Math.max(1, n) : n - 1)
  /** a marcher's step: bob each beat, arms swinging in lockstep with everyone on the grid */
  const march = (fig: string, from: number, dur: number) => {
    const steps = Math.max(1, Math.round(dur / STEP))
    tl.to(`${fig} ${p('pose')}`, { y: -7, duration: STEP / 2, yoyo: true, repeat: steps * 2 - 1, ease: 'sine.inOut' }, from)
    const a = Math.round((from - T0) / STEP) % 2 ? -1 : 1
    for (const arm of ['arm-l', 'arm-r']) {
      tl.fromTo(
        `${fig} ${p(arm)}`,
        { rotation: -11 * a },
        { rotation: 11 * a, duration: STEP, yoyo: true, repeat: odd(steps - 1), ease: 'sine.inOut', immediateRender: false },
        from
      )
    }
  }
  /** bell and whistle together: four strokes, four puffs */
  const call = (at: number, rings: string, wrings: string, puffs: number[]) => {
    tl.to(p('bell'), {
      keyframes: [
        { rotation: 26, duration: 0.06 },
        { rotation: -26, duration: 0.12 },
        { rotation: 26, duration: 0.12 },
        { rotation: -26, duration: 0.12 },
        { rotation: 0, duration: 0.1 },
      ],
      ease: 'sine.inOut',
    }, at - 0.03)
    ripple(p(rings), at, { stagger: 0.12, dur: 0.45, grow: 3, step: 0.5 })
    ripple(p(wrings), at, { stagger: 0.12, dur: 0.45, grow: 3, step: 0.5 })
    puffs.forEach((n, k) => {
      tl.set(p(`puff-${n}`), { opacity: 0, scale: 0.3 }, 0)
      tl.to(p(`puff-${n}`), { opacity: 0.95, scale: 0.8, duration: 0.06 }, at + k * 0.12)
      tl.to(p(`puff-${n}`), { y: '-=60', x: `+=${k % 2 ? 14 : -14}`, scale: 1.7, opacity: 0, duration: 0.42, ease: 'power1.out' }, at + k * 0.12 + 0.06)
    })
  }

  /* ---- 0 s: the bell and the whistle, in one rhythm ---- */
  call(0.05, 'bell-rings', 'whistle-rings', [1, 2, 3, 4])
  bob(p('smoke'), 0, undefined, 6, 1.2)

  /* the bird on the gatepost takes off at the bell; the dreamer watches it go */
  tl.to(p('bird'), { keyframes: [{ x: 160, y: 330, duration: 0.6 }, { x: 40, y: 260, duration: 0.6 }, { x: -80, y: 210, duration: 0.6 }], ease: 'none' }, 0.12)
  tl.to(p('bird', 'wing-l'), { rotation: -35, duration: 0.09, yoyo: true, repeat: 19, ease: 'sine.inOut' }, 0.12)
  tl.to(p('bird', 'wing-r'), { rotation: 35, duration: 0.09, yoyo: true, repeat: 19, ease: 'sine.inOut' }, 0.12)

  /* ---- 0–2.2 s: the children come along, each their own way, and are made pupils at the gate ---- */
  kids.forEach((k, i) => {
    const kid = `kid-${i}`
    const g = gateAt(i)
    const free = p(kid, 'fig', 'pose')
    tl.set(p(kid, 'drill'), { opacity: 0 }, 0)
    // the amble up to the gate
    tl.to(p(kid), { x: GATE_X, duration: g, ease: 'none' }, 0)
    const gait = {
      skip: { y: -22, half: 0.17, ease: 'power2.out' },
      drag: { y: -4, half: 0.2, ease: 'sine.inOut' },
      hop: { y: -16, half: 0.11, ease: 'power1.out' },
      pair: { y: -7, half: 0.16, ease: 'sine.inOut' },
      gaze: { y: -5, half: 0.22, ease: 'sine.inOut' },
    }[k.gait]
    tl.to(free, { y: gait.y, duration: gait.half, yoyo: true, repeat: odd(Math.floor(g / gait.half)), ease: gait.ease }, 0)
    if (k.gait === 'hop') tl.fromTo(free, { rotation: -4 }, { rotation: 4, duration: 0.22, yoyo: true, repeat: odd(Math.floor(g / 0.22)), ease: 'sine.inOut' }, 0)
    // at the gate: the lively child is swapped for the drilled pupil, pressed to size
    tl.to(p(kid, 'free'), { opacity: 0, duration: 0.14, ease: 'none' }, g - 0.07)
    tl.to(p(kid, 'drill'), { opacity: 1, duration: 0.14, ease: 'none' }, g - 0.07)
    tl.fromTo(p(kid, 'drill'), { scaleX: 1.16, scaleY: 0.86 }, { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'back.out(3)', immediateRender: false }, g - 0.02)
    // and marches in, in step, to the door
    const walk = (560 - GATE_X) / MARCH
    tl.to(p(kid), { x: 560, duration: walk, ease: 'none' }, g)
    tl.to(p(kid), { y: 588, duration: 0.2, ease: 'none' }, g + (ENTRY_X - 20 - GATE_X) / MARCH)
    march(p(kid, 'drill'), g, walk)
    tl.set(p(kid), { opacity: 0 }, g + walk)
    // ... and sits down at the next desk
    const seated = g + (ENTRY_X + 60 - GATE_X) / MARCH
    tl.set(p(`pupil-${i}`), { opacity: 0 }, 0)
    tl.fromTo(p(`pupil-${i}`), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, seated)
  })

  /* the lesson: the teacher chalks and points, the class recites in unison */
  chalk.forEach((_, n) => draw(p(`chalk-${n}`), 1.0 + n * 0.4, 0.4))
  tl.to(p('teacher', 'arm-l'), { rotation: 104, duration: 0.2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 1.0)
  bob(p('pupils'), 2.25, undefined, 3, 0.48)

  /* ---- 1.6–3.7 s: grown-ups come out of the far door, in the same step, and are sorted ---- */
  adults.forEach((a, j) => {
    const fig = `adult-${j}`
    const out = outAt(j)
    const start = out - (EXIT_X - HIDE_X) / MARCH
    tl.to(p(fig), { y: 598, duration: 0.24, ease: 'none' }, start + 0.08)
    if (a.role === 'worker') {
      // straight across the pavement and in at the factory gate: the children's march, rhymed
      const toGate = (WORKS_X + 120 - HIDE_X) / MARCH
      tl.to(p(fig), { x: WORKS_X + 120, duration: toGate, ease: 'none' }, start)
      tl.to(p(fig), { y: 588, duration: 0.2, ease: 'none' }, out + (WORKS_X - 20 - EXIT_X) / MARCH)
      march(p(fig), start, toGate)
      tl.to(p(fig), { opacity: 0, duration: 0.1 }, start + toGate - 0.1)
      tl.set(p(`crew-${j}`), { opacity: 0 }, 0)
      tl.fromTo(p(`crew-${j}`), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, start + toGate - 0.05)
    } else if (a.role === 'suit') {
      // past the gate, up the iron stair, into the office
      const toStair = (STAIR.x + 8 - HIDE_X) / MARCH
      tl.to(p(fig), { x: STAIR.x + 8, duration: toStair, ease: 'none' }, start)
      march(p(fig), start, toStair + 0.6)
      const top = start + toStair
      tl.to(p(fig), { x: STAIR.x + STAIR.n * STAIR.run + 2, y: STAIR.y - STAIR.n * STAIR.rise, duration: 0.6, ease: 'none' }, top)
      tl.to(p(fig), { x: 1408, duration: 0.22, ease: 'none' }, top + 0.6)
      tl.to(p(fig), { opacity: 0, duration: 0.12 }, top + 0.72)
      tl.set(p(`boss-${j}`), { opacity: 0 }, 0)
      tl.fromTo(p(`boss-${j}`), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', immediateRender: false }, top + 0.84)
    } else {
      // the policeman takes up his post at the factory gate
      const toPost = (COP_X - HIDE_X) / MARCH
      tl.to(p(fig), { x: COP_X, duration: toPost, ease: 'none' }, start)
      march(p(fig), start, toPost)
      const at = start + toPost
      tl.fromTo(p(fig, 'pose'), { scaleY: 1 }, { scaleY: 0.95, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out', immediateRender: false }, at)
      tl.to([p(fig, 'arm-l'), p(fig, 'arm-r')].join(', '), { rotation: 0, duration: 0.12 }, at)
      tl.to(p(fig, 'eyes'), { x: -14, duration: 0.15 }, at + 0.1)
    }
  })
  bob(p('shed-crew'), 2.25, undefined, 3, 0.48)

  /* ---- 3.3 s: bell and whistle again; the next lot skips up to the gate ---- */
  const again = 3.3
  call(again, 'bell-rings-2', 'whistle-rings-2', [5, 6, 7, 8])
  newKids.forEach((k, i) => {
    const at = again - 0.2 + i * 0.08
    tl.to(p(`new-${i}`), { x: k.x1, duration: 0.6, ease: 'power2.out' }, at)
    tl.to(p(`new-${i}`, 'pose'), { y: -14, duration: 0.15, yoyo: true, repeat: 3, ease: 'power1.out' }, at)
  })
  tl.fromTo(p('new-0', 'arm-l'), { rotation: 150 }, { rotation: 125, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, again + 0.3)
}
</script>

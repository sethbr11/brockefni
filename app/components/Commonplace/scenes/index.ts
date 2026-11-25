import type { Component } from 'vue'

/**
 * Intro scenes, keyed by scene id (== entry id, e.g. 'beowulf'). Each loader is lazy so only
 * the scene that plays gets downloaded. Entries without a key here use FallbackScene.
 * To add a scene: create SceneXxx.vue in this folder and add one line below.
 */
export const sceneRegistry: Record<string, () => Promise<Component>> = {
  // Old & Middle English
  'caedmons-hymn': () => import('./SceneCaedmon.vue').then((m) => m.default),
  'dream-of-the-rood': () =>
    import('./SceneDreamOfTheRood.vue').then((m) => m.default),
  beowulf: () => import('./SceneBeowulf.vue').then((m) => m.default),
  bisclavret: () => import('./SceneBisclavret.vue').then((m) => m.default),
  lanval: () => import('./SceneLanval.vue').then((m) => m.default),
  'pangur-ban': () => import('./ScenePangurBan.vue').then((m) => m.default),
  'sir-gawain': () => import('./SceneSirGawain.vue').then((m) => m.default),
  'sumer-is-icumen-in': () => import('./SceneSumer.vue').then((m) => m.default),
  'wife-of-bath': () => import('./SceneWifeOfBath.vue').then((m) => m.default),
  'nuns-priests-tale': () =>
    import('./SceneNunsPriest.vue').then((m) => m.default),
  'julian-of-norwich': () => import('./SceneJulian.vue').then((m) => m.default),
  // Early Modern & Restoration
  'elizabethan-sonnet': () =>
    import('./SceneElizabethanSonnet.vue').then((m) => m.default),
  'shakespeare-sonnets': () =>
    import('./SceneShakespeareSonnets.vue').then((m) => m.default),
  'faerie-queene': () =>
    import('./SceneFaerieQueene.vue').then((m) => m.default),
  'doctor-faustus': () =>
    import('./SceneDoctorFaustus.vue').then((m) => m.default),
  'john-donne': () => import('./SceneDonne.vue').then((m) => m.default),
  'easter-wings': () => import('./SceneEasterWings.vue').then((m) => m.default),
  'the-altar': () => import('./SceneTheAltar.vue').then((m) => m.default),
  'eves-apology': () => import('./SceneEvesApology.vue').then((m) => m.default),
  'blazing-world': () =>
    import('./SceneBlazingWorld.vue').then((m) => m.default),
  'paradise-lost-book-1': () =>
    import('./SceneParadiseLostBook1.vue').then((m) => m.default),
  'paradise-lost-book-9': () =>
    import('./SceneParadiseLostBook9.vue').then((m) => m.default),
  oroonoko: () => import('./SceneOroonoko.vue').then((m) => m.default),
  // ENGL 2870 — Revolutionary & American Renaissance
  'franklin-autobiography': () =>
    import('./SceneFranklin.vue').then((m) => m.default),
  'young-goodman-brown': () =>
    import('./SceneYoungGoodmanBrown.vue').then((m) => m.default),
  wakefield: () => import('./SceneWakefield.vue').then((m) => m.default),
  'ministers-black-veil': () =>
    import('./SceneBlackVeil.vue').then((m) => m.default),
  'song-of-myself': () =>
    import('./SceneSongOfMyself.vue').then((m) => m.default),
  'crossing-brooklyn-ferry': () =>
    import('./SceneBrooklynFerry.vue').then((m) => m.default),
  'out-of-the-cradle': () =>
    import('./SceneOutOfTheCradle.vue').then((m) => m.default),
  // ENGL 2870 — Victorian & Realism
  ulysses: () => import('./SceneUlysses.vue').then((m) => m.default),
  'my-last-duchess': () =>
    import('./SceneMyLastDuchess.vue').then((m) => m.default),
  'importance-of-being-earnest': () =>
    import('./SceneEarnest.vue').then((m) => m.default),
  'owl-creek-bridge': () =>
    import('./SceneOwlCreek.vue').then((m) => m.default),
  'mrs-spring-fragrance': () =>
    import('./SceneSpringFragrance.vue').then((m) => m.default),
  'criticism-and-fiction': () =>
    import('./SceneCriticismAndFiction.vue').then((m) => m.default),
  'open-boat': () => import('./SceneOpenBoat.vue').then((m) => m.default),
  'to-build-a-fire': () =>
    import('./SceneBuildAFire.vue').then((m) => m.default),
  'deal-in-wheat': () =>
    import('./SceneDealInWheat.vue').then((m) => m.default),
  // ENGL 2870 — Hemingway
  'indian-camp': () => import('./SceneIndianCamp.vue').then((m) => m.default),
  'big-two-hearted-river': () =>
    import('./SceneBigTwoHeartedRiver.vue').then((m) => m.default),
  'short-happy-life-of-francis-macomber': () =>
    import('./SceneMacomber.vue').then((m) => m.default),
  'hills-like-white-elephants': () =>
    import('./SceneHillsWhiteElephants.vue').then((m) => m.default),
  'clean-well-lighted-place': () =>
    import('./SceneCleanWellLighted.vue').then((m) => m.default),
  // ENGL 2870 — Hughes, Brooks, Snyder, Morrison
  'we-real-cool': () => import('./SceneWeRealCool.vue').then((m) => m.default),
  'kitchenette-building': () =>
    import('./SceneKitchenette.vue').then((m) => m.default),
  'last-quatrain-emmett-till': () =>
    import('./SceneEmmettTill.vue').then((m) => m.default),
  'bronzeville-mother': () =>
    import('./SceneBronzevilleMother.vue').then((m) => m.default),
  'of-robert-frost': () =>
    import('./SceneOfRobertFrost.vue').then((m) => m.default),
  harlem: () => import('./SceneHarlem.vue').then((m) => m.default),
  'i-too': () => import('./SceneIToo.vue').then((m) => m.default),
  'theme-for-english-b': () =>
    import('./SceneThemeForEnglishB.vue').then((m) => m.default),
  riprap: () => import('./SceneRiprap.vue').then((m) => m.default),
  'song-of-solomon': () =>
    import('./SceneSongOfSolomon.vue').then((m) => m.default),
  // ENGL 2870 — Frost
  'road-not-taken': () =>
    import('./SceneRoadNotTaken.vue').then((m) => m.default),
  'stopping-by-woods': () =>
    import('./SceneStoppingByWoods.vue').then((m) => m.default),
  'come-in': () => import('./SceneComeIn.vue').then((m) => m.default),
  'mending-wall': () => import('./SceneMendingWall.vue').then((m) => m.default),
  mowing: () => import('./SceneMowing.vue').then((m) => m.default),
  directive: () => import('./SceneDirective.vue').then((m) => m.default),
  birches: () => import('./SceneBirches.vue').then((m) => m.default),
  'nothing-gold-can-stay': () =>
    import('./SceneNothingGold.vue').then((m) => m.default),
  'after-apple-picking': () =>
    import('./SceneAfterApplePicking.vue').then((m) => m.default),
}

export const loadFallbackScene = (): Promise<Component> =>
  import('./FallbackScene.vue').then((m) => m.default)

/** Loader for a scene id; unknown/missing ids (or a failed load) resolve to the fallback. */
export function sceneLoader(id?: string): () => Promise<Component> {
  const load = id ? sceneRegistry[id] : undefined
  if (!load) return loadFallbackScene
  return () => load().catch(loadFallbackScene)
}

import type { Component } from 'vue'

/**
 * Intro scenes, keyed by scene id (== entry id, e.g. 'beowulf'). Each loader is lazy so only
 * the scene that plays gets downloaded. Entries without a key here use FallbackScene.
 * To add a scene: create SceneXxx.vue in this folder and add one line below.
 */
export const sceneRegistry: Record<string, () => Promise<Component>> = {
  // Old & Middle English
  'caedmons-hymn': () => import('./engl2850/SceneCaedmon.vue').then((m) => m.default),
  'dream-of-the-rood': () =>
    import('./engl2850/SceneDreamOfTheRood.vue').then((m) => m.default),
  beowulf: () => import('./engl2850/SceneBeowulf.vue').then((m) => m.default),
  bisclavret: () => import('./engl2850/SceneBisclavret.vue').then((m) => m.default),
  lanval: () => import('./engl2850/SceneLanval.vue').then((m) => m.default),
  'pangur-ban': () => import('./engl2850/ScenePangurBan.vue').then((m) => m.default),
  'sir-gawain': () => import('./engl2850/SceneSirGawain.vue').then((m) => m.default),
  'sumer-is-icumen-in': () => import('./engl2850/SceneSumer.vue').then((m) => m.default),
  'wife-of-bath': () => import('./engl2850/SceneWifeOfBath.vue').then((m) => m.default),
  'nuns-priests-tale': () =>
    import('./engl2850/SceneNunsPriest.vue').then((m) => m.default),
  'julian-of-norwich': () => import('./engl2850/SceneJulian.vue').then((m) => m.default),
  // Early Modern & Restoration
  'elizabethan-sonnet': () =>
    import('./engl2850/SceneElizabethanSonnet.vue').then((m) => m.default),
  'shakespeare-sonnets': () =>
    import('./engl2850/SceneShakespeareSonnets.vue').then((m) => m.default),
  'faerie-queene': () =>
    import('./engl2850/SceneFaerieQueene.vue').then((m) => m.default),
  'doctor-faustus': () =>
    import('./engl2850/SceneDoctorFaustus.vue').then((m) => m.default),
  'the-flea': () => import('./engl2850/SceneTheFlea.vue').then((m) => m.default),
  'the-good-morrow': () =>
    import('./engl2850/SceneTheGoodMorrow.vue').then((m) => m.default),
  'holy-sonnets': () =>
    import('./engl2850/SceneHolySonnets.vue').then((m) => m.default),
  'easter-wings': () => import('./engl2850/SceneEasterWings.vue').then((m) => m.default),
  'the-altar': () => import('./engl2850/SceneTheAltar.vue').then((m) => m.default),
  'eves-apology': () => import('./engl2850/SceneEvesApology.vue').then((m) => m.default),
  'blazing-world': () =>
    import('./engl2850/SceneBlazingWorld.vue').then((m) => m.default),
  'paradise-lost-book-1': () =>
    import('./engl2850/SceneParadiseLostBook1.vue').then((m) => m.default),
  'paradise-lost-book-9': () =>
    import('./engl2850/SceneParadiseLostBook9.vue').then((m) => m.default),
  oroonoko: () => import('./engl2850/SceneOroonoko.vue').then((m) => m.default),
  // ENGL 2870 — Revolutionary & American Renaissance
  'franklin-autobiography': () =>
    import('./engl2870/SceneFranklin.vue').then((m) => m.default),
  'young-goodman-brown': () =>
    import('./engl2870/SceneYoungGoodmanBrown.vue').then((m) => m.default),
  wakefield: () => import('./engl2870/SceneWakefield.vue').then((m) => m.default),
  'ministers-black-veil': () =>
    import('./engl2870/SceneBlackVeil.vue').then((m) => m.default),
  'song-of-myself': () =>
    import('./engl2870/SceneSongOfMyself.vue').then((m) => m.default),
  'crossing-brooklyn-ferry': () =>
    import('./engl2870/SceneBrooklynFerry.vue').then((m) => m.default),
  'out-of-the-cradle': () =>
    import('./engl2870/SceneOutOfTheCradle.vue').then((m) => m.default),
  // ENGL 2870 — Victorian & Realism
  ulysses: () => import('./engl2870/SceneUlysses.vue').then((m) => m.default),
  'my-last-duchess': () =>
    import('./engl2870/SceneMyLastDuchess.vue').then((m) => m.default),
  'importance-of-being-earnest': () =>
    import('./engl2870/SceneEarnest.vue').then((m) => m.default),
  'owl-creek-bridge': () =>
    import('./engl2870/SceneOwlCreek.vue').then((m) => m.default),
  'mrs-spring-fragrance': () =>
    import('./engl2870/SceneSpringFragrance.vue').then((m) => m.default),
  'criticism-and-fiction': () =>
    import('./engl2870/SceneCriticismAndFiction.vue').then((m) => m.default),
  'open-boat': () => import('./engl2870/SceneOpenBoat.vue').then((m) => m.default),
  'to-build-a-fire': () =>
    import('./engl2870/SceneBuildAFire.vue').then((m) => m.default),
  'deal-in-wheat': () =>
    import('./engl2870/SceneDealInWheat.vue').then((m) => m.default),
  // ENGL 2870 — Hemingway
  'indian-camp': () => import('./engl2870/SceneIndianCamp.vue').then((m) => m.default),
  'big-two-hearted-river': () =>
    import('./engl2870/SceneBigTwoHeartedRiver.vue').then((m) => m.default),
  'short-happy-life-of-francis-macomber': () =>
    import('./engl2870/SceneMacomber.vue').then((m) => m.default),
  'hills-like-white-elephants': () =>
    import('./engl2870/SceneHillsWhiteElephants.vue').then((m) => m.default),
  'clean-well-lighted-place': () =>
    import('./engl2870/SceneCleanWellLighted.vue').then((m) => m.default),
  // ENGL 2870 — Hughes, Brooks, Snyder, Morrison
  'we-real-cool': () => import('./engl2870/SceneWeRealCool.vue').then((m) => m.default),
  'kitchenette-building': () =>
    import('./engl2870/SceneKitchenette.vue').then((m) => m.default),
  'last-quatrain-emmett-till': () =>
    import('./engl2870/SceneEmmettTill.vue').then((m) => m.default),
  'bronzeville-mother': () =>
    import('./engl2870/SceneBronzevilleMother.vue').then((m) => m.default),
  'of-robert-frost': () =>
    import('./engl2870/SceneOfRobertFrost.vue').then((m) => m.default),
  harlem: () => import('./engl2870/SceneHarlem.vue').then((m) => m.default),
  'i-too': () => import('./engl2870/SceneIToo.vue').then((m) => m.default),
  'theme-for-english-b': () =>
    import('./engl2870/SceneThemeForEnglishB.vue').then((m) => m.default),
  riprap: () => import('./engl2870/SceneRiprap.vue').then((m) => m.default),
  'song-of-solomon': () =>
    import('./engl2870/SceneSongOfSolomon.vue').then((m) => m.default),
  // ENGL 2870 — Frost
  'road-not-taken': () =>
    import('./engl2870/SceneRoadNotTaken.vue').then((m) => m.default),
  'stopping-by-woods': () =>
    import('./engl2870/SceneStoppingByWoods.vue').then((m) => m.default),
  'come-in': () => import('./engl2870/SceneComeIn.vue').then((m) => m.default),
  'mending-wall': () => import('./engl2870/SceneMendingWall.vue').then((m) => m.default),
  mowing: () => import('./engl2870/SceneMowing.vue').then((m) => m.default),
  directive: () => import('./engl2870/SceneDirective.vue').then((m) => m.default),
  birches: () => import('./engl2870/SceneBirches.vue').then((m) => m.default),
  'nothing-gold-can-stay': () =>
    import('./engl2870/SceneNothingGold.vue').then((m) => m.default),
  'after-apple-picking': () =>
    import('./engl2870/SceneAfterApplePicking.vue').then((m) => m.default),
  // ENGL 2600
  'jekyll-and-hyde': () =>
    import('./engl2600/SceneJekyllHyde.vue').then((m) => m.default),
  'island-of-doctor-moreau': () =>
    import('./engl2600/SceneDoctorMoreau.vue').then((m) => m.default),
  'goblin-market': () =>
    import('./engl2600/SceneGoblinMarket.vue').then((m) => m.default),
  // Detached for now; shows default FallbackScene
  // 'dr-jekylls-closet': () =>
  //   import('./engl2600/SceneJekyllsCloset.vue').then((m) => m.default),
  'the-uncanny': () => import('./engl2600/SceneUncanny.vue').then((m) => m.default),
  'mirror-stage': () => import('./engl2600/SceneMirrorStage.vue').then((m) => m.default),
  'loving-blackness': () =>
    import('./engl2600/SceneLovingBlackness.vue').then((m) => m.default),
  'fact-of-blackness': () =>
    import('./engl2600/SceneFactOfBlackness.vue').then((m) => m.default),
  'infection-in-the-sentence': () =>
    import('./engl2600/SceneInfectionInTheSentence.vue').then((m) => m.default),
  'laugh-of-the-medusa': () =>
    import('./engl2600/SceneLaughOfTheMedusa.vue').then((m) => m.default),
  'between-men': () => import('./engl2600/SceneBetweenMen.vue').then((m) => m.default),
  'gender-trouble': () =>
    import('./engl2600/SceneGenderTrouble.vue').then((m) => m.default),
  'culture-and-imperialism': () =>
    import('./engl2600/SceneCultureAndImperialism.vue').then((m) => m.default),
  'can-the-subaltern-speak': () =>
    import('./engl2600/SceneSubaltern.vue').then((m) => m.default),
  'image-of-africa': () =>
    import('./engl2600/SceneImageOfAfrica.vue').then((m) => m.default),
  'saussure-course-in-general-linguistics': () =>
    import('./engl2600/SceneSaussure.vue').then((m) => m.default),
  'death-of-the-author': () =>
    import('./engl2600/SceneDeathOfTheAuthor.vue').then((m) => m.default),
  'structure-sign-and-play': () =>
    import('./engl2600/SceneStructureSignPlay.vue').then((m) => m.default),
  'precession-of-simulacra': () =>
    import('./engl2600/SceneSimulacra.vue').then((m) => m.default),
  'interpretation-of-dreams': () =>
    import('./engl2600/SceneInterpretationOfDreams.vue').then((m) => m.default),
  'agency-of-the-letter': () =>
    import('./engl2600/SceneAgencyOfTheLetter.vue').then((m) => m.default),
  'not-a-woman-writer': () =>
    import('./engl2600/SceneNotAWomanWriter.vue').then((m) => m.default),
  'manifesto-of-the-communist-party': () =>
    import('./engl2600/SceneManifesto.vue').then((m) => m.default),
  'capital-vol-1': () =>
    import('./engl2600/SceneCapital.vue').then((m) => m.default),
  'reproduction-of-capitalism': () =>
    import('./engl2600/SceneAlthusser.vue').then((m) => m.default),
  distinction: () => import('./engl2600/SceneDistinction.vue').then((m) => m.default),
  'discipline-and-punish': () =>
    import('./engl2600/SceneDisciplineAndPunish.vue').then((m) => m.default),
  'history-of-sexuality': () =>
    import('./engl2600/SceneHistoryOfSexuality.vue').then((m) => m.default),
  'epistemology-of-the-closet': () =>
    import('./engl2600/SceneEpistemologyOfTheCloset.vue').then((m) => m.default),
  'black-english': () =>
    import('./engl2600/SceneBlackEnglish.vue').then((m) => m.default),
  borderlands: () => import('./engl2600/SceneBorderlands.vue').then((m) => m.default),
  // Detached for now; shows default FallbackScene
  // 'slow-violence': () =>
  //   import('./engl2600/SceneSlowViolence.vue').then((m) => m.default),
  // 'marland-ecocriticism': () =>
  //   import('./engl2600/SceneMarlandEcocriticism.vue').then((m) => m.default),
  'climate-of-history': () =>
    import('./engl2600/SceneClimateOfHistory.vue').then((m) => m.default),
  // 'ecological-thought': () =>
  //   import('./engl2600/SceneEcologicalThought.vue').then((m) => m.default),
}

export const loadFallbackScene = (): Promise<Component> =>
  import('./FallbackScene.vue').then((m) => m.default)

/** Loader for a scene id; unknown/missing ids (or a failed load) resolve to the fallback. */
export function sceneLoader(id?: string): () => Promise<Component> {
  const load = id ? sceneRegistry[id] : undefined
  if (!load) return loadFallbackScene
  return () => load().catch(loadFallbackScene)
}

// Démo « J'écris » : a minuscule (fait le 21 déc., même méthode que le d validé par Julie).
// UN SEUL tracé continu, comme quand on écrit le a : la caverne, on monte jusqu'en haut, on redescend.
// Coupé en 3 morceaux : 1) la caverne (s'arrête là où elle allait continuer vers le haut), 2) la fusée
// (continue vers le haut), 3) la goutte de pluie (redescend toute la tige).
// Chemins = ligne du milieu du trait dans la 1re image de lettres/A/a minuscule.mp4 (pixels vidéo) ;
// calcul : code/outils/demo-ecrit/chemins_a_A.py.
(function () {
  var CAVERNE = [[690, 723], [656, 695], [611, 680], [564, 675], [519, 676], [475, 685], [436, 703], [401, 726], [372, 753], [348, 781], [329, 811], [314, 841], [303, 870], [295, 898], [289, 926], [284, 953], [282, 980], [282, 1010], [283, 1038], [286, 1067], [293, 1097], [303, 1127], [317, 1158], [335, 1190], [359, 1220], [388, 1249], [422, 1272], [462, 1288], [505, 1296], [550, 1296], [594, 1287], [634, 1267], [669, 1239], [689, 1201]];
  var MONTE = [[689, 1201], [705, 1162], [724, 1122], [740, 1080], [747, 1035], [745, 980], [742, 900], [739, 800], [736, 720], [734, 672]];
  var DESCEND = [[734, 672], [737, 750], [740, 828], [743, 907], [746, 985], [748, 1063], [751, 1142], [754, 1220], [757, 1298]];
  DEMO_LETTRE('a', {
    nom: 'a minuscule',
    video: true, epaisseur: 49,                       // trait de la vidéo : 49 px
    // pixels de la vidéo -> page (calée sur le a du SMART Notebook : même hauteur, même tige)
    origine: [20.209, -12.191], echelle: 0.083892,
    cadre: [28, -6, 76, 124],                          // même ligne de base que le d
    symboles: {
      chapeau: { src: 'demo-ecrit-img/a-chapeau.png', x: 68.5,  y: 38.8, w: 17.4, h: 14.8 },
      ourson:  { src: 'demo-ecrit-img/a-ourson.png',  x: 46.5,  y: 70.6, w: 27.7, h: 25.1 },
      fusee:   { src: 'demo-ecrit-img/a-fusee.png',   x: 75.4,  y: 87.1, w: 9.2,  h: 25.3 },
      // nuage : sa petite goutte pile au-dessus du haut de la tige
      nuage:   { src: 'demo-ecrit-img/a-nuage.png',   x: 72.33, y: 25.99, w: 18.8, h: 13.1,
                 goutte: [0.503, 0.89, 0.214] }
    },
    traits: [
      { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 2.6,
        chemin: CAVERNE, apres: MONTE[1], ronds: [true, false] },
      { nom: 'la fusée', couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 1.8,
        chemin: MONTE, avant: CAVERNE[CAVERNE.length - 2], ronds: [false, true], sansLever: true },
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.6,
        chemin: DESCEND, ronds: [true, true], sansLever: true }
    ]
  });
})();

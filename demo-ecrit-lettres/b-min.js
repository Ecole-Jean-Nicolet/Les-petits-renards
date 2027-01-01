// Démo « J'écris » : b minuscule (touc puis paf), forme et ordre pris dans la vidéo lettres/B/b minuscule.mp4.
// Tracé de la vidéo, sans lever le crayon : 1) la goutte de pluie trace toute la tige de haut en bas ;
// 2) le ballon repart du bas de la tige, va vers la droite, remonte et fait le rond jusqu'à la tige.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px).
// Symboles = b du SMART Notebook de Julie (page des minuscules) : nuage ; ballon de soccer des vidéos, sans rose (Julie, 1er janv. 2027).
(function () {
  var TIGE = [[283, 399], [283, 1297]];
  var BALLON = [[283, 1297], [330, 1297], [372, 1297], [414, 1295], [459, 1291], [504, 1283], [547, 1270], [589, 1252], [627, 1228], [662, 1199], [693, 1166], [719, 1129], [740, 1089], [755, 1046], [764, 1001], [766, 956], [762, 911], [749, 868], [728, 828], [700, 792], [666, 762], [629, 736], [590, 714], [548, 695], [504, 683], [460, 676], [414, 676], [369, 683], [326, 697], [283, 712]];
  DEMO_LETTRE('b', {
    nom: 'b minuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le b du SMART Notebook : même hauteur, même position)
    origine: [143.434, -7.771], echelle: 0.080296,
    cadre: [141, -2, 76, 124],
    symboles: {
      nuage:  { src: 'demo-ecrit-img/b-nuage.png',  x: 152.24, y: 3.07, w: 27.75, h: 15.5,
                 goutte: [0.503, 0.887, 0.226] },   // petite goutte pile au-dessus de la tige
      ballon: { src: 'demo-ecrit-img/b-ballon.png', x: 157.59, y: 82.86, w: 15.5, h: 15.5,
                 poignee: [0.5, 0.5] }              // le ballon roule sur le trait (son centre sur le trait)
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: TIGE, ronds: [true, true] },
      // le crayon ne se lève pas : le ballon part du bas de la tige (le coin reste rond, comme dans la vidéo)
      { nom: 'le ballon', couleur: '#ffbfca', symboles: ['ballon'], cavalier: 'ballon', duree: 2.6,
        chemin: BALLON, ronds: [false, true], sansLever: true }
    ]
  });
})();

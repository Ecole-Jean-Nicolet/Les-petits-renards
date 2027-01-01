// Démo « J'écris » : B majuscule (touc puis 2 chlac), forme et ordre pris dans la vidéo lettres/B/B majuscule.mp4.
// Tracé de la vidéo : 1) la goutte de pluie trace toute la tige de haut en bas ;
// 2) on lève le crayon, on repart du haut de la tige : le casque du haut fait sa bedaine jusqu'au milieu de la tige ;
// 3) crayon levé, le casque du bas fait sa bedaine jusqu'en bas de la tige.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px).
// Symboles = B du SMART Notebook de Julie (page des majuscules) : nuage et 2 casques (tournés comme dans le Notebook).
(function () {
  var TIGE = [[276, 399], [276, 1297]];
  var HAUT = [[276, 399], [310, 400], [340, 401], [376, 401], [412, 403], [447, 408], [482, 416], [516, 429], [548, 445], [579, 465], [607, 488], [631, 515], [647, 547], [653, 582], [649, 618], [636, 651], [617, 682], [594, 710], [568, 735], [540, 756], [500, 778], [460, 800], [420, 815], [380, 826], [340, 834], [310, 838], [276, 839]];
  var BAS = [[276, 839], [310, 840], [345, 838], [380, 836], [420, 833], [460, 830], [500, 827], [540, 828], [580, 832], [620, 844], [660, 864], [699, 894], [729, 926], [755, 963], [775, 1002], [789, 1044], [793, 1089], [788, 1133], [771, 1174], [745, 1210], [711, 1237], [671, 1258], [629, 1273], [586, 1282], [541, 1288], [497, 1292], [453, 1294], [408, 1295], [364, 1296], [320, 1297], [276, 1297]];
  DEMO_LETTRE('B', {
    nom: 'B majuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le B du SMART Notebook : même hauteur, même position)
    origine: [132.941, 3.385], echelle: 0.081087,
    cadre: [138, 4, 76, 124],
    symboles: {
      nuage:  { src: 'demo-ecrit-img/Bmaj-nuage.png', x: 139.85, y: 11.39, w: 30.75, h: 18.25,
                 goutte: [0.503, 0.887, 0.226] },   // petite goutte pile au-dessus de la tige
      casqueHaut: { src: 'demo-ecrit-img/Bmaj-casque-haut.png', x: 154.76, y: 35.79, w: 25.25, h: 30.12 },
      casqueBas:  { src: 'demo-ecrit-img/Bmaj-casque-bas.png',  x: 157.93, y: 67.43, w: 33.38, h: 37.62 }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: TIGE, ronds: [true, true] },
      // le crayon se lève : la bedaine du haut repart du haut de la tige (bout rond caché dans la tige)
      { nom: 'le casque du haut', couleur: '#6b37c0', symboles: ['casqueHaut'], cavalier: 'crayon', duree: 2.4,
        chemin: HAUT, ronds: [true, false] },
      // crayon levé : la bedaine du bas part du milieu de la tige (coupe droite)
      { nom: 'le casque du bas', couleur: '#6b37c0', symboles: ['casqueBas'], cavalier: 'crayon', duree: 2.6,
        chemin: BAS, ronds: [false, true] }   // crayon levé (Julie, 1er janv.)
    ]
  });
})();

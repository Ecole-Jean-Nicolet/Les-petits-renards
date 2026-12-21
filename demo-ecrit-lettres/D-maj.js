// Démo « J'écris » : D majuscule (touc puis chlac), forme et ordre pris dans la vidéo lettres/D/D majuscule.mp4.
// Tracé de la vidéo : 1) la goutte de pluie trace toute la tige de haut en bas ;
// 2) on lève le crayon, on repart du haut de la tige et le casque du cosmonaute fait la courbe jusqu'en bas de la tige.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px).
// Symboles = D du SMART Notebook de Julie (page des majuscules) : nuage et casque (tourné de 8°, coupé à la tige comme dans le Notebook).
(function () {
  var TIGE = [[279, 400], [279, 1297]];
  var COURBE = [[279, 400], [325, 400], [372, 400], [418, 401], [464, 408], [508, 423], [550, 443], [589, 469], [624, 499], [657, 531], [688, 567], [715, 605], [736, 646], [754, 689], [768, 733], [778, 778], [784, 824], [784, 871], [778, 917], [768, 962], [754, 1007], [736, 1049], [715, 1091], [688, 1129], [658, 1164], [625, 1197], [589, 1227], [551, 1252], [509, 1273], [465, 1287], [419, 1295], [373, 1296], [326, 1296], [279, 1296]];
  DEMO_LETTRE('D', {
    nom: 'D majuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le D du SMART Notebook : même hauteur, même tige)
    origine: [334.810, -5.586], echelle: 0.086364,
    cadre: [334, 0, 76, 124],
    symboles: {
      casque: { src: 'demo-ecrit-img/Dmaj-casque.png', x: 357.01, y: 37.99, w: 37.25, h: 57.12 },
      nuage:  { src: 'demo-ecrit-img/Dmaj-nuage.png',  x: 344.59, y: 8.6, w: 28.63, h: 17.13,
                 goutte: [0.5, 0.89, 0.219] }   // petite goutte pile au-dessus de la tige
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: TIGE, ronds: [true, true] },
      // le crayon se lève : la courbe repart du haut de la tige (bouts ronds, cachés dans la tige)
      { nom: 'le casque du cosmonaute', couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 3.0,
        chemin: COURBE, ronds: [true, true] }
    ]
  });
})();

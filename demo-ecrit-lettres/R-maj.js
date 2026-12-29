// Démo « J'écris » : R majuscule, forme et ordre pris dans la vidéo lettres/R/R majuscule.mp4.
// La goutte trace la tige ; on lève le crayon ; le casque fait le rond jusqu'au milieu, puis la glissade, sans lever.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[319, 408], [319, 467], [319, 526], [319, 585], [319, 644], [319, 703], [319, 762], [319, 821], [318, 880], [318, 939], [318, 998], [318, 1057], [318, 1116], [318, 1175], [318, 1234], [318, 1293]];
  var T2 = [[319, 408], [317, 446], [317, 484], [317, 521], [317, 559], [317, 597], [317, 635], [317, 673], [317, 711], [317, 749], [317, 787], [317, 824], [322, 861], [347, 890], [375, 915], [402, 941], [429, 968], [456, 994], [483, 1021], [510, 1048], [536, 1074], [564, 1101], [590, 1127], [618, 1154], [645, 1181], [671, 1207], [699, 1234], [725, 1260], [737, 1272], [711, 1246], [683, 1219], [657, 1193], [630, 1166], [603, 1140], [576, 1113], [549, 1086], [522, 1060], [495, 1033], [468, 1006], [441, 979], [414, 953], [387, 927], [360, 901], [333, 874]];
  var T3 = [[333, 874], [374, 915], [416, 956], [458, 997], [499, 1038], [540, 1078], [582, 1119], [624, 1160], [665, 1201], [706, 1242], [748, 1283]];
  DEMO_LETTRE('R', {
    nom: 'R majuscule',
    video: true, epaisseur: 49,
    origine: [344.625, 267.344], echelle: 0.086121,
    cadre: [346.13, 268.93, 76.00, 124.00],
    symboles: {
      nuage: { src: 'demo-ecrit-img/R-maj-nuage.png', x: 357.1, y: 281.05, w: 30.24, h: 18.1, goutte: [0.496, 0.878, 0.231] },
      casque: { src: 'demo-ecrit-img/R-maj-casque.png', x: 373.05, y: 302.27, w: 29.37, h: 34.9, dessous: true },
      fillette: { src: 'demo-ecrit-img/R-maj-fillette.png', x: 375.98, y: 317.78, w: 26.36, h: 45.36, poignee: [0.661, 0.984] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "le casque du cosmonaute", couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 3.1,
        chemin: T2, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.4,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

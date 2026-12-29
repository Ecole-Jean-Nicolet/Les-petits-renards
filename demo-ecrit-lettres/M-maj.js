// Démo « J'écris » : M majuscule, forme et ordre pris dans la vidéo lettres/M/M majuscule.mp4.
// La goutte trace la tige de gauche ; on lève le crayon ; sans lever : glissade, échelle, goutte (tige de droite).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[242, 402], [242, 461], [242, 521], [242, 580], [242, 639], [242, 698], [242, 758], [242, 817], [242, 876], [242, 935], [242, 995], [242, 1054], [242, 1113], [242, 1172], [242, 1232], [242, 1291]];
  var T2 = [[242, 402], [276, 452], [310, 503], [343, 553], [377, 603], [411, 654], [445, 704], [478, 754], [512, 805], [546, 855]];
  var T3 = [[546, 855], [574, 805], [603, 755], [631, 705], [660, 655], [688, 606], [717, 556], [745, 506], [774, 456], [802, 406]];
  var T4 = [[802, 406], [802, 465], [802, 525], [802, 584], [801, 643], [801, 702], [801, 762], [801, 821], [801, 880], [801, 939], [801, 999], [801, 1058], [800, 1117], [800, 1176], [800, 1236], [800, 1295]];
  DEMO_LETTRE('M', {
    nom: 'M majuscule',
    video: true, epaisseur: 49,
    origine: [589.881, 142.156], echelle: 0.073873,
    cadre: [590.49, 133.56, 76.00, 124.00],
    symboles: {
      nuage: { src: 'demo-ecrit-img/M-maj-nuage.png', x: 593.15, y: 152.38, w: 29.34, h: 16.27, goutte: [0.498, 0.882, 0.236] },
      fillette: { src: 'demo-ecrit-img/M-maj-fillette.png', x: 609.82, y: 152.79, w: 24.57, h: 40.00, poignee: [0.459, 0.973] },
      echelle: { src: 'demo-ecrit-img/M-maj-echelle.png', x: 623.98, y: 162.42, w: 24.61, h: 38.3, dessous: true },
      nuage2: { src: 'demo-ecrit-img/M-maj-nuage2.png', x: 634.49, y: 151.49, w: 29.34, h: 16.27, goutte: [0.499, 0.882, 0.236] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.4,
        chemin: T2, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 1.3,
        chemin: T3, ronds: [true, true], sansLever: true },
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage2'], cavalier: 'goutte', duree: 1.8,
        chemin: T4, ronds: [true, true], sansLever: true }
    ]
  });
})();

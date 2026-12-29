// Démo « J'écris » : K majuscule, forme et ordre pris dans la vidéo lettres/K/K majuscule.mp4.
// La goutte trace la tige ; on lève le crayon ; la fillette glisse jusqu'à la tige, puis sur la 2e glissade jusqu'en bas, sans lever.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[306, 402], [306, 461], [306, 521], [306, 580], [306, 640], [306, 699], [306, 758], [306, 818], [305, 877], [305, 937], [305, 996], [305, 1055], [305, 1115], [305, 1174], [305, 1234], [305, 1293]];
  var T2 = [[659, 400], [620, 445], [582, 489], [543, 534], [505, 579], [466, 623], [428, 668], [389, 713], [351, 757], [312, 802]];
  var T3 = [[312, 802], [310, 872], [353, 914], [396, 956], [438, 997], [481, 1039], [524, 1081], [567, 1123], [610, 1165], [652, 1206], [695, 1248], [738, 1290]];
  DEMO_LETTRE('K', {
    nom: 'K majuscule',
    video: true, epaisseur: 49,
    origine: [344.059, 139.209], echelle: 0.073757,
    cadre: [338.39, 130.21, 76.00, 124.00],
    symboles: {
      nuage: { src: 'demo-ecrit-img/K-maj-nuage.png', x: 352.48, y: 148.15, w: 28.64, h: 16.98, goutte: [0.494, 0.881, 0.239] },
      fillette: { src: 'demo-ecrit-img/K-maj-fillette.png', x: 367.19, y: 148.04, w: 23.43, h: 39.43, poignee: [0.424, 0.981] },
      fillette2: { src: 'demo-ecrit-img/K-maj-fillette2.png', x: 369.32, y: 182.28, w: 22.50, h: 38.79, poignee: [0.665, 0.985] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.3,
        chemin: T2, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.6,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

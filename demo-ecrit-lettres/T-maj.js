// Démo « J'écris » : T majuscule, forme et ordre pris dans la vidéo lettres/T/T majuscule.mp4.
// La goutte trace la tige ; on lève le crayon ; la voiture fait la barre du haut.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[526, 400], [526, 460], [526, 519], [526, 579], [526, 639], [526, 698], [526, 758], [526, 818], [526, 877], [526, 937], [526, 997], [526, 1056], [526, 1116], [526, 1176], [526, 1235], [526, 1295]];
  var T2 = [[237, 400], [298, 400], [360, 400], [422, 400], [483, 400], [544, 400], [606, 400], [668, 400], [729, 400], [790, 400], [852, 400]];
  DEMO_LETTRE('T', {
    nom: 'T majuscule',
    video: true, epaisseur: 49,
    origine: [612.116, 272.311], echelle: 0.073680,
    cadre: [583.0, 245.81, 96.03, 156.68],
    symboles: {
      nuage: { src: 'demo-ecrit-img/T-maj-nuage.png', x: 634.8, y: 278.59, w: 32.33, h: 19.43, goutte: [0.497, 0.881, 0.239] },
      voiture: { src: 'demo-ecrit-img/T-maj-voiture.png', x: 585.0, y: 291.12, w: 44.72, h: 14.61, poignee: [1.0, 0.73] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.5,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();

// Démo « J'écris » : F majuscule (forme et ordre = vidéo lettres/F/F majuscule.mp4 ; géométrie de F_majuscule.py).
// 3 traits, on lève le crayon entre chacun (comme le E) : la goutte (la tige, de haut en bas), puis les
// 2 voitures (barre du haut, barre du milieu), chacune part de la tige vers la droite. Chemins en pixels vidéo.
// Symboles = SMART Notebook de Julie (page des majuscules). Mise de côté : pas liée sur le site (futur cahier des majuscules).
(function () {
  DEMO_LETTRE('F', {
    nom: 'F majuscule',
    video: true, epaisseur: 49,
    origine: [557.657, 15.449], echelle: 0.074727,
    cadre: [537, 5.84, 80, 130.53],
    symboles: {
      nuage:    { src: 'demo-ecrit-img/F-maj-nuage.png', x: 569.76, y: 24.93, w: 26.61, h: 16.54, goutte: [0.497, 0.891, 0.21] },
      voiture1: { src: 'demo-ecrit-img/F-maj-voiture.png', x: 539.87, y: 26.49, w: 40.66, h: 22.12, poignee: [0.95, 1.05] },
      voiture2: { src: 'demo-ecrit-img/F-maj-voiture.png', x: 541.5, y: 56.21, w: 40.66, h: 22.12, poignee: [0.95, 1.05] }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: [[325, 405], [325, 600], [325, 850], [325, 1100], [325, 1292]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture1'], cavalier: 'voiture1', duree: 1.5,
        chemin: [[325, 405], [450, 405], [600, 405], [737, 405]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture2'], cavalier: 'voiture2', duree: 1.3,
        chemin: [[325, 807], [450, 807], [669, 807]], ronds: [true, true] }
    ]
  });
})();

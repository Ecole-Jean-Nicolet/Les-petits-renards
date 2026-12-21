// Démo « J'écris » : E majuscule (forme et ordre = vidéo lettres/E/E majuscule.mp4).
// 4 traits, on lève le crayon entre chacun : la goutte (la tige, de haut en bas), puis les 3 voitures
// (barre du haut, du milieu, du bas), chacune part de la tige vers la droite. Chemins en pixels vidéo.
// Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  DEMO_LETTRE('E', {
    nom: 'E majuscule',
    video: true, epaisseur: 49,
    origine: [477.295, 10.302], echelle: 0.074612,
    cadre: [454.88, 0.5, 80, 130.53],
    symboles: {
      nuage:    { src: 'demo-ecrit-img/E-maj-nuage.png', x: 486.05, y: 20.66, w: 26.62, h: 16.42, goutte: [0.495, 0.891, 0.211] },
      voiture1: { src: 'demo-ecrit-img/E-maj-voiture.png', x: 457.08, y: 23.29, w: 40.65, h: 22.08, poignee: [0.95, 1.05] },
      voiture2: { src: 'demo-ecrit-img/E-maj-voiture.png', x: 457.14, y: 55.63, w: 40.65, h: 22.08, poignee: [0.95, 1.05] },
      voiture3: { src: 'demo-ecrit-img/E-maj-voiture.png', x: 459.25, y: 86.56, w: 40.65, h: 22.08, poignee: [0.95, 1.05] }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: [[294, 403], [294, 600], [294, 850], [294, 1100], [294, 1295]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture1'], cavalier: 'voiture1', duree: 1.5,
        chemin: [[294, 403], [450, 403], [600, 403], [731, 403]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture2'], cavalier: 'voiture2', duree: 1.3,
        chemin: [[294, 838], [450, 838], [658, 838]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture3'], cavalier: 'voiture3', duree: 1.5,
        chemin: [[294, 1296], [450, 1296], [600, 1296], [731, 1296]], ronds: [true, true] }
    ]
  });
})();

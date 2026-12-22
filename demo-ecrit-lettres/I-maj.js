// Démo « J'écris » : I majuscule (forme et ordre = vidéo lettres/I/I majuscule.mp4).
// 3 traits, on lève le crayon entre chacun : la goutte (la tige, de haut en bas), puis les 2 voitures
// (barre du haut, barre du bas), chacune de gauche à droite. Chemins en pixels vidéo.
// Symboles = SMART Notebook de Julie (page des majuscules) ; mêmes images que le E.
(function () {
  DEMO_LETTRE('I', {
    nom: 'I majuscule',
    video: true, epaisseur: 49,
    origine: [144.732, 140.350], echelle: 0.073707,
    cadre: [122, 130, 80, 130.53],                     // plus large : les voitures sont à gauche de la lettre
    symboles: {
      nuage:    { src: 'demo-ecrit-img/E-maj-nuage.png', x: 167.6, y: 149.9, w: 32.08, h: 19.2, goutte: [0.495, 0.891, 0.211] },
      voiture1: { src: 'demo-ecrit-img/E-maj-voiture.png', x: 128.55, y: 149.84, w: 41.74, h: 22.81, poignee: [0.95, 1.05] },
      voiture2: { src: 'demo-ecrit-img/E-maj-voiture.png', x: 131.55, y: 215.84, w: 41.74, h: 22.81, poignee: [0.95, 1.05] }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: [[526, 400], [526, 650], [526, 900], [526, 1150], [526, 1298]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture1'], cavalier: 'voiture1', duree: 1.3,
        chemin: [[394, 400], [526, 400], [658, 400]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture2'], cavalier: 'voiture2', duree: 1.3,
        chemin: [[394, 1298], [526, 1298], [658, 1298]], ronds: [true, true] }
    ]
  });
})();

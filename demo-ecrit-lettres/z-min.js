// Démo « J'écris » : z minuscule, forme et ordre pris dans la vidéo lettres/Z/z minuscule.mp4.
// Sans lever : la voiture (barre du haut), la glissade (en diagonale), la voiture (barre du bas).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[282, 672], [345, 673], [407, 673], [470, 674], [532, 674], [595, 675], [657, 675], [720, 676]];
  var T2 = [[720, 676], [686, 727], [652, 779], [619, 830], [585, 882], [551, 933], [518, 984], [484, 1036], [450, 1087], [416, 1139], [382, 1190], [349, 1242], [315, 1293]];
  var T3 = [[315, 1293], [372, 1294], [429, 1294], [486, 1295], [543, 1296], [600, 1296], [657, 1297], [714, 1297], [771, 1298]];
  DEMO_LETTRE('z', {
    nom: 'z minuscule',
    video: true, epaisseur: 49,
    origine: [440.515, 367.986], echelle: 0.072802,
    cadre: [426.65, 371.59, 76.00, 124.00],
    symboles: {
      voiture: { src: 'demo-ecrit-img/z-min-voiture.png', x: 430.88, y: 408.66, w: 30.17, h: 9.68, poignee: [1.0, 0.85] },
      fillette: { src: 'demo-ecrit-img/z-min-fillette.png', x: 469.25, y: 402.86, w: 20.79, h: 33.79, poignee: [0.555, 0.972] },
      voiture2: { src: 'demo-ecrit-img/z-min-voiture2.png', x: 431.61, y: 454.64, w: 30.18, h: 9.68, poignee: [1.05, 0.77] }
    },
    traits: [
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.2,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.7,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture2'], cavalier: 'voiture2', duree: 1.2,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

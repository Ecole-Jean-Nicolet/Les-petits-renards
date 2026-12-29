// Démo « J'écris » : W majuscule, forme et ordre pris dans la vidéo lettres/W/W majuscule.mp4.
// Sans lever : glissade, échelle, glissade, échelle.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[209, 404], [222, 463], [235, 523], [248, 582], [261, 641], [274, 701], [287, 760], [300, 819], [313, 879], [326, 938], [339, 997], [352, 1057], [365, 1116], [378, 1175], [391, 1235], [404, 1294]];
  var T2 = [[404, 1294], [412, 1235], [420, 1175], [428, 1116], [437, 1057], [445, 997], [453, 938], [461, 879], [469, 819], [477, 760], [485, 701], [493, 641], [502, 582], [510, 523], [518, 463], [526, 404]];
  var T3 = [[526, 404], [539, 463], [552, 523], [565, 582], [578, 641], [591, 701], [604, 760], [617, 819], [629, 879], [642, 938], [655, 997], [668, 1057], [681, 1116], [694, 1175], [707, 1235], [720, 1294]];
  var T4 = [[720, 1294], [728, 1234], [736, 1175], [745, 1115], [753, 1056], [761, 996], [769, 936], [777, 877], [786, 817], [794, 758], [802, 698], [810, 638], [818, 579], [827, 519], [835, 460], [843, 400]];
  DEMO_LETTRE('W', {
    nom: 'W majuscule',
    video: true, epaisseur: 49,
    origine: [135.839, 399.234], echelle: 0.081085,
    cadre: [145.44, 402.69, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/W-maj-fillette.png', x: 154.78, y: 420.82, w: 29.00, h: 42.29, poignee: [0.147, 0.940] },
      echelle: { src: 'demo-ecrit-img/W-maj-echelle.png', x: 169.53, y: 432.26, w: 20.79, h: 75.19 },
      fillette2: { src: 'demo-ecrit-img/W-maj-fillette2.png', x: 180.47, y: 420.83, w: 29.00, h: 42.29, poignee: [0.146, 0.939] },
      echelle2: { src: 'demo-ecrit-img/W-maj-echelle2.png', x: 195.29, y: 433.24, w: 20.79, h: 75.32 }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 2.0,
        chemin: T1, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 1.9,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 2.0,
        chemin: T3, ronds: [true, true], sansLever: true },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle2'], cavalier: 'crayon', duree: 1.9,
        chemin: T4, ronds: [true, true], sansLever: true }
    ]
  });
})();

// Démo « J'écris » : v minuscule, forme et ordre pris dans la vidéo lettres/V/v minuscule.mp4.
// La fillette glisse jusqu'en bas ; sans lever, on remonte l'échelle.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[307, 673], [327, 729], [347, 786], [368, 842], [388, 898], [408, 954], [428, 1011], [448, 1067], [468, 1123], [489, 1179], [509, 1236], [529, 1292]];
  var T2 = [[529, 1292], [549, 1236], [569, 1180], [590, 1123], [610, 1067], [630, 1011], [650, 955], [670, 899], [690, 843], [711, 786], [731, 730], [751, 674]];
  DEMO_LETTRE('v', {
    nom: 'v minuscule',
    video: true, epaisseur: 49,
    origine: [40.908, 363.836], echelle: 0.067318,
    cadre: [41.18, 364.26, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/v-min-fillette.png', x: 63.44, y: 398.54, w: 20.14, h: 30.71, poignee: [0.241, 0.956] },
      echelle: { src: 'demo-ecrit-img/v-min-echelle.png', x: 78.5, y: 408.6, w: 19.94, h: 45.39, dessous: true }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.6,
        chemin: T1, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 1.6,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();

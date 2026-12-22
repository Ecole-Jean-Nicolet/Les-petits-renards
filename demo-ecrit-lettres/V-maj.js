// Démo « J'écris » : V majuscule, forme et ordre pris dans la vidéo lettres/V/V majuscule.mp4.
// La fillette glisse jusqu'en bas ; sans lever, on remonte l'échelle.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[270, 403], [287, 462], [304, 522], [321, 581], [338, 640], [355, 699], [372, 759], [389, 818], [407, 877], [424, 936], [441, 996], [458, 1055], [475, 1114], [492, 1173], [509, 1233], [526, 1292]];
  var T2 = [[526, 1292], [543, 1233], [560, 1173], [577, 1114], [595, 1055], [612, 995], [629, 936], [646, 877], [663, 817], [680, 758], [697, 699], [714, 639], [732, 580], [749, 521], [766, 461], [783, 402]];
  DEMO_LETTRE('V', {
    nom: 'V majuscule',
    video: true, epaisseur: 49,
    origine: [20.731, 398.535], echelle: 0.081418,
    cadre: [29.18, 394.34, 76.0, 124.0],
    symboles: {
      fillette: { src: 'demo-ecrit-img/V-maj-fillette.png', x: 45.59, y: 406.46, w: 28.33, h: 43.77, poignee: [-0.1, 0.57] },
      echelle: { src: 'demo-ecrit-img/V-maj-echelle.png', x: 72.93, y: 431.04, w: 20.67, h: 75.19 }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 2.0,
        chemin: T1, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 2.0,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();

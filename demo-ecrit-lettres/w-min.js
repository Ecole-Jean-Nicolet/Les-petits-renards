// Démo « J'écris » : w minuscule, forme et ordre pris dans la vidéo lettres/W/w minuscule.mp4.
// Sans lever : glissade, échelle, glissade, échelle.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[160, 691], [182, 746], [204, 801], [225, 856], [247, 911], [269, 966], [291, 1020], [313, 1075], [335, 1130], [356, 1185], [378, 1240], [400, 1295]];
  var T2 = [[400, 1295], [414, 1236], [429, 1177], [443, 1118], [458, 1059], [472, 1000], [486, 940], [501, 881], [515, 822], [530, 763], [544, 704]];
  var T3 = [[544, 704], [561, 763], [577, 822], [594, 881], [611, 940], [628, 999], [644, 1058], [661, 1117], [678, 1176], [694, 1235], [711, 1294]];
  var T4 = [[711, 1294], [727, 1238], [744, 1181], [760, 1125], [777, 1069], [793, 1012], [810, 956], [826, 899], [843, 843], [859, 787], [876, 730], [892, 674]];
  DEMO_LETTRE('w', {
    nom: 'w minuscule',
    video: true, epaisseur: 49,
    origine: [115.367, 370.864], echelle: 0.075871,
    cadre: [121.32, 379.24, 76.00, 124.00],
    symboles: {
      fillette: { src: 'demo-ecrit-img/w-min-fillette.png', x: 129.76, y: 410.75, w: 22.50, h: 34.71, poignee: [0.267, 0.961] },
      echelle: { src: 'demo-ecrit-img/w-min-echelle.png', x: 148.40, y: 423.66, w: 16.36, h: 48.07, dessous: true },
      fillette2: { src: 'demo-ecrit-img/w-min-fillette2.png', x: 158.33, y: 413.11, w: 23.07, h: 34.21, poignee: [0.188, 0.948] },
      echelle2: { src: 'demo-ecrit-img/w-min-echelle2.png', x: 172.18, y: 420.8, w: 20.81, h: 50.53, dessous: true }
    },
    traits: [
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.5,
        chemin: T1, ronds: [true, true] },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle'], cavalier: 'crayon', duree: 1.5,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.5,
        chemin: T3, ronds: [true, true], sansLever: true },
      { nom: "l'échelle", couleur: '#94327f', symboles: ['echelle2'], cavalier: 'crayon', duree: 1.5,
        chemin: T4, ronds: [true, true], sansLever: true }
    ]
  });
})();

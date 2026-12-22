// Démo « J'écris » : O majuscule, forme et ordre pris dans la vidéo lettres/O/O majuscule.mp4.
// Un seul trait : le vire-vent tourne et trace le rond, du point gris (en haut) vers la gauche, tout le tour.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[530, 408], [492, 411], [456, 419], [420, 431], [388, 451], [359, 474], [333, 502], [311, 533], [293, 565], [277, 600], [264, 635], [253, 671], [245, 708], [240, 745], [236, 783], [234, 820], [234, 858], [236, 896], [240, 933], [247, 970], [255, 1007], [267, 1043], [280, 1078], [295, 1112], [313, 1146], [333, 1178], [355, 1208], [379, 1237], [407, 1262], [440, 1281], [476, 1291], [514, 1294], [551, 1291], [588, 1282], [623, 1267], [654, 1247], [684, 1223], [711, 1197], [735, 1169], [756, 1137], [773, 1104], [787, 1069], [798, 1033], [806, 996], [812, 959], [815, 921], [817, 884], [816, 846], [813, 808], [809, 771], [803, 734], [795, 697], [786, 660], [775, 624], [762, 589], [747, 555], [729, 521], [709, 490], [686, 460], [657, 435], [623, 420], [587, 411], [549, 408]];
  DEMO_LETTRE('O', {
    nom: 'O majuscule',
    video: true, epaisseur: 49,
    origine: [19.868, 266.792], echelle: 0.089787,
    cadre: [29.05, 281.2, 76.0, 124.0],
    symboles: {
      virevent: { src: 'demo-ecrit-img/O-maj-virevent.png', x: 48.79, y: 319.07, w: 40.53, h: 43.29, pivot: [0.5, 0.5] },
      point: { src: 'demo-ecrit-img/O-maj-point.png', x: 81.83, y: 306.98, w: 13.25, h: 13.38 }
    },
    traits: [
      { nom: "le vire-vent", couleur: '#ee7139', symboles: ['virevent', 'point'], cavalier: 'virevent', duree: 3.6,
        chemin: T1, ronds: [true, true] }
    ]
  });
})();

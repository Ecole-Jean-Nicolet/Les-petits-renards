// Démo « J'écris » : n minuscule, forme et ordre pris dans la vidéo lettres/N/n minuscule.mp4.
// La goutte trace la tige ; sans lever, la sauterelle remonte la tige, fait le pont et redescend jusqu'à la feuille (comme le h).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[307, 677], [307, 739], [307, 801], [307, 863], [307, 925], [307, 987], [307, 1049], [307, 1111], [307, 1173], [307, 1235], [307, 1297]];
  var T2 = [[307, 1297], [307, 1259], [307, 1222], [307, 1184], [307, 1147], [307, 1109], [307, 1072], [307, 1034], [307, 996], [307, 959], [307, 921], [307, 884], [308, 846], [312, 809], [324, 775], [356, 756], [381, 728], [411, 705], [444, 688], [479, 676], [517, 672], [554, 673], [591, 681], [625, 696], [657, 717], [684, 742], [707, 772], [724, 805], [736, 841], [742, 878], [744, 915], [744, 953], [744, 991], [744, 1028], [744, 1066], [744, 1103], [744, 1141], [744, 1178], [744, 1216], [744, 1254], [745, 1291]];
  DEMO_LETTRE('n', {
    nom: 'n minuscule',
    video: true, epaisseur: 49,
    origine: [656.171, 114.560], echelle: 0.090386,
    cadre: [666.96, 134.9, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/n-min-nuage.png', x: 668.97, y: 153.34, w: 30.14, h: 18.03, goutte: [0.496, 0.881, 0.238] },
      sauterelle: { src: 'demo-ecrit-img/n-min-sauterelle.png', x: 670.72, y: 222.54, w: 30.64, h: 17.93, poignee: [0.43, 0.52] },
      feuille: { src: 'demo-ecrit-img/n-min-feuille.png', x: 712.19, y: 225.74, w: 28.75, h: 12.99, dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la sauterelle", couleur: '#3aa832', symboles: ['sauterelle', 'feuille'], cavalier: 'sauterelle', duree: 2.9,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();

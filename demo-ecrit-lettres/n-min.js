// Démo « J'écris » : n minuscule, forme et ordre pris dans la vidéo lettres/N/n minuscule.mp4.
// La goutte trace la tige ; sans lever, la sauterelle remonte la tige, fait le pont et redescend jusqu'à la feuille (comme le h).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie, « les traits du m sont vraiment pas lisses ») : tige bien droite et pont en demi-ellipse, sans bosse.
(function () {
  var T1 = [[307, 677], [307, 739], [307, 801], [307, 863], [307, 925], [307, 987], [307, 1049], [307, 1111], [307, 1173], [307, 1235], [307, 1297]];
  var T2 = [[307, 1297], [307, 1230], [307, 1162], [307, 1094], [307, 1027], [307, 960], [307.0, 892.0], [314.5, 835.1], [336.3, 782.0], [371.1, 736.4], [416.5, 701.5], [469.3, 679.5], [526.0, 672.0], [582.7, 679.5], [635.5, 701.5], [680.9, 736.4], [715.7, 782.0], [737.5, 835.1], [745.0, 892.0], [745, 958], [745, 1025], [745, 1092], [745, 1158], [745, 1224], [745, 1291]];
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

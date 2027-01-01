// Démo « J'écris » : m minuscule, forme et ordre pris dans la vidéo lettres/M/m minuscule.mp4.
// La goutte trace la tige ; sans lever, la sauterelle remonte la tige, fait le 1er pont jusqu'à la 1re feuille, puis le 2e pont jusqu'à la 2e feuille.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie, « les traits du m sont vraiment pas lisses ») : tige bien droite et pont en demi-ellipse, sans bosse.
(function () {
  var T1 = [[238, 675], [238, 737], [238, 798], [238, 860], [238, 921], [238, 983], [238, 1045], [238, 1106], [238, 1168], [238, 1229], [238, 1291]];
  var T2 = [[238, 1291], [238, 1213], [238, 1135], [238, 1056], [238, 978], [238, 900], [238.0, 822.0], [242.7, 783.2], [256.4, 747.0], [278.1, 715.9], [306.5, 692.1], [339.5, 677.1], [375.0, 672.0], [410.5, 677.1], [443.5, 692.1], [471.9, 715.9], [493.6, 747.0], [507.3, 783.2], [512.0, 822.0], [512, 900], [512, 978], [512, 1056], [512, 1135], [512, 1213], [512, 1291]];
  var T3 = [[512, 1291], [512, 1214], [512, 1136], [512, 1059], [512, 982], [512, 904], [512.0, 827.0], [517.3, 786.9], [532.8, 749.5], [557.5, 717.4], [589.8, 692.8], [627.3, 677.3], [667.5, 672.0], [707.7, 677.3], [745.2, 692.8], [777.5, 717.4], [802.2, 749.5], [817.7, 786.9], [823.0, 827.0], [823, 904], [823, 982], [823, 1059], [823, 1136], [823, 1214], [823, 1291]];
  DEMO_LETTRE('m', {
    nom: 'm minuscule',
    video: true, epaisseur: 49,
    origine: [549.032, 111.222], echelle: 0.094299,
    cadre: [555.14, 121.23, 91.96, 150.04],
    symboles: {
      nuage: { src: 'demo-ecrit-img/m-min-nuage.png', x: 557.14, y: 150.04, w: 28.85, h: 17.31, goutte: [0.497, 0.88, 0.239] },
      sauterelle: { src: 'demo-ecrit-img/m-min-sauterelle.png', x: 557.73, y: 226.39, w: 27.51, h: 16.07, poignee: [0.5, 0.41] },
      feuille: { src: 'demo-ecrit-img/m-min-feuille.png', x: 589.0, y: 228.3, w: 27.17, h: 12.5, dessous: true },
      feuille2: { src: 'demo-ecrit-img/m-min-feuille2.png', x: 618.35, y: 226.73, w: 26.75, h: 12.56, dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la sauterelle", couleur: '#3aa832', symboles: ['sauterelle', 'feuille'], cavalier: 'sauterelle', duree: 2.7,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la sauterelle", couleur: '#3aa832', symboles: ['sauterelle', 'feuille2'], cavalier: 'sauterelle', duree: 2.7,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

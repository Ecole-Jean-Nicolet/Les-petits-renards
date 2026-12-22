// Démo « J'écris » : m minuscule, forme et ordre pris dans la vidéo lettres/M/m minuscule.mp4.
// La goutte trace la tige ; sans lever, la sauterelle remonte la tige, fait le 1er pont jusqu'à la 1re feuille, puis le 2e pont jusqu'à la 2e feuille.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[238, 675], [238, 737], [238, 798], [238, 860], [238, 921], [238, 983], [238, 1045], [238, 1106], [238, 1168], [238, 1229], [238, 1291]];
  var T2 = [[238, 1291], [237, 1253], [237, 1214], [237, 1176], [237, 1137], [237, 1099], [237, 1060], [237, 1022], [237, 983], [237, 945], [237, 907], [237, 868], [239, 830], [242, 791], [247, 753], [279, 733], [303, 704], [334, 681], [372, 672], [409, 679], [441, 700], [466, 729], [484, 763], [505, 794], [512, 830], [511, 868], [511, 907], [511, 945], [511, 983], [511, 1022], [511, 1060], [511, 1099], [511, 1137], [511, 1176], [511, 1214], [511, 1253], [512, 1291]];
  var T3 = [[512, 1291], [511, 1253], [511, 1215], [511, 1177], [511, 1139], [511, 1102], [511, 1064], [511, 1026], [511, 988], [511, 950], [511, 912], [511, 874], [512, 836], [514, 799], [539, 771], [557, 738], [581, 709], [611, 686], [647, 674], [684, 673], [720, 685], [751, 707], [776, 736], [794, 768], [808, 804], [817, 841], [821, 878], [823, 916], [823, 954], [823, 992], [823, 1030], [823, 1068], [823, 1105], [823, 1143], [823, 1181], [823, 1219], [823, 1257], [823, 1295]];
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

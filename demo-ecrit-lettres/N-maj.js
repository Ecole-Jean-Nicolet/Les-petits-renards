// Démo « J'écris » : N majuscule, forme et ordre pris dans la vidéo lettres/N/N majuscule.mp4.
// La goutte trace la tige de gauche ; on lève le crayon ; la glissade, puis la fusée remonte, sans lever.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[234, 404], [234, 463], [234, 522], [234, 581], [234, 640], [234, 699], [234, 758], [234, 817], [234, 876], [234, 935], [234, 994], [234, 1053], [234, 1112], [234, 1171], [234, 1230], [234, 1289]];
  var T2 = [[234, 404], [266, 453], [299, 503], [331, 552], [363, 601], [396, 650], [428, 700], [460, 749], [493, 798], [525, 848], [557, 897], [590, 946], [622, 995], [654, 1045], [687, 1094], [719, 1143], [751, 1192], [784, 1242], [816, 1291]];
  var T3 = [[816, 1291], [816, 1233], [816, 1174], [816, 1116], [816, 1057], [816, 999], [816, 941], [816, 882], [816, 824], [816, 765], [816, 707], [816, 649], [816, 590], [816, 532], [816, 473], [816, 415]];
  DEMO_LETTRE('N', {
    nom: 'N majuscule',
    video: true, epaisseur: 49,
    origine: [700.792, 136.386], echelle: 0.071616,
    cadre: [695.60, 139.80, 76.00, 124.00],
    symboles: {
      nuage: { src: 'demo-ecrit-img/N-maj-nuage.png', x: 703.06, y: 144.7, w: 29.21, h: 16.27, goutte: [0.496, 0.878, 0.244] },
      fillette: { src: 'demo-ecrit-img/N-maj-fillette.png', x: 721.55, y: 150.00, w: 23.93, h: 38.86, poignee: [0.449, 0.973] },
      fusee: { src: 'demo-ecrit-img/N-maj-fusee.png', x: 756.01, y: 231.69, w: 8.13, h: 27.22 }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 2.2,
        chemin: T2, ronds: [true, true] },
      { nom: "la fusée", couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 1.9,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

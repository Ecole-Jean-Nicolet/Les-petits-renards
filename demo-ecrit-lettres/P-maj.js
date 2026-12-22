// Démo « J'écris » : P majuscule, forme et ordre pris dans la vidéo lettres/P/P majuscule.mp4.
// La goutte trace la tige ; on lève le crayon (comme le D) ; le casque fait le rond jusqu'au milieu de la tige.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[330, 400], [329, 460], [328, 519], [327, 579], [326, 638], [325, 698], [324, 758], [323, 817], [323, 877], [322, 936], [321, 996], [320, 1056], [319, 1115], [318, 1175], [317, 1234], [316, 1294]];
  var T2 = [[330, 400], [368, 400], [406, 401], [445, 402], [483, 407], [520, 415], [556, 427], [591, 443], [623, 464], [652, 489], [679, 516], [702, 546], [722, 579], [739, 613], [751, 649], [758, 687], [760, 725], [756, 763], [747, 800], [731, 835], [708, 866], [681, 893], [650, 915], [616, 933], [581, 947], [544, 956], [506, 962], [468, 965], [430, 967], [391, 967], [353, 966], [315, 964]];
  DEMO_LETTRE('P', {
    nom: 'P majuscule',
    video: true, epaisseur: 49,
    origine: [131.426, 274.365], echelle: 0.081819,
    cadre: [131.13, 270.86, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/P-maj-nuage.png', x: 142.6, y: 283.27, w: 31.84, h: 18.92, goutte: [0.497, 0.882, 0.236] },
      casque: { src: 'demo-ecrit-img/P-maj-casque.png', x: 155.91, y: 309.81, w: 34.09, h: 41.49, dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "le casque du cosmonaute", couleur: '#6b37c0', symboles: ['casque'], cavalier: 'crayon', duree: 2.4,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();

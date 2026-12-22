// Démo « J'écris » : i minuscule (forme et ordre = vidéo lettres/I/i minuscule.mp4).
// 2 traits, on lève le crayon : la goutte (la tige, de haut en bas), puis le point.
// Le point de la vidéo est plus gros que le trait (68 px au lieu de 49) : on le trace comme une toute petite
// boucle autour de son centre, ce qui donne un rond plein de la bonne taille. Chemins en pixels vidéo.
// Symboles = SMART Notebook de Julie (page des minuscules) : le nuage est à sa place du Notebook,
// entre le point et la tige (pas de place pour le monter au-dessus de la tige sans cacher le point).
(function () {
  var POINT = [[525.5, 516], [531.1, 517.8], [534.5, 522.6], [534.5, 528.4], [531.1, 533.2], [525.5, 535],
               [519.9, 533.2], [516.5, 528.4], [516.5, 522.6], [519.9, 517.8], [525.5, 516]];
  DEMO_LETTRE('i', {
    nom: 'i minuscule',
    video: true, epaisseur: 49,
    origine: [113.815, 132.564], echelle: 0.074301,
    cadre: [114.9, 127.8, 76, 124],                    // même ligne de base que le d
    symboles: {
      nuage: { src: 'demo-ecrit-img/E-maj-nuage.png', x: 139.27, y: 177.67, w: 27.51, h: 16.46, goutte: [0.495, 0.891, 0.211] }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.6,
        chemin: [[526, 672], [526, 900], [526, 1100], [526, 1298]], ronds: [true, true] },
      { nom: 'le point', couleur: '#000000', symboles: [], duree: 0.8,
        chemin: POINT, avant: POINT[POINT.length - 2], apres: POINT[1], ronds: [true, true] }
    ]
  });
})();

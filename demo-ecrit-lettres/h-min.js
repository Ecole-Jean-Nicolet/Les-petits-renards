// Démo « J'écris » : h minuscule (touc puis la sauterelle), forme et ordre pris dans la vidéo lettres/H/h minuscule.mp4.
// Tracé de la vidéo, sans lever le crayon : 1) la goutte de pluie trace toute la tige de haut en bas ;
// 2) la sauterelle remonte la tige depuis le bas, fait le pont (arche) et redescend jusqu'à la feuille.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px).
// Symboles = h du SMART Notebook de Julie (page des minuscules) : nuage, sauterelle, feuille (rotation cuite dans le PNG).
(function () {
  var TIGE = [[307.5, 400], [307.5, 1298]];
  var SAUTERELLE = [[307.5, 1298], [307.5, 1200], [307.5, 1100], [307.5, 1000], [307.5, 920], [308, 882], [314, 843], [327, 805], [346, 769], [373, 737], [404, 709], [442, 688], [483, 675], [526, 670], [569, 675], [610, 689], [647, 710], [679, 737], [705, 770], [725, 805], [737, 843], [743, 882], [744.5, 920], [744.5, 1000], [744.5, 1100], [744.5, 1200], [744.5, 1298]];
  DEMO_LETTRE('h', {
    nom: 'h minuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le h du SMART Notebook : même hauteur, même bord gauche)
    origine: [36.952, 132.53], echelle: 0.074299,
    cadre: [38, 133.6, 76, 124],
    symboles: {
      nuage:      { src: 'demo-ecrit-img/h-min-nuage.png', x: 45.93, y: 140.56, w: 27.75, h: 16.5,
                    goutte: [0.5, 0.89, 0.22] },             // petite goutte pile au-dessus de la tige
      sauterelle: { src: 'demo-ecrit-img/h-min-sauterelle.png', x: 46.4, y: 220.72, w: 27.88, h: 16.25,
                    poignee: [0.48, 0.51] },                  // la sauterelle avance sur le trait (son corps sur le trait)
      feuille:    { src: 'demo-ecrit-img/h-min-feuille.png', x: 79.96, y: 224.69, w: 23.38, h: 11.12 }
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: TIGE, ronds: [true, true] },
      // le crayon ne se lève pas : la sauterelle remonte la tige, fait le pont et redescend
      { nom: 'la sauterelle', couleur: '#3aa832', symboles: ['sauterelle', 'feuille'], cavalier: 'sauterelle', duree: 3.4,
        chemin: SAUTERELLE, ronds: [true, true], sansLever: true }
    ]
  });
})();

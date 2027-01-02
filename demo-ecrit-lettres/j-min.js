// Démo « J'écris » : j minuscule (youp puis le point), forme et ordre pris dans la vidéo lettres/J/j minuscule.mp4.
// Tracé de la vidéo : 1) le ver de terre descend la tige et fait le crochet vers la gauche, jusqu'en haut du crochet ;
// 2) on lève le crayon et on fait le point (petite spirale tracée sur place depuis le centre, pour qu'il soit bien plein :
// le point de la vidéo est plus gros que le trait).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px) ;
// calcul : code/outils/demo-ecrit/chemins_j_J.py.
// Symbole = ver de terre du j du SMART Notebook de Julie (page des minuscules), rotation cuite dans le PNG.
(function () {
  var VER = [[635, 676], [635, 850], [635, 1020], [635, 1190], [635, 1350], [634, 1390], [629, 1430], [623, 1452], [617, 1472], [609, 1491], [601, 1509], [589, 1526], [576, 1543], [559, 1558], [538, 1568], [515, 1572], [492, 1568], [471, 1558], [454, 1543], [441, 1526], [429, 1509], [421, 1491], [413, 1472], [407, 1452], [401, 1430], [396, 1390], [395, 1362]];
  var POINT = [[635.0, 562.5], [634.7, 562.0], [634.0, 561.9], [633.2, 562.5], [632.9, 563.7], [633.5, 565.1], [635.0, 566.1], [637.1, 566.1], [639.2, 564.9], [640.4, 562.5], [640.2, 559.5], [638.3, 556.8], [635.0, 555.3], [631.1, 555.7], [627.7, 558.3], [626.0, 562.5]];
  DEMO_LETTRE('j', {
    nom: 'j minuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le j du SMART Notebook : même hauteur, même centre)
    origine: [221.13, 131.36], echelle: 0.075064,
    cadre: [222, 138, 76, 124],
    symboles: {
      ver: { src: 'demo-ecrit-img/j-min-ver.png', x: 243.87, y: 179.70, w: 31.75, h: 76.42, dessous: true, tete: 60, debut: 0 }
    },
    traits: [
      { nom: 'le ver de terre', couleur: '#973515', symboles: ['ver'], cavalier: 'crayon', duree: 2.8,
        chemin: VER, ronds: [true, true] },
      // le crayon se lève : on fait le point
      { nom: 'le point', couleur: '#000000', symboles: [], cavalier: 'crayon', duree: 0.8,
        chemin: POINT, ronds: [true, true] }
    ]
  });
})();

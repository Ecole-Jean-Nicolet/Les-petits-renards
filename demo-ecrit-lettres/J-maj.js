// Démo « J'écris » : J majuscule (youp puis broum), forme et ordre pris dans la vidéo lettres/J/J majuscule.mp4.
// Tracé de la vidéo : 1) le ver de terre descend la tige depuis la barre du haut et fait le crochet vers la gauche ;
// 2) on lève le crayon : la voiture trace la barre du haut, de gauche à droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px) ;
// calcul : code/outils/demo-ecrit/chemins_j_J.py.
// Symboles = J du SMART Notebook de Julie (page des majuscules) : ver de terre (rotation cuite dans le PNG) et voiture.
(function () {
  var VER = [[696, 403], [696, 536], [696, 669], [696, 802], [696, 935], [696, 1068], [692, 1103], [683, 1138], [669, 1170], [651, 1201], [628, 1228], [601, 1252], [571, 1271], [538, 1285], [503, 1294], [467, 1297], [431, 1294], [396, 1286], [363, 1272], [333, 1252], [306, 1228], [283, 1201], [265, 1171], [251, 1138], [242, 1103], [238, 1068], [238, 1058]];
  var BARRE = [[544.5, 403], [646, 403], [746, 403], [846.5, 403]];
  DEMO_LETTRE('J', {
    nom: 'J majuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le J du SMART Notebook : même hauteur, même centre)
    origine: [241.10, 137.75], echelle: 0.069451,
    cadre: [226, 138, 80, 124],
    symboles: {
      ver:     { src: 'demo-ecrit-img/J-maj-ver.png', x: 251.17, y: 167.96, w: 44.52, h: 66.12, dessous: true, tete: 60, debut: 62 },
      voiture: { src: 'demo-ecrit-img/J-maj-voiture.png', x: 228.72, y: 143.53, w: 42.0, h: 23.5, poignee: [0.95, 1.05] }
    },
    traits: [
      { nom: 'le ver de terre', couleur: '#973515', symboles: ['ver'], cavalier: 'crayon', duree: 3.0,
        chemin: VER, ronds: [true, true] },
      // le crayon se lève : la voiture part de la gauche de la barre
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.5,
        chemin: BARRE, ronds: [true, true] }
    ]
  });
})();

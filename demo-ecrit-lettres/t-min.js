// Démo « J'écris » : t minuscule, forme et ordre pris dans la vidéo lettres/T/t minuscule.mp4.
// La goutte trace la tige ; on lève le crayon ; la voiture fait la barre de gauche à droite.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[513, 412], [513, 471], [513, 529], [513, 588], [513, 647], [513, 706], [513, 764], [513, 823], [513, 882], [513, 941], [513, 999], [513, 1058], [513, 1117], [513, 1176], [513, 1234], [513, 1293]];
  var T2 = [[332, 684], [396, 684], [460, 684], [524, 684], [589, 684], [653, 684], [717, 684]];
  DEMO_LETTRE('t', {
    nom: 't minuscule',
    video: true, epaisseur: 49,
    origine: [565.668, 250.461], echelle: 0.074492,
    cadre: [549.75, 241.62, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/t-min-nuage.png', x: 589.65, y: 258.53, w: 28.64, h: 16.98, goutte: [0.497, 0.881, 0.239] },
      voiture: { src: 'demo-ecrit-img/t-min-voiture.png', x: 554.56, y: 292.46, w: 36.35, h: 11.78, poignee: [0.99, 0.76] }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.2,
        chemin: T2, ronds: [true, true] }
    ]
  });
})();

// Démo « J'écris » : k minuscule, forme et ordre pris dans la vidéo lettres/K/k minuscule.mp4.
// La goutte trace la tige ; on lève le crayon ; la fillette glisse du haut du bras jusqu'à la tige, puis sur la 2e glissade jusqu'en bas, sans lever.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[356, 402], [356, 461], [356, 521], [356, 580], [356, 640], [356, 699], [356, 758], [356, 818], [355, 877], [355, 937], [355, 996], [355, 1055], [355, 1115], [355, 1174], [355, 1234], [355, 1293]];
  var T2 = [[658, 705], [608, 746], [559, 788], [510, 830], [460, 871], [410, 912], [361, 954]];
  var T3 = [[361, 954], [361, 1006], [408, 1047], [456, 1089], [503, 1130], [551, 1171], [598, 1212], [646, 1254], [693, 1295]];
  DEMO_LETTRE('k', {
    nom: 'k minuscule',
    video: true, epaisseur: 49,
    origine: [327.143, 136.051], echelle: 0.074617,
    cadre: [324.8, 125.12, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/k-min-nuage.png', x: 339.91, y: 146.28, w: 27.81, h: 15.28, goutte: [0.496, 0.877, 0.246] },
      fillette: { src: 'demo-ecrit-img/k-min-fillette.png', x: 366.75, y: 139.55, w: 18.95, h: 36.13, poignee: [0.5, 1.36], dessous: true },
      fillette2: { src: 'demo-ecrit-img/k-min-fillette2.png', x: 360.75, y: 180.56, w: 17.96, h: 34.9, poignee: [-0.37, 0.76], dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.2,
        chemin: T2, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.3,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

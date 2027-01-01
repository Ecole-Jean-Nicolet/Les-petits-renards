// Démo « J'écris » : r minuscule, forme et ordre pris dans la vidéo lettres/R/r minuscule.mp4.
// La goutte trace la tige ; sans lever, la sauterelle remonte la tige et fait le petit pont jusqu'à la feuille.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
// 1er janv. 2027 (Julie, « les traits du m sont vraiment pas lisses ») : tige bien droite et pont en demi-ellipse, sans bosse.
(function () {
  var T1 = [[307, 677], [307, 739], [307, 801], [307, 863], [307, 925], [307, 987], [307, 1049], [307, 1111], [307, 1173], [307, 1235], [307, 1297]];
  var T2 = [[307, 1297], [307, 1222], [307, 1147], [307, 1072], [307, 996], [307, 921], [307.0, 846.0], [313.0, 802.8], [330.4, 762.5], [358.3, 727.9], [394.5, 701.4], [436.7, 684.7], [482.0, 679.0], [527.3, 684.7], [569.5, 701.4], [605.7, 727.9], [633.6, 762.5], [651.0, 802.8], [657.0, 846.0]];
  DEMO_LETTRE('r', {
    nom: 'r minuscule',
    video: true, epaisseur: 49,
    origine: [349.105, 245.171], echelle: 0.073676,
    cadre: [348.26, 249.23, 76.0, 124.0],
    symboles: {
      nuage: { src: 'demo-ecrit-img/r-min-nuage.png', x: 357.49, y: 273.55, w: 28.64, h: 16.98, goutte: [0.497, 0.881, 0.239] },
      sauterelle: { src: 'demo-ecrit-img/r-min-sauterelle.png', x: 358.3, y: 332.68, w: 27.08, h: 16.22, poignee: [0.5, 0.5] },
      feuille: { src: 'demo-ecrit-img/r-min-feuille.png', x: 387.07, y: 302.42, w: 27.97, h: 12.91, dessous: true }
    },
    traits: [
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T1, ronds: [true, true] },
      { nom: "la sauterelle", couleur: '#3aa832', symboles: ['sauterelle', 'feuille'], cavalier: 'sauterelle', duree: 2.1,
        chemin: T2, ronds: [true, true], sansLever: true }
    ]
  });
})();

// Démo « J'écris » : f minuscule (forme et ordre = vidéo lettres/F/f minuscule.mp4 ; géométrie de f_minuscule.py).
// Le crochet (vire-vent) part du bout de droite, passe par le haut et s'arrête là où il descend ;
// la goutte continue SANS lever le crayon et trace la tige jusqu'en bas. On lève le crayon ; la voiture
// fait la barre de gauche à droite. Chemins = ligne du milieu du trait (pixels vidéo).
// Symboles = SMART Notebook de Julie (page des minuscules) ; nuage remonté (Julie, 21 déc.) : sa goutte pile au début de la tige, il chevauche un peu le crochet. Le vire-vent est au centre du crochet :
// il reste à sa place et tourne (pivot = son moyeu) pendant que sa pale pousse le trait, comme dans la vidéo.
(function () {
  var F_CROCHET = [[724, 505], [714, 485], [699, 462], [679, 443], [656, 427], [632, 416], [605, 408], [578, 406], [550, 408], [523, 416], [498, 427], [476, 443], [456, 462], [441, 485], [429, 510], [422, 537], [420, 564]];
  var F_TIGE = [[420, 564], [420, 750], [420, 950], [420, 1150], [420, 1295]];
  DEMO_LETTRE('f', {
    nom: 'f minuscule',
    video: true, epaisseur: 49,
    origine: [578.497, -9.669], echelle: 0.086019,
    cadre: [564, -12.6, 86, 141],
    symboles: {
      virevent: { src: 'demo-ecrit-img/f-min-virevent2.png', x: 613.73, y: 23.84, w: 30.78, h: 30.78, pivot: [0.5, 0.5] },
      point:    { src: 'demo-ecrit-img/o-min-point.png', x: 637.28, y: 30.27, w: 7, h: 7 },   // au bout d'une pale, là où le trait commence (Julie, 1er janv.)
      nuage:    { src: 'demo-ecrit-img/f-min-nuage.png', x: 602.07, y: 26.3, w: 24.99, h: 14.05, goutte: [0.497, 0.892, 0.209] },
      voiture:  { src: 'demo-ecrit-img/f-min-voiture.png', x: 571.9, y: 48.52, w: 34.04, h: 18.09, poignee: [0.95, 1.05] }
    },
    traits: [
      { nom: 'le vire-vent', couleur: '#ee7139', symboles: ['virevent', 'point'], cavalier: 'virevent', duree: 1.6,
        chemin: F_CROCHET, apres: F_TIGE[1], ronds: [true, false] },
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: F_TIGE, avant: F_CROCHET[F_CROCHET.length - 2], ronds: [false, true], sansLever: true },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.5,
        chemin: [[322, 858], [420, 858], [520, 858], [603, 858]], ronds: [true, true] }
    ]
  });
})();

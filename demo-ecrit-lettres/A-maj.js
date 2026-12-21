// Démo « J'écris » : A majuscule (fait le 21 déc., même méthode que le d validé par Julie).
// Ordre et sens de la vidéo lettres/A/A majuscule.mp4 : la fillette glisse du sommet jusqu'en bas à gauche,
// remonte et glisse du sommet jusqu'en bas à droite (on lève le crayon), puis la voiture fait la barre
// de gauche à droite (on lève le crayon). Chaque trait repart de son propre point : pas de sansLever.
// Chemins = ligne du milieu du trait dans la 1re image de la vidéo (pixels vidéo) ;
// calcul : code/outils/demo-ecrit/chemins_a_A.py.
(function () {
  var GAUCHE = [[526, 399], [477, 527], [429, 656], [380, 784], [332, 912], [284, 1040], [235, 1169], [187, 1297]];
  var DROITE = [[526, 399], [574, 527], [622, 656], [671, 784], [719, 912], [767, 1040], [816, 1169], [864, 1297]];
  var BARRE = [[344, 880], [396, 880], [448, 880], [500, 880], [551, 880], [603, 880], [655, 880], [707, 880]];
  DEMO_LETTRE('A', {
    nom: 'A majuscule',
    video: true, epaisseur: 49,                       // trait de la vidéo : 49 px
    // pixels de la vidéo -> page (calée sur le A du SMART Notebook : même hauteur, même centre)
    origine: [40.353, 8.641], echelle: 0.078396,
    cadre: [16, -13, 98, 160],                         // plus large : la voiture est à gauche de la lettre
    symboles: {
      // poignee = point du symbole posé sur le trait quand il avance
      fillette: { src: 'demo-ecrit-img/Amaj-fillette.png', x: 49.2, y: 20.1, w: 27.8, h: 42.8, poignee: [0.95, 0.27] },
      voiture:  { src: 'demo-ecrit-img/Amaj-voiture.png',  x: 19.1, y: 54.3, w: 40.4, h: 26.5, poignee: [0.95, 0.87] }
    },
    traits: [
      { nom: 'la glissade', couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.6,
        chemin: GAUCHE, ronds: [true, true] },
      { nom: 'la glissade', couleur: '#015502', symboles: [], cavalier: 'fillette', duree: 1.6,
        chemin: DROITE, ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.8,
        chemin: BARRE, ronds: [true, true] }
    ]
  });
})();

// Démo « J'écris » : A majuscule (fait le 21 déc., même méthode que le d validé par Julie).
// Ordre et sens de la vidéo lettres/A/A majuscule.mp4 : la fillette glisse du sommet jusqu'en bas à gauche,
// remonte et glisse du sommet jusqu'en bas à droite (on lève le crayon), puis la voiture fait la barre
// de gauche à droite (on lève le crayon). Chaque trait repart de son propre point : pas de sansLever.
// Chemins = ligne du milieu du trait dans la 1re image de la vidéo (pixels vidéo) ;
// une fillette par glissade (Julie, 28 déc.) : k_z/retouches.py ; calcul : code/outils/demo-ecrit/chemins_a_A.py.
(function () {
  var T1 = [[526, 399], [477, 527], [429, 656], [380, 784], [332, 912], [284, 1040], [235, 1169], [187, 1297]];
  var T2 = [[526, 399], [574, 527], [622, 656], [671, 784], [719, 912], [767, 1040], [816, 1169], [864, 1297]];
  var T3 = [[344, 880], [396, 880], [448, 880], [500, 880], [551, 880], [603, 880], [655, 880], [707, 880]];
  DEMO_LETTRE('A', {
    nom: 'A majuscule',
    video: true, epaisseur: 49,                       // trait de la vidéo : 49 px
    // pixels de la vidéo -> page (calée sur le A du SMART Notebook : même hauteur, même centre)
    origine: [40.353, 8.641], echelle: 0.078396,
    cadre: [17.10, -9.58, 96.85, 158.02],                         // plus large : la voiture est à gauche de la lettre
    symboles: {
      fillette: { src: 'demo-ecrit-img/A-maj-fillette.png', x: 51.20, y: 26.61, w: 27.29, h: 41.93, poignee: [0.743, 0.957] },
      fillette2: { src: 'demo-ecrit-img/A-maj-fillette2.png', x: 84.66, y: 26.63, w: 27.29, h: 41.93, poignee: [0.257, 0.956] },
      voiture:  { src: 'demo-ecrit-img/Amaj-voiture.png',  x: 19.1, y: 54.3, w: 40.4, h: 26.5, poignee: [0.95, 0.87] }
    },
    traits: [
      { nom: 'la glissade', couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 1.6,
        chemin: T1, ronds: [true, true] },
      { nom: 'la glissade', couleur: '#015502', symboles: ['fillette2'], cavalier: 'fillette2', duree: 1.6,
        chemin: T2, ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.8,
        chemin: T3, ronds: [true, true], derriere: 1 }   // disparaît derrière la 2e glissade (trait n° 1)
    ]
  });
})();

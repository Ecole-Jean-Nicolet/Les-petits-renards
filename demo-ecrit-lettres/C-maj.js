// C majuscule : UN SEUL trait, la grande caverne (chapeau en haut à droite -> on tourne par la gauche -> on finit en bas à droite).
// Chemin = ligne du milieu du trait dans la 1re image de la vidéo « lettres/C/C majuscule.mp4 » (pixels vidéo).
// Symboles et position = C du SMART Notebook de Julie (page 2). Mêmes images que le c (chapeau, ourson).
DEMO_LETTRE('C', {
  nom: 'C majuscule',
  video: true, epaisseur: 49,                 // trait de la vidéo : 49 px
  // pixels de la vidéo -> page (calée sur le C du SMART Notebook : même hauteur, même centre)
  origine: [226.327, 12.591], echelle: 0.074023,
  cadre: [235, 0, 76, 124],
  symboles: {
    chapeau: { src: 'demo-ecrit-img/c-chapeau.png', x: 278.16, y: 31.88, w: 22.62, h: 18.09 },
    ourson:  { src: 'demo-ecrit-img/c-ourson.png',  x: 249.56, y: 81.38, w: 28.64, h: 25.7 }
  },
  traits: [
    { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 3.2,
      chemin: [[779, 457], [731, 429], [679, 410], [624, 401], [569, 400], [514, 408], [461, 424], [410, 447], [363, 476], [322, 513], [287, 556], [259, 604], [239, 656], [225, 710], [217, 764], [214, 820], [214, 875], [218, 931], [228, 985], [242, 1039], [260, 1091], [282, 1142], [312, 1189], [351, 1228], [397, 1259], [448, 1280], [502, 1292], [558, 1297], [613, 1295], [667, 1284], [719, 1264], [766, 1234], [807, 1198], [843, 1155]],
      ronds: [true, true] }
  ]
});

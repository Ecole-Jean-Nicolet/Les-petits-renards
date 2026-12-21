// c minuscule : UN SEUL trait, la caverne (chapeau en haut à droite -> on tourne par la gauche -> on finit en bas à droite).
// Chemin = ligne du milieu du trait dans la 1re image de la vidéo « lettres/C/c minuscule.mp4 » (pixels vidéo).
// Symboles et position = c du SMART Notebook de Julie (page 1).
DEMO_LETTRE('c', {
  nom: 'c minuscule',
  video: true, epaisseur: 49,                 // trait de la vidéo : 49 px
  // pixels de la vidéo -> page (calée sur le c du SMART Notebook : même hauteur, même centre)
  origine: [195.095, -14.932], echelle: 0.087259,
  cadre: [209, 0, 76, 124],
  symboles: {
    chapeau: { src: 'demo-ecrit-img/c-chapeau.png', x: 252.03, y: 37.4, w: 18.81, h: 14.48 },
    ourson:  { src: 'demo-ecrit-img/c-ourson.png',  x: 225.49, y: 70.7, w: 28.65, h: 25.7 }
  },
  traits: [
    { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 3.0,
      chemin: [[726, 728], [688, 703], [646, 684], [601, 673], [555, 670], [509, 675], [465, 689], [425, 711], [388, 739], [358, 774], [335, 814], [318, 857], [307, 901], [300, 947], [298, 993], [300, 1039], [307, 1085], [320, 1129], [339, 1171], [365, 1210], [398, 1241], [437, 1266], [480, 1284], [525, 1293], [571, 1295], [616, 1288], [659, 1270], [696, 1243], [729, 1210], [759, 1175]],
      ronds: [true, true] }
  ]
});

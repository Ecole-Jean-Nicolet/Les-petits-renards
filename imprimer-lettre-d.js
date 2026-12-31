// d minuscule pour la page à imprimer : copie de l'entrée d de demo-ecrit.js (à recopier si le d change là-bas).
(function () {
  var D_CAVERNE = [[689, 723], [656, 694], [610, 680], [564, 674], [518, 677], [475, 686], [435, 703], [401, 726], [372, 753], [348, 782], [329, 811], [314, 841], [303, 870], [295, 898], [289, 926], [285, 953], [282, 980], [281, 1009], [283, 1037], [286, 1066], [293, 1096], [303, 1127], [317, 1158], [335, 1189], [358, 1220], [387, 1248], [422, 1272], [462, 1288], [505, 1296], [549, 1296], [593, 1287], [634, 1267], [669, 1239], [689, 1201]];
  var D_MONTE = [[689, 1201], [699, 1158], [713, 1110], [725, 1055], [730, 990], [730, 880], [729, 760], [729, 640], [728, 520], [728, 396]];
  var D_DESCEND = [[728, 396], [729, 520], [730, 640], [731, 760], [732, 880], [733, 1000], [733, 1120], [734, 1240], [734, 1298]];
  DEMO_LETTRE('d', {
      nom: 'd minuscule',
      video: true, epaisseur: 49,                 // trait de la vidéo : 49 px
      // pixels de la vidéo -> page (calée sur le d du SMART Notebook : même hauteur, même tige)
      origine: [312.418, -6.029], echelle: 0.082389,
      cadre: [322, 0, 76, 124],                          // x, y, largeur, hauteur de la vue
      symboles: {
        chapeau: { src: 'demo-ecrit-img/d-chapeau.png', x: 359.69, y: 39.87, w: 19.65, h: 15.13 },
        ourson:  { src: 'demo-ecrit-img/d-ourson.png',  x: 337.13, y: 72.31, w: 27.91, h: 25.04 },
        fusee:   { src: 'demo-ecrit-img/d-fusee.png',   x: 365.80, y: 86.99, w: 9.57,  h: 31.78 },
        nuage:   { src: 'demo-ecrit-img/d-nuage.png',   x: 358.57, y: 3.18,  w: 27.49, h: 16.46,
                   goutte: [0.503, 0.887, 0.226] }   // petite goutte sous le nuage : centre x, centre y, hauteur (fractions de l'image)
      },
      traits: [
        // ronds = bouts arrondis (vrais bouts du tracé) ; les coupes entre deux morceaux sont droites
        { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 2.6,
          chemin: D_CAVERNE, apres: D_MONTE[1], ronds: [true, false] },
        { nom: 'la fusée', couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 2.0,
          chemin: D_MONTE, avant: D_CAVERNE[D_CAVERNE.length - 2], ronds: [false, true], sansLever: true },
        { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
          chemin: D_DESCEND, ronds: [true, true], sansLever: true }
      ]
    });
})();

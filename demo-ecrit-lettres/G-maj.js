// Démo « J'écris » : G majuscule (forme et ordre = vidéo lettres/G/G majuscule.mp4 : la caverne et le camion).
// UN SEUL tracé, sans lever le crayon : la caverne part en haut à droite, fait le tour par la gauche et remonte
// jusqu'au coin ; puis le camion recule sur la barre vers la gauche.
// Coin : la caverne finit par un bout rond (comme dans la vidéo), qui arrondit le coin ; la barre part de là, coupe droite.
// Chemins = ligne du milieu du trait dans la 1re image de la vidéo (pixels vidéo) ; calcul : code/outils/demo-ecrit/chemins_g_G.py.
// Symboles = G noir du SMART Notebook de Julie (page des majuscules). Cadre plus grand que 76×124 (le camion dépasse).
// Mis de côté pour le futur cahier des majuscules (pas lié sur le site).
(function () {
  var CAVERNE = [[838, 486], [807, 457], [771, 435], [732, 419], [692, 409], [650, 403], [608, 400], [566, 400], [524, 404], [483, 412], [442, 424], [403, 440], [366, 459], [333, 485], [304, 515], [277, 548], [253, 583], [233, 619], [216, 658], [202, 698], [192, 739], [186, 780], [184, 822], [183, 864], [183, 906], [185, 948], [191, 990], [200, 1031], [211, 1072], [227, 1111], [248, 1147], [275, 1180], [307, 1207], [341, 1231], [377, 1253], [415, 1271], [455, 1285], [496, 1293], [538, 1296], [580, 1293], [621, 1286], [661, 1274], [700, 1256], [735, 1234], [768, 1207], [799, 1179], [824, 1145], [842, 1107], [855, 1067], [863, 1026], [867, 984], [868, 940], [867, 896]];
  var BARRE = [[867, 896], [800, 896], [722, 896], [645, 896], [567, 896], [489, 896], [412, 896], [334, 896]];
  DEMO_LETTRE('G', {
    nom: 'G majuscule',
    video: true, epaisseur: 49,
    // pixels de la vidéo -> page (calée sur le G du SMART Notebook : même hauteur, même bord gauche)
    origine: [607.962, 14.541], echelle: 0.079103,
    cadre: [621.5, 10, 86.5, 141],
    symboles: {
      chapeau: { src: 'demo-ecrit-img/G-maj-chapeau.png', x: 666.67, y: 38.68, w: 31.38, h: 24.25 },
      ourson:  { src: 'demo-ecrit-img/G-maj-ourson.png',  x: 632.74, y: 88.92, w: 27.12, h: 24.12 },
      // le camion recule vers la gauche : c'est son arrière (en bas à gauche) qui est au bout du trait
      camion:  { src: 'demo-ecrit-img/G-maj-camion.png',  x: 676.65, y: 72.38, w: 30.25, h: 15.5, poignee: [-0.004, 0.841] }
    },
    traits: [
      { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 3.0,
        chemin: CAVERNE, ronds: [true, true] },
      { nom: 'le camion', couleur: '#282828', symboles: ['camion'], cavalier: 'camion', duree: 1.8,
        chemin: BARRE, ronds: [false, true], sansLever: true }
    ]
  });
})();

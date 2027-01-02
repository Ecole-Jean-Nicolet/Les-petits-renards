// Démo « J'écris » : g minuscule (forme et ordre = vidéo lettres/G/g minuscule.mp4 : la caverne, la fusée et le ver de terre).
// 1er janv. 2027 (Julie) : ver dessiné complètement à l'extérieur, à partir d'en haut (code/outils/demo-ecrit/ver_dehors.js).
// UN SEUL tracé continu, comme quand on écrit le g : la caverne part du haut de la tige, fait le tour par la gauche,
// on remonte jusqu'en haut de la tige (fusée), puis on redescend toute la tige et on fait le crochet (ver de terre).
// Chemins = ligne du milieu du trait dans la 1re image de la vidéo (pixels vidéo) ; calcul : code/outils/demo-ecrit/chemins_g_G.py.
// Symboles = g du SMART Notebook de Julie (page des minuscules) ; le ver est tourné dans le Notebook : rotation cuite dans le PNG.
(function () {
  var CAVERNE = [[806, 692], [779, 681], [738, 672], [696, 669], [654, 671], [613, 679], [574, 695], [538, 716], [504, 740], [473, 769], [447, 802], [426, 839], [409, 877], [395, 916], [386, 957], [382, 999], [382, 1041], [387, 1083], [398, 1123], [415, 1162], [438, 1197], [467, 1228], [499, 1254], [537, 1273], [578, 1281], [620, 1279], [660, 1267], [698, 1249], [733, 1226]];
  var MONTE = [[733, 1226], [752, 1211], [772, 1194], [790, 1172], [802, 1140], [807, 1100], [807, 990], [807, 880], [807, 780], [807, 692]];
  var VER = [[807, 692], [807, 800], [807, 920], [807, 1040], [809, 1150], [811, 1214], [812, 1253], [811, 1292], [810, 1332], [806, 1371], [801, 1410], [793, 1448], [777, 1484], [751, 1513], [720, 1537], [685, 1553], [647, 1562], [608, 1566], [568, 1563], [530, 1556], [493, 1543], [458, 1525], [428, 1501], [406, 1468], [390, 1433], [380, 1395], [376, 1356]];
  DEMO_LETTRE('g', {
    nom: 'g minuscule',
    video: true, epaisseur: 49,                       // trait de la vidéo : 49 px
    // pixels de la vidéo -> page (calée sur le g du SMART Notebook : même hauteur, même bord gauche)
    origine: [630.258, -4.601], echelle: 0.083031,
    cadre: [644, 9, 76, 124],                          // un peu plus bas que le d : le ver descend sous la lettre
    symboles: {
      chapeau: { src: 'demo-ecrit-img/g-min-chapeau.png', x: 686.8,  y: 43.43, w: 22.5,  h: 17.25 },
      ourson:  { src: 'demo-ecrit-img/g-min-ourson.png',  x: 665.21, y: 75.64, w: 24.25, h: 21.75 },
      fusee:   { src: 'demo-ecrit-img/g-min-fusee.png',   x: 690.36, y: 83.52, w: 10.75, h: 34.25 },
      ver:     { src: 'demo-ecrit-img/g-min-ver.png', x: 653.76, y: 50.20, w: 51.40, h: 82.70, dessous: true, tete: 45, debut: 0 }   // derrière la lettre, comme dans le Notebook
    },
    traits: [
      { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 2.6,
        chemin: CAVERNE, apres: MONTE[1], ronds: [true, false] },
      { nom: 'la fusée', couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 1.8,
        chemin: MONTE, avant: CAVERNE[CAVERNE.length - 2], ronds: [false, true], sansLever: true },
      // le ver est collé le long de la tige (comme dans le Notebook) : c'est le crayon qui trace
      { nom: 'le ver de terre', couleur: '#973515', symboles: ['ver'], cavalier: 'crayon', duree: 2.6,
        chemin: VER, ronds: [true, true], sansLever: true }
    ]
  });
})();

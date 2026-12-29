// Démo « J'écris » : Z majuscule, forme et ordre pris dans la vidéo lettres/Z/Z majuscule.mp4.
// Sans lever : la voiture (barre du haut), la glissade (en diagonale), la voiture (barre du bas).
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des majuscules).
(function () {
  var T1 = [[209, 400], [269, 400], [329, 401], [389, 401], [449, 401], [509, 402], [569, 402], [629, 402], [689, 402], [749, 403], [809, 403]];
  var T2 = [[809, 403], [778, 452], [747, 502], [716, 551], [685, 601], [654, 650], [623, 700], [592, 749], [561, 799], [530, 848], [499, 897], [468, 947], [437, 996], [406, 1046], [375, 1095], [344, 1145], [313, 1194], [282, 1244], [251, 1293]];
  var T3 = [[251, 1293], [310, 1294], [369, 1294], [428, 1294], [487, 1295], [546, 1296], [606, 1296], [665, 1296], [724, 1297], [783, 1298], [842, 1298]];
  DEMO_LETTRE('Z', {
    nom: 'Z majuscule',
    video: true, epaisseur: 49,
    origine: [464.281, 397.859], echelle: 0.078715,
    cadre: [433.93, 375.89, 100.56, 164.07],
    symboles: {
      voiture: { src: 'demo-ecrit-img/Z-maj-voiture.png', x: 435.93, y: 421.09, w: 46.43, h: 14.76, poignee: [0.96, 0.56] },
      fillette: { src: 'demo-ecrit-img/Z-maj-fillette.png', x: 497.24, y: 413.01, w: 26.43, h: 42.86, poignee: [0.570, 0.969] },
      voiture2: { src: 'demo-ecrit-img/Z-maj-voiture2.png', x: 437.75, y: 488.07, w: 46.57, h: 14.76, poignee: [0.99, 0.78] }
    },
    traits: [
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.5,
        chemin: T1, ronds: [true, true] },
      { nom: "la glissade", couleur: '#015502', symboles: ['fillette'], cavalier: 'fillette', duree: 2.2,
        chemin: T2, ronds: [true, true], sansLever: true },
      { nom: "la voiture", couleur: '#ea3323', symboles: ['voiture2'], cavalier: 'voiture2', duree: 1.4,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

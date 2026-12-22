// Démo « J'écris » : q minuscule, forme et ordre pris dans la vidéo lettres/Q/q minuscule.mp4.
// Comme le d : caverne (jusqu'où elle remonte vers la tige), fusée jusqu'en haut, goutte jusqu'en bas, sans lever.
// Chemins = ligne du milieu du trait dans la vidéo (pixels vidéo 1052x1744, trait 49 px), calculés par
// code/outils/demo-ecrit/lettres_k_z.py. Symboles = SMART Notebook de Julie (page des minuscules).
(function () {
  var T1 = [[703, 705], [686, 671], [652, 659], [614, 655], [576, 656], [539, 659], [502, 665], [465, 674], [431, 689], [400, 711], [374, 738], [352, 768], [333, 801], [318, 836], [308, 872], [302, 909], [300, 947], [300, 984], [303, 1022], [308, 1059], [317, 1096], [329, 1131], [345, 1166], [364, 1198], [386, 1229], [412, 1256], [444, 1276], [479, 1290], [516, 1295], [553, 1290], [588, 1277], [620, 1256], [646, 1229], [668, 1199], [687, 1166], [720, 1151], [730, 1185], [730, 1223], [730, 1261], [730, 1298], [730, 1336], [730, 1374], [730, 1411], [730, 1449], [730, 1487], [730, 1524], [731, 1558], [730, 1520], [730, 1482], [730, 1445], [730, 1407], [730, 1369], [730, 1331], [730, 1294], [730, 1256], [730, 1218], [730, 1181], [718, 1147]];
  var T2 = [[718, 1147], [720, 1083], [721, 1020], [722, 956], [724, 892], [726, 829], [727, 765], [728, 702], [730, 638]];
  var T3 = [[730, 638], [730, 700], [730, 761], [730, 823], [730, 885], [730, 946], [730, 1008], [730, 1070], [731, 1131], [731, 1193], [731, 1255], [731, 1316], [731, 1378], [731, 1440], [731, 1501], [731, 1563]];
  DEMO_LETTRE('q', {
    nom: 'q minuscule',
    video: true, epaisseur: 49,
    origine: [217.846, 235.536], echelle: 0.080998,
    cadre: [226.22, 260.53, 76.0, 124.0],
    symboles: {
      chapeau: { src: 'demo-ecrit-img/q-min-chapeau.png', x: 264.74, y: 280.5, w: 17.72, h: 13.77 },
      ourson: { src: 'demo-ecrit-img/q-min-ourson.png', x: 244.64, y: 312.81, w: 27.85, h: 24.94 },
      fusee: { src: 'demo-ecrit-img/q-min-fusee.png', x: 271.89, y: 323.02, w: 9.5, h: 31.31 },
      nuage: { src: 'demo-ecrit-img/q-min-nuage.png', x: 265.81, y: 281.84, w: 22.5, h: 12.54, goutte: [0.496, 0.881, 0.237] }
    },
    traits: [
      { nom: "la caverne", couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 3.6,
        chemin: T1, apres: T2[1], ronds: [true, false] },
      { nom: "la fusée", couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 1.3,
        chemin: T2, avant: T1[T1.length - 2], ronds: [false, true], sansLever: true },
      { nom: "la goutte de pluie", couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: T3, ronds: [true, true], sansLever: true }
    ]
  });
})();

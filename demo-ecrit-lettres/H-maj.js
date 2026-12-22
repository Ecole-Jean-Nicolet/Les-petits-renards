// Démo « J'écris » : H majuscule (touc, touc, broum), forme et ordre pris dans la vidéo lettres/H/H majuscule.mp4.
// 3 traits, on lève le crayon entre chacun : la goutte trace la tige de gauche, une 2e goutte la tige de droite
// (de haut en bas), puis la voiture fait la barre du milieu de gauche à droite. Chemins en pixels vidéo.
// Symboles = H du SMART Notebook de Julie (page des majuscules) : 2 nuages (même image), voiture.
(function () {
  DEMO_LETTRE('H', {
    nom: 'H majuscule',
    video: true, epaisseur: 49,
    origine: [37.14, 142.802], echelle: 0.074093,
    cadre: [15.5, 130.65, 92, 150.1],              // plus large : la voiture est à gauche de la lettre
    symboles: {
      nuage:   { src: 'demo-ecrit-img/H-maj-nuage.png', x: 45.85, y: 151.9, w: 26.88, h: 16.5, goutte: [0.5, 0.89, 0.22] },
      nuage2:  { src: 'demo-ecrit-img/H-maj-nuage.png', x: 79.49, y: 151.94, w: 26.88, h: 16.5, goutte: [0.5, 0.89, 0.22] },
      voiture: { src: 'demo-ecrit-img/H-maj-voiture.png', x: 20.73, y: 195.61, w: 40.75, h: 13.13, poignee: [0.95, 1.08] }   // roule sur le trait
    },
    traits: [
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
        chemin: [[299, 400], [299, 850], [299, 1298]], ronds: [true, true] },
      { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage2'], cavalier: 'goutte', duree: 1.8,
        chemin: [[753, 400], [753, 850], [753, 1298]], ronds: [true, true] },
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.6,
        chemin: [[299, 849], [450, 849], [600, 849], [753, 849]], ronds: [true, true] }
    ]
  });
})();

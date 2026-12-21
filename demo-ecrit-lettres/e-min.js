// Démo « J'écris » : e minuscule (forme et ordre = vidéo lettres/E/e minuscule.mp4).
// UN SEUL tracé, sans lever le crayon : la barre (voiture, de gauche à droite), puis la caverne qui monte,
// fait le tour par le haut et la gauche et finit en bas à droite. Chemins = ligne du milieu du trait (pixels vidéo).
// Symboles = SMART Notebook de Julie (page des minuscules). Le chapeau n'est pas un symbole du e : c'est
// seulement lui qui glisse sur la caverne, comme dans la vidéo.
(function () {
  var E_BARRE = [[319, 999], [380, 999], [440, 999], [500, 999], [560, 999], [612, 999]];
  var E_CAVERNE = [[612, 999], [656, 980], [686, 944], [704, 901], [713, 855], [711, 809], [698, 764], [673, 725], [639, 692], [597, 672], [551, 668], [505, 675], [462, 694], [426, 723], [395, 758], [369, 797], [349, 839], [334, 884], [324, 929], [320, 976], [319, 1023], [322, 1069], [332, 1115], [350, 1158], [376, 1197], [408, 1230], [447, 1257], [489, 1277], [535, 1287], [581, 1288], [627, 1280], [669, 1259], [704, 1228], [734, 1192]];
  DEMO_LETTRE('e', {
    nom: 'e minuscule',
    video: true, epaisseur: 49,
    origine: [425.680, -0.529], echelle: 0.075714,
    cadre: [413.68, -3.93, 76, 124],
    symboles: {
      voiture: { src: 'demo-ecrit-img/e-min-voiture.png', x: 418.66, y: 49.06, w: 42.43, h: 23.18, poignee: [0.95, 1.05] },
      ourson:  { src: 'demo-ecrit-img/e-min-ourson.png', x: 458.15, y: 76.22, w: 24.87, h: 22.31 },
      chapeau: { src: 'demo-ecrit-img/d-chapeau.png', x: 0.00, y: 0.00, w: 18.06, h: 13.90, poignee: [0.5, 0.85] }
    },
    traits: [
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.6,
        chemin: E_BARRE, apres: E_CAVERNE[1], ronds: [true, false] },
      { nom: 'la caverne', couleur: '#6e828c', symboles: ['ourson'], cavalier: 'chapeau', duree: 2.8,
        chemin: E_CAVERNE, avant: E_BARRE[E_BARRE.length - 2], ronds: [false, true], sansLever: true }
    ]
  });
})();

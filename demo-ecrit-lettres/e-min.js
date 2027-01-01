// Démo « J'écris » : e minuscule (forme et ordre = vidéo lettres/E/e minuscule.mp4).
// UN SEUL tracé, sans lever le crayon : la barre (voiture, de gauche à droite), puis la caverne qui monte,
// fait le tour par le haut et la gauche et finit en bas à droite. Chemins = ligne du milieu du trait (pixels vidéo).
// Symboles = SMART Notebook de Julie (page des minuscules). Le chapeau n'est pas un symbole du e : c'est
// seulement lui qui glisse sur la caverne, comme dans la vidéo.
// 1er janv. 2027 (Julie) : la barre va jusqu'au bord droit ; la caverne part du bout de la barre et monte, sans tourner sur la barre ;
// la barre est plus haute, et le milieu de la voiture est vis-à-vis.
(function () {
  var E_BARRE = [[326, 930], [403, 930], [481, 930], [558, 930], [636, 930], [713, 930]];
  var E_CAVERNE = [[713, 930], [715, 892], [715, 855], [711, 809], [698, 764], [673, 725], [639, 692], [597, 672], [551, 668], [505, 675], [462, 694], [426, 723], [395, 758], [369, 797], [349, 839], [334, 884], [324, 929], [320, 976], [319, 1023], [322, 1069], [332, 1115], [350, 1158], [376, 1197], [408, 1230], [447, 1257], [489, 1277], [535, 1287], [581, 1288], [627, 1280], [669, 1259], [704, 1228], [734, 1192]];
  DEMO_LETTRE('e', {
    nom: 'e minuscule',
    video: true, epaisseur: 49,
    origine: [425.680, -0.529], echelle: 0.075714,
    cadre: [413.68, -3.93, 76, 124],
    symboles: {
      voiture: { src: 'demo-ecrit-img/e-min-voiture.png', x: 410.00, y: 52.73, w: 42.43, h: 23.18, poignee: [0.95, 0.74] },
      ourson:  { src: 'demo-ecrit-img/e-min-ourson.png', x: 450.60, y: 77.60, w: 21.40, h: 19.20 },
      chapeau: { src: 'demo-ecrit-img/d-chapeau.png', x: 0.00, y: 0.00, w: 18.06, h: 13.90, poignee: [0.5, 0.85] }
    },
    traits: [
      { nom: 'la voiture', couleur: '#ea3323', symboles: ['voiture'], cavalier: 'voiture', duree: 1.6,
        chemin: E_BARRE, ronds: [true, true] },
      { nom: 'la caverne', couleur: '#6e828c', symboles: ['ourson'], cavalier: 'chapeau', duree: 2.8,
        chemin: E_CAVERNE, ronds: [true, true], sansLever: true }
    ]
  });
})();

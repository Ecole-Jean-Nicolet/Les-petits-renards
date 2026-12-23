// Liste des traits de base. Pour ajouter ou changer un trait, on modifie seulement ce fichier.
// Les vidéos sont lues directement dans la banque (dossier traits/), avec leur nom habituel :
// remplacer le fichier .mp4 dans la banque suffit pour que le site montre la nouvelle version.
window.TRAITS = [
  { id: "goutte", titre: "La goutte de pluie", mot: "Touc", couleur: "#0001f2", dossier: "La goutte de pluie - touc", affiches: ["goutte"], finSans: 5.4, debutAvec: 3.65, perso: [0.5, 0.245, 0.1] },
  { id: "voiture", titre: "La voiture", mot: "Broum", couleur: "#ea3323", dossier: "La voiture - broum", affiches: ["voiture"], finSans: 4.8, perso: [0.2, 0.62, 0.14] },
  { id: "glissade", titre: "La glissade", mot: "Glisss", couleur: "#015502", dossier: "La glissade - glisss", affiches: ["glissade-droite", "glissade-gauche"], finSans: 1.85,
    sens: [ { id: "droite", nom: "vers la droite", perso: [0.62, 0.33, 0.16] }, { id: "gauche", nom: "vers la gauche", perso: [0.38, 0.33, 0.16] } ] },
  { id: "caverne", titre: "La caverne", mot: "Ronfler", couleur: "#6e828c", dossier: "La caverne - ronfler", affiches: ["caverne"], finSans: 12.0, debutAvec: 1.4, perso: [0.717, 0.525, 0.085] },
  { id: "vire-vent", titre: "Le vire-vent", mot: "Souffler", couleur: "#ee7139", dossier: "Le vire-vent - souffler", affiches: ["vire-vent"], finSans: 2.9, debutAvec: 0.33, perso: [0.6, 0.369, 0.08], point: [0.6, 0.369] },
  { id: "fusee", titre: "La fusée", mot: "Pchhh", couleur: "#e0b800", dossier: "La fusée - pchhh", affiches: ["fusee"], finSans: 7.6, vitesse: 1.6, perso: [0.5, 0.86, 0.09] },
  { id: "dauphin", titre: "Le dauphin", mot: "Flouch", couleur: "#10c8d4", dossier: "Le dauphin - flouch", affiches: ["dauphin"], finSans: 4.4, perso: [0.24, 0.27, 0.13] },
  { id: "sauterelle", titre: "La sauterelle", mot: "Boing", couleur: "#3aa832", dossier: "La sauterelle - boing", affiches: ["sauterelle"], finSans: 5.2, perso: [0.3, 0.77, 0.15] },
  { id: "ver-de-terre", titre: "Le ver de terre", mot: "Youp", couleur: "#973515", dossier: "Le ver de terre - youp", affiches: ["ver-de-terre"], finSans: 7.0, perso: [0.6, 0.29, 0.08] },
  { id: "casque", titre: "Le casque du cosmonaute", mot: "Chlac", couleur: "#6b37c0", dossier: "Le casque du cosmonaute - chlac", affiches: ["casque"], finSans: 4.8, perso: [0.391, 0.198, 0.065] },
  { id: "ballon", titre: "Le ballon", mot: "Paf", couleur: "#ffbfca", dossier: "Le ballon - paf", affiches: ["ballon"], finSans: 2.9, perso: [0.585, 0.872, 0.085] },
  { id: "echelle", titre: "L'échelle", mot: "Hooop", couleur: "#94327f", dossier: "L'échelle - hooop", affiches: ["echelle"], finSans: 5.5, perso: [0.3, 0.8, 0.165], anneau: [0.275, 0.885, 0.07] },
  { id: "camion", titre: "Le camion", mot: "Bip, bip, bip", couleur: "#282828", dossier: "Le camion - bip bip", affiches: ["camion"], finSans: 3.9, perso: [0.745, 0.69, 0.235], anneau: [0.837, 0.683, 0.055] }
];

// Séquences d'un trait : la vidéo sans trait, puis la vidéo avec trait, jouées à la suite.
// Les noms de fichiers sont ceux de la banque (dossier traits/).
// couleur : couleur du cadre de l'affiche, utilisée pour le trait que l'enfant fait avec son doigt.
// finSans : seconde où on arrête la vidéo sans trait, avant que tout s'efface (on passe tout de suite au crayon).
// vitesse : vitesse de lecture sur le site (ex. 1.6 = la fusée monte plus vite). Les fichiers téléchargés gardent leur vitesse.
// anneau : où mettre l'anneau jaune s'il n'entoure pas tout le personnage [x, y, rayon] (ex. les pieds du garçon de l'échelle).
// point : point noir de départ du trait [x, y], montré pendant « Place ton crayon ! » (facultatif).
// perso : où est le personnage au départ du tracé [x, y, rayon], en fraction de la largeur/hauteur de la vidéo.
// debutAvec : seconde où commence la vidéo avec trait (ex. la goutte : on saute les 2 chutes sans trait).
window.videosDuTrait = function (t) {
  const base = "traits/" + t.dossier + "/" + t.dossier;
  return (t.sens || [null]).map(function (s, i) {
    const fin = s ? " " + s.nom : "";
    return {
      id: s ? s.id : "jouer",
      nom: s ? "Glisss " + s.nom : t.mot,
      affiche: t.affiches[i] || t.affiches[0],
      sans: base + fin + " (sans trait).mp4",
      avec: base + fin + " (avec trait).mp4",
      debutAvec: t.debutAvec || 0,
      perso: (s && s.perso) || t.perso,
      point: t.point,
      anneau: t.anneau,
      vitesse: t.vitesse || 1,
      finSans: t.finSans || 0,
      couleur: t.couleur || "#e62828"
    };
  });
};

// Lettres : les vidéos du tracé sont lues dans la banque (lettres/[Lettre]/« A majuscule.mp4 », « a minuscule.mp4 »).
// Couleurs reprises de la grille du site Canva. personnage / bouche : images de « On le voit » (à venir pour la plupart).
window.LETTRES = [
  { l: "a", couleur: "#e8262b" }, { l: "b", couleur: "#2e8b3a" }, { l: "c", couleur: "#0b62b0" },
  { l: "d", couleur: "#f0c400" }, { l: "e", couleur: "#0b62b0" }, { l: "f", couleur: "#f0c400" },
  { l: "g", couleur: "#ef8a2e" }, { l: "h", couleur: "#e8262b" }, { l: "i", couleur: "#6b3f8f" },
  { l: "j", couleur: "#2e8b3a" }, { l: "k", couleur: "#0b62b0", sonDe: "c" },
  { l: "l", couleur: "#e8262b" }, { l: "m", couleur: "#0b62b0" }, { l: "n", couleur: "#f0c400" },
  { l: "o", couleur: "#ef8a2e", appli: "https://oooooorangeorignalotarie.netlify.app/", mots: 6, motsSon: true }, { l: "p", couleur: "#2e8b3a" }, { l: "q", couleur: "#0b62b0", sonDe: "c" },
  { l: "r", couleur: "#6b3f8f" }, { l: "s", couleur: "#2e8b3a" }, { l: "t", couleur: "#ef8a2e" },
  { l: "u", couleur: "#e8262b" }, { l: "v", couleur: "#0b62b0" }, { l: "w", couleur: "#ef8a2e" },
  { l: "x", couleur: "#e8262b" }, { l: "y", couleur: "#6b3f8f" }, { l: "z", couleur: "#f0c400" }
];
// Formes de bouche de Julie (lettres-img/bouche-*.jpg). En banque pour plus tard : ou, e-aigu (é), e-grave (è).
(function () {
  // Personnages de la forêt (PDF de Julie) : lettres-img/perso-*.png.
  const perso = "abcdefghijklmnopqrstuvwxyz";
  const b = { a: "a", b: "b", d: "d", e: "e", f: "f", i: "i", j: "j", l: "l", m: "m", n: "n", o: "o", p: "p", r: "r", s: "s", t: "t", u: "u", v: "v", y: "i", z: "z" };
  // Vidéos du son (histoire de la forêt) : lettres/[Lettre]/« a son.mp4 ».
  // sons : vidéos libres de droit, ouvertes à tous. sonsCode : vidéos qui demandent le code de la classe.
  const sons = "abcdehijkloqru", sonsCode = "fgmnpstvxyz"; // k et q : vidéo du c (même son)
  // Chansons de Karine (lettres/[Lettre]/« o chanson.mp4 », image : lettres-img/chanson-o.jpg) : demandent le code de la classe.
  const chansons = "io";
  window.LETTRES.forEach(function (x) { if (chansons.indexOf(x.l) >= 0) x.chanson = true; if (sons.indexOf(x.l) >= 0) x.son = true; if (sonsCode.indexOf(x.l) >= 0) x.son = x.sonCode = true; if (b[x.l]) x.bouche = "bouche-" + b[x.l] + ".jpg"; if (perso.indexOf(x.l) >= 0) x.personnage = "perso-" + x.l + ".png"; });
})();
// « C'est la lettre O » (Julie, 22 déc.) : dans la vidéo du son, la minuscule apparaît au-dessus de la vidéo,
// puis glisse sur le picto du son quand il est prêt. Pour ajouter une lettre, ajouter une ligne ici.
// couleur : couleur du fond de la vidéo. picto : seconde où le picto est en place. pose : où la lettre se pose
// [centre x, centre y, hauteur] dans la vidéo 1280×720. epais : épaississement du trait une fois posée.
// bouche : seconde où la forme de bouche est en place (c'est là qu'on demande « Qui fait le son ? »).
// carte : intérieur blanc de la carte du picto [x, y, largeur, hauteur] ; lettres-img/seul-x.png (picto effacé sauf la
// lettre, fait par code/outils/lettre-sur-picto/picto_seul.py) vient par-dessus en fondu.
// voix : true quand voix-son/lettre-x.mp3 (« C'est la lettre X ») existe.
// largeur, trace : forme de la lettre en police Tracé québécois, hauteur 1000. largeurMaj, traceMaj : la majuscule.
// haut, bas : hauteur et base de la minuscule par rapport à la majuscule.
window.LETTRES_SON = {
  b: { couleur: "#ef8935", picto: 22.1, bouche: 28.8, pose: [930, 176.5, 96], epais: 45, voix: true, carte: [833, 28, 314, 315],
    haut: 1.004, bas: 0.000, largeurMaj: 616, traceMaj: "M143 0Q337 0 443 139Q458 157 467 218Q467 334 306 448Q453 448 554 582Q616 677 616 754Q616 901 455 970Q325 1000 173 1000Q12 1000 12 963Q12 954 15 948Q9 887 9 776V763Q15 443 15 400V330Q15 294 0 27Q6 9 25 9H37Q39 9 39 12Q60 0 143 0ZM58 60Q73 371 73 415V476Q101 460 176 448Q328 389 391 291Q413 250 413 215Q413 140 270 76Q216 54 143 54H140Q105 54 58 60ZM67 548Q64 694 64 772Q64 887 70 939Q132 945 182 945Q465 945 524 857Q561 806 561 748Q561 672 476 573Q402 500 267 500H240Q176 500 73 539Q70 539 67 548Z",
    largeur: 558,
    trace: "M34 0Q60 0 62 34V99L56 223V249Q56 319 59 348Q130 312 193 312H198Q313 312 440 405Q558 488 558 627V629Q558 812 399 931Q300 1000 152 1000H125Q37 992 37 985Q14 973 14 895Q15 785 15 759L0 450Q4 394 4 368Q0 278 0 244V229Q6 123 6 104V34Q9 0 34 0ZM56 422V438Q56 472 71 762Q70 875 70 895Q70 940 78 940Q102 945 118 945H162Q376 945 475 763Q503 694 503 640V617Q503 486 340 406Q273 368 206 368H186Q114 368 65 416Q56 419 56 422Z" },
  o: { couleur: "#dd1700", picto: 4.5, bouche: 10.5, pose: [1056, 219, 47], epais: 105, voix: true, carte: [867, 28, 316, 316],
    haut: 0.721, bas: 0.000, largeurMaj: 675, traceMaj: "M347 0Q480 0 529 70Q622 159 669 425Q675 481 675 526V532Q675 832 456 964Q382 1000 319 1000Q134 1000 25 672Q0 566 0 493Q0 181 192 39Q269 0 347 0ZM55 493V502Q55 734 216 909Q260 945 310 945H334Q449 945 553 806Q620 689 620 541V514Q620 281 493 103Q450 55 356 55H347Q152 55 85 279Q55 365 55 493Z",
    largeur: 802,
    trace: "M456 0H462Q537 0 607 41Q614 53 616 74Q720 122 775 268Q802 351 802 433V439Q802 673 637 864Q504 1000 371 1000Q231 1000 109 876Q0 743 0 542V538Q0 257 179 97Q313 0 456 0ZM74 524V557Q74 741 186 852Q278 926 358 926H384Q505 926 639 747Q728 596 728 450V425Q728 246 609 151Q559 134 559 94Q505 74 470 74H445Q299 74 183 194Q74 328 74 524Z" },
  i: { couleur: "#686e76", picto: 10.7, bouche: 16.8, pose: [980.5, 239, 170], epais: 30, voix: true, carte: [833, 28, 315, 316],
    haut: 0.884, bas: 0.000, largeurMaj: 335, traceMaj: "M30 0H112Q311 0 311 21Q314 27 314 33Q310 60 287 60Q231 57 187 57H184L169 55Q169 60 163 60Q190 256 190 825V945Q305 942 305 936Q335 945 335 967Q335 1000 190 1000H94Q36 1000 36 970Q36 956 60 943L76 945H136V819Q136 247 109 55H36Q0 51 0 25Q8 0 30 0Z",
    largeur: 78,
    trace: "M43 0Q78 12 78 45Q69 88 40 88Q6 88 2 45Q7 0 43 0ZM36 195Q67 201 67 226Q62 333 62 369V391Q67 828 67 969Q61 1000 36 1000Q6 1000 6 959Q6 735 0 401Q0 348 6 241V236Q6 195 36 195Z" },
  u: { couleur: "#f7ad14", picto: 6.35, bouche: 12.4, pose: [1023, 232, 116], epais: 40, voix: true, carte: [936, 51, 288, 289],
    haut: 0.714, bas: 0.000, largeurMaj: 532, traceMaj: "M484 0Q514 0 514 91Q532 466 532 507Q532 884 346 976Q288 1000 249 1000Q60 1000 24 693Q10 551 0 43Q0 31 18 18H27Q58 18 58 107Q58 693 107 830Q148 945 246 945H259Q339 945 410 851Q477 739 477 507Q471 318 456 27Q461 0 484 0Z",
    largeur: 641,
    trace: "M586 0Q613 0 620 38V44L605 302Q605 515 641 941Q641 968 603 975Q563 975 563 895L557 818H554Q419 1000 284 1000H277Q136 1000 60 805Q2 700 2 399Q0 399 0 348V339Q0 260 23 36Q36 13 59 13Q91 13 95 53Q76 280 76 328V353Q76 604 109 736Q160 856 200 897Q228 924 266 924H292Q384 924 494 776Q544 679 544 663Q530 432 530 319Q542 13 554 13Q569 0 586 0Z" },
};
// true quand voix-son/qui-fait-le-son.mp3 existe.
window.VOIX_QUI = true;
window.videoChanson = function (x) { return "lettres/" + x.l.toUpperCase() + "/" + x.l + " chanson.mp4"; };
window.videoSon = function (x) { const l = x.sonDe || x.l; return "lettres/" + l.toUpperCase() + "/" + l + " son.mp4"; };
window.videoTrace = function (x, maj) {
  const M = x.l.toUpperCase();
  return maj ? "lettres/" + M + "/" + M + " majuscule.mp4" : "lettres/" + M + "/" + x.l + " minuscule.mp4";
};
// Outils liés depuis la page de lettre (fichiers à part). vois : jeu « Je le vois ».
window.OUTILS = Object.assign(window.OUTILS || {}, {
  vois: function (x) { return "je-le-vois.html?l=" + x.l; }
});

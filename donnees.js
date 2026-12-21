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
  const b = { a: "a", e: "e", f: "f", i: "i", j: "j", l: "l", m: "m", n: "n", o: "o", r: "r", s: "s", u: "u", v: "v", y: "i", z: "z" };
  // Vidéos du son (histoire de la forêt) : lettres/[Lettre]/« a son.mp4 ».
  // sons : vidéos libres de droit, ouvertes à tous. sonsCode : vidéos qui demandent le code de la classe.
  const sons = "abcdehijkloqr", sonsCode = "fgmnpstuvxyz"; // k et q : vidéo du c (même son)
  // Chansons de Karine (lettres/[Lettre]/« o chanson.mp4 », image : lettres-img/chanson-o.jpg) : demandent le code de la classe.
  const chansons = "io";
  window.LETTRES.forEach(function (x) { if (chansons.indexOf(x.l) >= 0) x.chanson = true; if (sons.indexOf(x.l) >= 0) x.son = true; if (sonsCode.indexOf(x.l) >= 0) x.son = x.sonCode = true; if (b[x.l]) x.bouche = "bouche-" + b[x.l] + ".jpg"; if (perso.indexOf(x.l) >= 0) x.personnage = "perso-" + x.l + ".png"; });
})();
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

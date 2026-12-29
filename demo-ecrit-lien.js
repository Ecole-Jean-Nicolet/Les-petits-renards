// Liens de la page de lettre (boutons « Un trait à la fois » sous le tracé minuscule et le tracé majuscule) vers la démonstration « J'écris ».
window.OUTILS = Object.assign(window.OUTILS || {}, {
  demo: function (x, maj) { return "demo-ecrit.html#" + (maj ? x.l.toUpperCase() : x.l); }
});

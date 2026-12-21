// Ajoute la pilule « Mon prénom » sur la page d'accueil (générateur de fiche : prenom.html).
// Fichier à part pour ne pas toucher app.js.
(function () {
  function ajouter() {
    const choix = document.querySelector(".accueil .choix");
    if (choix && !choix.querySelector(".pilule-prenom")) {
      const a = document.createElement("a");
      a.className = "pilule pilule-prenom";
      a.href = "prenom.html";
      a.textContent = "Mon prénom";
      choix.appendChild(a);
    }
  }
  new MutationObserver(ajouter).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", ajouter);
})();

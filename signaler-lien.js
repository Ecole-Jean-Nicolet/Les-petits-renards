// Petit lien discret « Signaler les bugs » en bas à droite de chaque page.
// Il ouvre le formulaire Google de Julie (réponses privées), avec la page déjà écrite dans « Page ».
(function () {
  const FORMULAIRE = "https://docs.google.com/forms/d/e/1FAIpQLSdlO7eFxH5OTe9fgp7Mh8VSkiAcxYTSigdq-DT0ozMnBdaNfQ/viewform";
  const CHAMP_PAGE = "entry.1699516736";
  function lien() {
    return FORMULAIRE + "?usp=pp_url&" + CHAMP_PAGE + "=" + encodeURIComponent(document.title + " — " + location.href + "  (rempli tout seul, rien à écrire ici)");
  }
  function ajouter() {
    if (document.getElementById("lien-signaler")) return;
    const a = document.createElement("a");
    a.id = "lien-signaler";
    a.textContent = "Signaler les bugs";
    a.href = FORMULAIRE;
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () { a.href = lien(); });
    a.style.cssText = "position:fixed;right:6px;bottom:4px;z-index:2147483000;" +
      "font:11px system-ui,sans-serif;color:#fff;opacity:.28;text-decoration:none;" +
      "padding:3px 6px;border-radius:6px;background:rgba(0,0,0,.25)";
    a.onmouseenter = function () { a.style.opacity = ".9"; };
    a.onmouseleave = function () { a.style.opacity = ".28"; };
    const st = document.createElement("style");
    st.textContent = "@media print{#lien-signaler{display:none!important}}";
    document.head.appendChild(st);
    document.body.appendChild(a);
  }
  if (document.body) ajouter(); else document.addEventListener("DOMContentLoaded", ajouter);
})();

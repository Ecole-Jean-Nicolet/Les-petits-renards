// Site de la classe : navigation par liens courts (#traits, #caverne, #caverne-avec-trait, etc.).
// Chaque page et chaque vidéo a son propre lien, qu'on peut coller dans SMART Notebook.
(function () {
  const app = document.getElementById("app");
  const lecteur = document.getElementById("lecteur");
  const grosJouer = document.getElementById("lecteur-jouer");
  const titreLecteur = document.getElementById("lecteur-titre");
  let pageCourante = "";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (chemin) => chemin.startsWith("blob:") ? chemin : chemin.split("/").map(encodeURIComponent).join("/");

  // Vidéos non libres de droit sur le site en ligne (window.SITE_CHIFFRE, dans chiffre.js) : le fichier « … .mp4.bin »
  // est chiffré (AES-GCM, clé tirée du code de la classe par PBKDF2) ; on le déchiffre ici avec le code tapé.
  // Format : sel (16 octets) | iv (12 octets) | données chiffrées.
  async function dechiffrer(url, code) {
    const r = await fetch(url);
    if (!r.ok) throw new Error("fichier");
    const b = new Uint8Array(await r.arrayBuffer());
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
    const cle = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b.slice(0, 16), iterations: 200000, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(16, 28) }, cle, b.slice(28));
    return URL.createObjectURL(new Blob([clair], { type: "video/mp4" }));
  }
  let codeTape = "";
  // Liens copiés : toujours l'adresse du site en ligne (même depuis l'aperçu de Claude).
  const SITE_EN_LIGNE = "https://ecole-jean-nicolet.github.io/Les-petits-renards/";
  const lienDe = (route) => SITE_EN_LIGNE + "#" + route;
  const dansCadre = window.self !== window.top;

  const haut = (retour) =>
    '<div class="haut">' +
    (retour ? '<a class="retour" href="#' + retour.route + '">← ' + esc(retour.nom) + "</a>" : "<span></span>") +
    '<a class="accueil-lien" href="#accueil"><span class="etoile">★</span> Page d\u2019accueil</a></div>';

  function pageAccueil() {
    return '<section class="accueil">' +
      '<video class="fond" src="medias/renard.mp4" autoplay muted loop playsinline></video>' +
      '<div class="texte">' +
      "<h1>Les petits renards<br>de Sophie</h1>" +
      '<div class="inspire">Inspiré d\u2019ABC boum! et de Raconte-moi l\u2019alphabet</div>' +
      '<div class="choix">' +
      '<a class="pilule" href="#traits">Traits de base</a>' +
      '<a class="pilule" href="#lettres">Sons et tracés des lettres</a>' +
      '<a class="pilule pilule-telecharger" href="telecharger.html">⬇ Télécharger le matériel</a>' +
      "</div></div></section>";
  }

  function mosaique(ici) {
    return '<div class="mosaique">' + TRAITS.map((t) =>
      '<a href="#' + t.id + '"' + (t.id === ici ? ' class="ici"' : "") + ">" +
      '<img src="affiches/' + t.affiches[0] + '.jpg" alt="' + esc(t.titre) + '" loading="lazy">' +
      '<span class="legende">' + esc(t.titre) + "</span></a>").join("") + "</div>";
  }

  function pageTraits() {
    return haut() + '<h2 class="titre-page">Vidéos des traits de base, inspirées d\u2019ABC boum!</h2>' + mosaique();
  }

  function pageTrait(t) {
    const seqs = videosDuTrait(t);
    return haut({ route: "traits", nom: "Traits de base" }) +
      '<div class="entete-trait"><div class="mot">' + esc(t.mot) + '</div><div class="nom">' + esc(t.titre) + "</div></div>" +
      '<div class="sequences">' +
      seqs.map((v) =>
        '<div class="carte">' +
        '<button class="vignette" data-video="' + v.id + '" aria-label="Jouer : ' + esc(v.nom) + '">' +
        '<img src="affiches/' + v.affiche + '.jpg" alt="Affiche : ' + esc(t.titre) + '">' +
        '<span class="jouer">▶</span></button>' +
        (seqs.length > 1 ? '<div class="nom-video">' + esc(v.nom) + "</div>" : "") +
        '<div class="actions">' +
        '<button class="bouton" data-lien="' + t.id + "-" + v.id + '">🔗 Copier le lien</button>' +
        '</div><div class="actions telecharger">' +
        '<a class="bouton" data-telecharger href="' + src(v.sans) + '" download>⬇ Télécharger sans trait</a>' +
        '<a class="bouton" data-telecharger href="' + src(v.avec) + '" download>⬇ Télécharger avec trait</a>' +
        "</div></div>").join("") +
      "</div>" +
      '<div class="mini">' + mosaique(t.id) + "</div>";
  }

  // Une vidéo de tracé de lettre seule, en boucle (pas de « Place ton crayon »).
  function sequenceTrace(x, maj) {
    return { sans: videoTrace(x, maj), avec: null, nom: maj ? x.l.toUpperCase() + " majuscule" : x.l + " minuscule",
      ratio: 1052 / 1744, couleur: ENCRE_LETTRES, debutAvec: 0, finSans: 0, vitesse: 1 };
  }

  // Vidéo du son de la lettre (format 16:9), en boucle.
  function sequenceSon(x) {
    return { sans: videoSon(x), chiffre: !!x.sonCode, avec: null, nom: "Le son du " + x.l, ratio: 16 / 9, couleur: ENCRE_LETTRES, debutAvec: 0, finSans: 0, vitesse: 1 };
  }

  // Encre des lettres : gris moyen, distinct du noir du tracé ABC boum! (Julie).
  const ENCRE_LETTRES = "#8c8c8c";

  // Chanson de Karine : joue une fois, puis le lecteur se réduit.
  function sequenceChanson(x) {
    return { sans: videoChanson(x), chiffre: true, avec: null, nom: "La chanson du " + x.l, ratio: 16 / 9, couleur: ENCRE_LETTRES, debutAvec: 0, finSans: 0, vitesse: 1, uneFois: true };
  }

  function pageLettres() {
    return haut() + '<h2 class="titre-page">Sons et tracés des lettres</h2>' +
      '<div class="grille-lettres">' + LETTRES.map((x) =>
        '<a href="#lettre-' + x.l + '">' + x.l + (x.sansMajuscule ? "" : " " + x.l.toUpperCase()) + "</a>").join("") +
      "</div>";
  }

  // Carte d'une lettre, disposée comme le cahier de Julie : « a A » encadré en haut,
  // puis J'entends, Je vois, J'écris. Lettres de « J'écris » : lettres avec symboles ABC boum! (SMART Notebook de Julie).
  function pageLettre(x) {
    const M = x.l.toUpperCase();
    const tuile = (contenu, attr, cls) => '<button class="tuile ' + (cls || "") + '" ' + (attr || "") + ">" + contenu + "</button>";
    const vide = (txt) => '<span class="a-venir">' + txt + "</span>";
    const lettre = (c) => '<span class="glyphe">' + c + "</span>";
    // t3, t4 : 2e ligne (« On l'entend » : chanson et application de vocabulaire, sous le personnage et la bouche).
    // t5 : bande des mots de vocabulaire du jeu (3e ligne, chaque mot ouvre le jeu).
    const rang = (icone, nom, t1, t2, t3, t4, t5) =>
      '<div class="rangee rangee-' + icone + (t3 ? " deux-lignes" : "") + (t5 ? " trois-lignes" : "") + '"><div class="tuile icone"><img src="lettres-img/icone-' + icone + '.png" alt=""><span>' + nom + "</span></div>" + t1 + t2 + (t3 || "") + (t4 || "") + (t5 || "") + "</div>";
    const trace = (maj) => (maj && x.sansMajuscule) ? tuile(vide("—"), "disabled", "inactive") :
      tuile('<img src="lettres-img/symboles/' + (maj ? "maj-" : "min-") + x.l + '.png" alt="' + (maj ? M : x.l) + ' avec ses symboles"><span class="mini-jouer">▶</span>',
        'data-trace="' + (maj ? "maj" : "min") + '"', "symboles");
    // Liens vers les outils en préparation (jeu « Je le vois », démonstration de « J'écris ») : « à venir » tant qu'ils n'existent pas.
    const outil = (nom, contenu, cls) => (window.OUTILS && OUTILS[nom]) ?
      '<a class="' + cls + '" href="' + OUTILS[nom](x) + '">' + contenu + "</a>" :
      '<button class="' + cls + '" data-bientot="' + nom + '">' + contenu + "</button>";
    return haut({ route: "lettres", nom: "Toutes les lettres" }) +
      '<div class="carte-lettre">' +
      '<div class="entete-cahier"><span class="cadre-lettre">' + x.l + (x.sansMajuscule ? "" : " " + M) + "</span></div>" +
      rang("entend", "J\u2019entends",
        tuile(x.personnage ? '<img src="lettres-img/' + x.personnage + '" alt="Personnage">' + (x.son ? '<span class="mini-jouer">▶</span>' : "") : vide("Personnage à venir"),
          x.son ? 'data-trace="son"' : 'data-bientot="son"'),
        tuile(x.bouche ? '<img src="lettres-img/' + x.bouche + '" alt="Bouche">' : vide("Bouche à venir"), 'data-bientot="bouche"'),
        x.chanson ? tuile('<img src="lettres-img/chanson-' + x.l + '.jpg" alt="Chanson"><span class="mini-jouer">♪</span>', 'data-trace="chanson"') : tuile(vide("♪<br>Chanson à venir"), 'data-bientot="chanson"'),
        x.appli ? '<a class="tuile" href="' + x.appli + '" target="_blank" rel="noopener"><img src="lettres-img/jeu-' + x.l + '.jpg" alt="Jeu des mots"><span class="mini-jouer">▶</span></a>' : tuile(vide("Jeu des mots<br>à venir"), 'data-bientot="appli"'),
        x.appli && x.mots ? '<div class="mots">' + Array.from({ length: x.mots }, (_, i) =>
          x.motsSon ? '<button class="mot-son" data-mot="mots-son/' + x.l + "-" + (i + 1) + '.mp3"><img src="lettres-img/mot-' + x.l + "-" + (i + 1) + '.jpg" alt=""></button>' :
          '<a href="' + x.appli + '" target="_blank" rel="noopener"><img src="lettres-img/mot-' + x.l + "-" + (i + 1) + '.jpg" alt=""></a>').join("") + "</div>" : "") +
      rang("voit", "Je vois", outil("vois", lettre(x.l) + (x.sansMajuscule ? "" : lettre(M)) + '<span class="mini-jouer">▶</span>', "tuile vois-groupe"), "") +
      rang("ecrit", "J\u2019écris", trace(false), trace(true),
        null, null, outil("demo", "✏️ Voir comment on trace, un trait à la fois", "bande-demo")) +
      "</div>" +
      // Liens directs à copier (pour un document ou un SMART Notebook).
      '<div class="liens-lettre">' +
      '<button class="bouton" data-lien="lettre-' + x.l + '">🔗 Lien de cette page</button>' +
      (x.son ? '<button class="bouton" data-lien="lettre-' + x.l + '-son">🔗 Lien de la vidéo du son</button>' : "") +
      (x.chanson ? '<button class="bouton" data-lien="lettre-' + x.l + '-chanson">🔗 Lien de la chanson</button>' : "") +
      '<button class="bouton" data-lien="lettre-' + x.l + '-min">🔗 Lien du tracé ' + x.l + "</button>" +
      (x.sansMajuscule ? "" : '<button class="bouton" data-lien="lettre-' + x.l + '-maj">🔗 Lien du tracé ' + M + "</button>") +
      "</div>" +
      '<div class="mini-lettres">' + LETTRES.map((y) =>
        '<a href="#lettre-' + y.l + '"' + (y === x ? ' class="ici"' : "") + ">" + (y.sansMajuscule ? "" : y.l.toUpperCase()) + y.l + "</a>").join("") + "</div>";
  }


  // Lecteur agrandi : la vidéo sans trait, puis « Place ton crayon ! », puis la vidéo avec trait,
  // en boucle jusqu'à ce qu'on appuie sur « Réduire ». Deux lecteurs superposés : la vidéo avec trait
  // est déjà chargée pendant que la première joue, donc on passe de l'une à l'autre sans clignement.
  const vSans = document.getElementById("video-sans");
  const vAvec = document.getElementById("video-avec");
  const crayon = document.getElementById("lecteur-crayon");
  const voile = document.getElementById("voile");
  const anneau = document.getElementById("anneau");
  const point = document.getElementById("point");
  const ecran = document.querySelector(".ecran");

  // « Place ton crayon ! » : tout pâlit sauf le personnage, entouré d'un anneau qui pulse.
  // Le message se place loin du personnage pour ne pas le cacher.
  function montrerCrayon() {
    const [x, y, r] = seq.perso || [0.5, 0.5, 0.2];
    const w = ecran.clientWidth, rp = r * w;
    voile.style.background = "radial-gradient(circle at " + x * 100 + "% " + y * 100 + "%, transparent " + rp + "px, rgba(255,255,255,.92) " + (rp + 24) + "px)";
    const [ax, ay, ar] = seq.anneau || [x, y, r];
    anneau.style.left = ax * 100 + "%"; anneau.style.top = ay * 100 + "%";
    anneau.style.width = anneau.style.height = 2 * ar * w + "px";
    crayon.style.top = (y < 0.5 ? 86 : 11) + "%";
    if (seq.point) {
      point.style.left = seq.point[0] * 100 + "%"; point.style.top = seq.point[1] * 100 + "%";
      point.style.width = point.style.height = Math.max(10, (34 / 1010) * w) + "px";
    }
    [crayon, voile, anneau].concat(seq.point ? [point] : []).forEach((e) => e.classList.add("visible"));
  }
  function cacherCrayon() { [crayon, voile, anneau, point].forEach((e) => e.classList.remove("visible")); }
  let seq = null, active = vSans, minuterie = null, coupe = false;

  function montrer(v) {
    active = v;
    vSans.classList.toggle("visible", v === vSans);
    vAvec.classList.toggle("visible", v === vAvec);
  }
  function jouer() {
    grosJouer.hidden = true;
    coupe = false;
    active.playbackRate = (seq && seq.vitesse) || 1;
    const p = active.play();
    if (p && p.catch) p.catch(() => { grosJouer.hidden = false; });
  }
  // iOS ne laisse jouer une vidéo avec son qu'après un toucher : pendant ce toucher, on démarre et on
  // arrête aussitôt la 2e vidéo (dans le même instant, donc sans aucun son) pour la « réveiller ».
  function deverrouiller() {
    const p = vAvec.play();
    vAvec.pause();
    if (p && p.catch) p.catch(() => {});
  }
  // Affiche l'image de départ de la vidéo avec trait (le personnage à son point de départ).
  // iOS n'affiche rien tant qu'une vidéo n'a pas joué : on la fait jouer un instant, sans le son.
  function preparerAvec(pret) {
    vAvec.muted = true;
    vAvec.currentTime = seq.debutAvec;
    let fini = false;
    const arreter = () => {
      if (fini) return; fini = true;
      vAvec.pause();
      vAvec.currentTime = seq.debutAvec;
      vAvec.muted = false;
      pret();
    };
    const p = vAvec.play();
    vAvec.addEventListener("playing", arreter, { once: true });
    if (p && p.catch) p.catch(arreter);
    setTimeout(arreter, 1500);
  }
  function ouvrir(v, routeRetour, toucher) {
    if (v.chiffre && window.SITE_CHIFFRE && !v.sans.startsWith("blob:")) {
      message("Ouverture de la vidéo…");
      dechiffrer(src(v.sans) + ".bin", codeTape)
        .then((url) => { v.sans = url; ouvrir(v, routeRetour, toucher); })
        .catch(() => message("Impossible d\u2019ouvrir cette vidéo."));
      return;
    }
    lecteur.dataset.retour = routeRetour;
    seq = v;
    clearTimeout(minuterie);
    cacherCrayon();
    titreLecteur.textContent = v.nom;
    ecran.style.setProperty("--ar", v.ratio || 1010 / 1362);
    vSans.src = src(v.sans);
    if (v.avec) vAvec.src = src(v.avec) + (v.debutAvec ? "#t=" + v.debutAvec : "");
    else vAvec.removeAttribute("src");
    montrer(vSans);
    lecteur.classList.remove("ferme");
    lecteur.hidden = false;
    effacer();
    if (toucher && v.avec) deverrouiller();
    jouer();
  }
  function fermer(changerLien) {
    if (lecteur.hidden) return;
    clearTimeout(minuterie);
    vSans.pause(); vAvec.pause();
    lecteur.classList.add("ferme");
    setTimeout(() => {
      lecteur.hidden = true;
      cacherCrayon();
      [vSans, vAvec].forEach((x) => { x.removeAttribute("src"); x.load(); });
    }, 300);
    if (changerLien && lecteur.dataset.retour) history.replaceState(null, "", "#" + lecteur.dataset.retour);
  }
  // Fin de la vidéo sans trait : on n'attend pas que tout s'efface (finSans), on passe au crayon.
  function surveiller() {
    if (!lecteur.hidden && active === vSans && !vSans.paused && seq && seq.finSans && vSans.currentTime >= seq.finSans) {
      coupe = true;
      vSans.pause();
      vSans.dispatchEvent(new Event("ended"));
    }
    requestAnimationFrame(surveiller);
  }
  requestAnimationFrame(surveiller);
  vSans.addEventListener("ended", () => {
    if (seq.uneFois) { fermer(true); return; }
    if (!seq.avec) { effacer(); vSans.currentTime = 0; jouer(); return; }
    preparerAvec(() => {
      montrer(vAvec);
      montrerCrayon();
      minuterie = setTimeout(() => { cacherCrayon(); jouer(); }, 3000);
    });
  });
  vAvec.addEventListener("ended", () => {
    effacer();
    vSans.currentTime = 0;
    montrer(vSans);
    jouer();
  });
  // L'encre : quand l'enfant trace directement sur l'écran avec son doigt, son trait apparaît de la couleur de l'affiche.
  // Il s'efface quand la séquence recommence, ou avec le bouton « Effacer ».
  const encre = document.getElementById("encre");
  const ctx = encre.getContext("2d");
  let dernier = null;
  function ajusterEncre() {
    const r = window.devicePixelRatio || 1;
    encre.width = ecran.clientWidth * r; encre.height = ecran.clientHeight * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  function effacer() { ajusterEncre(); }
  function pos(e) { const b = encre.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
  encre.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (encre.width !== Math.round(ecran.clientWidth * (window.devicePixelRatio || 1))) ajusterEncre();
    dernier = pos(e);
    try { encre.setPointerCapture(e.pointerId); } catch (_) {}
    trait(dernier, dernier);
  });
  encre.addEventListener("pointermove", (e) => { if (!dernier) return; const p = pos(e); trait(dernier, p); dernier = p; });
  ["pointerup", "pointercancel", "pointerleave"].forEach((n) => encre.addEventListener(n, () => { dernier = null; }));
  function trait(a, b) {
    ctx.strokeStyle = (seq && seq.couleur) || "#e62828";
    ctx.lineWidth = Math.max(8, ecran.clientWidth * 34 / 1010);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  document.getElementById("lecteur-effacer").addEventListener("click", effacer);

  // On peut tracer directement sur l'écran (ou sur un plexiglas) : toucher la vidéo ne fait rien.
  // La pause se fait seulement avec le bouton sous la vidéo.
  const boutonPause = document.getElementById("lecteur-pause");
  boutonPause.addEventListener("click", () => {
    if (crayon.classList.contains("visible")) return;
    // En pause, l'image reste libre (pas de gros bouton au milieu) pour montrer quelque chose aux élèves (Julie).
    if (active.paused) jouer(); else active.pause();
  });
  [vSans, vAvec].forEach((v) => {
    v.addEventListener("play", () => { boutonPause.textContent = "⏸ Pause"; });
    v.addEventListener("pause", () => { if (!v.ended && !coupe && v === active) boutonPause.textContent = "▶ Jouer"; });
  });
  grosJouer.addEventListener("click", (e) => { e.stopPropagation(); if (seq && seq.avec) deverrouiller(); jouer(); });
  document.getElementById("lecteur-fermer").addEventListener("click", () => fermer(true));
  lecteur.addEventListener("click", (e) => { if (e.target === lecteur) fermer(true); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermer(true); });

  function message(txt) {
    const m = document.getElementById("message");
    m.textContent = txt; m.hidden = false;
    clearTimeout(message.t); message.t = setTimeout(() => (m.hidden = true), 3500);
  }

  // Mots du jeu de vocabulaire : toucher un mot le fait dire (enregistrements du jeu de l'ergothérapeute).
  const voixMot = new Audio();
  app.addEventListener("click", (e) => {
    const mot = e.target.closest("[data-mot]");
    if (mot) { voixMot.src = mot.dataset.mot; voixMot.currentTime = 0; voixMot.play().catch(() => {}); return; }
    const tr = e.target.closest("[data-trace]");
    if (tr) {
      history.replaceState(null, "", "#" + pageCourante + "-" + tr.dataset.trace);
      afficher(true);
      return;
    }
    const bt = e.target.closest("[data-bientot]");
    if (bt) { message({ son: "La vidéo du son et la chanson arrivent bientôt.", personnage: "La vidéo du personnage arrive bientôt.", bouche: "La forme de la bouche arrive bientôt.", chanson: "La chanson de cette lettre arrive bientôt.", vois: "Le jeu « Je le vois » arrive bientôt.", demo: "La démonstration du tracé arrive bientôt.", appli: "Le jeu des mots de vocabulaire arrive bientôt." }[bt.dataset.bientot]); return; }
    const vig = e.target.closest("[data-video]");
    if (vig) {
      history.replaceState(null, "", "#" + pageCourante + "-" + vig.dataset.video);
      afficher(true);
      return;
    }
    if (e.target.closest("[data-telecharger]") && dansCadre) {
      e.preventDefault();
      message("Le téléchargement fonctionnera sur le site en ligne (l\u2019aperçu de Claude le bloque).");
      return;
    }
    const b = e.target.closest("[data-lien]");
    if (b) {
      const url = lienDe(b.dataset.lien);
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject())
        .then(() => message("Lien copié : " + url))
        .catch(() => message(url));
    }
  });

  // Code de la classe : les vidéos qui ne sont pas libres de droit demandent le code À CHAQUE ouverture (Julie).
  // Le bon code donne un seul passage, pour la vidéo demandée.
  // Le code n'est pas écrit en clair ici : seulement son empreinte SHA-256.
  const CODE_EMPREINTE = "096012b7ebcaf56d1d63b2784d2b2bbdeae080d72ad6bd1b9f7018e62a3c37d0";
  const empreinte = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))))
    .map((o) => o.toString(16).padStart(2, "0")).join("");
  let passage = false;
  try { localStorage.removeItem("codeClasse"); } catch (e) {}
  const codeOk = () => { if (passage) { passage = false; return true; } return false; };
  function demanderCode() {
    const lien = location.hash;
    const f = document.createElement("div");
    f.className = "fenetre-code";
    f.innerHTML = '<form><p>Cette vidéo est réservée à la classe.<br>Écris le code :</p>' +
      '<input type="tel" inputmode="numeric" autocomplete="off" maxlength="6"><p class="erreur" hidden>Ce n\u2019est pas le bon code.</p>' +
      '<div><button type="button" class="annuler">Annuler</button><button type="submit">Ouvrir</button></div></form>';
    document.body.appendChild(f);
    const champ = f.querySelector("input");
    setTimeout(() => champ.focus(), 50);
    f.querySelector(".annuler").onclick = () => f.remove();
    f.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      if (await empreinte(champ.value.trim()) !== CODE_EMPREINTE) { f.querySelector(".erreur").hidden = false; champ.value = ""; return; }
      passage = true; codeTape = champ.value.trim();
      f.remove();
      history.replaceState(null, "", lien);
      afficher(true);
    };
  }

  function afficher(toucher) {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    let html, page = h, aOuvrir = null;
    const t = TRAITS.find((x) => h === x.id || h.startsWith(x.id + "-"));
    if (t) {
      html = pageTrait(t); page = t.id;
      if (h !== t.id) aOuvrir = videosDuTrait(t).find((v) => t.id + "-" + v.id === h);
    } else if (h.startsWith("lettre-")) {
      let [, l, quoi] = h.match(/^lettre-([a-z])(?:-(maj|min|son|chanson))?$/) || [];
      const x = LETTRES.find((y) => y.l === l);
      if (!x) { location.hash = "#lettres"; return; }
      html = pageLettre(x); page = "lettre-" + l;
      if (quoi === "son" && x.son) {
        if (x.sonCode && !codeOk()) { demanderCode(); quoi = null; history.replaceState(null, "", "#" + page); }
        else aOuvrir = sequenceSon(x);
      }
      else if (quoi === "chanson" && x.chanson) {
        if (!codeOk()) { demanderCode(); quoi = null; history.replaceState(null, "", "#" + page); }
        else aOuvrir = sequenceChanson(x);
      }
      else if (quoi && quoi !== "son" && quoi !== "chanson") aOuvrir = sequenceTrace(x, quoi === "maj");
    } else if (h === "traits") html = pageTraits();
    else if (h === "lettres") html = pageLettres();
    else { html = pageAccueil(); page = "accueil"; }

    if (page !== pageCourante || !app.innerHTML) {
      app.innerHTML = html;
      pageCourante = page;
      window.scrollTo(0, 0);
    }
    if (aOuvrir) { if (lecteur.hidden || seq !== null && seq.sans !== aOuvrir.sans) ouvrir(aOuvrir, page, toucher === true); }
    else fermer(false);
  }

  window.addEventListener("hashchange", () => afficher(false));
  afficher();
})();

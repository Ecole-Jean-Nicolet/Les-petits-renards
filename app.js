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
    return { sans: videoSon(x), chiffre: !!x.sonCode, avec: null, nom: "Le son du " + x.l, lettre: x.l, ratio: 16 / 9, couleur: ENCRE_LETTRES, debutAvec: 0, finSans: 0, vitesse: 1 };
  }

  // Encre des lettres : gris moyen, distinct du noir du tracé ABC boum! (Julie).
  const ENCRE_LETTRES = "#8c8c8c";

  // Chanson de Karine : joue une fois, puis le lecteur se réduit.
  function sequenceChanson(x) {
    return { sans: videoChanson(x), chiffre: true, avec: null, nom: "La chanson du " + x.l, ratio: 16 / 9, couleur: ENCRE_LETTRES, debutAvec: 0, finSans: 0, vitesse: 1, uneFois: true };
  }

  const CAHIERS = [["minuscules", "Cahier des minuscules"], ["majuscules", "Cahier des majuscules"]].map(([f, n]) =>
    '<a class="bouton" href="cahiers/cahier-' + f + '.pdf" download="' + n + '.pdf">⬇ ' + n + "</a>").join("");
  function pageLettres() {
    return haut() + '<h2 class="titre-page">Sons et tracés des lettres</h2>' +
      '<div class="grille-lettres">' + LETTRES.map((x) =>
        '<a href="#lettre-' + x.l + '">' + x.l + (x.sansMajuscule ? "" : " " + x.l.toUpperCase()) + "</a>").join("") +
      "</div>" +
      // Toutes les pages d'écriture, en 2 fichiers (Julie, 31 déc.).
      '<div class="liens-lettre cahiers"><span>Pages d\u2019écriture à imprimer :</span>' + CAHIERS + "</div>";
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
      tuile('<img src="lettres-img/symboles/' + (maj ? "maj-" : "min-") + x.l + '.png?v=0104" alt="' + (maj ? M : x.l) + ' avec ses symboles"><span class="mini-jouer">▶</span>',
        'data-trace="' + (maj ? "maj" : "min") + '"', "symboles");
    // Liens vers les outils en préparation (jeu « Je le vois », démonstration de « J'écris ») : « à venir » tant qu'ils n'existent pas.
    const outil = (nom, contenu, cls) => (window.OUTILS && OUTILS[nom]) ?
      '<a class="' + cls + '" href="' + OUTILS[nom](x) + '">' + contenu + "</a>" :
      '<button class="' + cls + '" data-bientot="' + nom + '">' + contenu + "</button>";
    const demo = (maj) => '<a class="bouton-demo" href="' + OUTILS.demo(x, maj) + '" aria-label="' + (maj ? M + " majuscule" : x.l + " minuscule") +
      ', un trait à la fois">✏️ <b>' + (maj ? M : x.l) + "</b></a>";
    const imprimer = (c) => '<a class="bouton-demo" href="imprimer-lettre.html#' + c + '" aria-label="Page d\u2019écriture à imprimer, ' + c + (c === M ? " majuscule" : " minuscule") + '">🖨️ <b>' + c + "</b></a>";
    return haut({ route: "lettres", nom: "Toutes les lettres" }) +
      '<div class="carte-lettre">' +
      '<div class="entete-cahier"><span class="cadre-lettre">' + x.l + (x.sansMajuscule ? "" : " " + M) + "</span></div>" +
      rang("entend", "J\u2019entends",
        tuile(x.personnage ? '<img src="lettres-img/' + x.personnage + '?v=3112" alt="Personnage">' + (x.son ? '<span class="mini-jouer">▶</span>' : "") : vide("Personnage à venir"),
          x.son ? 'data-trace="son"' : 'data-bientot="son"'),
        tuile(x.bouche ? '<img src="lettres-img/' + x.bouche + '" alt="Bouche">' + (x.boucheSon ? '<span class="mini-jouer">▶</span>' : "") : vide(x.l === "h" ? "Pas de bouche :<br>le h est muet" : "Bouche à venir"), x.boucheSon ? 'data-bouche="bouches-son/' + x.boucheSon + '.mp4?v=3112" aria-label="Entendre le son et voir la bouche bouger"' : 'data-bientot="' + (x.l === "h" ? "muet" : "bouche") + '"'),
        x.chanson ? tuile('<img src="lettres-img/chanson-' + x.l + '.jpg" alt="Chanson"><span class="mini-jouer">♪</span>', 'data-trace="chanson"') : tuile(vide("♪<br>Chanson à venir"), 'data-bientot="chanson"'),
        x.appli ? '<a class="tuile" href="' + x.appli + '" target="_blank" rel="noopener"><img src="lettres-img/jeu-' + x.l + '.jpg" alt="Jeu des mots"><span class="mini-jouer">▶</span></a>' : tuile(vide("Jeu des mots<br>à venir"), 'data-bientot="appli"'),
        x.appli && x.mots ? '<div class="mots">' + Array.from({ length: x.mots }, (_, i) =>
          x.motsSon ? '<button class="mot-son" data-mot="mots-son/' + x.l + "-" + (i + 1) + '.mp3"><img src="lettres-img/mot-' + x.l + "-" + (i + 1) + '.jpg" alt=""></button>' :
          '<a href="' + x.appli + '" target="_blank" rel="noopener"><img src="lettres-img/mot-' + x.l + "-" + (i + 1) + '.jpg" alt=""></a>').join("") + "</div>" : "") +
      rang("voit", "Je vois", outil("vois", lettre(x.l) + (x.sansMajuscule ? "" : lettre(M)) + '<span class="mini-jouer">▶</span>', "tuile vois-groupe"), "") +
      rang("ecrit", "J\u2019écris", trace(false), trace(true),
        // Démonstration « un trait à la fois » : un bouton sous chaque tracé (minuscule, majuscule).
        '<span class="nom-demo">Un trait<br>à la fois</span>',
        demo(false), (x.sansMajuscule ? "" : demo(true)) +
        // Page d'écriture à imprimer, minuscule et majuscule (Julie, 31 déc.) ; pas de page pour le é.
        (x.sansMajuscule ? "" : '<span class="nom-demo">Page à<br>imprimer</span>' + imprimer(x.l) + imprimer(M))) +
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
    const t = ++tour;
    let fini = false;
    const arreter = () => {
      if (fini) return; fini = true;
      if (t !== tour) { vAvec.muted = false; return; } // on a bougé la bande de lecture (ou fermé) entre-temps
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
  // Vidéo du son avec la lettre (LETTRES_SON dans donnees.js) :
  // 1) « C'est la lettre O » : la majuscule et la minuscule apparaissent dans l'espace noir au-dessus de la vidéo ;
  // 2) la vidéo part ; 3) quand le picto est prêt, elle s'arrête et une copie de la minuscule glisse dessus (les deux
  // lettres restent en haut) ; 4) le picto s'efface sauf la lettre, qui grossit puis rapetisse, et le picto revient ;
  // 5) la lettre de couleur reste sur le picto jusqu'à la fin (Julie, 27 déc.) et la vidéo continue ; 6) une fois la bouche en place, « Qui fait le son ? »
  // (si la voix existe), puis la suite.
  const boite = document.querySelector(".lecteur-boite");
  const lettre = document.getElementById("lettre-son");
  const majuscule = document.getElementById("majuscule-son");
  const pictoSeul = document.getElementById("picto-seul");
  const pictoLettre = pictoSeul.querySelector("img");
  const ESPACE = 275; // entre la majuscule et la minuscule, en millièmes de la hauteur de la majuscule
  const voix = new Audio();
  let ls = null, etape = "", pauseVoulue = false, tour = 0, tourForme = 0, gestesVideo = [], redit = false;
  // ou : "haut" (à côté de la majuscule), "pose" (sur la lettre du picto) ou "grand" (remplit la carte du picto).
  function placerLettre(ou) {
    const w = ecran.offsetWidth, x0 = ecran.offsetLeft, y0 = ecran.offsetTop;
    // Une lettre qui descend sous la ligne (g, j, p, q, y) : les deux rapetissent pour ne pas toucher la vidéo.
    const descente = ls.bas < -0.05 ? -ls.bas : 0;
    const hautMaj = y0 * 0.8 / (1 + descente), largeMaj = hautMaj * ls.largeurMaj / 1000, sol = y0 * 0.9 - descente * hautMaj;
    const haut = hautMaj * ls.haut, large = haut * ls.largeur / 1000, espace = hautMaj * ESPACE / 1000;
    const gauche = x0 + (w - largeMaj - espace - large) / 2;
    majuscule.style.left = gauche + "px"; majuscule.style.top = sol - hautMaj + "px";
    majuscule.style.width = largeMaj + "px"; majuscule.style.height = hautMaj + "px";
    lettre.style.width = large + "px"; lettre.style.height = haut + "px";
    let x = gauche + largeMaj + espace, y = sol - ls.bas * hautMaj - haut, k = 1;
    const [px, py, ph] = ls.pose, [cx, cy, cl, ch] = ls.carte;
    // Agrandissement qui remplit environ les trois quarts de la carte, épaisseur du trait comprise
    // (« remplir » : une autre part, quand la lettre du picto est déjà aussi grande que ça, comme le h).
    const zoom = ou === "grand" ? (ls.remplir || 0.76) * ch / (ph * (1 + (ls.police && !ls.forme ? 24 : ls.epais) / 1000)) : 1;
    if (ou !== "haut") {
      const u = w / 1280, h = ph * u * zoom;
      const mx = ou === "grand" ? cx + cl / 2 : px, my = ou === "grand" ? cy + ch / 2 : py;
      k = h / haut;
      x = x0 + mx * u - large * k / 2; y = y0 + my * u - h / 2;
    }
    lettre.style.transform = "translate(" + x + "px," + y + "px) scale(" + k + ")";
    // La lettre noire du picto grossit en même temps, autour du même centre.
    pictoLettre.style.transformOrigin = (px - cx) / cl * 100 + "% " + (py - cy) / ch * 100 + "%";
    pictoLettre.style.transform = ou === "grand" ? "translate(" + ((cx - px) / cl + 0.5) * 100 + "%," + ((cy - py) / ch + 0.5) * 100 + "%) scale(" + zoom + ")" : "none";
    // Même épaisseur de trait que la majuscule en haut ; épaissi une fois sur le picto.
    const e = ou === "haut" || (ou === "grand" && ls.police && !ls.forme) ? 24 : ls.epais;
    lettre.querySelector(".encre-lettre").style.strokeWidth = e;
    lettre.querySelector(".bord").style.strokeWidth = e + 56;
  }
  // Une lettre qui a une « forme » (outils/lettre-sur-picto/forme_picto.py) passe de la forme de la police (t = 0)
  // à la forme exacte de la lettre du picto (t = 1). Safari ne sait pas animer un tracé en CSS : on le redessine.
  function formerLettre(t) {
    if (!ls.forme) return;
    const d = ls.forme.map(([police, picto]) => "M" + police.map((v, i) => (v + (picto[i] - v) * t).toFixed(1)).join(" ") + "Z").join("");
    lettre.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
  }
  // Dans l'autre sens (versPolice) : la lettre du picto redevient celle de la police.
  function changerForme(duree, versPolice) {
    const l = ls, debut = performance.now(), n = ++tourForme;
    (function pas() {
      if (ls !== l || n !== tourForme || etape !== "glisse") return;
      const t = Math.min(1, (performance.now() - debut) / duree);
      const u = (1 - Math.cos(Math.PI * t)) / 2;
      formerLettre(versPolice ? 1 - u : u);
      if (t < 1) requestAnimationFrame(pas);
    })();
  }
  // Joue un enregistrement, puis appelle la suite (même si le son ne part pas). Sans enregistrement : on attend.
  function dire(fichier, attente, suite) {
    const t = ++tour;
    let fini = false;
    const fin = () => { if (fini || t !== tour) return; fini = true; suite(); };
    if (!fichier) { minuterie = setTimeout(fin, attente); return; }
    voix.src = fichier;
    voix.onended = () => { minuterie = setTimeout(fin, 350); };
    voix.onerror = () => { minuterie = setTimeout(fin, attente); };
    const p = voix.play();
    if (p && p.catch) p.catch(() => { if (t === tour) minuterie = setTimeout(fin, attente); });
  }
  function arreterVideo() { coupe = true; vSans.pause(); }
  function repartir() { if (pauseVoulue) { pauseVoulue = false; coupe = false; } else jouer(); }
  function commencerLettre() {
    etape = "debut";
    pauseVoulue = false;
    gestesVideo = [];
    redit = false;
    boutonPause.textContent = "⏸ Pause";
    lettre.style.transition = "none";
    lettre.classList.remove("visible", "posee");
    majuscule.classList.remove("visible", "clignote");
    pictoSeul.classList.remove("visible");
    pictoLettre.style.opacity = 1;
    pictoSeul.style.background = ls.police === true ? "#fff" : ls.police || "";
    // « coins » (LETTRES_SON) : carte penchée ; l'effacement du picto suit ses coins (pixels de la vidéo 1280×720).
    pictoSeul.style.clipPath = pictoSeul.style.webkitClipPath = ls.coins ? "polygon(" + ls.coins.map(([x, y]) => (x - ls.carte[0]) / ls.carte[2] * 100 + "% " + (y - ls.carte[1]) / ls.carte[3] * 100 + "%").join(",") + ")" : "";
    pictoLettre.src = "lettres-img/seul-" + seq.lettre + ".png";
    ["left", "top", "width", "height"].forEach((c, i) => { pictoSeul.style[c] = ls.carte[i] / (i % 2 ? 7.2 : 12.8) + "%"; });
    majuscule.innerHTML = '<svg viewBox="0 0 ' + ls.largeurMaj + ' 1000"><path d="' + ls.traceMaj + '" fill="' + ls.couleur + '" stroke="' + ls.couleur + '" stroke-width="24" stroke-linejoin="round"></path>' +
      '<path transform="translate(' + (ls.largeurMaj + ESPACE) + " " + 1000 * (1 - ls.haut - ls.bas) + ") scale(" + ls.haut + ')" d="' + ls.trace + '" fill="' + ls.couleur + '" stroke="' + ls.couleur + '" stroke-width="24" stroke-linejoin="round"></path></svg>';
    // Marge autour de la lettre : sur iPhone, ce qui dépasse du cadre est coupé (bord blanc, forme plus large du picto).
    const M = 250, L = ls.largeur;
    lettre.innerHTML = '<svg style="position:absolute;left:' + -100 * M / L + "%;top:" + -M / 10 + "%;width:" + 100 * (L + 2 * M) / L + "%;height:" + (1000 + 2 * M) / 10 + '%" viewBox="' + [-M, -M, L + 2 * M, 1000 + 2 * M].join(" ") + '"><path class="bord" d="' + ls.trace + '"></path><path class="encre-lettre" d="' + ls.trace + '" fill="' + ls.couleur + '" stroke="' + ls.couleur + '" stroke-width="0" stroke-linejoin="round"></path></svg>';
    placerLettre("haut");
    void majuscule.offsetWidth;
    majuscule.classList.add("visible");
    dire(ls.voix ? "voix-son/lettre-" + seq.lettre + ".mp3" : null, 2200, () => { etape = "picto"; repartir(); });
  }
  // Suite de gestes : [attente en ms, geste], l'un après l'autre.
  function enchainer(gestes) {
    if (!gestes.length) return;
    minuterie = setTimeout(() => { gestes[0][1](); enchainer(gestes.slice(1)); }, gestes[0][0]);
  }
  // « tenue » (LETTRES_SON) : l'image du picto dure assez longtemps dans la vidéo, avec la musique et les bruitages.
  // La vidéo ne s'arrête pas (Julie : la musique ne doit jamais arrêter) et les gestes suivent son temps (surveiller).
  function glisserLettre() {
    etape = "glisse";
    if (!ls.tenue) arreterVideo();
    const bord = lettre.querySelector(".bord");
    // La copie part de la minuscule, qui reste en haut.
    lettre.style.transition = "none";
    lettre.classList.add("visible");
    void lettre.offsetWidth;
    lettre.style.transition = "transform 1.6s ease-in-out, opacity .8s";
    lettre.querySelectorAll("path").forEach((p) => { p.style.transition = "stroke-width 1.6s ease-in-out, opacity .3s"; });
    placerLettre("pose");
    changerForme(1500);
    // Bruitages : un seul fichier calé sur les gestes ci-dessous (code/outils/lettre-sur-picto/bruitages.py).
    tour++;
    voix.onended = voix.onerror = null;
    if (!ls.tenue) {
      voix.src = "voix-son/bruitages.mp3";
      const p = voix.play();
      if (p && p.catch) p.catch(() => {});
    }
    // Bord blanc seulement en chemin : la lettre a la couleur du fond de la vidéo, sans lui on ne la verrait plus.
    // Il disparaît en arrivant sur le picto (Julie).
    bord.style.opacity = 1;
    const gestes = gestesLettre();
    if (!ls.tenue) { enchainer(gestes); return; }
    gestesVideo = gestesDates(gestes);
  }
  // Les gestes de la lettre sur le picto. Si on change ces durées, changer aussi recalerLettre (bande de lecture).
  function gestesLettre() {
    const bord = lettre.querySelector(".bord");
    // « police » (LETTRES_SON) : en grossissant, la lettre du picto prend la forme du Tracé québécois, puis elle revient
    // à celle du picto en rapetissant (Julie). La lettre noire de dessous est cachée pendant ce temps.
    // Sans « forme » (i, o, u), la lettre de couleur est déjà celle de la police : seul son trait s'amincit (placerLettre).
    // « police » peut être la couleur du papier du picto, quand il n'est pas tout à fait blanc (b, i, o, u).
    const enPolice = ls.police;
    return [
      [800, () => { bord.style.opacity = 0; }],
      [800, () => { lettre.classList.add("posee"); }],
      [600, () => { pictoSeul.classList.add("visible"); }],       // 2,2 s : le picto s'efface, sauf la lettre
      [1000, () => { lettre.style.transition = "transform 1s ease-in-out, opacity .8s"; placerLettre("grand"); if (enPolice) { pictoLettre.style.opacity = 0; changerForme(1000, true); } }], // 3,2 s : elle grossit
      [2100, () => { placerLettre("pose"); if (enPolice) changerForme(1000); }], // 5,3 s : elle rapetisse
      [1400, () => { pictoLettre.style.opacity = 1; pictoSeul.classList.remove("visible"); }],   // 6,7 s : le picto revient
      [2600, () => { etape = "bouche"; if (!ls.tenue) repartir(); }]
    ];
  }
  // Les mêmes gestes, chacun à sa seconde dans la vidéo.
  function gestesDates(gestes) {
    let t = ls.picto;
    return gestes.map(([ms, geste]) => [t += ms / 1000, geste]);
  }
  // Bande de lecture : met tout de suite la lettre et le picto dans l'état qu'ils ont à la seconde t de la vidéo.
  function recalerLettre(t) {
    tourForme++;
    const chemins = lettre.querySelectorAll("path"), dt = t - ls.picto;
    const glisse = !!ls.tenue && dt >= 0 && dt < 9.3, grand = glisse && dt >= 3.2 && dt < 5.3;
    [lettre, pictoSeul, pictoLettre, ...chemins].forEach((e) => { e.style.transition = "none"; });
    lettre.classList.remove("posee");
    majuscule.classList.remove("clignote");
    majuscule.classList.add("visible");
    lettre.querySelector(".bord").style.opacity = 0;
    lettre.classList.toggle("visible", dt >= 0);
    pictoSeul.classList.toggle("visible", glisse && dt >= 2.2 && dt < 6.7);
    pictoLettre.style.opacity = glisse && ls.police && dt >= 3.2 && dt < 6.7 ? 0 : 1;
    placerLettre(dt < 0 ? "haut" : grand ? "grand" : "pose");
    formerLettre(dt < 0 || (grand && ls.police) ? 0 : 1);
    void lettre.offsetWidth;
    lettre.style.transition = "transform 1s ease-in-out, opacity .8s";
    chemins.forEach((p) => { p.style.transition = "stroke-width 1.6s ease-in-out, opacity .3s"; });
    pictoSeul.style.transition = pictoLettre.style.transition = "";
    etape = dt < 0 ? "picto" : glisse ? "glisse" : ls.bouche && t >= ls.bouche ? "suite" : "bouche";
    gestesVideo = glisse ? gestesDates(gestesLettre()).filter(([s]) => s > t) : [];
    redit = !!ls.redite && t >= ls.redite;
  }
  function demanderQui() {
    etape = "qui";
    if (!window.VOIX_QUI) { etape = "suite"; return; }
    arreterVideo();
    dire("voix-son/qui-fait-le-son.mp3", 1500, () => { etape = "suite"; repartir(); });
  }
  function arreterLettre() { tour++; voix.pause(); ls = null; etape = ""; pauseVoulue = false; gestesVideo = []; lettre.classList.remove("visible", "posee"); lettre.innerHTML = ""; majuscule.classList.remove("visible", "clignote"); majuscule.innerHTML = ""; pictoSeul.classList.remove("visible"); boite.classList.remove("avec-lettre"); }
  window.addEventListener("resize", () => {
    mesurerHauteur();
    if (!ls || lecteur.hidden) return;
    lettre.style.transition = "none";
    placerLettre(["glisse", "bouche", "qui", "suite"].includes(etape) ? "pose" : "haut");
  });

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
    arreterLettre();
    cacherCrayon();
    ls = (v.lettre && window.LETTRES_SON && LETTRES_SON[v.lettre]) || null;
    boite.classList.toggle("avec-lettre", !!ls);
    lecteur.classList.toggle("fond-noir", !!ls);
    titreLecteur.textContent = v.nom;
    ecran.style.setProperty("--ar", v.ratio || 1010 / 1362);
    vSans.src = src(v.sans);
    if (v.avec) vAvec.src = src(v.avec) + (v.debutAvec ? "#t=" + v.debutAvec : "");
    else vAvec.removeAttribute("src");
    montrer(vSans);
    lecteur.classList.remove("ferme");
    lecteur.hidden = false;
    mesurerHauteur();
    bv = (ls && (window.BOUCHE_VIDEO || {})[v.lettre]) || null;
    if (bv) ["left", "top", "width", "height"].forEach((c, i) => { boucheTouche.style[c] = bv[2 + i] / (i % 2 ? 7.2 : 12.8) + "%"; });
    effacer();
    if (toucher && v.avec) deverrouiller();
    if (ls) {
      // Dans le toucher (iOS) : on réveille la vidéo, on l'arrête aussitôt sur sa 1re image, et la lettre arrive.
      grosJouer.hidden = true;
      coupe = true;
      const p = vSans.play();
      vSans.pause();
      if (p && p.catch) p.catch(() => {});
      commencerLettre();
      return;
    }
    jouer();
  }
  function fermer(changerLien) {
    if (lecteur.hidden) return;
    glissement = null;
    clearTimeout(minuterie);
    tour++; voix.pause();
    vSans.pause(); vAvec.pause();
    lecteur.classList.add("ferme");
    setTimeout(() => {
      lecteur.hidden = true;
      cacherCrayon();
      arreterLettre();
      [vSans, vAvec].forEach((x) => { x.removeAttribute("src"); x.load(); });
    }, 300);
    if (changerLien && lecteur.dataset.retour) history.replaceState(null, "", "#" + lecteur.dataset.retour);
  }
  // Hauteur vraiment visible (sur iPad à l'horizontale, 100vh dépasse parfois l'écran) : sinon les boutons Effacer et Réduire
  // descendent sur la bande de lecture et le toucher fait avancer la vidéo (Julie, 31 déc.).
  function mesurerHauteur() {
    if (lecteur.hidden) return;
    const vv = window.visualViewport, h = vv && vv.scale < 1.01 ? Math.min(lecteur.clientHeight, vv.height) : lecteur.clientHeight;
    if (h) lecteur.style.setProperty("--vh", h + "px");
  }
  // Fin de la vidéo sans trait : on n'attend pas que tout s'efface (finSans), on passe au crayon.
  function surveiller() {
    if (ls && !lecteur.hidden && !vSans.paused) {
      if (etape === "picto" && vSans.currentTime >= ls.picto) glisserLettre();
      else if (etape === "glisse" && gestesVideo.length && vSans.currentTime >= gestesVideo[0][0]) gestesVideo.shift()[1]();
      else if (etape === "bouche" && vSans.currentTime >= ls.bouche) demanderQui();
      // « redite » (LETTRES_SON) : la vidéo redit « C'est la lettre D » juste avant « Qui fait le son ? », et les lettres
      // du haut clignotent en même temps (Julie, 27 déc.).
      if (ls.redite && !redit && vSans.currentTime >= ls.redite) { redit = true; majuscule.classList.add("clignote"); }
    }
    if (!lecteur.hidden && !glissement) montrerBande();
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
    if (!seq.avec) { effacer(); vSans.currentTime = 0; if (ls) commencerLettre(); else jouer(); return; }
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

  // Bande de lecture, tout en bas de l'écran, jamais sur la vidéo (Julie) : on y glisse le doigt pour avancer ou reculer.
  // Quand il y a deux vidéos (sans trait, puis avec trait), elle couvre les deux à la suite.
  const bande = document.createElement("div");
  bande.id = "bande";
  bande.tabIndex = 0;
  bande.setAttribute("role", "slider");
  bande.setAttribute("aria-label", "Avancer ou reculer la vidéo");
  bande.setAttribute("aria-valuemin", 0);
  bande.innerHTML = '<div class="rail"><div class="fait"></div><div class="curseur"></div><div class="repere-son" hidden>👄</div></div>';
  lecteur.appendChild(bande);
  // Forme de bouche dans la vidéo du son : on la touche, la vidéo revient au son (BOUCHE_VIDEO, donnees.js).
  const repere = bande.querySelector(".repere-son"), boucheTouche = document.createElement("button");
  let bv = null;
  boucheTouche.id = "bouche-touche"; boucheTouche.hidden = true;
  boucheTouche.setAttribute("aria-label", "Réécouter le son");
  ecran.appendChild(boucheTouche);
  boucheTouche.addEventListener("click", () => {
    if (!bv || glissement || !dureeSans()) return;
    debuterGlissement();
    glissement.joue = true;
    glisserA(bv[1]);
    finirGlissement();
  });
  const rail = bande.querySelector(".rail");
  let glissement = null, finGlissement = 0;
  function dureeSans() { return seq.finSans || vSans.duration || 0; }
  function dureeAvec() { return seq.avec ? Math.max(0, (vAvec.duration || 0) - seq.debutAvec) : 0; }
  function montrerBande() {
    const total = dureeSans() + dureeAvec();
    const t = glissement ? glissement.t : active === vSans ? vSans.currentTime : dureeSans() + vAvec.currentTime - seq.debutAvec;
    const son = !!bv && !!total;
    repere.hidden = !son;
    if (son) repere.style.left = bv[1] / total * 100 + "%";
    boucheTouche.hidden = !son || t < bv[0];
    rail.style.setProperty("--part", total ? Math.min(1, Math.max(0, t / total)) : 0);
    bande.setAttribute("aria-valuemax", Math.round(total));
    bande.setAttribute("aria-valuenow", Math.round(t));
  }
  // Montre l'image de la seconde demandée. Une seule recherche à la fois : l'iPad ne suit pas s'il en reçoit trop.
  function chercher() {
    if (!glissement || active.seeking) return;
    const t = glissement.t, dS = dureeSans();
    const v = seq.avec && t >= dS ? vAvec : vSans;
    const s = v === vSans ? Math.min(t, dS - 0.1) : Math.min(seq.debutAvec + t - dS, vAvec.duration - 0.1);
    if (v !== active) montrer(v);
    if (Math.abs(v.currentTime - s) > 0.01) v.currentTime = Math.max(0, s);
  }
  [vSans, vAvec].forEach((v) => v.addEventListener("seeked", chercher));
  function debuterGlissement() {
    // Est-ce que ça jouait ? Pendant la voix, la lettre qui glisse ou « Place ton crayon », la vidéo est arrêtée sans être en pause.
    const joue = !grosJouer.hidden || crayon.classList.contains("visible") || !active.paused || (coupe && !pauseVoulue);
    clearTimeout(minuterie);
    tour++;
    voix.onended = voix.onerror = null;
    voix.pause();
    coupe = true;
    pauseVoulue = false;
    vSans.pause(); vAvec.pause();
    vAvec.muted = false;
    cacherCrayon();
    glissement = { joue, t: 0 };
  }
  function glisserA(t) {
    const total = dureeSans() + dureeAvec();
    if (!total) return;
    glissement.t = Math.min(total, Math.max(0, t));
    if (ls) recalerLettre(glissement.t);
    chercher();
    montrerBande();
  }
  function finirGlissement() {
    if (!glissement) return;
    const { joue, t } = glissement;
    // Dernière position demandée, même si une recherche était encore en cours.
    const dS = dureeSans(), v = seq.avec && t >= dS ? vAvec : vSans;
    montrer(v);
    if (dS) v.currentTime = Math.max(0, v === vSans ? Math.min(t, dS - 0.1) : Math.min(seq.debutAvec + t - dS, vAvec.duration - 0.1));
    glissement = null;
    finGlissement = performance.now();
    // Ramenée au tout début : la lettre se présente de nouveau (« C'est la lettre… »).
    if (joue && ls && t < 0.1) { vSans.currentTime = 0; commencerLettre(); return; }
    if (joue) { jouer(); return; }
    coupe = false;
    boutonPause.textContent = "▶ Jouer";
  }
  const instant = (e) => { const b = rail.getBoundingClientRect(); return (e.clientX - b.left) / b.width * (dureeSans() + dureeAvec()); };
  bande.addEventListener("pointerdown", (e) => {
    if (glissement || !dureeSans()) return;
    e.preventDefault();
    try { bande.setPointerCapture(e.pointerId); } catch (_) {}
    debuterGlissement();
    glissement.doigt = e.pointerId;
    // Toucher la petite bouche : juste au début du son ; si le doigt glisse ensuite, il suit la bande comme d'habitude.
    if (bv && e.target === repere) { glissement.depart = e.clientX; glissement.joue = true; glisserA(bv[1]); return; }
    glisserA(instant(e));
  });
  bande.addEventListener("pointermove", (e) => {
    if (!glissement || e.pointerId !== glissement.doigt) return;
    if (glissement.depart !== undefined && Math.abs(e.clientX - glissement.depart) < 12) return;
    glissement.depart = undefined;
    glisserA(instant(e));
  });
  ["pointerup", "pointercancel"].forEach((n) => bande.addEventListener(n, (e) => { if (glissement && e.pointerId === glissement.doigt) finirGlissement(); }));
  bande.addEventListener("keydown", (e) => {
    const pas = { ArrowLeft: -2, ArrowRight: 2 }[e.key];
    if (!pas || glissement || !dureeSans()) return;
    e.preventDefault();
    const t = active === vSans ? vSans.currentTime : dureeSans() + vAvec.currentTime - seq.debutAvec;
    debuterGlissement();
    glisserA(t + pas);
    finirGlissement();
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
    // Pendant que la lettre apparaît ou glisse, la vidéo est déjà arrêtée : la pause prend effet à la fin du geste.
    if (ls && ["debut", "glisse", "qui"].includes(etape) && !(etape === "glisse" && ls.tenue)) {
      pauseVoulue = !pauseVoulue;
      boutonPause.textContent = pauseVoulue ? "▶ Jouer" : "⏸ Pause";
      return;
    }
    if (active.paused) jouer(); else active.pause();
  });
  [vSans, vAvec].forEach((v) => {
    v.addEventListener("play", () => { boutonPause.textContent = "⏸ Pause"; });
    v.addEventListener("pause", () => { if (!v.ended && !coupe && v === active) boutonPause.textContent = "▶ Jouer"; });
  });
  grosJouer.addEventListener("click", (e) => { e.stopPropagation(); if (seq && seq.avec) deverrouiller(); jouer(); });
  document.getElementById("lecteur-fermer").addEventListener("click", () => fermer(true));
  lecteur.addEventListener("click", (e) => { if (e.target === lecteur && performance.now() - finGlissement > 500) fermer(true); });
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
    // Forme de bouche (Julie, 28 déc.) : elle bouge et on entend le son, comme dans la vidéo, sur place ; puis l'image revient.
    const bo = e.target.closest("[data-bouche]");
    if (bo) {
      app.querySelectorAll(".bouche-bouge").forEach((v) => v.remove());
      const v = document.createElement("video");
      v.className = "bouche-bouge"; v.playsInline = true; v.src = bo.dataset.bouche;
      v.onended = v.onerror = () => v.remove();
      bo.appendChild(v);
      v.play().catch(() => v.remove());
      return;
    }
    const tr = e.target.closest("[data-trace]");
    if (tr) {
      history.replaceState(null, "", "#" + pageCourante + "-" + tr.dataset.trace);
      afficher(true);
      return;
    }
    const bt = e.target.closest("[data-bientot]");
    if (bt) { message({ son: "La vidéo du son et la chanson arrivent bientôt.", personnage: "La vidéo du personnage arrive bientôt.", bouche: "La forme de la bouche arrive bientôt.", muet: "Le h est muet : pas de bouche.", chanson: "La chanson de cette lettre arrive bientôt.", vois: "Le jeu « Je le vois » arrive bientôt.", demo: "La démonstration du tracé arrive bientôt.", appli: "Le jeu des mots de vocabulaire arrive bientôt." }[bt.dataset.bientot]); return; }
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

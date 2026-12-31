// Jeu « Je le vois » : repérer la lettre vedette parmi d'autres lettres.
// Lien direct : je-le-vois.html#a  (ou je-le-vois.html?l=a)  Options facultatives : &cas=min|maj|deux  &niveau=1 à 7
// Sans options, le jeu démarre seul au niveau du milieu (4) avec les minuscules et les majuscules.
(function () {
  "use strict";

  // « total » et « cibles » toujours impairs : en « a et A », une majuscule de moins que de minuscules (Julie, 31 déc., 16 h 33).
  const NIVEAUX = [
    { nom: "Seulement la lettre : je la glisse", total: 3, cibles: 3, glisser: true, encercler: false, taille: 0.78 },
    { nom: "Seulement la lettre : je la glisse, puis je l\u2019encercle", total: 3, cibles: 3, glisser: true, encercler: true, indice: "reste", taille: 0.74 },
    { nom: "Parmi d\u2019autres lettres : je la glisse", total: 7, cibles: 3, glisser: true, encercler: false, taille: 0.72 },
    { nom: "Parmi d\u2019autres lettres : je la glisse, puis je l\u2019encercle (avec indice)", total: 9, cibles: 3, glisser: true, encercler: true, indice: "reste", taille: 0.68 },
    { nom: "Plus de lettres : l\u2019indice s\u2019efface quand je touche", total: 13, cibles: 3, glisser: true, encercler: true, indice: "efface", taille: 0.6 },
    { nom: "Petites lettres : je glisse et j\u2019encercle sans indice", total: 19, cibles: 5, glisser: true, encercler: true, indice: "aucun", taille: 0.52 },
    { nom: "Toutes petites : j\u2019encercle seulement", total: 25, cibles: 5, glisser: false, encercler: true, indice: "aucun", taille: 0.46 }
  ];
  const MILIEU = 4;
  const CAS = { deux: "a et A", min: "minuscule seulement", maj: "majuscule seulement" };
  // Lettres qui se ressemblent : on en met quelques-unes parmi les autres pour que l'enfant regarde bien.
  const PAREILLES = {
    a: "oedcqg", b: "dphk", c: "oeas", d: "bpqa", e: "caoé", f: "tlj", g: "qpyj", h: "nbk", i: "jlt", j: "ig", k: "hxb",
    l: "itf", m: "nwu", n: "muh", o: "aceq", p: "bdqg", q: "pdga", r: "nvt", s: "zce", t: "fil", u: "nvw", v: "uwy",
    w: "mvu", x: "kyz", y: "vgj", z: "sx",
    A: "VHKR", B: "DPRE", C: "GOQ", D: "OBP", E: "FBL", F: "EPT", G: "COQ", H: "NKA", I: "LJT", J: "IL", K: "XHR",
    L: "IEJ", M: "NWV", N: "MHZ", O: "QCD", P: "RBF", Q: "OGC", R: "PBK", S: "ZG", T: "IFY", U: "VJO", V: "UWY",
    W: "MVN", X: "KYZ", Y: "VTX", Z: "NS"
  };
  const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

  // ---- Paramètres de l'adresse ----
  const params = new URLSearchParams(location.search);
  const l = (params.get("l") || decodeURIComponent(location.hash.slice(1)) || "a").toLowerCase().charAt(0);
  const L = l.toUpperCase();
  const fiche = (window.LETTRES || []).find((x) => x.l === l) || {};
  let cas = CAS[params.get("cas")] ? params.get("cas") : "deux";
  if (fiche.sansMajuscule) cas = "min";
  let niveau = Math.min(NIVEAUX.length, Math.max(1, parseInt(params.get("niveau"), 10) || MILIEU));

  const $ = (id) => document.getElementById(id);
  const plateau = $("jv-plateau"), zoneLettres = $("jv-lettres"), dessin = $("jv-dessin"), bac = $("jv-bac");
  const consigne = $("jv-consigne"), reste = $("jv-reste"), bulle = $("jv-bulle"), etoiles = $("jv-etoiles");
  const SVG = "http://www.w3.org/2000/svg";

  document.title = "Je le vois : " + l + " " + L;
  $("jv-retour").href = "index.html#lettre-" + l;

  // ---- Sons et voix ----
  let audio = null;
  function note(freq, debut, duree, vol) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + debut;
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
      o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + duree + 0.05);
    } catch (e) { /* pas de son, tant pis */ }
  }
  const sonBravo = () => { note(784, 0, 0.25); note(1047, 0.12, 0.4); };
  const sonOups = () => { note(220, 0, 0.25, 0.15); };
  const sonFin = () => { [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.12, 0.35)); };
  function dire(txt) {
    if (!window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      const voix = speechSynthesis.getVoices();
      u.voice = voix.find((v) => /fr.CA/i.test(v.lang)) || voix.find((v) => /^fr/i.test(v.lang)) || null;
      u.lang = u.voice ? u.voice.lang : "fr-CA"; u.rate = 0.95;
      speechSynthesis.speak(u);
    } catch (e) { /* rien */ }
  }

  let minuterieBulle = 0;
  function montrerBulle(el, txt, oups) {
    const b = el.getBoundingClientRect();
    bulle.textContent = txt;
    bulle.className = "jv-bulle" + (oups ? " oups" : " bravo");
    bulle.style.left = Math.min(innerWidth - 120, Math.max(120, b.left + b.width / 2)) + "px";
    bulle.style.top = Math.max(60, b.top - 6) + "px";
    // Les bravos, et tous les messages pendant qu'on encercle, vont dans le haut de la page (à la place du titre) :
    // près de la lettre, ils cachaient l'espace où l'enfant trace (Julie, 28 déc.).
    if (!oups || plateau.classList.contains("encercler")) {
      const t = document.querySelector(".jv-haut").getBoundingClientRect();
      bulle.style.left = t.left + t.width / 2 + "px"; bulle.style.top = Math.max(t.bottom, 62) + "px";
    }
    if (!oups) {   // grand bravo doré, par-dessus le titre et la consigne, jamais sur les lettres à prendre
      const h = document.querySelector(".jv-haut").getBoundingClientRect(), p = reste.getBoundingClientRect();
      bulle.style.top = (h.top + p.top) / 2 + "px";
    }
    bulle.hidden = false;
    void bulle.offsetWidth; bulle.style.animation = "none"; void bulle.offsetWidth; bulle.style.animation = "";
    clearTimeout(minuterieBulle);
    minuterieBulle = setTimeout(() => { bulle.hidden = true; }, oups ? 1800 : 2400);
  }

  // ---- Construction d'une page ----
  const melange = (t) => { for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; };
  const formes = () => (cas === "min" ? [l] : cas === "maj" ? [L] : [l, L]);   // a, A, a, A, a : une majuscule de moins que de minuscules
  let lettres = [];   // { c, cible, fait, el, x, y, fs }
  let phase = null;   // null | { type: "encercler", lettre } | "fini"
  let pagesReussies = 0;

  function autres(n) {
    const veutMaj = () => (cas === "maj" ? true : cas === "min" ? false : Math.random() < 0.5);
    const res = [];
    let semblables = melange(((PAREILLES[l] || "") + (PAREILLES[L] || "")).split("")
      .filter((c) => c.toLowerCase() !== l && c !== "é" && (cas === "deux" || (cas === "maj") === (c === c.toUpperCase()))));
    const estMaj = (c) => c !== c.toLowerCase();
    // « a et A » : moitié majuscules, moitié minuscules parmi les autres lettres.
    const max = cas === "deux" ? Math.ceil(n / 2) : n;
    while (res.length < n) {
      let c;
      if (semblables.length && res.length < Math.ceil(n / 2)) c = semblables.pop();
      else {
        c = ALPHABET[Math.floor(Math.random() * 26)];
        if (c === l) continue;
        if (veutMaj()) c = c.toUpperCase();
      }
      if (res.filter((x) => x === c).length >= 2 || res.filter((x) => estMaj(x) === estMaj(c)).length >= max) continue;
      res.push(c);
    }
    return res;
  }

  function nouvellePage() {
    const N = NIVEAUX[niveau - 1];
    const f = formes();
    const cibles = Array.from({ length: N.cibles }, (_, i) => f[i % f.length]);
    const tout = melange(cibles.map((c) => ({ c, cible: true })).concat(autres(N.total - N.cibles).map((c) => ({ c, cible: false }))));
    zoneLettres.innerHTML = ""; dessin.innerHTML = "";
    lettres = tout.map((x) => {
      const el = document.createElement("div");
      el.className = "jv-lettre"; el.textContent = x.c;
      zoneLettres.appendChild(el);
      return Object.assign(x, { el, fait: false, dx: Math.random() - 0.5, dy: Math.random() - 0.5 });
    });
    phase = null;
    // En haut : les lettres à glisser (on les prend directement là) ou, pour « encercler seulement »,
    // des ronds vides qui se remplissent en rouge à chaque lettre trouvée.
    reste.innerHTML = N.glisser
      ? melange(cibles.slice()).map((c) => '<div class="jv-jeton jv-prendre attire" data-c="' + c + '">' + c + "</div>").join("")
      : cibles.map(() => '<div class="jv-pastille"></div>').join("");
    reste.querySelectorAll(".jv-prendre").forEach((j) => j.addEventListener("pointerdown", prendre));
    reste.style.opacity = "";
    echecs = 0; attentes = 0;
    attendre();
    plateau.classList.toggle("encercler", !N.glisser);
    $("jv-modele").textContent = cas === "min" ? l : cas === "maj" ? L : l + " " + L;
    bac.innerHTML = "";
    const qui = cas === "deux" ? "les " + l + " et les " + L : "les " + (cas === "min" ? l : L);
    consigne.textContent = N.glisser ? "Glisse chaque lettre du haut sur la lettre pareille." : "Encercle " + qui + ".";
    $("jv-niveau").textContent = "Niveau " + niveau;
    $("jv-facile").disabled = niveau <= 1;
    $("jv-difficile").disabled = niveau >= NIVEAUX.length;
    placer();
  }

  // Grille de lettres qui s'adapte au plateau (un léger décalage pour que ça ne fasse pas trop « tableau »).
  function placer() {
    const N = NIVEAUX[niveau - 1];
    const W = plateau.clientWidth, H = plateau.clientHeight, n = lettres.length;
    let cols = n <= 4 && W > H ? n : Math.max(1, Math.min(n, Math.round(Math.sqrt(n * W / H))));
    let rangs = Math.ceil(n / cols);
    cols = Math.ceil(n / rangs);
    const cw = W / cols, ch = H / rangs;
    const fs = Math.min(cw * 1.05, ch) * N.taille;
    lettres.forEach((x, i) => {
      const r = Math.floor(i / cols), k = i % cols;
      const dansRang = r === rangs - 1 ? n - r * cols : cols;
      const decal = (cols - dansRang) * cw / 2;
      x.x = decal + (k + 0.5) * cw + x.dx * cw * 0.18;
      x.y = (r + 0.5) * ch + x.dy * ch * 0.14;
      x.fs = fs;
      x.el.style.left = x.x + "px"; x.el.style.top = x.y + "px"; x.el.style.fontSize = fs + "px";
    });
    // Les cercles déjà tracés suivent leur lettre.
    dessin.querySelectorAll("[data-i]").forEach((p) => {
      const x = lettres[+p.dataset.i]; if (!x) return;
      p.setAttribute("transform", "translate(" + (x.x - p.dataset.x) + " " + (x.y - p.dataset.y) + ")");
    });
  }
  addEventListener("resize", placer);
  if (window.ResizeObserver) new ResizeObserver(() => { if (lettres.length) placer(); }).observe(plateau);

  // ---- Glisser-déposer ----
  let volante = null;
  function prendre(e) {
    if (phase) return;
    e.preventDefault();
    const src = e.currentTarget;
    if (src.classList.contains("trouve")) return;
    reste.querySelectorAll(".jv-prendre").forEach((s) => s.classList.remove("attire"));
    src.classList.add("en-main");
    const fs = Math.max(56, lettres[0] ? lettres[0].fs * 1.05 : 60);
    volante = { c: src.dataset.c, src, el: document.createElement("div"), id: e.pointerId };
    volante.el.className = "jv-volante"; volante.el.textContent = volante.c; volante.el.style.fontSize = fs + "px";
    document.body.appendChild(volante.el);
    bouger(e);
    note(523, 0, 0.08, 0.08);
  }
  function bouger(e) {
    if (!volante || e.pointerId !== volante.id) return;
    volante.el.style.left = e.clientX + "px"; volante.el.style.top = (e.clientY - 10) + "px";
  }
  function lacher(e) {
    if (!volante || e.pointerId !== volante.id) return;
    const v = volante; volante = null;
    const b = plateau.getBoundingClientRect();
    const px = e.clientX - b.left, py = e.clientY - 10 - b.top;
    let proche = null, d = Infinity;
    lettres.forEach((x) => { const dd = Math.hypot(x.x - px, x.y - py); if (dd < d) { d = dd; proche = x; } });
    const assezPres = proche && d < Math.max(proche.fs * 0.75, 44);
    if (assezPres && proche.cible && !proche.fait && proche.c === v.c) {
      v.el.remove();
      // La lettre prise en haut est utilisée : sa case disparaît (on voit combien il en reste).
      v.src.classList.remove("en-main"); v.src.classList.add("trouve");
      setTimeout(() => v.src.classList.add("parti"), 250);
      reussiGlisser(proche);
      return;
    }
    if (assezPres && !proche.fait) {
      proche.el.classList.remove("secoue"); void proche.el.offsetWidth; proche.el.classList.add("secoue");
      sonOups();
      montrerBulle(proche.el, proche.c.toLowerCase() === l ? "Regarde bien la forme !" : "Pas celle-là !", true);
    }
    // La lettre retourne dans le bac.
    const s = v.src.getBoundingClientRect();
    v.el.classList.add("retour");
    v.el.style.left = (s.left + s.width / 2) + "px"; v.el.style.top = (s.top + s.height / 2) + "px";
    setTimeout(() => { v.el.remove(); v.src.classList.remove("en-main"); }, 380);
  }
  addEventListener("pointermove", bouger);
  addEventListener("pointerup", lacher);
  addEventListener("pointercancel", lacher);

  function reussiGlisser(x) {
    const N = NIVEAUX[niveau - 1];
    x.el.classList.add("posee");
    sonBravo();
    if (!N.encercler) {
      x.fait = true;
      enleverJeton(x.c);
      montrerBulle(x.el, "Oui, bravo !"); dire("Oui, bravo !");
      verifierFin();
      return;
    }
    montrerBulle(x.el, "Oui, bravo !"); dire("Oui, bravo ! Fais un cercle autour.");
    phase = { type: "encercler", lettre: x }; echecs = 0; attentes = 0; attendre();
    reste.style.opacity = 0.35;
    plateau.classList.add("encercler");
    consigne.textContent = "Fais un cercle autour de la lettre.";
    if (N.indice !== "aucun") montrerIndice(x);
  }

  // ---- Encercler ----
  let indice = null, indicePour = null;
  function montrerIndice(x) {
    cacherIndice();
    indice = document.createElementNS(SVG, "ellipse");
    indice.setAttribute("class", "jv-indice apparait");
    indice.setAttribute("cx", x.x); indice.setAttribute("cy", x.y);
    indice.setAttribute("rx", x.fs * 0.55); indice.setAttribute("ry", x.fs * 0.62);
    dessin.appendChild(indice);
  }
  function cacherIndice() { if (indice) { indice.remove(); indice = null; } indicePour = null; }

  let trace = null;
  function point(e) { const b = dessin.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
  dessin.addEventListener("pointerdown", (e) => {
    if (!plateau.classList.contains("encercler") || trace) return;
    e.preventDefault();
    dessin.setPointerCapture(e.pointerId);
    if (phase && NIVEAUX[niveau - 1].indice === "efface") cacherIndice();
    const p = document.createElementNS(SVG, "polyline");
    p.setAttribute("class", "jv-crayon");
    dessin.appendChild(p);
    trace = { id: e.pointerId, pts: [point(e)], el: p };
    p.setAttribute("points", trace.pts.join(" "));
  });
  dessin.addEventListener("pointermove", (e) => {
    if (!trace || e.pointerId !== trace.id) return;
    const evts = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    evts.forEach((ev) => trace.pts.push(point(ev)));
    trace.el.setAttribute("points", trace.pts.join(" "));
  });
  const finTrace = (e) => { if (trace && e.pointerId === trace.id) { const t = trace; trace = null; juger(t); } };
  dessin.addEventListener("pointerup", finTrace);
  dessin.addEventListener("pointercancel", finTrace);

  // Combien de fois le trait tourne autour d'un point (en tours) : un cercle complet donne environ 1.
  function tours(pts, cx, cy) {
    let tot = 0, prec = Math.atan2(pts[0][1] - cy, pts[0][0] - cx);
    for (let i = 1; i < pts.length; i++) {
      const a = Math.atan2(pts[i][1] - cy, pts[i][0] - cx);
      let d = a - prec; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      tot += d; prec = a;
    }
    // On referme le trait (l'enfant ne finit pas toujours exactement au départ).
    const a0 = Math.atan2(pts[0][1] - cy, pts[0][0] - cx);
    let d = a0 - prec; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    const ferme = Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]);
    return { tours: Math.abs(tot) / (2 * Math.PI), avecFermeture: Math.abs(tot + d) / (2 * Math.PI), ferme };
  }
  function entoure(pts, x) {
    const t = tours(pts, x.x, x.y);
    // Fait le tour presque au complet, ou un tour complet une fois les deux bouts rejoints s'ils sont proches.
    return t.tours >= 0.8 || (t.avecFermeture >= 0.95 && t.ferme < x.fs * 0.9);
  }

  function juger(t) {
    const pts = t.pts;
    const rate = (msg, el) => {
      t.el.classList.add("rate"); setTimeout(() => t.el.remove(), 650);
      if (msg) { sonOups(); montrerBulle(el || t.el, msg, true); }
      echecs++;
      if (phase && phase.type === "encercler" && (NIVEAUX[niveau - 1].indice === "efface" || echecs >= 2)) setTimeout(() => { if (phase && phase.type === "encercler") montrerIndice(phase.lettre); }, 700);
      else if (!phase && echecs >= 2 && !indice) { const x = lettres.find((y) => y.cible && !y.fait); if (x) setTimeout(() => { montrerIndice(x); indicePour = x; }, 700); }
    };
    if (pts.length < 8) return rate(null);
    const dedans = lettres.filter((x) => entoure(pts, x));
    if (phase && phase.type === "encercler") {
      const x = phase.lettre;
      if (!dedans.includes(x)) return rate("Essaie encore : fais le tour de la lettre !", x.el);
      if (dedans.length > 1) return rate("Encercle seulement ta lettre !", x.el);
      return reussiCercle(x, t);
    }
    // Encercler seulement (sans glisser).
    if (!dedans.length) return rate(null);
    const mauvaise = dedans.find((x) => !x.cible);
    if (mauvaise) { mauvaise.el.classList.remove("secoue"); void mauvaise.el.offsetWidth; mauvaise.el.classList.add("secoue"); return rate("Regarde bien !", mauvaise.el); }
    const bonnes = dedans.filter((x) => !x.fait);
    if (bonnes.length !== 1) return rate(bonnes.length ? "Une lettre à la fois !" : null, dedans[0].el);
    bonnes[0].el.classList.add("posee");
    sonBravo();
    reussiCercle(bonnes[0], t);
  }

  function reussiCercle(x, t) {
    if (indicePour === null || indicePour === x || (phase && phase.type === "encercler")) cacherIndice();
    echecs = 0;
    const i = lettres.indexOf(x);
    t.el.dataset.i = i; t.el.dataset.x = x.x; t.el.dataset.y = x.y;
    x.fait = true;
    enleverJeton(x.c);
    note(1319, 0, 0.3, 0.18);
    montrerBulle(x.el, "Bravo !"); dire("Bravo !");
    if (phase && phase.type === "encercler") {
      phase = null;
      reste.style.opacity = "";
      plateau.classList.remove("encercler");
      const N = NIVEAUX[niveau - 1];
      consigne.textContent = N.glisser ? "Glisse la lettre sur les lettres pareilles." : consigne.textContent;
    }
    verifierFin();
  }

  // Une lettre de moins à trouver : son jeton en haut s'efface doucement.
  // « Encercler seulement » : un rond du haut devient une étoile. Pas la lettre trouvée : les enfants
  // croyaient que c'était celle qu'il fallait chercher ensuite (Julie, 31 déc.).
  function enleverJeton(c) {
    const j = reste.querySelector(".jv-pastille:not(.pleine)");
    if (!j) return;
    j.textContent = "⭐"; j.classList.add("pleine");
  }

  // ---- L'enfant ne fait rien depuis un moment : on montre les lettres à trouver ----
  let minuterieAttente = 0, attentes = 0, echecs = 0;
  function attendre(plus) {
    clearTimeout(minuterieAttente);
    minuterieAttente = setTimeout(reveiller, (niveau <= 4 ? 8000 : 12000) + (plus || 0));
  }
  function reveiller() {
    if (phase === "fini") return;
    attentes++;
    const N = NIVEAUX[niveau - 1];
    // Sans indice (ou indice effacé) : après un moment, le cercle pointillé revient pour montrer quoi faire.
    if (phase && phase.type === "encercler" && !indice) montrerIndice(phase.lettre);
    if (!phase && !N.glisser && attentes >= 2 && !indice) {
      const x = lettres.find((y) => y.cible && !y.fait);
      if (x) { montrerIndice(x); indicePour = x; }
    }
    if (!phase && N.glisser) reste.querySelectorAll(".jv-prendre:not(.trouve)").forEach((j) => { j.classList.remove("attire"); void j.offsetWidth; j.classList.add("attire"); });
    const a = phase && phase.type === "encercler" ? [phase.lettre] : lettres.filter((x) => x.cible && !x.fait);
    a.forEach((x) => { x.el.classList.remove("clignote"); void x.el.offsetWidth; x.el.classList.add("clignote"); });
    setTimeout(() => a.forEach((x) => x.el.classList.remove("clignote")), 6100);
    attendre(6000);
  }
  addEventListener("pointerdown", () => { attentes = 0; attendre(); }, true);

  // ---- Fin de page ----
  function verifierFin() {
    if (lettres.some((x) => x.cible && !x.fait)) return;
    phase = "fini";
    clearTimeout(minuterieAttente);
    pagesReussies++;
    etoiles.textContent = "⭐".repeat(pagesReussies);
    setTimeout(() => {
      sonFin(); dire("Bravo ! Tu as trouvé toutes les lettres !");
      $("jv-suivante").textContent = niveau < NIVEAUX.length ? "Niveau suivant ▶" : "Page suivante ▶";
      $("jv-fin").hidden = false;
    }, 900);
  }
  // Page suivante = niveau au-dessus (au dernier niveau, une nouvelle page du même niveau).
  $("jv-suivante").addEventListener("click", () => { $("jv-fin").hidden = true; changerNiveau(niveau + 1); });

  // ---- Niveaux et options ----
  function changerNiveau(n) {
    niveau = Math.min(NIVEAUX.length, Math.max(1, n));
    reste.style.opacity = ""; cacherIndice(); nouvellePage();
  }
  $("jv-facile").addEventListener("click", () => changerNiveau(niveau - 1));
  $("jv-difficile").addEventListener("click", () => changerNiveau(niveau + 1));

  function dessinerReglages() {
    $("jv-choix-cas").innerHTML = Object.keys(CAS).filter((k) => !fiche.sansMajuscule || k === "min").map((k) =>
      '<button data-cas="' + k + '"' + (k === cas ? ' class="choisi"' : "") + ">" + (k === "deux" ? l + " et " + L : k === "min" ? l + " seulement" : L + " seulement") + "</button>").join("");
    $("jv-choix-niveau").innerHTML = NIVEAUX.map((N, i) =>
      '<button data-niveau="' + (i + 1) + '"' + (i + 1 === niveau ? ' class="choisi"' : "") + ">" + (i + 1) + ". " + N.nom + "</button>").join("");
  }
  $("jv-reglages-ouvrir").addEventListener("click", () => { dessinerReglages(); $("jv-reglages").hidden = false; });
  $("jv-reglages").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cas) { cas = b.dataset.cas; dessinerReglages(); }
    else if (b.dataset.niveau) { niveau = +b.dataset.niveau; dessinerReglages(); }
    else if (b.id === "jv-reglages-fermer") { $("jv-reglages").hidden = true; changerNiveau(niveau); }
  });

  addEventListener("hashchange", () => location.reload());

  // On attend la police du tracé pour mesurer correctement.
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(nouvellePage);
})();

// Générateur de fiche « Mon prénom » (méthode ABC boum!)
// Une colonne par lettre (1re lettre en majuscule). Rangées :
//  1) lettre complète + symboles   2) 1er trait en couleur + symboles
//  3) symboles seuls               4) symboles de départ seulement   5) case vide
// Le prénom reste dans le navigateur : rien n'est envoyé ni gardé.
(function () {
  "use strict";
  const L = window.PRENOM_LETTRES;
  const COULEURS = {
    touc: "#0a2cff", broum: "#ff1a1a", glissade: "#3cb371", caverne: "#bdbdbd",
    dauphin: "#40e0d0", virevent: "#ff6820", ver: "#9b2d0b"
  };
  const HAUT = -2150, BAS = 560;      // zone verticale commune (unités de police, y vers le bas)
  const GRAS = 44;                    // épaissit la police comme le « gras » du SMART Notebook
  const TRAIT = 130;                  // épaisseur des lignes droites du 1er trait
  const NS = "http://www.w3.org/2000/svg";
  let uid = 0;

  const champ = document.getElementById("prenom");
  const feuille = document.getElementById("feuille");
  const avis = document.getElementById("avis");

  function normaliser(txt) {
    // 1re lettre (et celle après un trait d'union) en majuscule, le reste en minuscules
    let out = "", debut = true;
    for (const ch of txt.trim()) {
      if (ch === " " || ch === "-") { out += ch; debut = true; continue; }
      out += debut ? ch.toLocaleUpperCase("fr") : ch.toLocaleLowerCase("fr");
      debut = false;
    }
    return out;
  }

  function lettre(ch) {
    if (L[ch]) return L[ch];
    const base = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return L[base] || null;
  }

  function boite(d) {
    // étendue horizontale du contenu (lettre + symboles)
    let x0 = 0, x1 = d.w;
    for (const s of d.sy) { x0 = Math.min(x0, s.x); x1 = Math.max(x1, s.x + s.w); }
    return [x0 - 40, x1 + 40];
  }

  function el(nom, attrs, parent) {
    const e = document.createElementNS(NS, nom);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // plan : "arriere" = voiture, casque, vire-vent, ver (derrière le trait) ; "avant" = les autres
  function symboles(g, d, departSeulement, plan) {
    for (const s of d.sy) {
      if (departSeulement && !s.s) continue;
      if (plan && (plan === "arriere") !== !!s.b) continue;
      const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
      const t = `translate(${cx} ${cy}) rotate(${s.r}) scale(${s.fx ? -1 : 1} ${s.fy ? -1 : 1})`;
      el("image", { href: "prenom/symboles/" + s.i + ".png", x: -s.w / 2, y: -s.h / 2,
        width: s.w, height: s.h, transform: t, preserveAspectRatio: "none" }, g);
    }
  }

  // Masque (formes en unités de police, y vers le haut) : blanc = garder, noir (ex) = cacher
  function masque(g, formes) {
    const id = "m" + (++uid);
    const m = el("mask", { id, maskUnits: "userSpaceOnUse", x: -3000, y: -3000, width: 7000, height: 7000 }, el("defs", {}, g));
    for (const f of formes) {
      const [a, b, c, e] = f.r;
      el("rect", { x: Math.min(a, c), y: Math.min(b, e), width: Math.abs(c - a), height: Math.abs(e - b), fill: f.ex ? "#000" : "#fff" }, m);
    }
    return `url(#${id})`;
  }

  // 1er trait, comme Julie le fait dans son SMART : ligne droite (touc, broum, glissade)
  // ou lettre copiée en couleur (c gris, U turquoise, o orange…)
  function premierTrait(g, d) {
    const c = COULEURS[d.tr] || "#888";
    for (const p of d.p1) {
      if (p.ln) {
        const [x1, y1, x2, y2] = p.ln;
        el("line", { x1, y1: -y1, x2, y2: -y2, stroke: c, "stroke-width": TRAIT, "stroke-linecap": "round" }, g);
      } else if (p.g) {
        const t = el("g", { transform: `translate(${p.dx} 0) scale(${p.sc} ${-p.sc})` }, g);
        el("path", { d: p.g, fill: c, stroke: c, "stroke-width": GRAS, "stroke-linejoin": "round", mask: masque(t, p.m) }, t);
      }
    }
  }

  // La lettre est toujours centrée dans sa case ; les symboles peuvent déborder par-dessus le cadre
  function cellule(d, rang, largeur) {
    const cx = d.cx;
    const svg = el("svg", { viewBox: `${cx - largeur / 2} ${HAUT} ${largeur} ${BAS - HAUT}`, preserveAspectRatio: "xMidYMid meet", overflow: "visible" });
    const g = el("g", {}, svg);
    if (d.tr === "tiret") { el("path", { d: d.g, transform: "scale(1 -1)", fill: "#000", stroke: "#000", "stroke-width": GRAS }, g); return svg; }
    if (rang === 1) { symboles(g, d, false, "arriere"); el("path", { d: d.g, transform: "scale(1 -1)", fill: "#000", stroke: "#000", "stroke-width": GRAS, "stroke-linejoin": "round" }, g); symboles(g, d, false, "avant"); }
    if (rang === 2) { symboles(g, d, false, "arriere"); premierTrait(g, d); symboles(g, d, false, "avant"); }
    if (rang === 3) symboles(g, d, false);
    if (rang === 4) symboles(g, d, true);
    return svg;
  }

  function dessiner() {
    const prenom = normaliser(champ.value);
    feuille.innerHTML = "";
    const cols = [], inconnus = [];
    for (const ch of prenom) {
      if (ch === " ") { cols.push(null); continue; }
      const d = lettre(ch);
      if (d) cols.push(d); else inconnus.push(ch);
    }
    avis.hidden = !inconnus.length;
    if (inconnus.length) avis.textContent = "Lettre non disponible : " + [...new Set(inconnus)].join(" ");
    if (!cols.some(Boolean)) { feuille.classList.add("vide"); return; }
    feuille.classList.remove("vide");
    let largeur = 0;
    for (const d of cols) if (d && d.tr !== "tiret") largeur = Math.max(largeur, d.lw + 700);
    largeur = Math.max(largeur, 1500);
    const n = cols.length;
    const table = document.createElement("div");
    table.className = "grille";
    table.style.setProperty("--n", n);
    table.style.setProperty("--ratio", `${largeur} / ${BAS - HAUT}`);
    for (let r = 1; r <= 5; r++) {   // 5e rangée : cases vides
      for (const d of cols) {
        const c = document.createElement("div");
        c.className = "case" + (d ? "" : " espace");
        if (d) c.appendChild(cellule(d, r, largeur));
        table.appendChild(c);
      }
    }
    feuille.appendChild(table);
    ajuster();
  }

  // La grille remplit la feuille (largeur ou hauteur, selon ce qui limite)
  function ajuster() {
    const g = feuille.querySelector(".grille");
    if (!g) return;
    const n = +g.style.getPropertyValue("--n");
    const [w, h] = g.style.getPropertyValue("--ratio").split("/").map(Number);
    const imp = window.matchMedia("print").matches;
    const W = imp ? 9.8 * 96 : Math.min(feuille.clientWidth || 900, 1100);
    const H = imp ? 7.4 * 96 : Math.max(420, window.innerHeight * 0.95);
    const caseW = Math.min(W / n, (H / 5) * w / h);
    g.style.width = (caseW * n) + "px";
  }

  champ.addEventListener("input", dessiner);
  document.getElementById("form").addEventListener("submit", e => { e.preventDefault(); dessiner(); });
  document.getElementById("imprimer").addEventListener("click", () => { dessiner(); window.print(); });
  window.addEventListener("resize", ajuster);
  window.matchMedia("print").addEventListener("change", ajuster);
  window.addEventListener("beforeprint", ajuster);
  window.addEventListener("afterprint", ajuster);

  // Prénom d'exemple au départ (fictif), ou ?p=… pour tester
  const q = new URLSearchParams(location.search).get("p");
  champ.value = q || "Zébulon";
  dessiner();
})();

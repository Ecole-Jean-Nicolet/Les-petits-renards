// Page de traçage d'une lettre, à imprimer (demande de Julie, 29 déc.) : imprimer-lettre.html#A ou #a
// Même disposition que la page où l'enfant trace dans son cahier des minuscules :
//  - en haut : « J'écris » + la lettre avec ses symboles ;
//  - bande noire : une case par trait (le nouveau en noir, les autres pâles), puis la lettre complète ;
//  - 5 lettres pâles à repasser, 5 cases avec les symboles seuls, 5 cases vides, 6 petites cases vides.
// Symboles : placements de « Mon prénom » (prenom/lettres.js), dessins nets de imprimer-symboles.js. Découpage en traits : la démonstration (demo-ecrit-lettres/).
// Toute la feuille est UN SEUL dessin SVG : elle tient toujours sur une page et la bande noire s'imprime partout.
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var LARGEUR = 760, HAUTEUR = 940;       // plus large que la zone imprimable d'une feuille lettre : jamais de 2e page
  var NOIR = '#1f1f1f', GRIS = '#b4b4b4', PALE = '#d2d2d2';
  var ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  function el(nom, attrs, parent) {
    var e = document.createElementNS(NS, nom);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // ---- La lettre : police, épaisseur et symboles de « Mon prénom » (placements vérifiés par Julie),
  // découpée en traits avec les chemins de la démonstration (demo-ecrit-lettres/). ----
  // Tout est converti en unités de la police (y vers le bas), comme dans prenom/lettres.js.
  var EPAIS = 117;                        // trait de la police (73) + gras de « Mon prénom » (44)
  function boiteGlyphe(d) {
    var svg = el('svg', { width: 0, height: 0, style: 'position:absolute' }, document.body);
    var b = el('path', { d: d }, svg).getBBox();
    svg.remove();
    return [b.x, -b.y - b.height, b.width, b.height];
  }
  var numero = 0;
  function type(n) { return n.replace(/\d+$/, '').replace(/(Haut|Bas)$/, '').replace('fillette', 'fille'); }
  function preparer(M, L) {
    var P = window.PRENOM_LETTRES[M], b = boiteGlyphe(P.g), m = 36.5;     // m = demi-trait de la police
    var vraiK = M === 'k';                // « Mon prénom » dessine le k comme un K : ici, vraie forme du k (Julie, 20 déc.)
    var X = [], Y = [];
    L.traits.forEach(function (t) { t.chemin.forEach(function (p) { X.push(p[0]); Y.push(p[1]); }); });
    var x0 = Math.min.apply(0, X), x1 = Math.max.apply(0, X), y0 = Math.min.apply(0, Y), y1 = Math.max.apply(0, Y);
    var ky = (b[3] - 2 * m) / (y1 - y0), kx = x1 - x0 > 60 ? (b[2] - 2 * m) / (x1 - x0) : ky;
    if (vraiK) { kx = ky; b[2] = (x1 - x0) * kx + 2 * m; }
    var cx = b[0] + b[2] / 2, mx = (x0 + x1) / 2;
    var vers = function (p) { return [cx + (p[0] - mx) * kx, b[1] + m + (p[1] - y0) * ky]; };
    var traits = L.traits.map(function (t, i) {
      // k, K : la 2e glissade part de la tige (sans le petit bout de tige du début)
      var ch = /^k$/i.test(M) && i === 2 ? t.chemin.slice(1) : t.chemin;
      return { pts: ch.map(vers), avant: t.avant && vers(t.avant), apres: t.apres && vers(t.apres), ronds: t.ronds, sy: [], point: null };
    });
    // chaque symbole de « Mon prénom » va avec le trait de la démonstration qui a le même symbole, au même endroit
    var libres = [], tous = P.sy.map(function (s) { return Object.assign({}, s); });
    if (vraiK) {
      tous = [];
      L.traits.forEach(function (t, i) {
        t.symboles.forEach(function (n) {
          var s = L.symboles[n], e = kx / L.echelle, c = vers([(s.x - L.origine[0]) / L.echelle, (s.y - L.origine[1]) / L.echelle]);
          tous.push({ i: n, href: s.src, x: c[0], y: c[1], w: s.w * e, h: s.h * e, r: 0 });
        });
      });
    }
    L.traits.forEach(function (t, i) {
      t.symboles.forEach(function (n) {
        var s = L.symboles[n], c = [(s.x + s.w / 2 - L.origine[0]) / L.echelle, (s.y + s.h / 2 - L.origine[1]) / L.echelle];
        if (n === 'point') traits[i].point = true;                                   // point de départ gris (O, Q)
        else libres.push({ i: i, t: type(n), c: vers(c) });
      });
    });
    tous.forEach(function (s) {
      var c = [s.x + s.w / 2, s.y + s.h / 2];
      libres.filter(function (q) { return q.t === type(s.i) && !q.pris; })
        .forEach(function (q) { q.paires = Math.hypot(q.c[0] - c[0], q.c[1] - c[1]); });
      var q = libres.filter(function (q) { return q.t === type(s.i) && !q.pris; }).sort(function (a, b) { return a.paires - b.paires; })[0];
      if (!q) return;
      q.pris = true; traits[q.i].sy.push(s);
      placer(s, traits[q.i], M, traits[q.i - 1]);
      if (s.i === 'casque' && M !== 'S' && M !== 's') s.gauche = b[0] + m;                              // casque coupé à la tige, comme dans le SMART
    });
    // O, Q, o : le point est sur le trait, au bout de la pale en haut à droite du vire-vent (Julie, 29 déc.)
    traits.forEach(function (t) {
      var v = t.sy.filter(function (s) { return s.i === 'virevent'; })[0];
      if (!t.point || !v) { t.point = null; return; }
      var c = [v.x + v.w / 2, v.y + v.h / 2], a = Math.atan2(v.y + PALE_HAUT[1] * v.h - c[1], v.x + PALE_HAUT[0] * v.w - c[0]);
      t.point = echantillon(t).sort(function (p, q) { return ecart(p) - ecart(q); })[0];
      function ecart(p) { return Math.abs(Math.atan2(Math.sin(Math.atan2(p[1] - c[1], p[0] - c[0]) - a), Math.cos(Math.atan2(p[1] - c[1], p[0] - c[0]) - a))); }
    });
    return { nom: L.nom, traits: traits, boite: b, tous: tous };
  }
  // ---- Placements calculés d'après le trait (commentaires de Julie sur les fiches, 29 déc.) ----
  var PALE_HAUT = [0.85, 0.21];           // bout de la pale en haut à droite, dans l'image du vire-vent
  function echantillon(t) {               // points réguliers le long du trait
    var p = el('path', { d: chemin(t) }), n = p.getTotalLength(), P = [];
    for (var i = 0; i <= 240; i++) { var q = p.getPointAtLength(n * i / 240); P.push([q.x, q.y]); }
    return P;
  }
  function placer(s, t, M, avant) {
    var A = t.pts[0], B = t.pts[t.pts.length - 1];
    if (s.i === 'voiture') {               // le devant de la voiture touche le début du trait, sans se cacher derrière
      s.x = A[0] - EPAIS / 2 + 12 - 0.957 * s.w;
      if (M === 'e') s.y = A[1] - 0.72 * s.h;      // e : milieu de la voiture vis-à-vis du trait (Julie, 1er janv.)
    } else if (/^fille/.test(type(s.i))) {
      // Assise juste au-dessus du trait : la ligne fesses-talon suit exactement le bord du trait.
      var haut = A[1] < B[1] ? A : B, bas = haut === A ? B : A, n = Math.hypot(bas[0] - haut[0], bas[1] - haut[1]);
      var u = [(bas[0] - haut[0]) / n, (bas[1] - haut[1]) / n], miroir = u[0] > 0;
      var F = window.IMPRIMER_SYMBOLES.fille, k = (M === 'W' ? 640 : s.h < 760 ? 700 : 820) / F.h;
      var f = miroir ? -1 : 1, a = F.appui[0], z = F.appui[1];           // fesses, talon
      var tourne = Math.atan2(u[1], u[0]) - Math.atan2(z[1] - a[1], f * (z[0] - a[0]));
      var N = miroir ? [-u[1], u[0]] : [u[1], -u[0]]; if (N[1] > 0) N = [-N[0], -N[1]];     // côté du dessus
      var bord = EPAIS / 2 + 4, d = (FILLE[M] || 0) + 30;               // distance des fesses au bout du trait
      s.fille = { p: [haut[0] + u[0] * d + N[0] * bord, haut[1] + u[1] * d + N[1] * bord], r: tourne * 180 / Math.PI, k: k, f: f, a: a };
    } else if (type(s.i) === 'echelle') {
      s.echelle = { t: t, cote: -1, avant: avant }; s.dessus = 1;         // à l'intérieur (29 déc.), jusqu'en bas, par-dessus l'autre trait (1er janv.), derrière la fillette
    } else if (s.i === 'ver') s.ver = { t: t, debut: /^[gy]$/.test(M) ? 10 : 60, tete: { g: 45, y: 80 }[M] || 130, dehors: /^[jgy]$/i.test(M) };   // ver à l'extérieur (Julie : j, J le 30 déc. ; g, y le 1er janv., à partir d'en haut complètement)
    else if (M === 'p' && s.i === 'casque') { s.y += 0.06 * s.h; s.h *= 0.94; s.w *= 0.94; }      // p : le casque ne dépasse plus du trait
    else if (M === 'p' && s.i === 'fusee') s.x = (A[1] > B[1] ? A : B)[0] - s.w / 2;      // p : fusée juste sous la tige (Julie, 1er janv.)
  }
  var FILLE = { R: 230 };                  // R : un peu plus bas, pour moins cacher le casque
  function dessiner(s, g, o) {
    g = el('g', { opacity: o }, g);
    if (s.ver) return ver(s.ver, g);
    if (s.echelle) return echelle(s.echelle, g);
    var V = window.IMPRIMER_SYMBOLES[type(s.i)] && window.IMPRIMER_SYMBOLES[s.i] || window.IMPRIMER_SYMBOLES[type(s.i)];
    if (s.fille) {
      var q = s.fille;
      g.setAttribute('transform', 'translate(' + q.p[0] + ' ' + q.p[1] + ') rotate(' + q.r + ') scale(' + q.f * q.k + ' ' + q.k + ') translate(' + -q.a[0] + ' ' + -q.a[1] + ')');
      V = window.IMPRIMER_SYMBOLES.fille;
    } else {
      g.setAttribute('transform', 'translate(' + (s.x + s.w / 2) + ' ' + (s.y + s.h / 2) + ') rotate(' + s.r + ') scale(' + (s.fx ? -1 : 1) * s.w / V.w + ' ' + (s.fy ? -1 : 1) * s.h / V.h + ') translate(' + -V.w / 2 + ' ' + -V.h / 2 + ')');
    }
    V.c.forEach(function (c) { el('path', { d: c[1], fill: c[0], 'fill-rule': 'evenodd' }, g); });
  }
  // Échelle parallèle au trait, collée dessus, du bas jusqu'en haut
  function echelle(e, g) {
    var P = e.t.pts, A = P[0], B = P[P.length - 1], bas = A[1] > B[1] ? A : B, haut = bas === A ? B : A;
    var n = Math.hypot(haut[0] - bas[0], haut[1] - bas[1]), L = 125, m = 22;
    // on efface le bout qui dépasserait de l'autre côté de la glissade (Julie, 1er janv.)
    var a = e.avant.pts, h = a[0], f = a[a.length - 1], k = Math.hypot(f[0] - h[0], f[1] - h[1]), u = [(f[0] - h[0]) / k, (f[1] - h[1]) / k], o = [-u[1] * EPAIS / 2, u[0] * EPAIS / 2];
    var q = function (l, c) { return (h[0] + u[0] * l + o[0] * c) + ' ' + (h[1] + u[1] * l + o[1] * c); }, id = 'coupe' + (++numero);
    el('path', { d: 'M' + q(-3000, 1) + 'L' + q(4000, 1) + 'L' + q(4000, -60) + 'L' + q(-3000, -60) + 'Z' }, el('clipPath', { id: id }, g));
    g = el('g', {}, el('g', { 'clip-path': 'url(#' + id + ')' }, g));
    g.setAttribute('transform', 'translate(' + bas[0] + ' ' + bas[1] + ') rotate(' + Math.atan2(haut[1] - bas[1], haut[0] - bas[0]) * 180 / Math.PI + ')');
    // jusqu'au bas du trait (Julie, 1er janv.) : elle peut empiler sur l'autre trait ; contour blanc pour rester visible sur le noir
    var y0 = e.cote * m / 2,      // empilée sur la moitié de la largeur de son trait (Julie, 1er janv., 14 h)
       y1 = y0 + e.cote * L, deb = -20, d = 'M' + deb + ' ' + y0 + 'H' + n + 'M' + deb + ' ' + y1 + 'H' + n;
    for (var x = deb + 60, nb = Math.round((n - x - 60) / 110), i = 0; i <= nb; i++) d += 'M' + (x + i * (n - x - 60) / nb) + ' ' + y0 + 'V' + y1;
    el('path', { d: d, fill: 'none', stroke: '#fff', 'stroke-width': m + 10, 'stroke-linecap': 'round' }, g);
    el('path', { d: d, fill: 'none', stroke: '#555', 'stroke-width': m, 'stroke-linecap': 'round' }, g);
  }
  // Ver de l'affiche « Le ver de terre » : couché le long de la courbe (dedans, ou dehors pour le j), collé au trait, la tête au bout.
  function ver(v, g) {
    var P = echantillon(v.t), l = 68, off = (v.dehors ? -1 : 1) * (EPAIS / 2 + l - 3), y0 = P[0][1] + v.debut, i;
    var n0 = P.findIndex(function (p) { return p[1] >= y0; }); P = P.slice(n0);
    var n = P.length - 1;
    function norme(i) { var a = P[Math.max(0, i - 3)], b = P[Math.min(n, i + 3)], k = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / k, (b[0] - a[0]) / k, (b[0] - a[0]) / k, (b[1] - a[1]) / k]; }
    var C = P.map(function (p, i) { var N = norme(i); return [p[0] + N[0] * off, p[1] + N[1] * off]; });
    var T = norme(n), fin = C[n], bout = [fin[0] + T[2] * v.tete, fin[1] + T[3] * v.tete];
    var d = 'M' + C.concat([bout]).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
    [['#fff', 2 * l + 18], ['#8f8f8f', 2 * l]].forEach(function (c) {
      el('path', { d: d, fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    });
    var dist = 0;                                                         // anneaux blancs, un peu courbés
    for (i = 1; i < n - 4; i++) {
      dist += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]);
      if (dist < 82) continue;
      dist = 0; var N = norme(i), c = C[i];
      el('path', { d: 'M' + (c[0] + N[0] * l) + ' ' + (c[1] + N[1] * l) + 'Q' + (c[0] - N[2] * 22) + ' ' + (c[1] - N[3] * 22) + ' ' + (c[0] - N[0] * l) + ' ' + (c[1] - N[1] * l), fill: 'none', stroke: '#fff', 'stroke-width': 11 }, g);
    }
    [-1, 1].forEach(function (c) {
      el('circle', { cx: bout[0] + c * 30, cy: bout[1] - 8, r: 27, fill: '#fff' }, g);
      el('circle', { cx: bout[0] + c * 30 + 5, cy: bout[1] - 2, r: 13, fill: '#111' }, g);
    });
    el('path', { d: 'M' + (bout[0] - 32) + ' ' + (bout[1] + 40) + 'q32 34 64 0', fill: 'none', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round' }, g);
  }
  // Même courbe lisse que demo-ecrit.js (cheminSVG)
  function chemin(t) {
    var P = t.pts, d = 'M' + P[0].map(function (n) { return n.toFixed(1); }).join(' ');
    for (var i = 0; i < P.length - 1; i++) {
      var b = P[i], c = P[i + 1], a = P[i - 1] || t.avant || b, e = P[i + 2] || t.apres || c;
      d += ' C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]]
        .map(function (n) { return n.toFixed(1); }).join(' ');
    }
    return d;
  }
  function trait(t, couleur, g) {
    el('path', { d: chemin(t), fill: 'none', stroke: couleur, 'stroke-width': EPAIS, 'stroke-linejoin': 'round' }, g);
    [t.pts[0], t.pts[t.pts.length - 1]].forEach(function (c, k) {
      el('circle', { cx: c[0], cy: c[1], r: EPAIS / 2, fill: couleur }, g);
    });
  }
  // La LETTRE est centrée dans la case (Julie, 29 déc.) ; les symboles peuvent dépasser par-dessus le cadre.
  // traits : [couleur ou null pour chaque trait] ; symboles : [opacité ou 0 pour chaque trait]
  function lettre(L, parent, x, y, w, h, traits, symboles) {
    parent = el('g', {}, parent);
    var b = L.boite, k = Math.min(0.57 * h / b[3], 0.58 * w / b[2]);
    var svg = el('g', { transform: 'translate(' + (x + w / 2) + ' ' + (y + h / 2) + ') scale(' + k + ') translate(' + -(b[0] + b[2] / 2) + ' ' + -(b[1] + b[3] / 2) + ')' }, parent);
    var fond = el('g', {}, svg), milieu = el('g', {}, svg), echelles = el('g', {}, svg), devant = el('g', {}, svg);
    var ordre = L.traits.map(function (t, i) { return i; });
    // les traits pâles d'abord, le trait foncé par-dessus
    ordre.sort(function (a, b) { return (traits[a] === NOIR) - (traits[b] === NOIR) || a - b; });
    ordre.forEach(function (i) { if (traits[i]) trait(L.traits[i], traits[i], milieu); });
    L.tous.forEach(function (s) {                                        // même ordre de dessin que « Mon prénom »
      var i = L.traits.findIndex(function (t) { return t.sy.indexOf(s) >= 0; });
      if (i < 0 || !symboles[i]) return;
      var hote = s.dessus ? echelles : s.b ? fond : devant;
      if (s.gauche !== undefined) {
        var id = 'coupe' + (++numero);
        el('rect', { x: s.gauche, y: -4000, width: 5000, height: 8000 }, el('clipPath', { id: id }, hote));
        hote = el('g', { 'clip-path': 'url(#' + id + ')' }, hote);
      }
      dessiner(s, hote, symboles[i]);
    });
    L.traits.forEach(function (t, i) {
      if (t.point && symboles[i]) el('circle', { cx: t.point[0], cy: t.point[1], r: 85, fill: '#808080', opacity: symboles[i] }, devant);
    });
    return parent;
  }
  function cadre(g, x, y, w, h) { el('rect', { x: x, y: y, width: w, height: h, fill: '#fff', stroke: '#000', 'stroke-width': 2.5 }, g); }

  function feuille(L) {
    var svg = el('svg', { viewBox: '0 0 ' + LARGEUR + ' ' + HAUTEUR, role: 'img', 'aria-label': 'Page de traçage : ' + L.nom });
    var n = L.traits.length, tous = function (v) { return L.traits.map(function () { return v; }); };
    // En-tête
    el('image', { href: 'lettres-img/icone-ecrit.png', x: 20, y: 0, width: 130, height: 130 }, svg);
    var tete = lettre(L, svg, 190, 0, 140, 140, tous(NOIR), tous(1));
    // Bande des étapes
    var hb = 200, yb = 142, nb = n + 1, ec = 18, wc = Math.min(158, (LARGEUR - ec * (nb + 1)) / nb), hc = hb - 36;
    el('rect', { x: 0, y: yb, width: LARGEUR, height: hb, rx: 6, fill: '#000' }, svg);
    var vide = (LARGEUR - nb * wc) / (nb + 1);
    for (var k = 0; k < nb; k++) el('rect', { x: vide + k * (wc + vide), y: yb + 18, width: wc, height: hc, fill: '#fff' }, svg);
    for (k = 0; k < nb; k++) {
      var fini = k === n;
      lettre(L, svg, vide + k * (wc + vide), yb + 18, wc, hc,
        L.traits.map(function (t, i) { return fini ? GRIS : i === k ? NOIR : i < k ? PALE : null; }),
        L.traits.map(function (t, i) { return fini || i === k ? 1 : i < k ? 0.4 : 0; }));
    }
    // Pratique
    var w = 122, h = 138, e5 = (LARGEUR - 5 * w) / 6;
    [360, 508, 656].forEach(function (y) { for (var i = 0; i < 5; i++) cadre(svg, e5 + i * (w + e5), y, w, h); });
    [360, 508].forEach(function (y, r) {
      for (var i = 0; i < 5; i++) lettre(L, svg, e5 + i * (w + e5), y, w, h, tous(r ? null : GRIS), tous(1));
    });
    var p = 98, hp = 126, e6 = (LARGEUR - 6 * p) / 7;
    for (var i = 0; i < 6; i++) cadre(svg, e6 + i * (p + e6), 806, p, hp);
    // en-tête : rien de coupé en haut de la page ni caché par la bande noire (Julie, 1er janv. : dauphin du u)
    svg.style.cssText = 'position:absolute;visibility:hidden'; document.body.appendChild(svg);
    var bt = tete.getBBox(); svg.remove(); svg.removeAttribute('style');
    if (bt.y < 2 || bt.y + bt.height > 138) {
      var kt = Math.min(1, 134 / bt.height), yt = kt < 1 ? 3 - bt.y * kt : bt.y < 2 ? 3 - bt.y : 137 - bt.y - bt.height;
      tete.setAttribute('transform', 'translate(' + 260 * (1 - kt) + ' ' + yt + ') scale(' + kt + ')');
    }
    return svg;
  }

  var recues = {};
  window.DEMO_LETTRE = function (cle, L) { recues[cle] = L; };
  function estMaj(M) { return M !== M.toLowerCase(); }
  function charger(M, fini) {
    if (recues[M]) return fini(recues[M]);
    var s = document.createElement('script');
    s.src = M === 'd' ? 'imprimer-lettre-d.js' : 'demo-ecrit-lettres/' + M + (estMaj(M) ? '-maj.js' : '-min.js');
    s.onload = function () { recues[M] = preparer(M, recues[M]); fini(recues[M]); };
    document.head.appendChild(s);
  }
  var $ = function (id) { return document.getElementById(id); };
  function montrer() {
    var M = decodeURIComponent(location.hash.slice(1)).charAt(0);
    if (!/^[a-z]$/i.test(M)) M = 'A';
    var nom = M + (estMaj(M) ? ' majuscule' : ' minuscule');
    $('titre').textContent = nom;
    document.title = nom + ' – page à imprimer';
    $('retour').href = 'index.html#lettre-' + M.toLowerCase();
    [['minuscules', ALPHABET.map(function (c) { return c.toLowerCase(); })], ['majuscules', ALPHABET]].forEach(function (r) {
      $(r[0]).innerHTML = r[1].map(function (c) { return '<a href="#' + c + '"' + (c === M ? ' class="ici"' : '') + '>' + c + '</a>'; }).join('');
    });
    $('imprimer').disabled = true;
    charger(M, function (L) {
      if ($('titre').textContent.charAt(0) !== M) return;     // on a déjà changé de lettre
      var svg = feuille(L);
      $('feuille').replaceChildren(svg);
      encre = el('g', { 'class': 'encre', fill: 'none', stroke: '#1f3fb5', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); outils();
      // on imprime seulement quand toutes les images sont là (sinon des symboles manqueraient)
      var liens = Array.from(new Set(Array.from(svg.querySelectorAll('image'), function (i) { return i.getAttribute('href'); })));
      Promise.all(liens.map(function (u) { var i = new Image(); i.src = u; return i.decode().catch(function () {}); }))
        .then(function () { if (svg.isConnected) $('imprimer').disabled = false; });
    });
  }
  // ---- Écrire directement sur la feuille, au doigt ou au crayon (Julie, 1er janv. 2027) ----
  // Le bouton « Écrire dessus » l'allume ; deux doigts = faire défiler. L'encre reste à l'écran, elle ne s'imprime pas.
  var encre = null, ecriture = false, enCours = null, actif = null, stylet = -1e9, doigts = {}, defile = null;
  function outils() {
    var F = $('feuille'), vide = !encre || !encre.children.length;
    F.classList.toggle('ecriture', ecriture); $('ecrire').setAttribute('aria-pressed', ecriture);
    $('annuler').hidden = $('effacer').hidden = !ecriture && vide; $('annuler').disabled = $('effacer').disabled = vide;
  }
  function lieu(e) { var p = encre.getScreenCTM().inverse(); return (e.clientX * p.a + p.e).toFixed(1) + ' ' + (e.clientY * p.d + p.f).toFixed(1); }
  function milieu() { var k = Object.keys(doigts); return k.reduce(function (s, i) { return s + doigts[i]; }, 0) / k.length; }
  function poser(e) {
    if (!ecriture || !encre || e.button > 0) return;
    e.preventDefault();
    if (e.pointerType === 'pen') { stylet = e.timeStamp; if (enCours && enCours.doigt) { enCours.remove(); enCours = null; } doigts = {}; defile = null; }
    if (e.pointerType === 'touch') {
      if (e.timeStamp - stylet < 5000) return;                            // la paume posée pendant qu'on écrit au stylet
      doigts[e.pointerId] = e.clientY;
      if (Object.keys(doigts).length > 1) { if (enCours) { enCours.remove(); enCours = null; } defile = milieu(); return; }
    }
    if (enCours) return;
    try { $('feuille').setPointerCapture(e.pointerId); } catch (x) { /* pointeur déjà relâché */ }
    actif = e.pointerId; var q = lieu(e);
    enCours = el('path', { d: 'M' + q + 'L' + q }, encre); enCours.doigt = e.pointerType === 'touch';
  }
  function bouger(e) {
    if (doigts[e.pointerId] !== undefined) doigts[e.pointerId] = e.clientY;
    if (defile !== null) { var m = milieu(); window.scrollBy(0, defile - m); defile = m; return; }
    if (!enCours || e.pointerId !== actif) return;
    e.preventDefault(); if (e.pointerType === 'pen') stylet = e.timeStamp;
    enCours.setAttribute('d', enCours.getAttribute('d') + 'L' + lieu(e));
  }
  function lever(e) {
    delete doigts[e.pointerId]; if (Object.keys(doigts).length < 2) defile = null;
    if (e.pointerId === actif) { enCours = null; actif = null; outils(); }
  }
  function rien(e) { if (ecriture) e.preventDefault(); }
  [['pointerdown', poser], ['pointermove', bouger], ['pointerup', lever], ['pointercancel', lever], ['touchstart', rien], ['touchmove', rien]]
    .forEach(function (v) { $('feuille').addEventListener(v[0], v[1], { passive: false }); });
  $('ecrire').onclick = function () { ecriture = !ecriture; outils(); };
  $('annuler').onclick = function () { if (encre && encre.lastChild) encre.lastChild.remove(); outils(); };
  $('effacer').onclick = function () { if (encre) encre.replaceChildren(); outils(); };
  $('imprimer').onclick = function () { window.print(); };
  window.addEventListener('hashchange', montrer);
  montrer();
})();

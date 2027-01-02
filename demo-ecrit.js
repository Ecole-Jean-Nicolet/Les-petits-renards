// Démonstration « J'écris » : des cases de gauche à droite qui ajoutent un trait chacune.
// En haut : dans chaque case, le nouveau trait apparaît en gris puis se trace dans la couleur de son affiche
// (les traits déjà faits restent pâles).
// En dessous : UNE seule grande case où les traits s'ajoutent l'un après l'autre (la composition dans le temps).
// Démonstration seulement : l'enfant regarde, il ne trace pas.
// Lien direct : demo-ecrit.html#d
(function () {
  'use strict';

  // ---- Lettres (forme = police Tracé québécois ; symboles = SMART Notebook de Julie) ----
  // Les chemins des traits sont en unités de la police (y vers le haut) ; ils servent seulement
  // à dévoiler la lettre à mesure : la forme affichée reste toujours celle de la police.
  // d : UN SEUL tracé continu, comme quand on écrit la lettre (Julie, 20 déc.) : on fait la caverne,
  // on monte jusqu'en haut, on redescend jusqu'en bas. Ce tracé est coupé en 3 morceaux :
  // 1) la caverne (s'arrête là où elle allait continuer vers le haut), 2) la fusée (continue vers le haut),
  // 3) la goutte (redescend toute la tige). Chemins = ligne du milieu du trait dans la vidéo du d (pixels vidéo).
  var D_CAVERNE = [[689, 723], [656, 694], [610, 680], [564, 674], [518, 677], [475, 686], [435, 703], [401, 726], [372, 753], [348, 782], [329, 811], [314, 841], [303, 870], [295, 898], [289, 926], [285, 953], [282, 980], [281, 1009], [283, 1037], [286, 1066], [293, 1096], [303, 1127], [317, 1158], [335, 1189], [358, 1220], [387, 1248], [422, 1272], [462, 1288], [505, 1296], [549, 1296], [593, 1287], [634, 1267], [669, 1239], [689, 1201]];
  var D_MONTE = [[689, 1201], [699, 1158], [713, 1110], [725, 1055], [730, 990], [730, 880], [729, 760], [729, 640], [728, 520], [728, 396]];
  var D_DESCEND = [[728, 396], [729, 520], [730, 640], [731, 760], [732, 880], [733, 1000], [733, 1120], [734, 1240], [734, 1298]];
  var LETTRES = {
    d: {
      nom: 'd minuscule',
      video: true, epaisseur: 49,                 // trait de la vidéo : 49 px
      // contour de la lettre finale de la vidéo (pixels de la vidéo) : sert seulement à vérifier
      glyphe: 'M732 372 724 372 717 375 711 381 708 388 708 695 707 696 703 693 700 692 695 688 692 687 687 683 677 678 675 676 651 665 649 665 633 659 630 659 626 657 617 656 612 654 606 654 605 653 601 653 600 652 594 652 593 651 568 650 567 649 526 650 525 651 509 652 508 653 502 653 501 654 497 654 496 655 486 656 485 657 482 657 478 659 471 660 470 661 456 665 451 668 449 668 439 673 437 673 429 677 427 679 420 682 390 702 372 718 371 718 341 749 341 750 336 755 321 775 310 792 308 797 306 799 289 835 289 837 284 848 284 850 283 851 283 853 275 875 275 878 273 882 272 889 270 893 270 896 269 897 269 900 267 905 267 909 266 910 266 914 265 915 265 919 264 920 264 924 263 925 263 929 262 930 260 950 259 951 258 973 257 974 257 1001 256 1002 256 1011 257 1012 257 1015 256 1016 257 1017 257 1034 258 1035 259 1055 260 1056 261 1068 262 1069 262 1075 264 1080 265 1090 266 1091 267 1098 269 1102 269 1105 272 1112 272 1115 273 1116 275 1124 277 1127 279 1135 283 1143 283 1145 292 1163 292 1165 294 1167 301 1182 303 1184 304 1187 306 1189 307 1192 309 1194 314 1203 317 1206 321 1213 333 1229 346 1243 346 1244 359 1257 360 1257 367 1264 368 1264 373 1269 385 1278 402 1289 409 1292 411 1294 421 1299 423 1299 428 1302 430 1302 438 1306 440 1306 453 1311 456 1311 460 1313 468 1314 473 1316 477 1316 478 1317 484 1317 485 1318 489 1318 490 1319 497 1319 498 1320 505 1320 506 1321 548 1321 549 1320 557 1320 558 1319 565 1319 566 1318 570 1318 571 1317 577 1317 578 1316 593 1313 596 1311 599 1311 600 1310 608 1308 615 1304 617 1304 635 1295 637 1293 646 1288 666 1273 681 1260 682 1260 682 1259 684 1258 698 1244 698 1243 708 1232 709 1233 709 1299 710 1300 711 1307 714 1312 720 1318 726 1321 737 1322 738 1321 744 1320 749 1317 752 1314 757 1305 757 1302 758 1301 758 1250 757 1249 757 1160 756 1159 757 1157 756 1153 757 1152 756 1151 756 1066 755 1065 756 1063 755 1062 755 978 754 977 753 808 752 807 752 723 751 722 752 720 752 702 751 701 751 616 750 615 751 610 750 609 750 524 749 523 749 520 750 519 750 517 749 516 749 513 750 512 750 510 749 509 749 506 750 505 750 503 749 502 749 418 748 417 748 413 749 411 748 410 748 387 747 386 747 384 741 376 738 374 736 374ZM591 700 592 701 597 701 598 702 603 702 608 704 616 705 617 706 623 707 624 708 632 710 635 712 637 712 657 722 680 737 689 741 691 743 693 743 704 749 706 749 708 751 708 937 707 938 706 1001 705 1002 704 1037 703 1038 703 1052 702 1053 702 1065 701 1066 701 1074 700 1075 699 1095 698 1096 698 1103 697 1104 697 1111 696 1112 695 1127 694 1128 694 1134 693 1135 693 1141 692 1142 692 1147 691 1148 691 1153 690 1154 690 1159 689 1160 687 1177 673 1198 652 1221 651 1221 644 1228 639 1231 635 1235 610 1253 596 1260 594 1260 591 1262 589 1262 583 1265 580 1265 576 1267 572 1267 571 1268 563 1269 562 1270 557 1270 556 1271 548 1271 547 1272 508 1272 507 1271 493 1270 492 1269 488 1269 487 1268 483 1268 482 1267 478 1267 477 1266 466 1264 460 1261 452 1259 447 1256 445 1256 438 1252 436 1252 434 1250 422 1244 405 1232 390 1218 389 1218 371 1198 359 1182 349 1167 344 1157 342 1155 331 1133 329 1126 324 1116 324 1114 316 1092 315 1085 313 1081 313 1077 312 1076 312 1072 311 1071 311 1066 310 1065 310 1061 309 1060 309 1054 308 1053 308 1045 307 1044 307 1037 306 1036 305 998 306 997 306 974 307 973 307 962 308 961 308 954 309 953 309 946 310 945 311 934 312 933 312 929 313 928 315 914 318 906 318 902 320 898 322 888 323 887 329 867 331 864 331 862 333 859 333 857 337 849 337 847 348 824 350 822 352 817 366 796 373 788 373 787 388 771 388 770 411 748 417 744 422 739 445 724 465 714 467 714 470 712 472 712 488 706 491 706 492 705 495 705 500 703 504 703 505 702 517 701 518 700 525 700 526 699 527 700 528 699 543 699 544 698 567 698 568 699Z',
      // pixels de la vidéo -> page (calée sur le d du SMART Notebook : même hauteur, même tige)
      origine: [312.418, -6.029], echelle: 0.082389,
      cadre: [322, 0, 76, 124],                          // x, y, largeur, hauteur de la vue
      symboles: {
        chapeau: { src: 'demo-ecrit-img/d-chapeau.png', x: 359.69, y: 39.87, w: 19.65, h: 15.13 },
        ourson:  { src: 'demo-ecrit-img/d-ourson.png',  x: 337.13, y: 72.31, w: 27.91, h: 25.04 },
        fusee:   { src: 'demo-ecrit-img/d-fusee.png',   x: 365.80, y: 86.99, w: 9.57,  h: 31.78 },
        nuage:   { src: 'demo-ecrit-img/d-nuage.png',   x: 358.57, y: 3.18,  w: 27.49, h: 16.46,
                   goutte: [0.503, 0.887, 0.226] }   // petite goutte sous le nuage : centre x, centre y, hauteur (fractions de l'image)
      },
      traits: [
        // ronds = bouts arrondis (vrais bouts du tracé) ; les coupes entre deux morceaux sont droites
        { nom: 'la caverne', couleur: '#6e828c', symboles: ['chapeau', 'ourson'], cavalier: 'chapeau', duree: 2.6,
          chemin: D_CAVERNE, apres: D_MONTE[1], ronds: [true, false] },
        { nom: 'la fusée', couleur: '#e0b800', symboles: ['fusee'], cavalier: 'fusee', duree: 2.0,
          chemin: D_MONTE, avant: D_CAVERNE[D_CAVERNE.length - 2], ronds: [false, true], sansLever: true },
        { nom: 'la goutte de pluie', couleur: '#0001f2', symboles: ['nuage'], cavalier: 'goutte', duree: 1.8,
          chemin: D_DESCEND, ronds: [true, true], sansLever: true }
      ]
    }
  };

  var SVGNS = 'http://www.w3.org/2000/svg';
  var GRAS = 34;               // la police est affichée en gras, comme dans le SMART Notebook
  var ENCRE_ENFANT = '#3a3a3a';
  var ENCRE = '#1f1f1f', PALE = '#d2d2d2', GRIS = '#a6a6a6', NOUVEAU = '#e8590c';
  var uid = 0;

  function el(nom, attrs, parent) {
    var e = document.createElementNS(SVGNS, nom);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function sy(L) { return L.video ? 1 : -1; }   // vidéo : y vers le bas ; police : y vers le haut
  function vers(L, p) {          // unités de la lettre -> unités de la page
    return [L.origine[0] + p[0] * L.echelle, L.origine[1] + sy(L) * p[1] * L.echelle];
  }
  // courbe lisse (Catmull-Rom) qui passe par les points ; avant / apres = points voisins du morceau précédent / suivant
  // (pour que deux morceaux d'un même tracé se raccordent sans cassure)
  function cheminSVG(L, pts, avant, apres) {
    var P = pts.map(function (p) { return vers(L, p); });
    var A = avant ? vers(L, avant) : null, Z = apres ? vers(L, apres) : null;
    var d = 'M' + P[0][0].toFixed(2) + ' ' + P[0][1].toFixed(2);
    for (var i = 0; i < P.length - 1; i++) {
      var p0 = P[i - 1] || A || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || (i + 2 === P.length ? Z : null) || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(2) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(2) +
           ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(2) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(2) +
           ' ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2);
    }
    return d;
  }
  function glyphe(L, parent, couleur, masque) {
    var a = { d: L.glyphe, fill: couleur, stroke: couleur, 'stroke-width': L.video ? 0 : GRAS, 'stroke-linejoin': 'round',
              transform: 'translate(' + L.origine[0] + ' ' + L.origine[1] + ') scale(' + L.echelle + ' ' + (sy(L) * L.echelle) + ')' };
    var g = el('g', masque ? { mask: 'url(#' + masque + ')' } : {}, parent);
    el('path', a, g);
    return g;
  }
  function symbole(L, nom, parent, pale) {
    var s = L.symboles[nom];
    var im = el('image', { href: s.src, x: s.x, y: s.y, width: s.w, height: s.h, 'data-nom': nom }, parent);
    if (pale) im.setAttribute('opacity', '0.45');
    return im;
  }
  // Une vue de la lettre : traits 0..n-1 ; le trait n-1 est « nouveau » (foncé), les autres pâles.
  // Si anime est vrai, le dernier trait n'est pas montré : il sera tracé.
  // Masque qui dévoile un trait le long de son chemin. « garde » = polygone (unités de la police) hors duquel
  // le trait est coupé net : ex. la caverne s'arrête juste avant la tige.
  function masque(L, defs, t, cache) {
    var c = L.cadre, id = 'm' + (++uid);
    var m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: c[0], y: c[1], width: c[2], height: c[3] }, defs);
    var hote = m;
    if (t.garde) {
      var cid = 'c' + (++uid);
      var cp = el('clipPath', { id: cid }, defs);
      el('polygon', { points: t.garde.map(function (q) { return vers(L, q).join(','); }).join(' ') }, cp);
      hote = el('g', { 'clip-path': 'url(#' + cid + ')' }, m);
    }
    var p = el('path', { d: cheminSVG(L, t.chemin), fill: 'none', stroke: '#fff', 'stroke-width': t.largeur || 8,
                         'stroke-linecap': 'butt', 'stroke-linejoin': 'round' }, hote);
    if (cache) p.setAttribute('visibility', 'hidden');
    return { id: id, p: p };
  }
  // Un trait dessiné : lettre de la vidéo = le morceau de tracé lui-même (trait d'épaisseur constante,
  // bouts coupés droit, ronds seulement aux vrais bouts du tracé) ; lettre de la police = forme de la police masquée.
  // cache : le trait sera tracé (renvoie le chemin à animer).
  function dessin(L, svg, defs, t, couleur, cache) {
    if (!L.video) {
      var m = masque(L, defs, t, cache);
      glyphe(L, svg, couleur, m.id);
      return m.p;
    }
    var ep = L.epaisseur * L.echelle;
    var g = el('g', {}, svg);
    var p = el('path', { d: cheminSVG(L, t.chemin, t.avant, t.apres), fill: 'none', stroke: couleur, 'stroke-width': ep,
                         'stroke-linecap': 'butt', 'stroke-linejoin': 'round' }, g);
    var bouts = [t.chemin[0], t.chemin[t.chemin.length - 1]];
    p._ronds = bouts.map(function (q, k) {
      if (!t.ronds[k]) return null;
      var c = vers(L, q);
      var r = el('circle', { cx: c[0], cy: c[1], r: ep / 2, fill: couleur }, g);
      if (cache) r.setAttribute('visibility', 'hidden');
      return r;
    });
    if (cache) p.setAttribute('visibility', 'hidden');
    return p;
  }
  // Joint noir à la coupe où un trait part du bout du précédent : sinon un fil pâle reste visible entre les deux.
  // Il apparaît quand ce trait commence à se tracer.
  function joint(L, svg, t, cache) {
    if (!L.video || t.ronds[0]) return;
    var c = vers(L, t.chemin[0]);
    var r = el('circle', { cx: c[0], cy: c[1], r: L.epaisseur * L.echelle / 2, fill: ENCRE }, svg);
    if (cache) r.setAttribute('visibility', 'hidden');
    t._joint = r;
  }
  // « devant: true » sur un symbole : dessiné par-dessus les autres symboles (chapeau du q devant le nuage, Julie 28 déc.).
  function devant(L, svg) {
    svg.querySelectorAll('image[data-nom]').forEach(function (im) { if (L.symboles[im.dataset.nom].devant) im.parentNode.appendChild(im); });
  }
  // Lettre complète avec ses symboles (en-tête).
  function vueModele(L) {
    var svg = el('svg', { viewBox: L.cadre.join(' '), class: 'vue modele' });
    var defs = el('defs', {}, svg);
    L.traits.forEach(function (t) { dessin(L, svg, defs, t, ENCRE); joint(L, svg, t); });
    var gs = el('g', { class: 'symboles' }, svg);   // lettre du haut de la page : symboles PAR-DESSUS les traits (Julie)
    var gd = el('g', { class: 'symboles' }); svg.insertBefore(gd, defs.nextSibling);   // sauf « dessous: true » (ver du g, derrière la lettre dans le Notebook)
    L.traits.forEach(function (t) { t.symboles.forEach(function (nom) { symbole(L, nom, L.symboles[nom].dessous ? gd : gs, false); }); });
    devant(L, svg);
    return svg;
  }
  // Case n du haut : les traits déjà faits (pâles) + le nouveau trait en gris,
  // sur lequel le trait se trace dans la couleur de son affiche.
  function vueCase(L, n) {
    var svg = el('svg', { viewBox: L.cadre.join(' '), class: 'vue' });
    var defs = el('defs', {}, svg);
    for (var i = 0; i < n; i++) {
      var t = L.traits[i];
      if (i < n - 1) dessin(L, svg, defs, t, PALE);
      else {
        // pas de trait gris dessous : le trait se trace à partir de rien (Julie, 21 déc.)
        var trace = dessin(L, svg, defs, t, t.couleur, true);
      }
    }
    var gs = el('g', { class: 'symboles' }); svg.insertBefore(gs, defs.nextSibling);   // symboles SOUS les traits (Julie)
    var nouveaux = [];
    for (var j = 0; j < n; j++) {
      L.traits[j].symboles.forEach(function (nom) {
        var im = symbole(L, nom, gs, j < n - 1);
        if (j === n - 1) nouveaux.push(im);
      });
    }
    devant(L, svg);
    return { svg: svg, trace: trace, nouveaux: nouveaux };
  }

  // Grande case du dessous : UNE seule image qui se compose dans le temps.
  // Tous les traits y sont, cachés au départ ; ils se tracent l'un après l'autre et restent.
  function vueComposee(L) {
    var c = L.cadre;
    var svg = el('svg', { viewBox: c.join(' '), class: 'vue' });
    var defs = el('defs', {}, svg);
    var traces = [], symboles = [];
    L.traits.forEach(function (t) {
      traces.push(dessin(L, svg, defs, t, ENCRE, true));
      joint(L, svg, t, true);
    });
    var gs = el('g', { class: 'symboles' }); svg.insertBefore(gs, defs.nextSibling);   // symboles SOUS les traits (Julie)
    L.traits.forEach(function (t) {
      symboles.push(t.symboles.map(function (nom) { var im = symbole(L, nom, gs, false); im.style.opacity = 0; return im; }));
    });
    devant(L, svg);
    return { svg: svg, traces: traces, symboles: symboles };
  }

  // Partie visible d'un chemin : de là où il entre dans la lettre (et sa zone) jusqu'à là où il en sort.
  // Le personnage ou le crayon ne parcourt que cette partie (il s'arrête pile au bout du trait).
  var testeur = null;
  function dansPolygone(q, poly) {
    var dedans = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) dedans = !dedans;
    }
    return dedans;
  }
  function partieVisible(L, t, p) {
    if (L.video) return [0, p.getTotalLength()];   // le chemin EST le trait
    if (t._vis) return t._vis;
    var len = p.getTotalLength(), s0 = 0, s1 = len;
    try {
      if (!testeur) {
        var sv = el('svg', { width: 0, height: 0, style: 'position:absolute;width:0;height:0' });
        document.body.appendChild(sv);
        testeur = el('path', { d: L.glyphe }, sv);
      }
      var dedans = function (sl) {
        var q = p.getPointAtLength(sl);
        var f = [(q.x - L.origine[0]) / L.echelle, (q.y - L.origine[1]) / (sy(L) * L.echelle)];
        var pt = testeur.ownerSVGElement.createSVGPoint(); pt.x = f[0]; pt.y = f[1];
        return testeur.isPointInFill(pt) && (!t.garde || dansPolygone(f, t.garde));
      };
      var pas = 0.15, a = -1, b = -1;
      for (var sl = 0; sl <= len; sl += pas) { if (dedans(sl)) { if (a < 0) a = sl; b = sl; } }
      if (a >= 0) { s0 = a; s1 = b; }
    } catch (e) { /* navigateur sans isPointInFill : tout le chemin */ }
    return (t._vis = [s0, s1]);
  }

  // ---- Animation d'un trait qui se trace ----
  // Ce qui avance au bout du trait : le personnage lui-même (chapeau, fusée) ou la goutte.
  var POIGNEE = { chapeau: [0.5, 0.85], fusee: [0.5, 0.55] };   // point du symbole posé sur le trait
  function cavalier(L, type, svg) {
    // point d'accroche : « poignee » du symbole lui-même, sinon POIGNEE (chapeau, fusée)
    var pg = (L.symboles[type] && L.symboles[type].poignee) || POIGNEE[type];
    var pv = L.symboles[type] && L.symboles[type].pivot;
    if (pv) {
      // personnage qui reste à sa place et tourne autour de son pivot en suivant le bout du trait (vire-vent du f)
      var sv = L.symboles[type];
      return { el: el('image', { href: sv.src, x: sv.x, y: sv.y, width: sv.w, height: sv.h }, svg),
               pivot: [sv.x + sv.w * pv[0], sv.y + sv.h * pv[1]], a0: null, ang: 0 };
    }
    if (pg) {
      var s = L.symboles[type];
      return { el: el('image', { href: s.src, width: s.w, height: s.h }, svg), ox: s.w * pg[0], oy: s.h * pg[1] };
    }
    if (type === 'crayon') {
      // faux crayon : la pointe est sur le trait, le crayon penché vers la droite
      var g = el('g', {}, svg), k = el('g', { transform: 'rotate(28)' }, g);
      el('rect', { x: -1.7, y: -26, width: 3.4, height: 3, rx: 1, fill: '#f4a3b5', stroke: '#333', 'stroke-width': 0.3 }, k);
      el('rect', { x: -1.7, y: -23.2, width: 3.4, height: 1.6, fill: '#bfbfbf', stroke: '#333', 'stroke-width': 0.3 }, k);
      el('rect', { x: -1.7, y: -21.6, width: 3.4, height: 17.6, fill: '#f6c21c', stroke: '#333', 'stroke-width': 0.3 }, k);
      el('path', { d: 'M-1.7 -4 L0 0 L1.7 -4 Z', fill: '#f1d3a6', stroke: '#333', 'stroke-width': 0.3, 'stroke-linejoin': 'round' }, k);
      el('path', { d: 'M-0.55 -1.3 L0 0 L0.55 -1.3 Z', fill: '#333' }, k);
      return { el: g, point: true };
    }
    if (type === 'goutte') {
      var g = el('path', { d: 'M0 -5 C1.8 -2 3 0 3 1.6 A3 3 0 0 1 -3 1.6 C-3 0 -1.8 -2 0 -5Z',
                           fill: '#2f6bff', stroke: '#0a2a8a', 'stroke-width': 0.6 }, svg);
      return { el: g, goutte: true };
    }
    return { el: el('circle', { r: 2.6, fill: NOUVEAU, stroke: '#fff', 'stroke-width': 0.8 }, svg), point: true };
  }
  // Ver de terre vivant (g, j, y, J) : sa tête descend au bout du trait et son corps s'allonge derrière elle, à l'extérieur
  // de la lettre, comme dans les vidéos (Julie, 1er janv., 20 h). Mêmes mesures que l'image du ver : code/outils/demo-ecrit/ver_dehors.js.
  function verVivant(L, t, p, hote) {
    var s = L.symboles.ver, k = 0.43, R = 68 * k, off = -(30 + R), n = 240, len = p.getTotalLength(), P = [], i;
    var g = el('g', { transform: 'translate(' + L.origine.join(' ') + ') scale(' + L.echelle + ')' }, hote);
    for (i = 0; i <= n; i++) { var q = p.getPointAtLength(len * i / n); P.push([(q.x - L.origine[0]) / L.echelle, (q.y - L.origine[1]) / L.echelle]); }
    function N(i) { var a = P[Math.max(0, i - 6)], c = P[Math.min(n, i + 6)], h = Math.hypot(c[0] - a[0], c[1] - a[1]); return [-(c[1] - a[1]) / h, (c[0] - a[0]) / h, (c[0] - a[0]) / h, (c[1] - a[1]) / h]; }
    var C = P.map(function (q, i) { var m = N(i); return [q[0] + m[0] * off, q[1] + m[1] * off]; }), n0 = 0;
    while (P[n0][1] < P[0][1] + (s.debut || 0)) n0++;
    var corps = el('path', { fill: 'none', stroke: '#8f8f8f', 'stroke-width': 2 * R, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g), anneaux = [], dist = 0;
    for (i = n0 + 1; i < n - 4; i++) {
      dist += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]);
      if (dist < 82 * k) continue;
      dist = 0; var m = N(i), c = C[i];
      var a = el('path', { d: 'M' + [c[0] + m[0] * R, c[1] + m[1] * R] + 'Q' + [c[0] - m[2] * 22 * k, c[1] - m[3] * 22 * k] + ' ' + [c[0] - m[0] * R, c[1] - m[1] * R], fill: 'none', stroke: '#fff', 'stroke-width': 11 * k }, g);
      anneaux.push([i, a]);
    }
    var tete = el('g', {}, g);
    [-1, 1].forEach(function (c) { el('circle', { cx: c * 30 * k, cy: -8 * k, r: 27 * k, fill: '#fff' }, tete); el('circle', { cx: (c * 30 + 5) * k, cy: -2 * k, r: 13 * k, fill: '#111' }, tete); });
    el('path', { d: 'M' + -32 * k + ' ' + 40 * k + 'q' + 32 * k + ' ' + 34 * k + ' ' + 64 * k + ' 0', fill: 'none', stroke: '#fff', 'stroke-width': 13 * k, 'stroke-linecap': 'round' }, tete);
    function ver(e) {
      var b = Math.max(n0 + 8, Math.round(e * n)), T = N(b), d = s.tete * k, B = [C[b][0] + T[2] * d, C[b][1] + T[3] * d];
      corps.setAttribute('d', 'M' + C.slice(n0, b + 1).concat([B]).map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L'));
      anneaux.forEach(function (x) { x[1].setAttribute('visibility', x[0] < b - 4 ? 'visible' : 'hidden'); });
      tete.setAttribute('transform', 'translate(' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + ')');
    }
    ver(0);
    return { el: g, ver: ver };
  }
  function crayonDe(L, svg) {
    if (!svg._crayon) svg._crayon = cavalier(L, 'crayon', svg);
    svg.appendChild(svg._crayon.el);                     // toujours par-dessus
    return svg._crayon;
  }
  function placer(c, x, y, k) {
    c.pos = [x, y];
    if (c.pivot) {
      var a = Math.atan2(y - c.pivot[1], x - c.pivot[0]) * 180 / Math.PI;
      if (c.a0 === null) { c.a0 = a; c.prec = a; }
      var da = a - c.prec; da -= 360 * Math.round(da / 360); c.prec = a; c.ang += da;   // sans saut à ±180°
      c.el.setAttribute('transform', 'rotate(' + c.ang.toFixed(2) + ' ' + c.pivot[0] + ' ' + c.pivot[1] + ')');
      return;
    }
    if (c.goutte || c.point) c.el.setAttribute('transform', 'translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : ''));
    else { c.el.setAttribute('x', x - c.ox); c.el.setAttribute('y', y - c.oy); }
  }
  function tracer(L, t, v, fini, crayon) {
    var j = course;                      // si on recommence, cette animation s'arrête
    var p = v.trace, len = p.getTotalLength();
    p.setAttribute('stroke-dasharray', len + ' ' + len);
    p.setAttribute('stroke-dashoffset', len);
    p.removeAttribute('visibility');
    var ronds = p._ronds || [null, null];
    // en bas, le faux crayon reste visible tout le temps (Julie, 21 déc.) : on garde le même d'un trait à l'autre
    var c = crayon ? crayonDe(L, v.svg) : v.ver || cavalier(L, t.cavalier, t.derriere === undefined ? v.svg : derriere(L, t, v.svg));
    var t0 = null, d = t.duree * 1000, leve = false;
    // La voiture roule DEVANT son trait : il se trace derrière elle et elle s'arrête une fois le trait fini (Julie, 1er janv., 20 h)
    var auto = !crayon && /^voiture/.test(t.cavalier) ? L.symboles[t.cavalier] : null, long = auto ? auto.w * 0.93 : 0;
    var vis = partieVisible(L, t, p), s0 = vis[0], s1 = vis[1];
    var depart = p.getPointAtLength(s0);
    // le nuage du trait (ex. 2e nuage du H), sinon « nuage »
    var n = t.symboles.map(function (s) { return L.symboles[s]; }).filter(function (s) { return s && s.goutte; })[0] || L.symboles.nuage;
    if (c.goutte && n && n.goutte) {
      // la petite goutte du nuage grossit, devient bleue et se place en haut du trait, puis elle descend
      var gx = n.x + n.goutte[0] * n.w, gy = n.y + n.goutte[1] * n.h, k0 = n.goutte[2] * n.h / 9.6;
      var g0 = null, GD = 900;
      placer(c, gx, gy, k0);
      var grossir = function (now) {
        if (j !== course) { if (!crayon) c.el.remove(); return; }
        if (g0 === null) g0 = now;
        var u = Math.min(1, (now - g0) / GD), e = 1 - Math.pow(1 - u, 3);
        placer(c, gx + (depart.x - gx) * e, gy + (depart.y - gy) * e, k0 + (1 - k0) * e);
        if (u < 1) requestAnimationFrame(grossir); else setTimeout(function () { requestAnimationFrame(pas); }, 250);
      };
      requestAnimationFrame(grossir);
    } else if (crayon && c.pos && ((leve = !t.sansLever && L.traits.indexOf(t) > 0) || Math.hypot(c.pos[0] - depart.x, c.pos[1] - depart.y) > 0.5)) {
      // le crayon se déplace jusqu'au départ du trait ; quand il faut lever le crayon, on le voit se lever, puis se reposer (Julie, 1er janv.)
      var p0 = c.pos.slice(), m0 = null, duree = leve ? 1700 : 500, ombre = null;
      var aller = function (now) {
        if (j !== course) return;
        if (m0 === null) m0 = now;
        var u = Math.min(1, (now - m0) / duree), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        var h = 0;
        if (leve) {
          // il se décolle de la feuille (plus gros, son ombre reste dessous), contourne la lettre par la droite, puis se repose
          h = Math.min(1, u / 0.25, (1 - u) / 0.25); h = h * h * (3 - 2 * h);
          var a = Math.max(0, Math.min(1, (u - 0.2) / 0.6)); a = a * a * (3 - 2 * a);
          var loin = Math.hypot(depart.x - p0[0], depart.y - p0[1]), x = p0[0] + (depart.x - p0[0]) * a + Math.min(20, loin * 0.5) * Math.sin(Math.PI * a), y = p0[1] + (depart.y - p0[1]) * a;
          if (!ombre) { ombre = el('ellipse', { rx: 5, ry: 1.8, fill: '#000' }); v.svg.insertBefore(ombre, c.el); }
          ombre.setAttribute('cx', x); ombre.setAttribute('cy', y); ombre.setAttribute('opacity', 0.28 * h);
          placer(c, x + 7 * h, y - 13 * h, 1 + 0.45 * h);
          if (u >= 1) ombre.remove();
        } else placer(c, p0[0] + (depart.x - p0[0]) * e, p0[1] + (depart.y - p0[1]) * e);
        if (u >= 1) placer(c, depart.x, depart.y);
        if (u < 1) requestAnimationFrame(aller); else requestAnimationFrame(pas);
      };
      requestAnimationFrame(aller);
    } else requestAnimationFrame(pas);
    // La fillette ne remonte pas pour commencer (Julie, 1er janv.) : elle glisse à partir de sa place, pendant que le trait
    // se trace depuis le haut, et les deux arrivent en bas ensemble.
    var glisse = null, sf = L.symboles[t.cavalier];
    if (!crayon && /^fillette/.test(t.cavalier) && sf && sf.poignee) {
      var hx = sf.x + sf.w * sf.poignee[0], hy = sf.y + sf.h * sf.poignee[1], dm = 1e9;
      for (var z = 0; z <= 100; z++) { var qz = p.getPointAtLength(len * z / 100), dz = Math.hypot(qz.x - hx, qz.y - hy); if (dz < dm) { dm = dz; glisse = { s: len * z / 100, dx: hx - qz.x, dy: hy - qz.y }; } }
      placer(c, hx, hy);
    }
    function pas(now) {
      if (j !== course) { if (!crayon) c.el.remove(); return; }
      if (t0 === null) { t0 = now; if (auto) d *= 1 + long / (s1 - s0) * 0.6; }
      var u = Math.min(1, (now - t0) / d);
      var e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;   // départ et arrivée en douceur
      var sl = e >= 1 ? len : s0 + e * (s1 - s0);          // à la fin, tout le chemin (bouts arrondis compris)
      if (auto) {
        var roule = e * (s1 - s0 + long);
        sl = e >= 1 ? len : s0 + Math.max(0, roule - long);
        placer(c, auto.x + c.ox + roule, auto.y + c.oy);
      }
      if (ronds[0] && (!auto || sl > s0)) ronds[0].removeAttribute('visibility');   // le bout rond apparaît quand le trait commence
      p.setAttribute('stroke-dashoffset', len - sl);
      var q = p.getPointAtLength(Math.min(sl, s1));
      if (c.ver) c.ver(e);
      else if (auto) { /* déjà placée */ }
      else if (glisse) { var qg = p.getPointAtLength(glisse.s + e * (s1 - glisse.s)); placer(c, qg.x + glisse.dx * (1 - e), qg.y + glisse.dy * (1 - e)); }
      else placer(c, q.x, q.y);
      if (u < 1) requestAnimationFrame(pas);
      else { if (ronds[1]) ronds[1].removeAttribute('visibility'); 
        // le personnage reste au bout de son trait jusqu'à la prochaine démo (Julie, 1er janv., 20 h) : voir ctx.rendre
        if (!crayon) { if (t.cavalier === 'crayon' && !c.ver) setTimeout(function () { c.el.remove(); }, 350); else v.reste = c.el; }
        setTimeout(fini, 350);
      }
    }
  }
  // Groupe sous les traits, coupé au milieu du trait n° t.derriere : ce qui y roule passe derrière ce trait et n'en ressort pas.
  function derriere(L, t, svg) {
    var P = L.traits[t.derriere].chemin, a = vers(L, P[0]), b = vers(L, P[P.length - 1]), k = (b[0] - a[0]) / (b[1] - a[1]), id = 'c' + (++uid);
    var x = function (y) { return a[0] + (y - a[1]) * k; }, h = a[1] - 200, f = b[1] + 200;
    el('polygon', { points: [[x(h), h], [x(f), f], [-2000, f], [-2000, h]].join(' ') }, el('clipPath', { id: id }, svg.querySelector('defs')));
    var g = el('g', { 'clip-path': 'url(#' + id + ')' });
    svg.insertBefore(g, svg.querySelector('.symboles').nextSibling);
    return g;
  }

  // ---- Page ----
  // course : numéro de la séquence en cours ; « Recommencer » en démarre une nouvelle et l'ancienne s'arrête.
  var course = 0, mode = null, phase = null, revoirCb = null, ctx = null, etape = 0, consigne = false;
  function attendre(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  // Laisse passer le résultat seulement si la séquence j est toujours la bonne ; sinon elle s'arrête là.
  function suivre(pr, j) { return pr.then(function (r) { return j === course ? r : new Promise(function () {}); }); }
  function $(id) { return document.getElementById(id); }

  // Boutons et étiquette : « Regarde » et « À toi ! » sont du texte (pas des boutons) ;
  // Revoir, Effacer, Recommencer sont des boutons.
  function etat(e) {
    phase = e;
    var repos = (e === 'repos' || e === 'bravo');
    $('jouer').hidden = !repos; $('essayer').hidden = !repos;
    $('recommencer').hidden = repos; $('refaire').hidden = repos;
    $('effacer').hidden = mode !== 'enfant' || repos;
    $('revoir').hidden = e !== 'atoi';
    var t = { regarde: '👀 Regarde', atoi: '✍ À toi !', bravo: '⭐ Bravo !' }[e] || '';
    $('etat').textContent = t; $('etat').hidden = repos && !t;
    // entre deux traits : dès qu'un trait est fini et pendant que l'enfant regarde le prochain (Julie, 1er janv.)
    $('consigne').hidden = repos || mode !== 'enfant';
    $('consigne').style.visibility = consigne && e === 'regarde' ? '' : 'hidden';   // sa place reste gardée : rien ne bouge
  }

  // La LETTRE est au centre de la case, pas l'ensemble lettre + symboles (Julie, 28 déc.) : une voiture peut dépasser
  // un peu sur le bord de la case. La vue s'agrandit seulement si un symbole dépasserait trop.
  function centrer(L) {
    if (!L.video || L.centre) return;
    var x = [], y = [], ep = L.epaisseur * L.echelle / 2;
    L.traits.forEach(function (t) { t.chemin.forEach(function (p) { var q = vers(L, p); x.push(q[0]); y.push(q[1]); }); });
    var x0 = Math.min.apply(null, x) - ep, x1 = Math.max.apply(null, x) + ep, y0 = Math.min.apply(null, y) - ep, y1 = Math.max.apply(null, y) + ep;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, dx = (x1 - x0) / 2 / 0.8, dy = (y1 - y0) / 2;
    L.traits.forEach(function (t) { t.symboles.forEach(function (nom) {
      var s = L.symboles[nom];
      dx = Math.max(dx, cx - s.x, s.x + s.w - cx); dy = Math.max(dy, cy - s.y, s.y + s.h - cy);
    }); });
    var w = Math.max(76, dx / 0.62, dy / 0.54 * 76 / 124), h = w * 124 / 76;
    L.cadre = [cx - w / 2, cy - h / 2, w, h]; L.centre = true;
  }
  // Toujours pareil d'une lettre à l'autre (Julie, 1er janv., 20 h) :
  // - la voiture est à gauche du trait : le devant touche le début, le milieu de la voiture est vis-à-vis ;
  // - le nuage est collé au haut de son trait (sa goutte y touche).
  function egaliser(L) {
    if (!L.video || L.egal) return;
    L.egal = true;
    var ep = L.epaisseur * L.echelle / 2;
    L.traits.forEach(function (t) {
      var d = vers(L, t.chemin[0]), s = L.symboles[t.cavalier];
      if (/^voiture/.test(t.cavalier) && s) { s.x = d[0] - ep + 0.6 - 0.957 * s.w; s.y = d[1] + 0.15 * s.w - s.h; }
      if (t.cavalier !== 'goutte') return;
      s = t.symboles.map(function (n) { return L.symboles[n]; }).filter(function (n) { return n && n.goutte; })[0] || L.symboles.nuage;
      if (!s || !s.goutte) return;
      var vide = d[1] - ep - (s.y + (s.goutte[1] + s.goutte[2] / 2) * s.h);
      if (vide > -0.8 && Math.abs(s.x + s.goutte[0] * s.w - d[0]) < 8) s.y += vide + 0.8;
    });
  }
  function construire(cle) {
    var L = LETTRES[cle];
    egaliser(L);
    centrer(L);
    var page = $('demo');
    page.innerHTML = '';
    var tete = document.createElement('div'); tete.className = 'tete';
    tete.innerHTML = '<img class="icone" src="lettres-img/icone-ecrit.png" alt="J\'écris">';
    tete.appendChild(vueModele(L));
    page.appendChild(tete);

    var bande = document.createElement('div'); bande.className = 'bande';
    L.traits.forEach(function () {
      var haut = document.createElement('div'); haut.className = 'case';
      bande.appendChild(haut);
    });
    page.appendChild(bande);
    var fleche = document.createElement('div'); fleche.className = 'fleche';
    fleche.innerHTML = '<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M2 10H90" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M84 3L96 10L84 17" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    page.appendChild(fleche);
    var dessous = document.createElement('div'); dessous.className = 'dessous';
    var grande = document.createElement('div'); grande.className = 'case grande';
    dessous.appendChild(document.querySelector('.boutons'));   // boutons à gauche de la grande case (Julie)
    dessous.appendChild(grande);
    page.appendChild(dessous);

    ctx = { L: L, hauts: bande.children, grande: grande };
    $('jouer').onclick = function () { commencer('demo'); };
    $('essayer').onclick = function () { reveillerSon(); commencer('enfant'); };
    $('recommencer').onclick = function () { commencer(mode, 0); };          // tout depuis le début
    $('refaire').onclick = function () { commencer(mode, etape); };           // seulement le trait en cours
    $('effacer').onclick = function () { effacerTout(); };
    $('revoir').onclick = function () { if (revoirCb) { var f = revoirCb; revoirCb = null; f('revoir'); } };
    etat('repos');
    if (/\/enfant$/.test(location.hash)) commencer('enfant');      // lien direct : demo-ecrit.html#d/enfant
  }

  // Démonstration d'un trait dans sa case du haut (case jaune, le personnage trace).
  async function demoHaut(i, delai, j) {
    var L = ctx.L, h = ctx.hauts[i], t = L.traits[i];
    var v = vueCase(L, i + 1);
    v.svg.classList.add('apparait-doux');
    var vieux = h.querySelector('svg.vue');
    if (vieux) { var k = encres.indexOf(vieux._encre); if (k >= 0) encres.splice(k, 1); vieux.remove(); }
    h.appendChild(v.svg);
    if (mode === 'enfant') v.svg._encre = coucheEncre(L, v.svg);   // on peut écrire en tout temps
    if (ctx.rendre) ctx.rendre();                     // le personnage du trait d'avant retourne à sa place
    h.classList.add('actif');
    // le personnage est déjà au début de son trait (la fillette, elle, part d'où elle est : voir glisser)
    var s = L.symboles[t.cavalier], qui = v.nouveaux.filter(function (im) { return im.getAttribute('data-nom') === t.cavalier; })[0];
    if (s && qui && !s.pivot && !/^(fillette|voiture)/.test(t.cavalier)) {
      var pg = s.poignee || POIGNEE[t.cavalier] || [0.5, 0.5], q = v.trace.getPointAtLength(partieVisible(L, t, v.trace)[0]);
      qui.setAttribute('x', q.x - s.w * pg[0]); qui.setAttribute('y', q.y - s.h * pg[1]);
    }
    if (t.symboles.indexOf('ver') >= 0 && L.video) {      // le ver part d'en haut, tout petit
      v.nouveaux.forEach(function (im) { if (im.dataset.nom === 'ver') im.style.opacity = 0; });
      v.ver = verVivant(L, t, v.trace, v.svg.querySelector('.symboles'));
    }
    await suivre(attendre(delai), j);
    await suivre(traceAvecSymbole(L, t, v, v.nouveaux), j);
  }

  // depuis = numéro du trait où on recommence : les traits d'avant restent faits.
  async function commencer(m, depuis) {
    depuis = depuis || 0;
    course++; var j = course;
    mode = m; revoirCb = null; consigne = false; ctx.rendre = null;
    var L = ctx.L, hauts = ctx.hauts, grande = ctx.grande;
    encres = [];
    Array.prototype.forEach.call(hauts, function (h) { h.innerHTML = ''; h.classList.remove('actif', 'atoi'); });
    grande.classList.remove('actif', 'atoi', 'attends');
    grande.innerHTML = '';
    var bas = vueComposee(L);
    bas.symboles.forEach(function (l) { l.forEach(function (im) { im.style.opacity = ''; }); });   // en bas, tous les symboles dès le début
    grande.appendChild(bas.svg);
    var coucheBas = m === 'enfant' ? coucheEncre(L, bas.svg, true) : null;
    // En bas, l'enfant peut tracer EN MÊME TEMPS que la démo (Julie, 21 déc.), un peu avant ou un peu après (1er janv.).
    if (m === 'demo') {                              // le faux crayon est là dès le début, au départ du 1er trait à faire
      var p0 = bas.traces[depuis] || bas.traces[0];
      var q0 = depuis > 0 ? bas.traces[depuis - 1].getPointAtLength(bas.traces[depuis - 1].getTotalLength()) : p0.getPointAtLength(0);
      placer(crayonDe(L, bas.svg), q0.x, q0.y);
    }
    for (var d = 0; d < depuis; d++) {              // traits déjà faits : en haut, case finie ; en bas, trait noir
      var vd = vueCase(L, d + 1);
      hauts[d].appendChild(vd.svg); montrer(vd.trace);
      if (m === 'enfant') vd.svg._encre = coucheEncre(L, vd.svg);
      montrer(bas.traces[d]);
      if (L.traits[d]._joint) L.traits[d]._joint.removeAttribute('visibility');
    }
    etat('regarde');
    await suivre(attendre(500), j);
    for (var i = depuis; i < L.traits.length; i++) {
      var t = L.traits[i];
      etape = i;
      etat('regarde');
      if (m === 'enfant') {
        // vérification prête dès la démo : l'enfant peut tracer en même temps qu'elle.
        // PAS de trait pâle à suivre en bas (Julie, 22 déc.), sauf après 2 essais manqués (1er janv.)
        var guide = dessin(L, bas.svg, null, t, PALE);
        guide.parentNode.setAttribute('class', 'indice'); guide.parentNode.style.opacity = 0;
        bas.svg.insertBefore(guide.parentNode, bas.svg.firstChild);
        var fini = attendreTrace(L, coucheBas, bas.traces[i], guide.parentNode).then(function () { return 'ok'; });
      }
      // 1) en haut : le nouveau trait se trace dans la couleur de son affiche
      await demoHaut(i, 1300, j);
      await suivre(attendre(m === 'enfant' ? 400 : 500), j);
      if (m === 'demo') {
        // 2) en bas, sur la même lettre : un crayon l'ajoute en noir
        if (t._joint) t._joint.removeAttribute('visibility');
        await suivre(traceAvecSymbole(L, t, { svg: bas.svg, trace: bas.traces[i] }, bas.symboles[i], true), j);
      } else {
        // 2) à l'enfant : il finit ce trait en bas (les traits d'avant restent en noir). Réussi seulement
        //    après la démo. Trait sansLever : il continue là où il est rendu, sans lever le crayon.
        etat('atoi');
        if (coucheBas.juge) coucheBas.juge.commence();              // déjà tracé pendant la démo ?
        for (;;) {
          var r = await suivre(Promise.race([fini, new Promise(function (res) { revoirCb = res; })]), j);
          revoirCb = null;
          if (r === 'ok') break;
          etat('regarde');
          await demoHaut(i, 500, j);
          etat('atoi');
          if (coucheBas.juge) coucheBas.juge.commence();
        }
        guide.parentNode.remove();
        montrer(bas.traces[i]);
        magie(bas.svg, bas.traces[i]);
        consigne = !!(L.traits[i + 1] && L.traits[i + 1].sansLever);   // « Ne lève pas ton crayon ! » jusqu'à la fin de la prochaine démo
        if (t._joint) t._joint.removeAttribute('visibility');
        etat('regarde');
      }
      await suivre(attendre(700), j);
      hauts[i].classList.remove('actif');           // le jaune reste sur la case du haut pendant le tracé du bas
    }
    if (ctx.rendre) ctx.rendre();
    etat(m === 'enfant' ? 'bravo' : 'repos');
  }
  // ---- Mode « À moi ! » : l'enfant suit la séquence et trace lui-même chaque étape ----
  // En haut, dans la case jaune : la démonstration du trait (Julie, 20 déc.). Puis c'est à l'enfant : en bas,
  // il ajoute ce trait en noir sur la grande lettre (le trait à faire est en gris pâle), au doigt ou au crayon
  // tactile. Quand il l'a couvert, le trait devient propre. Un essai mal fait s'efface tout seul.
  function montrer(p) {
    p.removeAttribute('visibility');
    p.removeAttribute('stroke-dasharray'); p.removeAttribute('stroke-dashoffset');
    (p._ronds || []).forEach(function (r) { if (r) r.removeAttribute('visibility'); });
  }
  // Couche d'encre : l'enfant peut écrire EN TOUT TEMPS dans les cases (même pendant la démonstration), comme dans
  // les vidéos. L'encre apparaît TOUJOURS tout de suite sous le crayon (Julie, 1er janv. 2027 : pouvoir placer son
  // crayon d'avance, partir un peu avant ou un peu après le modèle). L'écran ne bouge pas quand on y touche.
  // couche.juge (attendreTrace) regarde ce qui est tracé dans la grande case ; les cases du haut sont libres.
  var encres = [], dernierStylet = -1e9;
  function coucheEncre(L, svg, bas) {
    var hote = svg.parentNode;                            // toute la case, pas seulement le dessin
    if (hote._arret) hote._arret();
    var ep = (L.epaisseur || 49) * L.echelle;
    var g = el('g', { class: 'encre' }, svg), trait = null, actif = null, stylet = false;
    var couche = { juge: null, morceaux: [], pose: function () { return !!trait; } };
    function texte(P) { return P.map(function (a) { return a.join(','); }).join(' '); }
    function nouveauTrait(P) {
      couche.morceaux.push(P);
      trait = el('polyline', { points: texte(P), fill: 'none', stroke: ENCRE_ENFANT,
                               'stroke-width': ep * 1.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    }
    // vide l'encre (tout de suite, ou en s'estompant) ; si le crayon est encore posé, son trait continue à partir d'ici
    function vider(doux) {
      var P = couche.morceaux[couche.morceaux.length - 1];
      Array.prototype.slice.call(g.children).forEach(function (c) {
        if (!doux) return c.remove();
        if (c._part) return;
        c._part = true; c.classList.add('part'); setTimeout(function () { c.remove(); }, 600);
      });
      couche.morceaux = [];
      if (trait) nouveauTrait([P[P.length - 1]]);
    }
    couche.estomper = function () { vider(true); };
    couche.effacer = function () { vider(false); if (couche.juge) couche.juge.raz(); };
    function annuler() { if (trait) { trait.remove(); trait = null; actif = null; couche.morceaux.pop(); if (couche.juge) couche.juge.raz(); } }
    hote.classList.add('atoi');
    function point(e) {
      var pt = svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY; pt = pt.matrixTransform(svg.getScreenCTM().inverse());
      return [pt.x, pt.y];
    }
    // un doigt ou un crayon = on écrit ; deux doigts = on fait défiler la page. Avec un stylet, la main posée n'écrit pas.
    var doigts = {}, defile = null;
    function milieu() {
      var k = Object.keys(doigts), x = 0, y = 0;
      k.forEach(function (i) { x += doigts[i][0]; y += doigts[i][1]; });
      return [x / k.length, y / k.length];
    }
    function bas1(e) {
      if (e.button > 0) return;
      e.preventDefault();
      if (e.pointerType === 'pen') { dernierStylet = e.timeStamp; if (trait && !stylet) annuler(); doigts = {}; defile = null; }
      if (e.pointerType === 'touch') {
        if (e.timeStamp - dernierStylet < 5000 || (trait && stylet)) return;      // la paume pendant qu'on écrit au stylet
        doigts[e.pointerId] = [e.clientX, e.clientY];
        if (Object.keys(doigts).length >= 2) { annuler(); defile = milieu(); return; }   // 2e doigt : on défile
      }
      if (trait) return;
      try { hote.setPointerCapture(e.pointerId); } catch (x) { /* pointeur déjà relâché */ }
      actif = e.pointerId; stylet = e.pointerType === 'pen';
      svg.appendChild(g);                                   // l'encre toujours par-dessus
      var q = point(e);
      nouveauTrait([q]);
      if (couche.juge) couche.juge.point(q, true);
    }
    function bouge(e) {
      if (doigts[e.pointerId]) doigts[e.pointerId] = [e.clientX, e.clientY];
      if (defile) {
        e.preventDefault();
        var m = milieu();
        window.scrollBy(defile[0] - m[0], defile[1] - m[1]);
        defile = milieu();
        return;
      }
      if (!trait || e.pointerId !== actif) return;
      e.preventDefault();
      if (stylet) dernierStylet = e.timeStamp;
      var q = point(e), P = couche.morceaux[couche.morceaux.length - 1];
      P.push(q);
      trait.setAttribute('points', texte(P));
      if (couche.juge) couche.juge.point(q, false);         // vérifié pendant qu'on trace : pas besoin de lever le crayon
    }
    function haut(e) {
      if (doigts[e.pointerId]) { delete doigts[e.pointerId]; if (Object.keys(doigts).length < 2) defile = null; }
      if (!trait || e.pointerId !== actif) return;
      if (stylet) dernierStylet = e.timeStamp;
      trait = null; actif = null;
      if (couche.juge) couche.juge.leve();
      else if (bas) couche.estomper();                      // entre deux traits : ce qui dépassait ne compte pas
    }
    function rien(e) { e.preventDefault(); }                // iPad : pas de loupe ni de sélection de texte
    var evs = [['pointerdown', bas1], ['pointermove', bouge], ['pointerup', haut], ['pointercancel', haut], ['touchstart', rien], ['touchmove', rien]];
    evs.forEach(function (v) { hote.addEventListener(v[0], v[1], { passive: false }); });
    hote._arret = function () { evs.forEach(function (v) { hote.removeEventListener(v[0], v[1], { passive: false }); }); hote._arret = null; };
    encres.push(couche);
    return couche;
  }
  function effacerTout() { encres.forEach(function (c) { c.effacer(); }); }

  // Petit bruit de magie + étoiles quand le trait de l'enfant se fusionne au vrai trait (Julie, 1er janv. 2027).
  var son = null;
  function reveillerSon() {                                 // au toucher d'un bouton : sinon l'iPad garde le son muet
    try { son = son || new (window.AudioContext || window.webkitAudioContext)(); if (son.state === 'suspended') son.resume(); } catch (e) { son = null; }
  }
  function magie(svg, p) {
    if (son) [1047, 1319, 1568, 2093, 2637, 3136].forEach(function (f, i) {
      var o = son.createOscillator(), v = son.createGain(), t = son.currentTime + i * 0.065;
      o.type = 'sine'; o.frequency.value = f;
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(0.13, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0008, t + 0.5);
      o.connect(v); v.connect(son.destination); o.start(t); o.stop(t + 0.55);
    });
    var n = p.getTotalLength(), g = el('g', { class: 'etoiles' }, svg);
    for (var i = 0; i < 9; i++) {
      var q = p.getPointAtLength(n * i / 8), c = i % 2 ? 3.4 : -3.4;
      var e = el('path', { d: 'M0 -3L.8 -.8L3 0L.8 .8L0 3L-.8 .8L-3 0L-.8 -.8Z', fill: '#ffc400', stroke: '#e08a00', 'stroke-width': 0.3 },
        el('g', { transform: 'translate(' + (q.x + c) + ' ' + (q.y - c / 2) + ')' }, g));
      e.style.animationDelay = i * 60 + 'ms';
    }
    setTimeout(function () { g.remove(); }, 1500);
  }

  // Attend que l'enfant ait bien tracé le trait p. C'est vérifié PENDANT qu'il trace : dès que c'est couvert, c'est réussi,
  // même si le crayon est encore posé (Julie, 21 déc.), mais seulement une fois la démo finie (phase « À toi »).
  // Julie, 1er janv. 2027 : un trait mal fait s'efface tout seul quand il lève son crayon. Après 2 essais manqués, le trait
  // apparaît en pâle ; il s'estompe quand l'enfant commence à tracer et revient s'il s'éloigne trop.
  function attendreTrace(L, couche, p, guide) {
    return new Promise(function (fini) {
      var ep = (L.epaisseur || 49) * L.echelle, tol = ep * 1.7;
      var len = p.getTotalLength(), N = Math.max(12, Math.round(len / ep * 2)), cibles = [];
      for (var k = 0; k <= N; k++) { var q = p.getPointAtLength(len * k / N); cibles.push([q.x, q.y]); }
      var debut = cibles[0], bout = cibles[N], ecarte = Math.hypot(debut[0] - bout[0], debut[1] - bout[1]) > ep * 3;
      var touche, auBout, horsTrait, longueur, avant, envers, essais = 0, minuterie = null, fait = false;
      function indice(oui) { guide.style.opacity = oui && essais >= 2 ? 1 : 0; }
      function couvert() { return touche.filter(Boolean).length / cibles.length; }
      function propre() { return !envers && horsTrait <= len * 0.12 + ep; }
      function compter(a, nouveau) {
        var dm = 1e9, km = 0;
        cibles.forEach(function (c, k) { var d = Math.hypot(c[0] - a[0], c[1] - a[1]); if (d < tol) proches.push(k); if (d < dm) { dm = d; km = k; } });
        // le premier toucher doit être du côté du départ, sinon le trait est fait à l'envers
        if (dm < tol && !touche.some(Boolean) && ecarte && km > N * 0.6 && Math.hypot(debut[0] - a[0], debut[1] - a[1]) > ep * 3) envers = true;
        proches.forEach(function (k) { touche[k] = true; }); proches.length = 0;
        if (Math.hypot(bout[0] - a[0], bout[1] - a[1]) < ep * 1.2) auBout = true;
        if (!nouveau && avant) { var pas = Math.hypot(a[0] - avant[0], a[1] - avant[1]); longueur += pas;
          // avant d'arriver au début du trait (départ dans le nuage) ou juste après le bout (fusée jusqu'au nuage) : ça ne compte pas
          var libre = (!touche.some(Boolean) && Math.hypot(debut[0] - a[0], debut[1] - a[1]) < ep * 6) || (auBout && Math.hypot(bout[0] - a[0], bout[1] - a[1]) < ep * 6);
          if (dm > tol && !libre) horsTrait += pas; }
        avant = a;
        return dm;
      }
      var proches = [];
      function raz() {
        touche = cibles.map(function () { return false; }); auBout = false; horsTrait = 0; longueur = 0; avant = null; envers = false;
        couche.morceaux.forEach(function (P) { P.forEach(function (a, i) { compter(a, i === 0); }); });
      }
      function reussi() {
        fait = true; clearTimeout(minuterie); couche.juge = null; guide.style.opacity = 0;
        couche.estomper();                                  // l'encre se fond dans le vrai trait ; crayon encore posé : il continue
        fini();
      }
      function verifier() { if (!fait && phase === 'atoi' && auBout && propre() && couvert() >= 0.95) reussi(); }
      function rate() { essais++; couche.estomper(); raz(); indice(true); }
      function patienter() {                                // bien parti mais pas fini : on lui laisse 3 secondes pour continuer
        clearTimeout(minuterie);
        if (phase === 'atoi') minuterie = setTimeout(function () { if (!fait && !couche.pose() && phase === 'atoi') rate(); }, 3000);
      }
      couche.juge = {
        raz: raz,
        point: function (a, nouveau) {
          clearTimeout(minuterie);
          var d = compter(a, nouveau);
          indice(d > tol);
          verifier();
        },
        leve: function () {
          if (fait) return;
          var bon = propre() && couvert() >= 0.85;          // crayon levé : presque fini suffit
          if (bon) { if (phase === 'atoi') reussi(); return; }        // fini avant le modèle : on garde l'encre
          if (longueur < ep * 2) { couche.estomper(); raz(); indice(true); return; }   // simple toucher : pas un essai
          if (!propre() || couvert() < 0.1 || horsTrait > longueur * 0.3) rate(); else patienter();
        },
        commence: function () { verifier(); if (!fait && couche.morceaux.length && !couche.pose()) couche.juge.leve(); }   // la démo vient de finir
      };
      raz();
    });
  }
  function cacher(p) {
    p.setAttribute('visibility', 'hidden');
    (p._ronds || []).forEach(function (r) { if (r) r.setAttribute('visibility', 'hidden'); });
  }
  async function traceAvecSymbole(L, t, v, syms, crayon) {
    // en haut : le personnage qui trace (chapeau, fusée) quitte sa place, avance avec le trait et reste au bout ; il revient à sa place au début de la prochaine démo ;
    // en bas : les personnages ne bougent pas, c'est un crayon qui trace
    var cache = crayon ? [] : syms.filter(function (im) { var n = im.getAttribute('data-nom'); return n === t.cavalier || (v.ver && n === 'ver'); });
    cache.forEach(function (im) { im.style.opacity = 0; });
    await new Promise(function (r) { tracer(L, t, v, r, crayon); });
    if (crayon) return;
    ctx.rendre = function () {
      ctx.rendre = null;
      if (v.reste) v.reste.remove();
      cache.forEach(function (im) {
        var s = L.symboles[im.getAttribute('data-nom')]; im.setAttribute('x', s.x); im.setAttribute('y', s.y);
        im.classList.remove('apparait'); void im.getBBox(); im.style.opacity = ''; if (!v.ver) im.classList.add('apparait');
      });
    };
  }

  // Les autres lettres sont chacune dans leur propre fichier (un fil par lettre, sans se marcher dessus) :
  // demo-ecrit-lettres/<x>-min.js ou <X>-maj.js, qui fait : DEMO_LETTRE('x', { ...entrée comme le d... });
  window.DEMO_LETTRE = function (cle, L) { LETTRES[cle] = L; };
  function chargerLettre(cle, fini) {
    if (LETTRES[cle] || !/^[a-zA-Zé]$/.test(cle)) return fini();
    var sc = document.createElement('script');
    sc.src = 'demo-ecrit-lettres/' + cle + (cle === cle.toLowerCase() ? '-min' : '-maj') + '.js';
    sc.onload = fini; sc.onerror = fini;
    document.head.appendChild(sc);
  }
  window.addEventListener('DOMContentLoaded', function () {
    var cle = decodeURIComponent((location.hash || '#d').slice(1)).split('/')[0];
    chargerLettre(cle, function () { demarrer(cle); });
  });
  window.addEventListener('hashchange', function () { location.reload(); });   // autre lettre dans la même page
  function demarrer(cle) {
    var retour = document.getElementById('retour');
    retour.href = 'index.html#lettre-' + cle.toLowerCase();
    if (/^[a-z]$/i.test(cle)) {     // passer de la minuscule à la majuscule (et l'inverse)
      var maj = cle === cle.toLowerCase(), autre = document.getElementById('autre');
      autre.textContent = (maj ? cle.toUpperCase() + ' majuscule' : cle.toLowerCase() + ' minuscule') + ' →';
      autre.href = '#' + (maj ? cle.toUpperCase() : cle.toLowerCase());
      autre.hidden = false;
    }
    if (!LETTRES[cle]) {           // lettre pas encore faite
      document.getElementById('titre').textContent = "J'écris : " + cle;
      document.getElementById('demo').innerHTML = '<p class="bientot">La démonstration de cette lettre arrive bientôt.</p>';
      document.querySelector('.boutons').hidden = true;
      return;
    }
    construire(cle);
    document.getElementById('titre').textContent = "J'écris : " + LETTRES[cle].nom;
  }
})();

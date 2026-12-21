// Page « Télécharger » : fabrique dans le navigateur un fichier .zip des vidéos et images du site.
// Les vidéos réservées à la classe (sons avec code, chansons) ne sont incluses qu'avec le code :
// sur le site en ligne elles sont chiffrées (« … .mp4.bin », voir app.js et code/outils/preparer_site_en_ligne.py).
(function () {
  const CODE_EMPREINTE = "096012b7ebcaf56d1d63b2784d2b2bbdeae080d72ad6bd1b9f7018e62a3c37d0";
  const enc = new TextEncoder();
  const empreinte = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(t))))
    .map((o) => o.toString(16).padStart(2, "0")).join("");
  const url = (chemin) => chemin.split("/").map(encodeURIComponent).join("/");

  async function lire(chemin, protege, code) {
    if (protege && window.SITE_CHIFFRE) {
      const b = new Uint8Array(await (await verifier(fetch(url(chemin) + ".bin"))).arrayBuffer());
      const base = await crypto.subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveKey"]);
      const cle = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b.slice(0, 16), iterations: 200000, hash: "SHA-256" },
        base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(16, 28) }, cle, b.slice(28)));
    }
    return new Uint8Array(await (await verifier(fetch(url(chemin)))).arrayBuffer());
  }
  async function verifier(p) { const r = await p; if (!r.ok) throw new Error(r.status); return r; }

  // --- Listes de fichiers : [chemin sur le site, nom dans le zip, réservé à la classe ?]
  const L = window.LETTRES;
  const listes = {
    traits: () => TRAITS.flatMap((t) => videosDuTrait(t).flatMap((v) => [v.sans, v.avec]))
      .map((c) => [c, "Traits de base/" + c.split("/").pop(), false]),
    traces: () => L.flatMap((x) => (x.sansMajuscule ? [] : [videoTrace(x, true)]).concat([videoTrace(x, false)]))
      .map((c) => [c, "Tracés des lettres/" + c.split("/").pop(), false]),
    sons: () => L.filter((x) => x.son).map((x) => [videoSon(x), "Sons des lettres/" + x.l + " son.mp4", !!x.sonCode]),
    chansons: () => L.filter((x) => x.chanson).map((x) => [videoChanson(x), "Chansons/" + x.l + " chanson.mp4", true]),
    symboles: () => L.flatMap((x) => [["lettres-img/symboles/min-" + x.l + ".png", "Lettres avec symboles/" + x.l + " minuscule.png", false]]
      .concat(x.sansMajuscule ? [] : [["lettres-img/symboles/maj-" + x.l + ".png", "Lettres avec symboles/" + x.l.toUpperCase() + " majuscule.png", false]])),
  };
  const paquets = [
    { id: "tout", nom: "Tout le matériel", detail: "Traits de base, tracés, sons, chansons et lettres avec symboles", parties: ["traits", "traces", "sons", "chansons", "symboles"] },
    { id: "traits", nom: "Traits de base", detail: "Les vidéos des traits, sans trait et avec trait", parties: ["traits"] },
    { id: "traces", nom: "Tracés des lettres", detail: "Majuscules et minuscules", parties: ["traces"] },
    { id: "sons", nom: "Sons des lettres", detail: "Certaines vidéos sont réservées à la classe", parties: ["sons"] },
    { id: "chansons", nom: "Chansons", detail: "Réservées à la classe", parties: ["chansons"] },
    { id: "symboles", nom: "Lettres avec symboles", detail: "Images ABC boum! à imprimer", parties: ["symboles"] },
  ];

  // --- Petit fabricant de .zip (sans compression : les vidéos sont déjà compressées).
  const TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (d) => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = TABLE[(c ^ d[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const DATE = ((2026 - 1980) << 9) | (12 << 5) | 21; // date DOS des fichiers du zip
  function zip(fichiers) {
    const parts = [], central = []; let pos = 0;
    for (const [nom, donnees] of fichiers) {
      const n = enc.encode(nom), crc = crc32(donnees);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(12, DATE, true);
      h.setUint32(14, crc, true); h.setUint32(18, donnees.length, true); h.setUint32(22, donnees.length, true); h.setUint16(26, n.length, true);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(14, DATE, true);
      c.setUint32(16, crc, true); c.setUint32(20, donnees.length, true); c.setUint32(24, donnees.length, true); c.setUint16(28, n.length, true);
      c.setUint32(42, pos, true);
      parts.push(h, n, donnees); central.push(c, n);
      pos += 30 + n.length + donnees.length;
    }
    const taille = central.reduce((s, p) => s + p.byteLength, 0);
    const fin = new DataView(new ArrayBuffer(22));
    fin.setUint32(0, 0x06054b50, true); fin.setUint16(8, fichiers.length, true); fin.setUint16(10, fichiers.length, true);
    fin.setUint32(12, taille, true); fin.setUint32(16, pos, true);
    return new Blob([...parts, ...central, fin], { type: "application/zip" });
  }

  // --- Fenêtres (question du code, confirmation).
  function fenetre(html) {
    return new Promise((resolve) => {
      const f = document.createElement("div");
      f.className = "fenetre-code";
      f.innerHTML = '<form>' + html + "</form>";
      document.body.appendChild(f);
      const champ = f.querySelector("input"); if (champ) setTimeout(() => champ.focus(), 50);
      f.querySelectorAll("button[data-r]").forEach((b) => b.onclick = (e) => { e.preventDefault(); const r = b.dataset.r; f.remove(); resolve(r === "code" ? champ.value.trim() : r); });
      f.querySelector("form").onsubmit = (e) => { e.preventDefault(); f.remove(); resolve(champ ? champ.value.trim() : "oui"); };
    });
  }
  // « les sons de f, g, m… ; les chansons de i, o »
  const lettresDe = (l) => {
    const groupes = {};
    l.forEach((x) => { const [dossier, nom] = x[1].split("/"); (groupes[dossier] = groupes[dossier] || []).push(nom.split(" ")[0]); });
    return Object.entries(groupes).map(([d, ls]) => (d === "Chansons" ? "les chansons de " : "les sons de ") + ls.join(", ")).join(" ; ");
  };

  async function choisirCode(liste) {
    const reservees = liste.filter((x) => x[2]);
    if (!reservees.length) return { code: "", liste };
    const a = await fenetre("<p>Certaines vidéos sont réservées à la classe.<br>As-tu le code de la classe ?</p>" +
      '<div><button data-r="non">Non</button><button data-r="oui">Oui</button></div>');
    if (a === "oui") {
      for (;;) {
        const code = await fenetre('<p>Écris le code de la classe :</p><input type="tel" inputmode="numeric" autocomplete="off" maxlength="6">' +
          '<div><button data-r="annuler">Annuler</button><button data-r="code">Télécharger</button></div>');
        if (code === "annuler") return null;
        if (await empreinte(code) === CODE_EMPREINTE) return { code, liste };
        alerte("Ce n\u2019est pas le bon code.");
      }
    }
    const libres = liste.filter((x) => !x[2]);
    const b = await fenetre("<p>Sans le code, tu auras seulement le matériel libre de droit.<br>" +
      "Ne seront pas incluses : " + lettresDe(reservees) + ".</p>" +
      (libres.length ? "<p>Veux-tu télécharger quand même ?</p>" + '<div><button data-r="non">Annuler</button><button data-r="oui">Télécharger quand même</button></div>'
        : '<div><button data-r="non">D\u2019accord</button></div>'));
    return b === "oui" && libres.length ? { code: "", liste: libres } : null;
  }

  const etat = () => document.getElementById("etat");
  function alerte(t) { etat().textContent = t; }

  async function telecharger(p) {
    if (window.self !== window.top) { alerte("Le téléchargement fonctionnera sur le site en ligne (l\u2019aperçu de Claude le bloque)."); return; }
    const choix = await choisirCode(p.parties.flatMap((k) => listes[k]()));
    if (!choix) { alerte(""); return; }
    const fichiers = [];
    document.querySelectorAll(".paquet").forEach((b) => b.disabled = true);
    try {
      for (let i = 0; i < choix.liste.length; i++) {
        const [chemin, nom, protege] = choix.liste[i];
        alerte("Préparation du fichier… " + (i + 1) + " / " + choix.liste.length);
        try { fichiers.push([nom, await lire(chemin, protege, choix.code)]); } catch (e) { /* fichier absent : on continue */ }
      }
      const lien = document.createElement("a");
      lien.href = URL.createObjectURL(zip(fichiers));
      lien.download = "Les petits renards - " + p.nom + ".zip";
      document.body.appendChild(lien); lien.click(); lien.remove();
      alerte("C\u2019est prêt ! " + fichiers.length + " fichiers.");
    } catch (e) {
      alerte("Le téléchargement n\u2019a pas fonctionné. Réessaie.");
    } finally {
      document.querySelectorAll(".paquet").forEach((b) => b.disabled = false);
    }
  }

  document.getElementById("paquets").innerHTML = paquets.map((p) =>
    '<button class="paquet" data-p="' + p.id + '"><b>⬇ ' + p.nom + "</b><span>" + p.detail + "</span></button>").join("");
  document.getElementById("paquets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b) telecharger(paquets.find((p) => p.id === b.dataset.p));
  });
})();

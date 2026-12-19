/* ------------------------------------------------------------------
   Für neue Bereiche, Unterordner und Dateien muss hier NICHTS geändert
   werden. Das steht alles in aufbau.txt und in den Ordnern.
   Erklärung: README.md
   ------------------------------------------------------------------ */

/* Nur ausfüllen, wenn die Seite eine eigene Domain bekommt. */
const GITHUB_NAME = "";
const REPOSITORY  = "";

/* Welche Dateiarten angezeigt werden, und wie sie heißen. */
const ARTEN = { pdf: "PDF", py: "Python", ipynb: "Jupyter-Notebook" };


/* ---- 1. Wo liegt die Seite auf GitHub? ---- */
const name = GITHUB_NAME || (location.hostname.endsWith(".github.io") ? location.hostname.split(".")[0] : "");
const repo = REPOSITORY || new URL(document.baseURI).pathname.split("/").filter(t => t && !t.endsWith(".html"))[0] || name + ".github.io";

/* ---- 2. Hilfen ---- */
const seite = document.getElementById("seite");
/* Eigene Seiten zeigen nur einen Ordner. Welchen, steht dort in data-ordner. */
const start = (seite.dataset.ordner || "").toLowerCase();
const endung = datei => datei.split(".").pop().toLowerCase();
const huebsch = t => { t = t.replace(/[_-]+/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };
const groesse = b => b < 1e6 ? Math.max(1, Math.round(b / 1e3)) + " KB"
                             : (b / 1e6).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " MB";
const nachName = (a, b) => a.name.localeCompare(b.name, "de", { numeric: true });
const symbol = pfad => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pfad}"/></svg>`;
function el(art, text) { const e = document.createElement(art); if (text) e.textContent = text; return e; }

/* ---- 3. aufbau.txt lesen: ergibt die Bereiche und Unterordner ---- */
const bereiche = [];
function ordner(pfad, titel) {
  let liste = bereiche, knoten, bisher = "";
  for (const teil of pfad.split("/").map(t => t.trim()).filter(Boolean)) {
    bisher += (bisher && "/") + teil;
    const schluessel = teil.toLowerCase();
    knoten = liste.find(k => k.schluessel === schluessel);
    if (!knoten) liste.push(knoten = { schluessel, pfad: bisher, name: huebsch(teil.replace(/^\d+[_-]+(?=\D)/, "")), ordner: [], dateien: [], fest: false });
    liste = knoten.ordner;
  }
  if (titel) { knoten.name = titel; knoten.fest = true; }
  return knoten;
}
function aufbauLesen(text) {
  for (const zeile of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    if (!zeile.trim() || zeile.trim().startsWith("#")) continue;
    const i = zeile.indexOf("="), pfad = i < 0 ? zeile : zeile.slice(0, i);
    if (!pfad.replace(/[\s/]/g, "")) continue;
    /* Name | adresse: dieser Ordner hat eine eigene Seite */
    const [titel, adresse] = (i < 0 ? "" : zeile.slice(i + 1)).split("|").map(t => t.trim());
    const k = ordner(pfad, titel);
    if (adresse) k.seite = adresse.replace(/^\/+|\/+$/g, "") + "/";
  }
}

/* ---- 4. Dateien von GitHub holen (eine Abfrage für alles) ---- */
let abfrage;
function dateienHolen() {
  return abfrage ||= (async () => {
    const r = await fetch(`https://api.github.com/repos/${name}/${repo}/git/trees/HEAD?recursive=1`);
    if (!r.ok) throw new Error(r.status);
    for (const d of (await r.json()).tree) {
      const teile = d.path.split("/");
      if (!bereiche.some(b => b.schluessel === teile[0].toLowerCase())) continue;
      if (d.type === "tree") ordner(d.path);
      else if (teile.length > 1 && Object.hasOwn(ARTEN, endung(d.path))) {
        const datei = teile.pop();
        ordner(teile.join("/")).dateien.push({ name: datei, pfad: d.path, groesse: d.size });
      }
    }
  })().catch(f => { abfrage = null; throw f; });
}

/* ---- 5. Anzeigen ---- */
/* Der offene Ordner steht in der Adresse hinter dem # */
const vorsatz = start ? start + "/" : "";
const ziel = () => { try { const h = decodeURIComponent(location.hash.slice(1)).toLowerCase(); return h && vorsatz + h; } catch { return ""; } };
const raute = pfad => location.pathname + (pfad.length > vorsatz.length ? "#" + pfad.slice(vorsatz.length).split("/").map(encodeURIComponent).join("/") : "");
const liegtIn = (z, k) => (z + "/").startsWith(k.pfad.toLowerCase() + "/");
const anzahl = k => k.dateien.length + k.ordner.reduce((s, o) => s + anzahl(o), 0);

function inhalt(k) {
  const ul = el("ul");
  /* Reihenfolge aus aufbau.txt, danach alle weiteren Ordner nach Alphabet */
  const unter = [...k.ordner.filter(o => o.fest), ...k.ordner.filter(o => !o.fest).sort(nachName)];
  for (const o of unter) {
    const li = el("li"), n = anzahl(o), menge = n === 0 ? "leer" : n === 1 ? "1 Datei" : n + " Dateien";
    if (o.seite) {
      const a = el("a"); a.className = "weiter"; a.href = o.seite;
      a.append(el("span", o.name), el("small", menge)); a.insertAdjacentHTML("beforeend", symbol("M5 12h14m-6-6 6 6-6 6"));
      li.append(a); ul.append(li); continue;
    }
    const d = el("details"), s = el("summary");
    s.innerHTML = symbol("M9 5l7 7-7 7");
    s.append(el("span", o.name), el("small", menge));
    /* Offenen Ordner in der Adresse merken, damit „Zurück“ wieder hier landet */
    d.open = liegtIn(ziel(), o);
    s.addEventListener("click", () => history.replaceState(null, "", raute(d.open ? o.pfad.split("/").slice(0, -1).join("/") : o.pfad)));
    d.append(s, inhalt(o)); li.append(d); ul.append(li);
  }
  for (const f of k.dateien.sort(nachName)) {
    const li = el("li"), text = el("div");
    li.className = "datei";
    text.append(el("b", huebsch(f.name.replace(/\.[^.]+$/, ""))), el("small", `${ARTEN[endung(f.name)]}, ${groesse(f.groesse)}`));
    const knopf = (wort, bild, adresse) => {
      const a = el("a"); a.href = adresse; a.innerHTML = symbol(bild); a.append(wort);
      a.setAttribute("aria-label", `${f.name} ${wort.toLowerCase()}`); return a;
    };
    const sehen = knopf("Ansehen", "M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
                        "ansehen.html?datei=" + encodeURIComponent(f.pfad));
    const laden = knopf("Herunterladen", "M12 4v11m-5-5 5 5 5-5M5 20h14", f.pfad.split("/").map(encodeURIComponent).join("/"));
    laden.download = f.name;
    li.append(text, sehen, laden); ul.append(li);
  }
  return ul.children.length ? ul : el("p", "Hier liegen noch keine Dateien.");
}

async function fuellen(b, feld) {
  if (feld.dataset.fertig) return;
  if (!name) return feld.replaceChildren(el("p", "Die Dateien erscheinen, sobald die Seite auf GitHub Pages veröffentlicht ist."), inhalt(b));
  feld.replaceChildren(el("p", "Dateien werden geladen …"));
  try {
    await dateienHolen();
    feld.replaceChildren(inhalt(b));
    feld.dataset.fertig = "ja";
  } catch {
    const p = el("p", "Die Liste lässt sich gerade nicht laden. "), a = el("a", "Dateien auf GitHub öffnen");
    a.href = `https://github.com/${name}/${repo}/tree/HEAD/${b.pfad}`;
    p.append(a); feld.replaceChildren(p);
  }
}

let liste = bereiche, wurzel = null;

function zeigen() {
  const z = ziel();
  for (const b of liste) {
    const offen = liegtIn(z, b);
    b.link.setAttribute("aria-expanded", offen);
    b.feld.hidden = !offen;
    if (offen) fuellen(b, b.feld);
  }
}

function abschnitt(b) {
  const s = el("section"), h = el("h2");
  b.link = el("a", b.name); b.feld = el("div");
  b.link.href = raute(b.pfad.toLowerCase());
  b.feld.className = "dateien"; b.feld.id = "liste-" + b.schluessel; b.feld.hidden = true;
  b.link.setAttribute("aria-controls", b.feld.id);
  b.link.addEventListener("click", e => {
    e.preventDefault();
    history.pushState(null, "", b.feld.hidden ? b.link.href : location.pathname);
    zeigen();
  });
  h.append(b.link); s.append(h, b.feld); seite.append(s);
}

/* Liegt der gewünschte Ordner auf einer eigenen Seite? Dann dorthin. */
function eigeneSeite(z, knoten = bereiche) {
  for (const k of knoten) {
    if (!liegtIn(z, k)) continue;
    if (k.seite && k.pfad.toLowerCase() !== start) return k.seite + (z.length > k.pfad.length ? "#" + z.slice(k.pfad.length + 1).split("/").map(encodeURIComponent).join("/") : "");
    return eigeneSeite(z, k.ordner);
  }
}

function aufbauen() {
  const woanders = ziel() && eigeneSeite(ziel());
  if (woanders) return location.replace(new URL(woanders, document.baseURI));
  if (start) {
    wurzel = ordner(seite.dataset.ordner);
    liste = wurzel.ordner;
    document.title = document.querySelector("h1").textContent = wurzel.name;
  }
  liste.forEach(abschnitt);
  addEventListener("popstate", zeigen);
  addEventListener("hashchange", zeigen);
  zeigen();
  /* Eigene Seite: auch neue Ordner und lose Dateien zeigen */
  if (wurzel && name) dateienHolen().then(() => {
    liste.filter(b => !b.link).sort(nachName).forEach(abschnitt);
    if (wurzel.dateien.length) { const f = el("div"); f.className = "dateien lose"; f.append(inhalt({ ordner: [], dateien: wurzel.dateien })); seite.append(f); }
    zeigen();
  }).catch(() => {});
}

fetch("aufbau.txt", { cache: "no-cache" })
  .then(r => { if (!r.ok) throw 0; return r.text(); })
  .then(t => { aufbauLesen(t); aufbauen(); })
  .catch(() => {
    const p = el("div", location.protocol === "file:" ? "Die Seite funktioniert erst online auf GitHub Pages."
                                                     : "aufbau.txt wurde nicht gefunden. Die Datei muss auf der obersten Ebene liegen.");
    p.className = "dateien"; seite.append(p);
  });

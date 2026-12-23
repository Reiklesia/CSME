const SUPABASE_URL = "https://xsngbxxilyadqmidtioq.supabase.co";
const SUPABASE_KEY = "sb_publishable_XXPPQDO55ITn4qyMCdfP5Q_WsrYB8mT";

// Initialisation de la connexion avec Supabase
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const MOIS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];
const THEME = [
  "Repartir du bon pied",
  "Cœur et énergie",
  "Sortir de l’hiver",
  "Le printemps s’éveille",
  "Mois du mouvement",
  "Plein air et longues journées",
  "Eau et soleil",
  "Forme estivale",
  "Rentrée active",
  "Couleurs d’automne",
  "Équilibre et bien-être",
  "Fêtes en douceur",
];
const DESC = Array(12).fill(""); // Stocke les descriptions des 12 mois

// Catégories de base + palette de couleurs automatique pour toutes les nouvelles catégories
const BASE_CAT = {
  course: ["Course et marche", "#d6452b"],
  mind: ["Yoga et esprit", "#7a3f7a"],
  nutri: ["Nutrition", "#8a5a1f"],
  eau: ["Natation", "#2b5f8a"],
  force: ["Entraînement", "#2f7d5b"],
};
const PALETTE = [
  "#1f7a8c",
  "#b56576",
  "#4a6fa5",
  "#9c6644",
  "#588157",
  "#6d597a",
  "#bc4749",
  "#3d5a80",
];

let CAT = { ...BASE_CAT };
let E = [];
const Y = 2027,
  JOURS = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
let active = new Set();
const $ = (s) => document.querySelector(s);

// Construit dynamiquement la liste des catégories à partir des données Supabase
function construireCategories(donnees) {
  CAT = { ...BASE_CAT };
  let indexCouleur = 0;

  donnees.forEach((e) => {
    const cle = (e.categorie || "autre").trim();
    if (!CAT[cle]) {
      // Met la première lettre en majuscule pour l'affichage du badge
      const label = cle.charAt(0).toUpperCase() + cle.slice(1);
      const couleur = PALETTE[indexCouleur % PALETTE.length];
      CAT[cle] = [label, couleur];
      indexCouleur++;
    }
  });

  // Active toutes les catégories trouvées par défaut
  active = new Set(Object.keys(CAT));

  // Génère les boutons de filtres en haut de la page
  $("#filters").innerHTML =
    `<button class="chip" data-all="1" aria-pressed="true">Tout</button>` +
    Object.entries(CAT)
      .map(
        ([k, [l, c]]) =>
          `<button class="chip" data-k="${k}" style="--col:${c}" aria-pressed="false"><span class="d"></span>${l}</button>`,
      )
      .join("");
}

function render() {
  $("#track").innerHTML = MOIS.map((m, i) => {
    return `<button class="tile" data-m="${i}"><b>${["JANV.", "FÉVR.", "MARS", "AVR.", "MAI", "JUIN", "JUIL.", "AOÛT", "SEPT.", "OCT.", "NOV.", "DÉC."][i]}</b></button>`;
  }).join("");

  $("#months").innerHTML = MOIS.map((m, i) => {
    const ev = E.filter((e) => {
      const cle = (e.categorie || "autre").trim();
      return e.mois == i + 1 && active.has(cle);
    });

    // Ajoute le paragraphe de description uniquement s'il est rempli dans Supabase
    const blocDescription = DESC[i] ? `<p class="mdesc">${DESC[i]}</p>` : "";

    return (
      `<section class="m" id="m${i}">` +
      `<div class="mh"><h2>${m}</h2><div class="th">${THEME[i]}</div><div class="n">${ev.length} activité${ev.length > 1 ? "s" : ""}</div></div>` +
      blocDescription +
      (ev.length
        ? ev
            .map((e) => {
              const d = new Date(Y, i, e.jour);
              const cle = (e.categorie || "autre").trim();
              const [lab, col] = CAT[cle] || [cle, "#555"];

              // Vérifie si la DB a une valeur pour "lien"
              const lienHtml = e.lien
                ? `<p class="ev-link"><a href="${e.lien}" target="_blank" rel="noopener noreferrer">Pour plus de détails, visiter la page officielle de l'événement</a></p>`
                : "";

              return `<button class="ev" aria-expanded="false" style="--col:${col}">
    <div class="date"><b>${e.jour}</b><small>${JOURS[d.getDay()]}</small></div>
    <div><h3>${e.titre}</h3><div class="meta">${e.heure || ""} · ${e.lieu || ""}</div></div>
    <span class="tag">${lab}</span>
    <div class="more">${e.description || ""}${lienHtml}</div>
  </button>`;
            })
            .join("")
        : `<div class="empty">Aucune activité de ce type en ${m}.</div>`) +
      `</section>`
    );
  }).join("");
}

function sync() {
  const totalCats = Object.keys(CAT).length;
  const all = active.size === totalCats;
  document
    .querySelectorAll(".chip")
    .forEach((c) =>
      c.setAttribute(
        "aria-pressed",
        c.dataset.all ? all : !all && active.has(c.dataset.k),
      ),
    );
}

document.addEventListener("click", (e) => {
  if (e.target.closest('.ev-link a')) return;
  
  const c = e.target.closest(".chip"),
    t = e.target.closest(".tile"),
    v = e.target.closest(".ev");
  const totalCats = Object.keys(CAT).length;

  if (c) {
    if (c.dataset.all) {
      active = new Set(Object.keys(CAT));
    } else {
      if (active.size === totalCats) {
        active = new Set([c.dataset.k]);
      } else {
        active.has(c.dataset.k)
          ? active.delete(c.dataset.k)
          : active.add(c.dataset.k);
        if (!active.size) active = new Set(Object.keys(CAT));
      }
    }
    sync();
    render();
  } else if (t) {
    document
      .getElementById("m" + t.dataset.m)
      .scrollIntoView({ behavior: "smooth" });
  } else if (v) {
    v.setAttribute("aria-expanded", v.getAttribute("aria-expanded") != "true");
  }

  
});

// Récupération des événements ET des thèmes des mois depuis Supabase
async function chargerEvenements() {
  const [resEvents, resMois] = await Promise.all([
    db
      .from("evenements")
      .select("*")
      .order("mois", { ascending: true })
      .order("jour", { ascending: true }),
    db.from("mois").select("*").order("id", { ascending: true }),
  ]);

  if (resEvents.error) {
    console.error("Erreur Supabase (evenements) :", resEvents.error.message);
    return;
  }

  if (resMois.data && resMois.data.length) {
    resMois.data.forEach((m) => {
      if (m.id >= 1 && m.id <= 12) {
        if (m.theme !== undefined && m.theme !== null)
          THEME[m.id - 1] = m.theme;
        if (m.description !== undefined && m.description !== null)
          DESC[m.id - 1] = m.description;
      }
    });
  }

  if (resEvents.data) {
    E = resEvents.data;
    construireCategories(E);
    render();
  }
}

chargerEvenements();

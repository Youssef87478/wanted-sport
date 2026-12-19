// WANTED SPORT — catalogue éditable.
// Pour ajouter un vrai produit : remplis name, price (DH), photo (fichier dans ce dossier)
// et sizes. Tant que price/photo sont null, la carte affiche honnêtement "Prix bientôt".
const WHATSAPP = "212708787459"; // 0708 787 459

const CATEGORIES = [
  { id: "all", label: "Tout" },
  { id: "tonyat", label: "Tonyat", sizeLabel: "Taille", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "godasat", label: "Godasat", sizeLabel: "Pointure", sizes: ["40", "41", "42", "43", "44", "45"] },
  { id: "survets", label: "Survets", sizeLabel: "Taille", sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "accessoires", label: "Accessoires Foot", sizeLabel: "Option", sizes: ["Standard"] },
];

// Catégories issues de la chaîne fournisseur Jemla sport (vêtements de sport en gros :
// tonyat / survets / équipements). Aucun modèle, prix ou photo inventé.
const PRODUCTS = [
  { id: "tonyat-foot", cat: "tonyat", name: "Tonyat Football", desc: "Maillots de football, tailles S à XXL. Modèles et couleurs confirmés sur WhatsApp.", price: null, photo: null },
  { id: "tonyat-training", cat: "tonyat", name: "Tonyat Training", desc: "Maillots d'entraînement légers, tailles S à XXL. Modèles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "godasat-running", cat: "godasat", name: "Godasat Running", desc: "Chaussures de running, pointures 40 à 45. Modèles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "godasat-foot", cat: "godasat", name: "Godasat Football", desc: "Chaussures de football, pointures 40 à 45. Modèles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "survets-ensemble", cat: "survets", name: "Survets Ensemble Complet", desc: "Ensembles survêtement complets, tailles S à XXL. Modèles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "ballons", cat: "accessoires", name: "Ballons de Football", desc: "Ballons de football. Modèles, tailles et prix confirmés sur WhatsApp.", price: null, photo: null },
  { id: "gants-gardien", cat: "accessoires", name: "Gants de Gardien", desc: "Gants de gardien de but. Modèles et tailles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "chaussettes-foot", cat: "accessoires", name: "Chaussettes de Football", desc: "Chaussettes de football. Couleurs et tailles confirmées sur WhatsApp.", price: null, photo: null },
  { id: "protections", cat: "accessoires", name: "Protège-tibias", desc: "Protège-tibias football. Modèles et tailles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "sacs-sport", cat: "accessoires", name: "Sacs de Sport", desc: "Sacs de sport et sacs à dos. Modèles confirmés sur WhatsApp.", price: null, photo: null },
  { id: "survets-training", cat: "survets", name: "Survets Training", desc: "Survêtements d'entraînement, tailles S à XXL. Modèles confirmés sur WhatsApp.", price: null, photo: null },
];

const grid = document.getElementById("grid");
const filtersEl = document.getElementById("filters");
let activeCat = "all";
let current = null;
let chosenSize = "";

function catOf(id) { return CATEGORIES.find(c => c.id === id); }

function renderFilters() {
  filtersEl.innerHTML = "";
  CATEGORIES.forEach(c => {
    const b = document.createElement("button");
    b.textContent = c.label;
    b.className = c.id === activeCat ? "on" : "";
    b.onclick = () => { activeCat = c.id; renderFilters(); renderGrid(); };
    filtersEl.appendChild(b);
  });
}

function renderGrid() {
  grid.innerHTML = "";
  PRODUCTS.filter(p => activeCat === "all" || p.cat === activeCat).forEach(p => {
    const cat = catOf(p.cat);
    const card = document.createElement("article");
    card.className = "card";
    const visual = p.photo
      ? `<img src="${p.photo}" alt="${p.name}" style="width:100%;aspect-ratio:4/3;object-fit:cover">`
      : `<div class="visual v-${p.cat}"><small>Photo bientôt</small><b>${cat.label}</b><small>${cat.sizes[0]} – ${cat.sizes[cat.sizes.length - 1]}</small></div>`;
    const price = p.price
      ? `${p.price} DH`
      : `Prix bientôt<small>Confirmé sur WhatsApp avant commande</small>`;
    card.innerHTML = `${visual}<div class="body">
      <div class="cat">${cat.label}</div><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="price">${price}</div>
      <button class="order">COMMANDER</button></div>`;
    card.querySelector(".order").onclick = () => openSheet(p);
    grid.appendChild(card);
  });
}

const wrap = document.getElementById("sheetWrap");
function openSheet(p) {
  current = p; chosenSize = "";
  const cat = catOf(p.cat);
  document.getElementById("sheetCat").textContent = cat.label;
  document.getElementById("sheetTitle").textContent = p.name;
  document.getElementById("sheetDesc").textContent = p.desc;
  document.getElementById("sizeLabel").textContent = cat.sizeLabel;
  document.getElementById("err").style.display = "none";
  const sizesEl = document.getElementById("sizes");
  sizesEl.innerHTML = "";
  cat.sizes.forEach(s => {
    const b = document.createElement("button");
    b.textContent = s;
    b.onclick = () => {
      chosenSize = s;
      sizesEl.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    };
    sizesEl.appendChild(b);
  });
  wrap.classList.add("open");
  wrap.setAttribute("aria-hidden", "false");
}
function closeSheet() { wrap.classList.remove("open"); wrap.setAttribute("aria-hidden", "true"); }
document.getElementById("closeSheet").onclick = closeSheet;
wrap.addEventListener("click", e => { if (e.target === wrap) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

document.getElementById("sendWa").onclick = () => {
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const city = document.getElementById("fCity").value.trim();
  const err = document.getElementById("err");
  const cat = catOf(current.cat);
  const missing = !chosenSize ? `Choisis ta ${cat.sizeLabel.toLowerCase()}.`
    : !name ? "Écris ton nom."
    : phone.replace(/\D/g, "").length < 9 ? "Écris un numéro de téléphone valide."
    : !city ? "Écris ta ville." : "";
  if (missing) { err.textContent = missing; err.style.display = "block"; return; }
  const lines = [
    "Bonjour WANTED SPORT, je veux commander :",
    `Produit : ${current.name} (${cat.label})`,
    `${cat.sizeLabel} : ${chosenSize}`,
    current.price ? `Prix affiché : ${current.price} DH` : "Prix : à confirmer avec photo du modèle",
    `Nom : ${name}`,
    `Téléphone : ${phone}`,
    `Ville : ${city}`,
    "Paiement à la livraison.",
  ];
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
};

document.querySelectorAll("[data-nav]").forEach(a => {
  a.addEventListener("click", () => { activeCat = a.dataset.nav; renderFilters(); renderGrid(); });
});

renderFilters();
renderGrid();

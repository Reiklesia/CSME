
/* const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const THEME=['Repartir du bon pied','Cœur et énergie','Sortir de l’hiver','Le printemps s’éveille','Mois du mouvement','Plein air et longues journées','Eau et soleil','Forme estivale','Rentrée active','Couleurs d’automne','Équilibre et bien-être','Fêtes en douceur'];
const CAT={course:['Course et marche','#d6452b'],mind:['Yoga et esprit','#7a3f7a'],nutri:['Nutrition','#8a5a1f'],eau:['Natation','#2b5f8a'],force:['Entraînement','#2f7d5b']};
const E=[
[1,9,'Marche de résolution','course','9 h 30','Parc central, départ 5 km','Une marche tranquille pour lancer l’année, ouverte à tous les rythmes. Café chaud à l’arrivée.'],
[1,16,'Atelier : se fixer des objectifs réalistes','mind','18 h 30','Salle communautaire','Méthode simple pour bâtir des habitudes durables, avec une kinésiologue.'],
[1,27,'Initiation au yoga doux','mind','12 h 15','Studio Respire','Séance de 60 minutes, tapis fournis. Aucune expérience requise.'],
[2,6,'Raquette et randonnée hivernale','course','10 h','Sentiers du boisé','Sortie guidée de 6 km. Location de raquettes sur place.'],
[2,13,'Conférence : santé du cœur','nutri','19 h','Bibliothèque municipale','Une cardiologue répond à vos questions sur la prévention.'],
[2,24,'Cardio en circuit','force','18 h','Gymnase de l’école','Circuit de 8 stations, adaptable à tous les niveaux.'],
[3,5,'Soirée cuisine : repas équilibrés','nutri','17 h 30','Cuisine collective','On prépare ensemble 4 repas simples et économiques à emporter.'],
[3,14,'Journée du sommeil : atelier','mind','10 h','Centre de santé','Conseils pratiques pour mieux dormir et récupérer.'],
[3,27,'Aquaforme','eau','19 h','Piscine municipale','Cours d’exercices en piscine, doux pour les articulations.'],
[4,3,'Course 5 km du printemps','course','9 h','Bord de la rivière','Parcours plat chronométré, aussi accessible en marche.'],
[4,10,'Clinique de vélo','force','13 h','Atelier communautaire','Mise au point gratuite et conseils de sécurité avant la saison.'],
[4,22,'Jour de la Terre : marche et nettoyage','course','10 h','Parc des Cèdres','Bouger tout en nettoyant les sentiers du quartier.'],
[5,1,'Lancement du mois de l’activité physique','force','10 h','Place du village','Mini-ateliers, zumba collective et dépistage de la tension artérielle.'],
[5,15,'Défi 10 000 pas','course','Toute la journée','Partout, en équipe','Comptez vos pas en équipe pendant 2 semaines. Classement amical.'],
[5,29,'Yoga au lever du soleil','mind','6 h','Terrasse du parc','Une séance de 45 minutes suivie d’un déjeuner santé.'],
[6,5,'Journée vélo en famille','force','10 h','Piste cyclable du lac','Boucle de 15 km avec haltes, casque obligatoire.'],
[6,12,'Atelier : hydratation et chaleur','nutri','18 h 30','Centre de santé','Se préparer aux journées chaudes et reconnaître les signes d’alerte.'],
[6,26,'Entraînement en plein air','force','18 h','Parc des Cèdres','Intervalles et exercices au poids du corps, sous la supervision d’un coach.'],
[7,10,'Traversée à la nage du lac','eau','8 h','Plage municipale','Parcours de 1 km ou 2 km avec bateaux de sécurité.'],
[7,17,'Marché fermier et dégustation santé','nutri','9 h','Place du marché','Fruits et légumes locaux, recettes à emporter.'],
[7,24,'Paddle et kayak découverte','eau','13 h','Base de plein air','Initiation d’une heure, équipement fourni.'],
[8,7,'Randonnée de la montagne','course','8 h 30','Parc national','Sortie de 10 km avec dénivelé modéré, apportez de l’eau.'],
[8,14,'Soccer amical intergénérationnel','force','15 h','Terrain sportif','Matchs mixtes pour tous les âges, collation offerte.'],
[8,28,'Atelier : collations pour l’école','nutri','11 h','Cuisine collective','Idées rapides et nutritives pour la rentrée.'],
[9,4,'Course de la rentrée 10 km','course','9 h','Centre-ville','Départs 5 km et 10 km, médaille pour tous.'],
[9,18,'Yoga en famille','mind','10 h','Salle polyvalente','Une séance ludique pour les enfants et leurs parents.'],
[9,25,'Inscription aux activités d’automne','force','Toute la journée','Centre sportif','Natation, badminton, pilates et plus. Essai gratuit.'],
[10,2,'Marche des couleurs','course','10 h','Sentiers du boisé','Sortie de 7 km pour admirer le feuillage.'],
[10,16,'Journée de la santé mentale','mind','18 h 30','Centre communautaire','Table ronde et méditation guidée de 20 minutes.'],
[10,30,'Défi citrouille : entraînement en équipe','force','14 h','Parc des Cèdres','Parcours d’obstacles déguisé, pour les petits et les grands.'],
[11,6,'Journée portes ouvertes de la piscine','eau','10 h','Piscine municipale','Essais gratuits : longueurs, aquaforme et bain libre.'],
[11,13,'Atelier : prévenir les blessures','force','19 h','Clinique de physiothérapie','Échauffements et étirements pour rester actif tout l’hiver.'],
[11,20,'Soupes réconfortantes','nutri','17 h','Cuisine collective','Quatre soupes maison riches en légumes, à déguster et à emporter.'],
[12,4,'Patin libre et chocolat chaud','force','13 h','Aréna municipal','Patinage en famille, casques disponibles.'],
[12,11,'Pilates d’hiver','mind','18 h','Studio Respire','Séance de renforcement doux pour clore l’année.'],
[12,31,'Marche aux flambeaux du dernier jour','course','16 h','Parc central','Une boucle de 3 km pour remercier l’année et bien commencer la suivante.']
];
const Y=2027, JOURS=['dim','lun','mar','mer','jeu','ven','sam'];
let active=new Set(Object.keys(CAT));
const $=s=>document.querySelector(s);
function render(){
    $('#track').innerHTML=MOIS.map((m,i)=>{return `<button class="tile" data-m="${i}"><b>${['JANV.','FÉVR.','MARS','AVR.','MAI','JUIN','JUIL.','AOÛT','SEPT.','OCT.','NOV.','DÉC.'][i]}</b></button>`}).join('');
  $('#months').innerHTML=MOIS.map((m,i)=>{
    const ev=E.filter(e=>e[0]==i+1&&active.has(e[3]));
    return `<section class="m" id="m${i}"><div class="mh"><h2>${m}</h2><div class="th">${THEME[i]}</div><div class="n">${ev.length} activité${ev.length>1?'s':''}</div></div>`+
    (ev.length?ev.map(e=>{const d=new Date(Y,i,e[1]);const [lab,col]=CAT[e[3]];
      return `<button class="ev" aria-expanded="false" style="--col:${col}"><div class="date"><b>${e[1]}</b><small>${JOURS[d.getDay()]}</small></div><div><h3>${e[2]}</h3><div class="meta">${e[4]} · ${e[5]}</div></div><span class="tag">${lab}</span><div class="more">${e[6]}</div></button>`}).join(''):`<div class="empty">Aucune activité de ce type en ${m}.</div>`)+`</section>`}).join('');
}
$('#filters').innerHTML=`<button class="chip" data-all="1" aria-pressed="true">Tout</button>`+Object.entries(CAT).map(([k,[l,c]])=>`<button class="chip" data-k="${k}" style="--col:${c}" aria-pressed="false"><span class="d"></span>${l}</button>`).join('');
function sync(){const all=active.size==5;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.all?all:(!all&&active.has(c.dataset.k))))}
document.addEventListener('click',e=>{
  const c=e.target.closest('.chip'),t=e.target.closest('.tile'),v=e.target.closest('.ev');
  if(c){ if(c.dataset.all)active=new Set(Object.keys(CAT)); else{ if(active.size==5)active=new Set([c.dataset.k]); else{active.has(c.dataset.k)?active.delete(c.dataset.k):active.add(c.dataset.k); if(!active.size)active=new Set(Object.keys(CAT));}} sync();render();}
  else if(t){document.getElementById('m'+t.dataset.m).scrollIntoView({behavior:'smooth'})}
  else if(v){v.setAttribute('aria-expanded',v.getAttribute('aria-expanded')!='true')}
});
render(); */

const SUPABASE_URL = 'https://xsngbxxilyadqmidtioq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XXPPQDO55ITn4qyMCdfP5Q_WsrYB8mT';

// Initialisation de la connexion avec Supabase
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const THEME = ['Repartir du bon pied', 'Cœur et énergie', 'Sortir de l’hiver', 'Le printemps s’éveille', 'Mois du mouvement', 'Plein air et longues journées', 'Eau et soleil', 'Forme estivale', 'Rentrée active', 'Couleurs d’automne', 'Équilibre et bien-être', 'Fêtes en douceur'];

// Catégories de base + palette de couleurs automatique pour toutes les nouvelles catégories
const BASE_CAT = {
  course: ['Course et marche', '#d6452b'],
  mind: ['Yoga et esprit', '#7a3f7a'],
  nutri: ['Nutrition', '#8a5a1f'],
  eau: ['Natation', '#2b5f8a'],
  force: ['Entraînement', '#2f7d5b']
};
const PALETTE = ['#1f7a8c', '#b56576', '#4a6fa5', '#9c6644', '#588157', '#6d597a', '#bc4749', '#3d5a80'];

let CAT = { ...BASE_CAT };
let E = [];
const Y = 2027, JOURS = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
let active = new Set();
const $ = s => document.querySelector(s);

// Construit dynamiquement la liste des catégories à partir des données Supabase
function construireCategories(donnees) {
  CAT = { ...BASE_CAT };
  let indexCouleur = 0;

  donnees.forEach(e => {
    const cle = (e.categorie || 'autre').trim();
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
  $('#filters').innerHTML = `<button class="chip" data-all="1" aria-pressed="true">Tout</button>` +
    Object.entries(CAT).map(([k, [l, c]]) =>
      `<button class="chip" data-k="${k}" style="--col:${c}" aria-pressed="false"><span class="d"></span>${l}</button>`
    ).join('');
}

function render() {
  $('#track').innerHTML = MOIS.map((m, i) => {
    return `<button class="tile" data-m="${i}"><b>${['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'][i]}</b></button>`;
  }).join('');

  $('#months').innerHTML = MOIS.map((m, i) => {
    const ev = E.filter(e => {
      const cle = (e.categorie || 'autre').trim();
      return e.mois == i + 1 && active.has(cle);
    });

    return `<section class="m" id="m${i}"><div class="mh"><h2>${m}</h2><div class="th">${THEME[i]}</div><div class="n">${ev.length} activité${ev.length > 1 ? 's' : ''}</div></div>` +
      (ev.length ? ev.map(e => {
        const d = new Date(Y, i, e.jour);
        const cle = (e.categorie || 'autre').trim();
        const [lab, col] = CAT[cle] || [cle, '#555'];
        return `<button class="ev" aria-expanded="false" style="--col:${col}"><div class="date"><b>${e.jour}</b><small>${JOURS[d.getDay()]}</small></div><div><h3>${e.titre}</h3><div class="meta">${e.heure || ''} · ${e.lieu || ''}</div></div><span class="tag">${lab}</span><div class="more">${e.description || ''}</div></button>`;
      }).join('') : `<div class="empty">Aucune activité de ce type en ${m}.</div>`) + `</section>`;
  }).join('');
}

function sync() {
  const totalCats = Object.keys(CAT).length;
  const all = active.size === totalCats;
  document.querySelectorAll('.chip').forEach(c =>
    c.setAttribute('aria-pressed', c.dataset.all ? all : (!all && active.has(c.dataset.k)))
  );
}

document.addEventListener('click', e => {
  const c = e.target.closest('.chip'), t = e.target.closest('.tile'), v = e.target.closest('.ev');
  const totalCats = Object.keys(CAT).length;

  if (c) {
    if (c.dataset.all) {
      active = new Set(Object.keys(CAT));
    } else {
      if (active.size === totalCats) {
        active = new Set([c.dataset.k]);
      } else {
        active.has(c.dataset.k) ? active.delete(c.dataset.k) : active.add(c.dataset.k);
        if (!active.size) active = new Set(Object.keys(CAT));
      }
    }
    sync();
    render();
  }
  else if (t) { document.getElementById('m' + t.dataset.m).scrollIntoView({ behavior: 'smooth' }); }
  else if (v) { v.setAttribute('aria-expanded', v.getAttribute('aria-expanded') != 'true'); }
});

// Récupération des événements depuis Supabase
async function chargerEvenements() {
  const { data, error } = await db
    .from('evenements')
    .select('*')
    .order('mois', { ascending: true })
    .order('jour', { ascending: true });

  if (error) {
    console.error('Erreur Supabase :', error.message);
    return;
  }

  if (data) {
    E = data;
    construireCategories(E);
    render();
  }
}

chargerEvenements();

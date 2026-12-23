const SUPABASE_URL = 'https://xsngbxxilyadqmidtioq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XXPPQDO55ITn4qyMCdfP5Q_WsrYB8mT';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const $ = s => document.querySelector(s);

let evenements = [];

// --- 1. GESTION DE L'AUTHENTIFICATION ---

async function initAuth() {
  const { data: { session } } = await db.auth.getSession();
  basculerInterface(session);

  db.auth.onAuthStateChange((_event, session) => {
    basculerInterface(session);
  });
}

function basculerInterface(session) {
  if (session) {
    $('#login-section').classList.add('hidden');
    $('#dashboard-section').classList.remove('hidden');
    $('#user-email').textContent = session.user.email;
    chargerEvenements();
    chargerMois(); 
  } else {
    $('#login-section').classList.remove('hidden');
    $('#dashboard-section').classList.add('hidden');
  }
}

$('#login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = $('#auth-error');
  errBox.classList.add('hidden');

  const email = $('#email').value;
  const password = $('#password').value;

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) {
    errBox.textContent = "Échec de connexion : " + error.message;
    errBox.classList.remove('hidden');
  }
});

$('#logout-btn').addEventListener('click', async () => {
  await db.auth.signOut();
});

// --- 2. OPÉRATIONS CRUD SUR LA TABLE "evenements" ---

// LIRE (Read)
async function chargerEvenements() {
  const { data, error } = await db
    .from('evenements')
    .select('*')
    .order('mois', { ascending: true })
    .order('jour', { ascending: true });

  if (error) {
    afficherMessage('Erreur de chargement : ' + error.message, 'error');
    return;
  }

  evenements = data || [];
  $('#count-events').textContent = evenements.length;
  afficherListe();
}

function afficherListe() {
  const container = $('#events-list');
  if (!evenements.length) {
    container.innerHTML = '<p class="empty">Aucune activité enregistrée.</p>';
    return;
  }

  container.innerHTML = evenements.map(ev => `
    <div class="admin-item">
      <div>
        <div class="item-date">${ev.jour} ${MOIS[ev.mois - 1] || ''}</div>
        <span class="item-cat">${ev.categorie}</span>
      </div>
      <div>
        <div class="item-title">${ev.titre}</div>
        <div class="item-meta">${ev.heure || 'Heure non précisée'} · ${ev.lieu || 'Lieu non précisé'}</div>
      </div>
      <div class="item-actions">
        <button type="button" class="btn secondary sm" onclick="preparerModification(${ev.id})">Modifier</button>
        <button type="button" class="btn danger sm" onclick="supprimerEvenement(${ev.id})">Supprimer</button>
      </div>
    </div>
  `).join('');
}

// AJOUTER ou MODIFIER (Create / Update)
$('#event-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = $('#event-id').value;
  const payload = {
    mois: parseInt($('#mois').value, 10),
    jour: parseInt($('#jour').value, 10),
    categorie: $('#categorie').value.trim().toLowerCase(),
    titre: $('#titre').value.trim(),
    heure: $('#heure').value.trim(),
    lieu: $('#lieu').value.trim(),
    description: $('#description').value.trim(),
    lien: $('#lien').value.trim() || null
  };

  let error;
  if (id) {
    // Mise à jour
    const res = await db.from('evenements').update(payload).eq('id', id);
    error = res.error;
  } else {
    // Création
    const res = await db.from('evenements').insert([payload]);
    error = res.error;
  }

  if (error) {
    afficherMessage('Erreur : ' + error.message, 'error');
  } else {
    afficherMessage(id ? 'Activité modifiée avec succès !' : 'Activité ajoutée avec succès !', 'success');
    reinitialiserFormulaire();
    chargerEvenements();
  }
});

// PRÉPARER LA MODIFICATION
window.preparerModification = function(id) {
  const ev = evenements.find(item => item.id === id);
  if (!ev) return;

  $('#event-id').value = ev.id;
  $('#mois').value = ev.mois;
  $('#jour').value = ev.jour;
  $('#categorie').value = ev.categorie;
  $('#titre').value = ev.titre;
  $('#heure').value = ev.heure || '';
  $('#lieu').value = ev.lieu || '';
  $('#description').value = ev.description || '';
  $('#lien').value = ev.lien || '';

  $('#form-title').textContent = 'Modifier l’activité';
  $('#submit-btn').textContent = 'Enregistrer les modifications';
  $('#cancel-btn').classList.remove('hidden');

  $('#event-form').scrollIntoView({ behavior: 'smooth' });
};

// ANNULER LA MODIFICATION
$('#cancel-btn').addEventListener('click', reinitialiserFormulaire);

function reinitialiserFormulaire() {
  $('#event-form').reset();
  $('#event-id').value = '';
  $('#form-title').textContent = 'Ajouter une activité';
  $('#submit-btn').textContent = "Ajouter l'activité";
  $('#cancel-btn').classList.add('hidden');
}

// SUPPRIMER (Delete)
window.supprimerEvenement = async function(id) {
  if (!confirm('Voulez-vous vraiment supprimer cette activité ?')) return;

  const { error } = await db.from('evenements').delete().eq('id', id);
  if (error) {
    afficherMessage('Erreur lors de la suppression : ' + error.message, 'error');
  } else {
    afficherMessage('Activité supprimée.', 'success');
    chargerEvenements();
  }
};

function afficherMessage(texte, type) {
  const box = $('#crud-msg');
  box.textContent = texte;
  box.className = `alert ${type}`;
  setTimeout(() => box.classList.add('hidden'), 4000);
}

initAuth();

// --- 3. GESTION DES THÈMES ET DESCRIPTIONS DES MOIS ---

async function chargerMois() {
  const { data, error } = await db
    .from('mois')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Erreur chargement mois :', error.message);
    return;
  }

  const container = $('#mois-list');
  if (!data || !data.length) {
    container.innerHTML = '<p class="empty">Aucun mois trouvé dans la table "mois".</p>';
    return;
  }

  container.innerHTML = data.map(m => `
    <div class="mois-row">
      <div class="mois-head">
        <span class="mois-label">${m.nom || MOIS[m.id - 1]}</span>
        <button type="button" class="btn primary sm" onclick="sauvegarderTheme(${m.id})">Enregistrer</button>
      </div>
      <input type="text" id="theme-input-${m.id}" value="${(m.theme || '').replace(/"/g, '&quot;')}" placeholder="Thème du mois...">
      <input type="text" id="desc-input-${m.id}" value="${(m.description || '').replace(/"/g, '&quot;')}" placeholder="Description du mois (optionnel)...">
    </div>
  `).join('');
}

window.sauvegarderTheme = async function(id) {
  const nouveauTheme = $(`#theme-input-${id}`).value.trim();
  const nouvelleDescription = $(`#desc-input-${id}`).value.trim();

  const { error } = await db
    .from('mois')
    .update({ 
      theme: nouveauTheme,
      description: nouvelleDescription 
    })
    .eq('id', id);

  const box = $('#mois-msg');
  if (error) {
    box.textContent = 'Erreur : ' + error.message;
    box.className = 'alert error';
  } else {
    box.textContent = `Informations de ${MOIS[id - 1]} mises à jour !`;
    box.className = 'alert success';
  }
  setTimeout(() => box.classList.add('hidden'), 3500);
};
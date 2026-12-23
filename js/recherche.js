/* =====================================================================
   FILTRES DES CERTIFICATIONS + RECHERCHE GLOBALE (Ctrl K)
   La recherche lit directement portfolioData et syntheseData :
   toute nouvelle donnée ajoutée est automatiquement trouvable.
   ===================================================================== */

/* ---------- Filtres par catégorie (page Certifications) ---------- */
function initCertFilters() {
  document.querySelectorAll('.cert-filters').forEach(bar => {
  const scope = bar.closest('.page-section');
  const cards = scope.querySelectorAll('.cert-card, .project-card');
  bar.addEventListener('click', e => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    bar.querySelectorAll('.filter-chip').forEach(c => {
      const on = c === chip;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    const cat = chip.dataset.cat;
    cards.forEach(card => {
      const show = !cat || (card.dataset.cat || '').split('|').includes(cat);
      card.hidden = !show;
      if (show) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = 'pop .4s cubic-bezier(.2,.7,.2,1) backwards'; }
    });
  });
  });
}

/* ---------- Recherche globale ---------- */
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
let searchIndex = [];
let searchResults = [];
let searchActive = 0;
let searchLastFocus = null;

function buildSearchIndex() {
  const d = portfolioData, idx = [];
  const add = (type, titre, extrait, texte, go) => idx.push({ type, titre, extrait, titreN: norm(titre), texteN: norm(texte), go });

  d.projets.forEach(p => add('Projet', p.title, p.desc, [p.title, p.desc, ...(p.tech || [])].join(' '), () => goPage('projets')));
  d.certifications.forEach(c => add('Certification', c.title, c.desc, [c.title, c.desc, c.badge, c.categorie].join(' '), () => goPage('certifications')));
  d.parcours.forEach(p => {
    const job = p.branch || p.job;
    if (!p.job) add('Parcours', p.title, p.location || '', [p.title, p.location, p.date].join(' '), () => goPage('parcours'));
    if (job) add('Parcours', `${job.title} — ${job.company || ''}`, job.date || '',
      [job.title, job.company, job.location, ...(job.tasks || []).map(t => typeof t === 'string' ? t : t.text), ...(job.techs || [])].join(' '), () => goPage('parcours'));
  });
  if (typeof syntheseData !== 'undefined') {
    syntheseData.realisations.filter(r => r.actif !== false).forEach(r => add('Réalisation', r.intitule, r.contexte || '',
      [r.intitule, r.contexte, ...(r.missions || []), ...(r.outils || []), ...Object.values(r.justifs || {})].join(' '),
      () => { goPage('synthese'); openRealisation(r.id); }));
    Object.entries(syntheseData.competences).forEach(([n, c]) => add('Compétence', `${n}. ${c.court}`, c.sous.join(' · '),
      [c.court, ...c.sous].join(' '), () => goPage('synthese')));
  }
  if (typeof competencesTechniques !== 'undefined') competencesTechniques.forEach((d, i) => add('Compétence', d.domaine, d.savoirFaire.join(' · '), [d.domaine, ...d.savoirFaire, ...d.outils].join(' '), () => { goPage('competences'); selectCompetence(i); }));
  if (typeof veilleInfo !== 'undefined') {
    add('Veille', 'Méthode de veille : ' + veilleInfo.sujet, veilleInfo.objectif, [veilleInfo.sujet, veilleInfo.objectif, ...veilleInfo.sources.map(x => x.nom)].join(' '), () => goPage('veille'));
  }
  return idx;
}

function goPage(id) {
  const item = document.querySelector(`.nav-item[data-target="${id}"]`);
  if (item) item.click();
}

function runSearch(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return searchIndex
    .map(e => {
      if (!terms.every(t => e.titreN.includes(t) || e.texteN.includes(t))) return null;
      return { e, score: terms.reduce((s, t) => s + (e.titreN.includes(t) ? 3 : 1), 0) };
    })
    .filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12).map(x => x.e);
}

function renderSearchResults(q) {
  const list = document.getElementById('search-results');
  searchResults = runSearch(q);
  searchActive = 0;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  if (!q.trim()) {
    list.innerHTML = `<li class="search-empty">Tape un mot : GLPI, VLAN, Active Directory, imprimante, veille…</li>`;
  } else if (!searchResults.length) {
    list.innerHTML = `<li class="search-empty">Aucun résultat pour « ${esc(q)} ».</li>`;
  } else {
    list.innerHTML = searchResults.map((r, i) => `
      <li role="option" id="search-opt-${i}" class="search-item ${i === 0 ? 'active' : ''}" data-i="${i}" aria-selected="${i === 0}">
        <span class="search-type">${esc(r.type)}</span>
        <span class="search-text"><strong>${esc(r.titre)}</strong><small>${esc(r.extrait.length > 110 ? r.extrait.slice(0, 107) + '…' : r.extrait)}</small></span>
      </li>`).join('');
  }
  const input = document.getElementById('search-input');
  input.setAttribute('aria-activedescendant', searchResults.length ? 'search-opt-0' : '');
  document.getElementById('search-status').textContent = q.trim() ? `${searchResults.length} résultat(s)` : '';
}

function setSearchActive(i) {
  if (!searchResults.length) return;
  searchActive = (i + searchResults.length) % searchResults.length;
  document.querySelectorAll('.search-item').forEach((el, k) => {
    el.classList.toggle('active', k === searchActive);
    el.setAttribute('aria-selected', String(k === searchActive));
  });
  const el = document.getElementById('search-opt-' + searchActive);
  el.scrollIntoView({ block: 'nearest' });
  document.getElementById('search-input').setAttribute('aria-activedescendant', el.id);
}

function chooseSearchResult(i) {
  const r = searchResults[i];
  if (!r) return;
  closeSearch(false);
  r.go();
}

window.openSearch = function () {
  const ov = document.getElementById('search-overlay');
  if (!ov) return;
  searchLastFocus = document.activeElement;
  document.getElementById('sidebar').classList.remove('menu-open');
  ov.hidden = false;
  document.body.style.overflow = 'hidden';
  const input = document.getElementById('search-input');
  input.value = '';
  renderSearchResults('');
  input.focus();
};

function closeSearch(restoreFocus = true) {
  const ov = document.getElementById('search-overlay');
  if (!ov || ov.hidden) return;
  ov.hidden = true;
  document.body.style.overflow = '';
  if (restoreFocus && searchLastFocus) searchLastFocus.focus();
}

function initSearch() {
  searchIndex = buildSearchIndex();
  document.body.insertAdjacentHTML('beforeend', `
    <div id="search-overlay" class="search-overlay" hidden>
      <div class="search-box" role="dialog" aria-modal="true" aria-label="Rechercher dans le portfolio">
        <div class="search-field">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="Rechercher un projet, une compétence, un outil…"
                 role="combobox" aria-expanded="true" aria-controls="search-results" aria-autocomplete="list">
          <kbd>Échap</kbd>
        </div>
        <ul id="search-results" class="search-results" role="listbox"></ul>
        <p id="search-status" class="sr-only" aria-live="polite"></p>
      </div>
    </div>`);
  const ov = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  input.addEventListener('input', () => renderSearchResults(input.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSearchActive(searchActive + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSearchActive(searchActive - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); chooseSearchResult(searchActive); }
  });
  ov.addEventListener('mousedown', e => { if (e.target === ov) closeSearch(); });
  document.getElementById('search-results').addEventListener('click', e => {
    const li = e.target.closest('.search-item');
    if (li) chooseSearchResult(Number(li.dataset.i));
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ov.hidden ? openSearch() : closeSearch(); }
    else if (e.key === 'Escape' && !ov.hidden) closeSearch();
  });
}

/**
 * ========================================================
 * MOTEUR DE RENDU DOM
 * ========================================================
 */

// Fonction pour ouvrir/fermer l'accordéon des jobs
window.toggleJob = function (element) {
  const card = element.closest('.job-card');
  card.classList.toggle('active');
};

// Clé de tri d'un projet : dernier « MM/AAAA » trouvé dans sa date (0 si absent)
function projSortKey(proj) {
  const m = String(proj.sortDate || proj.date || '').match(/(\d{2})\/(\d{4})(?!.*\d{2}\/\d{4})/);
  return m ? Number(m[2]) * 100 + Number(m[1]) : 0;
}

function initApp() {
  renderSidebar();
  renderHeader();
  renderPages();
  initThemeToggle();
  initVeilleLayout();
  attachNavigation();
  initCertFilters();
  initPageIntro();
  if (typeof initSearch === 'function') initSearch();
}

// 1. Sidebar
function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  let html = `
        <div class="brand">
            <div class="brand-copy">
                <h1>${portfolioData.profile.name}</h1>
                <span class="mobile-current-section" aria-live="polite">${portfolioData.navigation[0].label}</span>
            </div>
            <div class="mobile-actions">
                <button class="mobile-theme-toggle" type="button" aria-label="Changer de thème">
                    <i class="fa-solid fa-sun" aria-hidden="true"></i>
                </button>
                <button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="sidebar-panel" aria-label="Ouvrir le menu">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
        <div id="sidebar-panel" class="sidebar-panel">
        <ul class="nav-menu">
    `;

  portfolioData.navigation.forEach((nav, index) => {
    const activeClass = index === 0 ? 'active' : '';
    html += `    <li><button type="button" class="nav-item ${activeClass}" data-target="${nav.id}" aria-current="${index === 0 ? 'page' : 'false'}">
                    <span class="nav-index" aria-hidden="true">0${index + 1}</span>
                    <span>${nav.label}</span>
                 </button></li>`;
  });
  html += `</ul>`;

  // Regroupe les actions avant le footer.
  html += `
        <button class="search-trigger" type="button" aria-haspopup="dialog" onclick="openSearch()">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <span>Rechercher</span>
            <kbd>Ctrl K</kbd>
        </button>
        <div class="sidebar-actions">
            <button class="sidebar-action sidebar-action-primary" onclick="openContactModal()">Me contacter</button>
            <a href="${portfolioData.profile.cv}" download class="sidebar-action cv-btn-elite">
                Télécharger mon CV
            </a>
        </div>
        <div class="sidebar-footer">
            <div class="location-status">
                <span class="status-dot"></span> ${portfolioData.profile.location}
            </div>
            ${portfolioData.profile.socials.map(s => `
                <a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands ${s.icon}" aria-hidden="true"></i>
                    <span>${s.name}</span>
                </a>
            `).join('')}
            <div class="sidebar-theme-control">
                <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false">
                    <span class="theme-toggle-icon" aria-hidden="true">
                        <i class="fa-solid fa-moon" data-theme-icon></i>
                    </span>
                    <span class="theme-toggle-copy">
                        <span class="theme-toggle-caption">Apparence</span>
                        <span class="theme-toggle-state" data-theme-label>Mode nuit</span>
                    </span>
                    <span class="theme-toggle-indicator" aria-hidden="true"></span>
                </button>
            </div>
        </div>
    `;

  html += `</div>`;
  sidebar.innerHTML = html;
}

// Carte d'expérience dépliable (alternance, emplois)
function jobCard(b) {
  return `
                        <div class="job-card">
                            <div class="job-header" onclick="toggleJob(this)">
                                <div class="job-header-top">
                                    <div class="parcours-header-flex" style="align-items: center; justify-content: flex-start;">
                                        ${b.logo ? `<img src="${b.logo}" alt="Logo ${b.company}" class="parcours-logo" loading="lazy">` : b.icon ? `<span class="parcours-logo parcours-icon" aria-hidden="true"><i class="fa-solid ${b.icon}"></i></span>` : ''}
                                        <div>
                                            <div class="job-company">${b.company}</div>
                                            <div class="job-role">${b.title}</div>
                                        </div>
                                    </div>
                                    <div class="job-chevron" aria-hidden="true"></div>
                                </div>
                                <div class="job-meta">
                                    <span>${b.date}</span>
                                    <span style="color: var(--border);">|</span>
                                    <span>${b.location}</span>
                                </div>
                            </div>
                            
                            <div class="job-body">
                                <ul class="job-tasks">
                                    ${b.tasks.map(task => typeof task === 'string' ? `<li>${task}</li>` : `<li class="task-with-logo"><img src="${task.logo}" alt="" class="task-logo" loading="lazy">${task.text}</li>`).join('')}
                                </ul>
                                <div class="job-techs">
                                    ${b.techs.map(tech => `<span class="job-tech-pill">${tech}</span>`).join('')}
                                </div>
                                ${b.dossier ? `<button type="button" class="job-real-link" onclick="openModal('${b.dossier.label.replace(/'/g, "\\'")}', '${b.dossier.pdf}')"><i class="fa-regular fa-file-lines" aria-hidden="true"></i> Dossier technique : ${b.dossier.label}</button>` : ''}
                            </div>
                        </div>
`;
}

// 2. Header Profil
function renderHeader() {
  const header = document.getElementById('profile-header');
  header.innerHTML = `
        <div class="avatar">
            ${portfolioData.profile.photo
              ? `<img src="${portfolioData.profile.photo}" width="220" height="220" fetchpriority="high" alt="Photo de ${portfolioData.profile.name}" onerror="this.parentElement.textContent='${portfolioData.profile.initials}'">`
              : `<span class="avatar-initials" aria-hidden="true">${portfolioData.profile.initials}</span>`}
        </div>
        <div class="profile-info">
            <h2>${portfolioData.profile.name}</h2>
            <h3>${portfolioData.profile.role}</h3>
            <p>${portfolioData.profile.bio}</p>
        </div>
    `;
}

// 3. Pages Content
function renderPages() {
  const container = document.getElementById('pages-container');
  let html = '';

  // Page: Parcours (Arbre + Branches avec Accordéons)
// Page: Parcours
    html += `
    <div id="parcours" class="page-section active">
        <h2 class="section-title">Mon Parcours</h2>
        <div class="timeline">
            ${portfolioData.parcours.map(node => `
                <div class="timeline-node">
                    <div class="node-dot"></div>
                    
                    <!-- PARTIE ÉCOLE/FORMATION -->
                    ${node.job ? jobCard(node.job) : `
                    <div class="node-content">
                        <!-- Modification ici : Logo placé à gauche et centré avec le texte -->
                        <div class="parcours-header-flex" style="align-items: center; justify-content: flex-start;">
                            ${node.logo ? `<img src="${node.logo}" alt="Logo ${node.location}" class="parcours-logo" loading="lazy">` : node.icon ? `<span class="parcours-logo parcours-icon" aria-hidden="true"><i class="fa-solid ${node.icon}"></i></span>` : ''}
                            <div>
                                <span class="node-date" style="display: block; margin-bottom: 2px;">${node.date}</span>
                                <h3 class="node-title" style="margin: 0 0 2px 0;">${node.title}</h3>
                                ${node.schools ? '' : `<span class="node-subtitle">${node.location}</span>`}
                            </div>
                        </div>
                        ${node.schools ? `<div class="node-schools">${node.schools.map(s => `
                            <div class="node-school">
                                <img src="${s.logo}" alt="Logo ${s.name}" class="parcours-logo" loading="lazy">
                                <div>
                                    <span class="node-date">${s.year}</span>
                                    <span class="node-subtitle">${s.name}</span>
                                </div>
                            </div>`).join('')}
                        </div>` : ''}
                    </div>
                    `}
                    
                    ${node.branch ? `
                    <!-- PARTIE ENTREPRISE/ALTERNANCE -->
                    <div class="timeline-branch">
                        ${jobCard(node.branch)}
                    </div>` : ''}
                </div>
            `).join('')}
        </div>
    </div>`;

  // Page: Certifications (seulement s'il y en a)
  if (portfolioData.certifications.length) html += `
    <div id="certifications" class="page-section">
        <h2 class="section-title">Diplômes & Certifications</h2>
        ${(() => {
          const cats = [...new Set(portfolioData.certifications.map(c => c.categorie).filter(Boolean))];
          return cats.length > 1 ? `<div class="cert-filters" role="group" aria-label="Filtrer par catégorie">
            <button type="button" class="filter-chip active" data-cat="" aria-pressed="true">Tous <span>${portfolioData.certifications.length}</span></button>
            ${cats.map(c => `<button type="button" class="filter-chip" data-cat="${c}" aria-pressed="false">${c} <span>${portfolioData.certifications.filter(x => x.categorie === c).length}</span></button>`).join('')}
          </div>` : '';
        })()}
        <div class="cert-grid">
            ${portfolioData.certifications.map(cert => `
                <div class="cert-card" data-cat="${cert.categorie || ''}">
                    <div class="cert-header">
                        ${cert.image
      ? `<img src="${cert.image}" alt="Logo ${cert.title}" class="cert-logo" onerror="this.outerHTML='<div class=\\'cert-icon\\'>${cert.title.charAt(0)}</div>'" loading="lazy">`
      : `<div class="cert-icon">${cert.title.charAt(0)}</div>`
    }
                        <span class="cert-badge">${cert.badge}</span>
                    </div>
                    <h3 class="cert-title">${cert.title}</h3>
                    <p class="cert-desc">${cert.desc}</p>
                    
                    <!-- Affichage conditionnel du bouton -->
                    ${cert.action === 'modules'
      ? `<button type="button" class="cert-btn" onclick="openModulesModal(${portfolioData.certifications.indexOf(cert)})">
                               ${cert.btnText}
                           </button>`
      : cert.action === 'modal'
      ? `<button class="cert-btn" onclick="openModal('${cert.title}', '${cert.link}')">
                               ${cert.btnText}
                           </button>`
      : cert.action === 'link'
        ? `<a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-btn" style="text-decoration: none;">
                               ${cert.btnText}
                           </a>`
        : '' /* Si aucune action n'est précisée, on n'affiche rien */
    }
                </div>
            `).join('')}
        </div>
    </div>`;

  // Page: Projets
  html += `
    <div id="projets" class="page-section">
        <h2 class="section-title">Réalisations</h2>
        ${(() => {
          // categorie peut être un texte ou une liste : un projet peut apparaître dans plusieurs filtres
          const catsOf = p => [].concat(p.categorie || []);
          const cats = [...new Set(portfolioData.projets.flatMap(catsOf))];
          return cats.length > 1 ? `<div class="cert-filters proj-filters" role="group" aria-label="Filtrer les projets par catégorie">
            <button type="button" class="filter-chip active" data-cat="" aria-pressed="true">Tous <span>${portfolioData.projets.length}</span></button>
            ${cats.map(c => `<button type="button" class="filter-chip" data-cat="${c}" aria-pressed="false">${c} <span>${portfolioData.projets.filter(x => catsOf(x).includes(c)).length}</span></button>`).join('')}
          </div>` : '';
        })()}

        <!-- LA GRILLE DES PROJETS -->
        <div id="projects-grid-container">
            <div class="projects-grid">
                ${portfolioData.projets
                  .map((proj, i) => ({ proj, i }))
                  // tri du plus récent au plus ancien, d'après le dernier « MM/AAAA » de la date
                  .sort((a, b) => projSortKey(b.proj) - projSortKey(a.proj))
                  .map(({ proj, i }) => {
                  return `
                    <div class="project-card" data-cat="${[].concat(proj.categorie || []).join('|')}">
                        ${proj.image ? `<img class="project-image" src="${proj.image}" alt="Aperçu du projet ${proj.title}" loading="lazy">` : `<div class="project-image project-banner" aria-hidden="true"><span class="pb-kicker">${proj.banner.kicker}</span><span class="pb-title">${proj.banner.title}<b>.</b></span><span class="pb-tags">${proj.banner.tags.map(t => `<span>${t}</span>`).join('')}</span><span class="pb-ports"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span></div>`}
                        <div class="project-body">
                            <div class="proj-badges">
                                ${proj.type ? `<span class="proj-type">${proj.type}</span>` : ''}
                                ${proj.date ? `<span class="proj-date"><i class="fa-regular fa-calendar" aria-hidden="true"></i>${proj.date}</span>` : ''}
                            </div>
                            <h3 class="proj-title">${proj.title}</h3>
                            ${proj.lieu ? `<p class="proj-lieu"><i class="fa-solid fa-briefcase" aria-hidden="true"></i>${proj.lieu}</p>` : ''}
                            <p class="proj-desc">${proj.desc}</p>
                            <div class="proj-techs">
                                ${proj.tech.map(t => `<span class="proj-tech">${t}</span>`).join('')}
                            </div>
                            <div class="proj-actions">
                                ${proj.pdf ? `<button class="proj-btn" type="button" data-pdf="${i}"><i class="fa-regular fa-file-lines" aria-hidden="true"></i> Dossier technique</button>` : ''}
                            </div>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>
    </div>`;

// Pages: Compétences et Tableau de synthèse (E5) – données dans js/competences.js et js/synthese.js
    if (typeof renderCompetencesPage === 'function') html += renderCompetencesPage();
    if (typeof renderSynthesePage === 'function') html += renderSynthesePage();

// Page: Veille Technologique
    html += `
    <div id="veille" class="page-section">
        ${typeof renderVeilleMethode === 'function' ? renderVeilleMethode() : ''}
        <div class="veille-layout">
            <!-- COLONNE GAUCHE : ma synthèse -->
            <div class="veille-content">
                <div class="veille-article">
                    <h3 class="veille-title text-cyan">L'IA au service de la créativité</h3>
                    <p>Avant l'IA, produire de la musique demandait des années de pratique. L'IA est d'abord arrivée dans les outils de production : générateurs d'accords pour les compositeurs, analyse et correction du son pour les ingénieurs du son. Je l'ai utilisée moi-même : le mastering assisté par IA avec <strong>iZotope Ozone</strong>, et la séparation de pistes pour isoler des voix ou des instruments et composer à partir d'un morceau existant.</p>
                    <p>Une nouvelle étape a été franchie avec des outils comme <strong>Suno</strong> : à partir d'un simple texte, l'IA génère des paroles, des prods, des voix et des chansons complètes. Elle imite donc quatre métiers à la fois :</p>
                    <ul class="veille-list">
                        <li><span class="text-purple">Auteur :</span> les paroles.</li>
                        <li><span class="text-purple">Compositeur :</span> la musique et les prods.</li>
                        <li><span class="text-purple">Interprète :</span> les voix.</li>
                        <li><span class="text-purple">Ingénieur du son :</span> le mixage et le mastering.</li>
                    </ul>
                    <p>Pourtant, ces morceaux n'apportent pas de vraie nouveauté artistique, puisqu'ils sont construits à partir du travail d'artistes existants. Malgré tout, selon la Sacem, 35 % des créateurs intègrent déjà l'IA dans leur travail.</p>
                </div>

                <div class="veille-article">
                    <h3 class="veille-title text-cyan">L'IA au service de l'industrie</h3>
                    <p>Les maisons de disques utilisent l'IA pour repérer des talents, analyser les tendances et les algorithmes des plateformes, et rendre leur marketing plus efficace. Les majors se positionnent :</p>
                    <ul class="veille-list">
                        <li><span class="text-purple">Universal</span> a signé un partenariat avec SoundLabs.</li>
                        <li><span class="text-purple">Warner</span>, après avoir attaqué Suno en justice, a conclu un accord avec lui.</li>
                    </ul>
                </div>

                <div class="veille-article">
                    <h3 class="veille-title text-cyan">Quelle éthique pour ces outils ?</h3>
                    <p>Les IA musicales s'entraînent sur des œuvres protégées, souvent sans l'autorisation des artistes et sans les rémunérer. En 2024, Suno a été attaqué par Universal, Sony et Warner, avec la RIAA, pour violation massive du droit d'auteur.</p>
                    <p>Le public est aussi méfiant : 73 % des personnes jugent non éthique d'entraîner une IA sur des œuvres protégées (Ipsos), et 66 % des Américains disent ne pas écouter volontairement de musique générée par IA (The Hollywood Reporter).</p>
                    <h4 class="veille-subtitle text-orange">Mon avis</h4>
                    <p>Pour moi, l'IA est aujourd'hui un outil et pas un remplaçant : en mastering ou en séparation de pistes, elle fait gagner du temps, mais l'oreille et la direction artistique restent humaines. Je suis quand même inquiet pour la suite, parce que ces outils progressent vite et fragilisent déjà des métiers comme le mien. Il faut un vrai cadre juridique : savoir sur quelles œuvres une IA a été entraînée, pour que les artistes concernés puissent donner leur accord et être rémunérés, et identifier clairement les titres générés par IA sur les plateformes.</p>
                </div>
            </div>

            <!-- COLONNE DROITE : les chiffres clés -->
            <div class="veille-sidebar">
                <div class="news-header">
                    <h3>Chiffres clés</h3>
                    <span class="live-badge"><span class="live-dot" aria-hidden="true"></span> 2025</span>
                </div>
                <div class="veille-stats">
                    <div class="news-card"><span class="stat-num">-24 %</span><p class="stat-text">de revenus pour les créateurs musicaux d'ici 2028</p><span class="news-source">CISAC</span></div>
                    <div class="news-card"><span class="stat-num">28 %</span><p class="stat-text">des morceaux mis en ligne chaque jour sur Deezer sont entièrement générés par IA</p><span class="news-source">Deezer, septembre 2025</span></div>
                    <div class="news-card"><span class="stat-num">97 %</span><p class="stat-text">des personnes ne font pas la différence entre un titre IA et un titre humain</p><span class="news-source">Ipsos</span></div>
                    <div class="news-card"><span class="stat-num">80 %</span><p class="stat-text">estiment que les titres IA devraient être clairement identifiés sur les plateformes</p><span class="news-source">Ipsos</span></div>
                    <div class="news-card"><span class="stat-num">35 %</span><p class="stat-text">des créateurs intègrent déjà l'IA dans leur travail</p><span class="news-source">Sacem</span></div>
                </div>
            </div>

        </div>
    </div>`;
  container.innerHTML = html;

  container.querySelectorAll('.proj-btn[data-pdf]').forEach(button => {
    const project = portfolioData.projets[Number(button.dataset.pdf)];
    button.addEventListener('click', () => window.openModal(project.title, project.pdf));
  });
}

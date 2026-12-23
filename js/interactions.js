// 4. Système de Navigation
function attachNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.page-section');
  const profileHeader = document.getElementById('profile-header'); // On cible ton en-tête
  const sidebar = document.getElementById('sidebar');
  const menuToggle = sidebar.querySelector('.mobile-menu-toggle');
  const currentSection = sidebar.querySelector('.mobile-current-section');

  function closeMobileMenu() {
    sidebar.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  navItems.forEach(item => {
    const activatePage = () => {
      // 1. On retire l'état actif partout
      navItems.forEach(nav => {
        nav.classList.remove('active');
        nav.setAttribute('aria-current', 'false');
      });
      sections.forEach(sec => sec.classList.remove('active'));
      
      // 2. On met l'état actif sur l'élément cliqué
      item.classList.add('active');
      item.setAttribute('aria-current', 'page');
      const targetId = item.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
      currentSection.textContent = item.querySelector('span:last-child').textContent;
      closeMobileMenu();
      if (targetId === 'veille') {
        syncVeilleLayout();
      }

      // 3. LOGIQUE D'AFFICHAGE DE L'EN-TÊTE
      if (profileHeader) {
          if (targetId === 'parcours') {
              profileHeader.style.display = ''; // Laisse le CSS normal s'appliquer
          } else {
              profileHeader.style.display = 'none'; // Fait disparaître l'en-tête
          }
      }
    };

    item.addEventListener('click', activatePage);
  });

  document.addEventListener('click', event => {
    if (!sidebar.contains(event.target)) closeMobileMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMobileMenu();
  });
}

function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';

  function applyTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', `Apparence Mode ${isLight ? 'jour' : 'nuit'}, passer au mode ${isLight ? 'nuit' : 'jour'}`);
    themeToggle.querySelector('[data-theme-label]').textContent = `Mode ${isLight ? 'jour' : 'nuit'}`;
    themeToggle.querySelector('[data-theme-icon]').className = `fa-solid ${isLight ? 'fa-sun' : 'fa-moon'}`;
    // Bouton du bandeau mobile : même état que le bouton de la barre latérale
    const mobileToggle = document.querySelector('.mobile-theme-toggle');
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-pressed', String(isLight));
      mobileToggle.setAttribute('aria-label', `Mode ${isLight ? 'jour' : 'nuit'}, passer au mode ${isLight ? 'nuit' : 'jour'}`);
      mobileToggle.querySelector('i').className = `fa-solid ${isLight ? 'fa-sun' : 'fa-moon'}`;
    }
  }

  applyTheme(initialTheme);
  const mobileToggle = document.querySelector('.mobile-theme-toggle');
  if (mobileToggle) mobileToggle.addEventListener('click', toggleTheme);
  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', nextTheme);
    // Les transitions de survol sont coupées le temps du changement de thème :
    // sinon une partie de la page change de couleur tout de suite et le reste
    // suit avec un temps de retard.
    const root = document.documentElement;
    root.classList.add('theme-switching');
    applyTheme(nextTheme);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
  }
  // Les deux boutons (barre latérale et bandeau mobile) appellent la même fonction
  themeToggle.addEventListener('click', toggleTheme);
}

// 5. Gestion de la Modale PDF
const modalOverlay = document.getElementById('global-modal');
const modalBody = document.getElementById('modal-body');

// Ouvre un document dans une visionneuse intégrée ou une image en lightbox.
window.openModal = function (title, link) {
  const modalContent = document.querySelector('.modal-content');
  const isImage = /\.(jpeg|jpg|gif|png|webp)$/i.test(link);

  modalContent.classList.remove('contact-style', 'lightbox-mode', 'pdf-modal', 'modules-modal');
  modalContent.setAttribute('aria-label', isImage ? `Aperçu de ${title}` : `Document : ${title}`);
  modalBody.classList.toggle('pdf-content', !isImage);

  if (isImage) {
    modalContent.classList.add('lightbox-mode');
    modalBody.innerHTML = `<img src="${link}" alt="${title}" class="modal-image">`;
  } else {
    modalContent.classList.add('pdf-modal');
    modalBody.innerHTML = `
      <div class="pdf-toolbar">
        <div class="pdf-heading">
          <span class="pdf-kicker">Document PDF</span>
          <h2 class="pdf-title">${title}</h2>
        </div>
        <a class="pdf-open-link" href="${link}" target="_blank" rel="noopener noreferrer">
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          <span>Ouvrir dans un nouvel onglet</span>
        </a>
      </div>
      <iframe src="${link}#toolbar=1&navpanes=0&zoom=100" class="pdf-viewer" title="${title}"></iframe>
    `;
  }

  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

// Liste des modules d'une certification (ex. RGPD CNIL). Chaque module disponible
// s'ouvre dans un nouvel onglet ; les autres sont affichés « À venir ».
window.openModulesModal = function (index) {
  const cert = portfolioData.certifications[index];
  if (!cert || !cert.modules) return;
  const modalContent = document.querySelector('.modal-content');
  const faits = cert.modules.filter(m => m.pdf).length;

  modalContent.classList.remove('contact-style', 'lightbox-mode', 'pdf-modal');
  modalContent.classList.add('modules-modal');
  modalContent.setAttribute('aria-label', `Modules : ${cert.title}`);
  modalBody.classList.remove('pdf-content');

  modalBody.innerHTML = `
    <div class="modules-head">
      <span class="pdf-kicker">${faits} module${faits > 1 ? 's' : ''} sur ${cert.modules.length}</span>
      <h2 class="modules-title">${cert.title}</h2>
      <p class="modules-intro">Choisis un module pour ouvrir son attestation dans un nouvel onglet.</p>
    </div>
    <ul class="modules-list">
      ${cert.modules.map(m => {
        const num = `<span class="module-num" aria-hidden="true">${m.numero}</span>`;
        if (!m.pdf) {
          return `<li><div class="module-item is-soon" aria-disabled="true">${num}
            <span class="module-text"><strong>Module ${m.numero} : ${m.titre}</strong><small>Pas encore passé</small></span>
            <span class="module-state">À venir</span></div></li>`;
        }
        const infos = [m.score ? `Score ${m.score}` : '', m.date || ''].filter(Boolean).join(' · ');
        return `<li><a class="module-item" href="${m.pdf}" target="_blank" rel="noopener noreferrer">${num}
          <span class="module-text"><strong>Module ${m.numero} : ${m.titre}</strong><small>${infos}</small></span>
          <span class="module-state"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span class="sr-only">Ouvrir l'attestation</span></span></a></li>`;
      }).join('')}
    </ul>
    ${cert.formation ? `<a class="modules-foot" href="${cert.formation.url}" target="_blank" rel="noopener noreferrer">
      <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${cert.formation.label}</span></a>` : ''}`;

  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

// Fonction pour ouvrir la modale de Contact
window.openContactModal = function () {
  const modalContent = document.querySelector('.modal-content');
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  modalContent.classList.remove('lightbox-mode', 'pdf-modal', 'modules-modal');
  modalBody.classList.remove('pdf-content');
  modalContent.classList.add('contact-style');
  modalContent.setAttribute('aria-label', 'Contacter Saliou');

  const p = portfolioData.profile;
  modalBody.innerHTML = `
    <div class="contact-header">
      <div class="contact-heading">
        <span class="contact-icon" aria-hidden="true"><i class="fa-regular fa-paper-plane"></i></span>
        <div>
          <span class="contact-kicker">Prendre contact</span>
          <h2>Échangeons ensemble</h2>
        </div>
      </div>
      <p>Une question sur une réalisation, une offre d'alternance ou de stage : écrivez-moi.</p>
    </div>
    <ul class="contact-direct">
      <li><a class="contact-line" href="mailto:${p.email}">
        <span class="contact-line-icon" aria-hidden="true"><i class="fa-regular fa-envelope"></i></span>
        <span class="contact-line-text"><small>E-mail</small><strong>${p.email}</strong></span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></li>
      <li><div class="contact-line">
        <span class="contact-line-icon" aria-hidden="true"><i class="fa-solid fa-location-dot"></i></span>
        <span class="contact-line-text"><small>Localisation</small><strong>${p.location}</strong></span></div></li>
    </ul>
  `;
  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
// Fonction utilitaire pour fermer la modale
window.closeModal = function () {
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = 'auto';

  setTimeout(() => {
    if (!modalOverlay.classList.contains('hidden')) return;

    document.querySelector('.modal-content').classList.remove('contact-style', 'lightbox-mode', 'pdf-modal', 'modules-modal');
    modalBody.classList.remove('pdf-content');
    modalBody.replaceChildren();
  }, 300);
}

document.getElementById('close-modal').addEventListener('click', closeModal);
// La fenêtre ne se ferme que si le clic commence ET finit sur le fond.
// Sans ça, sélectionner du texte dans un champ puis relâcher la souris
// à l'extérieur fermait la fenêtre et faisait perdre le message.
let pressStartedOnBackdrop = false;
let pressEndedOnBackdrop = false;
modalOverlay.addEventListener('pointerdown', event => {
  pressStartedOnBackdrop = event.target === modalOverlay;
});
modalOverlay.addEventListener('pointerup', event => {
  pressEndedOnBackdrop = event.target === modalOverlay;
});
modalOverlay.addEventListener('click', event => {
  if (event.target === modalOverlay && pressStartedOnBackdrop && pressEndedOnBackdrop) closeModal();
  pressStartedOnBackdrop = pressEndedOnBackdrop = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
    closeModal();
  }
});

// Lancement au chargement
document.addEventListener('DOMContentLoaded', initApp);

// Accessibilité de la fenêtre : le focus entre dans la fenêtre à l'ouverture,
// reste à l'intérieur avec Tab, puis revient sur le bouton d'origine à la fermeture.
(function () {
  const overlay = document.getElementById('global-modal');
  if (!overlay) return;
  const dialog = overlay.querySelector('.modal-content');
  // tabindex -1 : un clic dans la marge de la fenêtre y garde le focus
  // au lieu de le renvoyer sur la page derrière.
  dialog.setAttribute('tabindex', '-1');
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  const focusable = () => [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), textarea, select, iframe, [tabindex]:not([tabindex="-1"])')]
    .filter(el => !el.closest('.contact-honeypot') && el.getClientRects().length);
  let opener = null;

  new MutationObserver(() => {
    const open = !overlay.classList.contains('hidden');
    if (open && !opener) {
      opener = document.activeElement;
      requestAnimationFrame(() => {
        const firstField = dialog.querySelector('input:not([type="hidden"]):not([tabindex="-1"]), textarea');
        (firstField && !firstField.closest('.contact-honeypot') ? firstField : dialog.querySelector('#close-modal')).focus();
      });
    } else if (!open && opener) {
      if (document.contains(opener)) opener.focus();
      opener = null;
    }
  }).observe(overlay, { attributes: true, attributeFilter: ['class'] });

  overlay.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = focusable();
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
})();

// Les animations d'apparition d'une page ne se jouent qu'à sa première visite.
// Aux visites suivantes, la classe « seen » affiche le contenu directement.
function initPageIntro() {
  const sections = document.querySelectorAll('.page-section');
  sections.forEach(section => {
    if (section.classList.contains('active')) section.dataset.shown = '1';
    new MutationObserver(() => {
      // Le test « seen » évite une boucle : ajouter la classe relance l'observateur.
      if (!section.classList.contains('active') || section.classList.contains('seen')) return;
      if (section.dataset.shown) section.classList.add('seen');
      else section.dataset.shown = '1';
    }).observe(section, { attributes: true, attributeFilter: ['class'] });
  });
}

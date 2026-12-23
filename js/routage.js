/* =====================================================================
   LIENS DIRECTS : chaque page a une adresse (#projets, #competences,
   #realisation-contoso…) pour pouvoir la partager ou la mettre en favori.
   ===================================================================== */
(function () {
  const pageIds = () => [...document.querySelectorAll('.page-section')].map(s => s.id);

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || !pageIds().includes(id)) return;
    if (id.startsWith('realisation-')) { goPage('synthese'); openRealisation(id.replace('realisation-', '')); }
    else goPage(id);
  }

  function setHash(id) {
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // initApp (render.js) s'exécute aussi à DOMContentLoaded : on attend la fin du rendu
    setTimeout(() => {
      document.querySelectorAll('.nav-item').forEach(item =>
        item.addEventListener('click', () => setHash(item.dataset.target)));
      const prevOpen = window.openRealisation, prevClose = window.closeRealisation;
      window.openRealisation = id => { prevOpen(id); setHash('realisation-' + id); };
      window.closeRealisation = () => { prevClose(); setHash('synthese'); };
      openFromHash();
      window.addEventListener('hashchange', openFromHash);
    }, 0);
  });
})();

/* =====================================================================
   PAGE COMPÉTENCES TECHNIQUES
   Regroupées par domaine (et non par compétence du référentiel : cela,
   c'est le tableau de synthèse). Tout est modifiable ici.
   - savoirFaire  : ce que je sais faire concrètement
   - outils       : technologies utilisées
   - realisations : ids des réalisations de js/synthese.js (liens cliquables)
   - liens        : (facultatif) liens vers une page du site { label, page }
   ===================================================================== */
const competencesTechniques = [
  {
    domaine: "Serveurs et services Windows",
    icone: "fa-server",
    savoirFaire: [
      "Créer une forêt Active Directory et ajouter un second contrôleur de domaine répliqué",
      "Organiser l'annuaire en OU et donner les droits selon la méthode AGDLP",
      "Configurer le DNS intégré à l'AD et le DHCP avec basculement",
      "Déployer des stratégies de groupe : sécurité, restrictions et lecteurs réseau",
      "Créer des partages SMB avec droits NTFS, un espace de noms DFS et la réplication DFS-R",
      "Administrer un serveur Server Core en PowerShell",
      "Monter un labo de machines virtuelles sous Hyper-V"
    ],
    outils: ["Windows Server 2025", "Server Core", "Active Directory", "Rôles FSMO", "OU et AGDLP", "DNS", "DHCP avec basculement", "GPO", "Partages SMB et NTFS", "DFS-N et DFS-R", "Hyper-V", "PowerShell"],
    realisations: ["contoso"]
  },
  {
    domaine: "Poste de travail",
    icone: "fa-desktop",
    savoirFaire: [
      "Masteriser un poste par démarrage réseau (PXE)",
      "Configurer le BIOS d'un poste",
      "Installer les mises à jour et les logiciels, dont des logiciels métier",
      "Reprendre la configuration réseau d'un ancien poste",
      "Connecter les imprimantes au démarrage avec un script VBS"
    ],
    outils: ["Windows 10 et 11", "Masterisation (PXE)", "Configuration du BIOS", "Centre logiciel (SCCM)", "Windows Update", "Logiciels métier", "Scripts VBS"],
    realisations: ["postes", "imprimantes"]
  },
  {
    domaine: "Réseau",
    icone: "fa-network-wired",
    savoirFaire: [
      "Créer des VLAN et affecter des ports sur un switch Cisco en ligne de commande",
      "Configurer un port trunk 802.1Q",
      "Donner une adresse de gestion à un switch et l'administrer à distance",
      "Changer le VLAN d'un port et brasser une prise dans la baie",
      "Identifier le switch, le port et le VLAN d'une prise avec un testeur réseau",
      "Découper un réseau en sous-réseaux de tailles différentes (VLSM)",
      "Router entre les VLAN avec un switch de niveau 3",
      "Configurer le routage OSPF et des routes statiques, dont une route flottante",
      "Rendre une passerelle redondante avec HSRP et agréger des liens en EtherChannel"
    ],
    outils: ["Switch Cisco", "VLAN et trunk (802.1Q)", "Adressage IP et VLSM", "Routage inter-VLAN", "OSPF", "HSRP", "EtherChannel (LACP)", "IPv6", "Cisco Packet Tracer", "Telnet et SSH", "PuTTY", "NetScout LinkRunner", "Téléphonie IP"],
    realisations: ["switch", "ccna", "imprimantes", "postes", "contoso"]
  },
  {
    domaine: "Support et gestion de parc",
    icone: "fa-headset",
    savoirFaire: [
      "Traiter les tickets d'assistance des utilisateurs",
      "Suivre l'inventaire du parc dans GLPI",
      "Tenir un fichier de suivi de parc sous Excel",
      "Installer et configurer des imprimantes avec les utilisateurs",
      "Diagnostiquer des pannes"
    ],
    outils: ["GLPI (tickets et inventaire)", "Assistance aux utilisateurs", "Diagnostic de pannes", "Excel", "Pack Office"],
    realisations: ["alternance", "postes", "imprimantes", "glpi"]
  },
  {
    domaine: "Cybersécurité",
    icone: "fa-shield-halved",
    savoirFaire: [
      "Appliquer une stratégie de mots de passe et de verrouillage de compte par GPO",
      "Donner les droits au plus juste (AGDLP, énumération basée sur l'accès)",
      "Réduire la surface d'attaque d'un serveur avec Server Core",
      "Remplacer Telnet par SSH version 2 et enregistrer les mots de passe sous forme de hash",
      "Séparer les services par VLAN",
      "Comprendre la sécurité de port (MAC « sticky ») sur les prises réseau",
      "Filtrer l'accès aux serveurs avec une ACL étendue",
      "Réserver l'administration d'un équipement au réseau des administrateurs (ACL sur les lignes vty)",
      "Authentifier les échanges OSPF en MD5"
    ],
    outils: ["Stratégie de mots de passe", "Verrouillage de compte", "Moindre privilège", "ABE", "GPO de sécurité", "SSH v2", "VLAN par service", "Sécurité de port", "ACL", "Authentification OSPF"],
    realisations: ["contoso", "switch", "ccna", "postes"]
  },
  {
    domaine: "Langues et savoir-être",
    icone: "fa-comments",
    savoirFaire: [
      "Gérer une équipe (jusqu'à 50 personnes) et former les nouveaux arrivants",
      "Mener un projet en autonomie",
      "Travailler en binôme avec un prestataire",
      "Accompagner les utilisateurs et assurer la relation client",
      "Mener une veille technologique dans la durée"
    ],
    outils: ["Français (langue maternelle)", "Anglais (courant)", "Wolof (courant)", "Gestion d'équipe", "Relation client"],
    realisations: ["postes", "imprimantes", "veille"]
  }
];
function renderCompetencesPage() {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const reals = (typeof syntheseData !== 'undefined') ? syntheseData.realisations : [];
  const check = '<svg class="cp-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const rail = competencesTechniques.map((d, i) => {
    const n = d.realisations.length;
    return `<button type="button" role="tab" id="cp-tab-${i}" class="cp-tab ${i === 0 ? 'active' : ''}" aria-selected="${i === 0}" aria-controls="cp-panel-${i}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">
      <span class="cp-tab-icon" aria-hidden="true"><i class="fa-solid ${esc(d.icone)}"></i></span>
      <span class="cp-tab-text"><strong>${esc(d.domaine)}</strong><small>${n} réalisation${n > 1 ? 's' : ''}</small></span>
    </button>`;
  }).join('');

  const panels = competencesTechniques.map((d, i) => {
    const rs = d.realisations.map(id => reals.find(r => r.id === id)).filter(Boolean);
    return `
    <section role="tabpanel" id="cp-panel-${i}" class="cp-panel" aria-labelledby="cp-tab-${i}" ${i === 0 ? '' : 'hidden'}>
      <header class="cp-head">
        <span class="cp-big-icon" aria-hidden="true"><i class="fa-solid ${esc(d.icone)}"></i></span>
        <h3>${esc(d.domaine)}</h3>
      </header>
      <div class="cp-cols">
        <div>
          <h4>Ce que je sais faire</h4>
          <ul class="cp-skills">${d.savoirFaire.map(x => `<li>${check}<span>${esc(x)}</span></li>`).join('')}</ul>
        </div>
        <div>
          <h4>Outils</h4>
          <div class="cp-tools">${d.outils.map(o => `<span>${esc(o)}</span>`).join('')}</div>
          ${(d.liens || []).map(l => `<button type="button" class="cp-link" onclick="goPage('${esc(l.page)}')"><span>${esc(l.label)}</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>`).join('')}
        </div>
      </div>
      <h4>Où je l'ai pratiqué</h4>
      <ul class="cp-proofs">${rs.map(r => {
        // Chaque preuve ouvre le dossier technique du projet lié s'il existe,
        // la page Veille pour la veille, sinon reste une simple mention.
        const proj = portfolioData.projets.find(p => p.realisation === r.id && p.pdf);
        const main = `<span class="cp-proof-main"><strong>${esc(r.intitule.split(' – ')[0])}</strong><small>${esc(syntheseData.groupes[r.groupe])}</small></span>`;
        if (proj) return `<li><button type="button" class="cp-proof" onclick="openModal('${esc(proj.title).replace(/'/g, "\\'")}', '${proj.pdf}')">${main}<span class="cp-proof-cta">Dossier technique <i class="fa-regular fa-file-lines" aria-hidden="true"></i></span></button></li>`;
        if (r.id === 'veille') return `<li><button type="button" class="cp-proof" onclick="goPage('veille')">${main}<span class="cp-proof-cta">Voir la veille <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></button></li>`;
        return `<li><div class="cp-proof cp-proof-static">${main}</div></li>`;
      }).join('')}</ul>
    </section>`;
  }).join('');

  return `
    <div id="competences" class="page-section">
      <h2 class="section-title">Compétences</h2>
      <p class="syn-sub">Ce que je sais faire, par domaine, avec les outils et les réalisations qui le prouvent.</p>
      <div class="cp-layout">
        <div class="cp-rail" role="tablist" aria-label="Domaines de compétences" aria-orientation="vertical">${rail}</div>
        <div class="cp-stage">${panels}</div>
      </div>
    </div>`;
}

/* ---------- Sélection d'un domaine (clic, flèches du clavier, recherche) ---------- */
window.selectCompetence = function (i, focus) {
  const page = document.getElementById('competences');
  if (!page) return;
  page.querySelectorAll('.cp-tab').forEach((t, k) => {
    const on = k === i;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  page.querySelectorAll('.cp-panel').forEach((p, k) => { p.hidden = k !== i; });
};

document.addEventListener('click', e => {
  const tab = e.target.closest('.cp-tab');
  if (tab) selectCompetence(Number(tab.dataset.i));
});
document.addEventListener('keydown', e => {
  const tab = e.target.closest && e.target.closest('.cp-tab');
  if (!tab) return;
  const n = competencesTechniques.length, i = Number(tab.dataset.i);
  const move = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
  if (move === undefined) return;
  e.preventDefault();
  selectCompetence((move + n) % n, true);
});

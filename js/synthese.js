/* =====================================================================
   TABLEAU DE SYNTHÈSE – ÉPREUVE E5 – BTS SIO SESSION 2027
   ---------------------------------------------------------------------
   Pour "cocher" une compétence : ajoutez son numéro (1 à 6) dans le
   tableau `competences` de la réalisation concernée.
   Pour ajouter une réalisation : copiez un bloc { ... } dans `realisations`.
   Pour la masquer sans la supprimer : `actif: false`.
   Pour la ranger : groupe = "formation" | "annee1" | "annee2".
   ===================================================================== */
const syntheseData = {

  // --- En-tête du tableau (cases du modèle officiel) ---
  candidat: {
    nom: "TINE Saliou",
    numero: "",                        // N° de candidat : laissé vide (non publié), à écrire sur la version remise au jury
    centre: "IEF2I",
    option: "SISR",
    portfolio: ""                      // URL du portfolio : vide = case masquée
  },

  // --- Les 6 colonnes de compétences du Bloc 1 ---
  competences: {
    1: { court: "Gérer le patrimoine informatique",
         sous: ["Recenser et identifier les ressources numériques",
                "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique",
                "Mettre en place et vérifier les niveaux d'habilitation associés à un service",
                "Vérifier les conditions de la continuité d'un service informatique",
                "Gérer des sauvegardes",
                "Vérifier le respect des règles d'utilisation des ressources numériques"] },
    2: { court: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
         sous: ["Collecter, suivre et orienter des demandes",
                "Traiter des demandes concernant les services réseau et système, applicatifs",
                "Traiter des demandes concernant les applications"] },
    3: { court: "Développer la présence en ligne de l'organisation",
         sous: ["Participer à la valorisation de l'image de l'organisation sur les médias numériques",
                "Référencer les services en ligne de l'organisation et mesurer leur visibilité",
                "Participer à l'évolution d'un site Web exploitant les données de l'organisation"] },
    4: { court: "Travailler en mode projet",
         sous: ["Analyser les objectifs et les modalités d'organisation d'un projet",
                "Planifier les activités",
                "Évaluer les indicateurs de suivi d'un projet et analyser les écarts"] },
    5: { court: "Mettre à disposition des utilisateurs un service informatique",
         sous: ["Réaliser les tests d'intégration et d'acceptation d'un service",
                "Déployer un service",
                "Accompagner les utilisateurs dans la mise en place d'un service"] },
    6: { court: "Organiser son développement professionnel",
         sous: ["Mettre en place son environnement d'apprentissage personnel",
                "Mettre en œuvre des outils et stratégies de veille informationnelle",
                "Gérer son identité professionnelle",
                "Développer son projet professionnel"] }
  },

  // --- Sections de lignes du modèle officiel ---
  groupes: {
    formation: "Réalisations en cours de formation",
    annee1:    "Réalisations en milieu professionnel en cours de première année",
    annee2:    "Réalisations en milieu professionnel en cours de seconde année"
  },

  // --- Les réalisations ---
  // id          : identifiant de la page détail
  // competences : numéros cochés dans le tableau (1 à 6)
  // justifs     : pour chaque compétence cochée, une phrase qui prouve la mobilisation
  // preuves     : captures { src: "assets/preuves/xxx.png", legende: "..." }
  realisations: [
    {
      id: "veille",
      groupe: "formation",
      periode: "2025 – en cours",
      intitule: "Veille technologique et portfolio professionnel – l'IA dans l'industrie de la musique, et création de ce portfolio",
      documents: ["Page Veille du portfolio", "Portfolio en ligne"],
      docs: [],
      competences: [3, 6],
      contexte: "J'ai commencé cette veille en BTS SIO 1, pour préparer un exposé sur l'IA dans l'industrie de la musique, puis je l'ai organisée pour la suivre dans la durée. En parallèle, j'ai construit ce portfolio pour présenter mon parcours et mes réalisations.",
      missions: [
        "Suivre l'actualité avec Inoreader (flux RSS de mes sources) et des alertes Google sur « IA musique », « Suno », « Udio » et « Sacem IA ».",
        "Trier les articles une fois par semaine, et noter pour chaque article retenu la date, la source, un résumé et mon avis.",
        "Rédiger une synthèse : usages créatifs, usages par l'industrie, chiffres clés et questions éthiques.",
        "Concevoir ce portfolio et les documentations techniques de mes projets."
      ],
      outils: ["Inoreader", "Alertes Google", "Prise de notes", "HTML / CSS / JavaScript"],
      justifs: {
        3: "Participation à la présence en ligne : conception et évolution de mon portfolio.",
        6: "Mise en œuvre d'une veille informationnelle organisée, et gestion de mon identité professionnelle."
      },
      preuves: [],
      actif: true
    },
    {
      id: "switch",
      groupe: "formation",
      periode: "09/2026",
      intitule: "Configuration d'un switch Cisco – VLAN, port trunk, adresse de gestion et accès à distance en SSH",
      documents: ["Documentation technique (PDF)"],
      docs: [{ label: "Documentation technique (PDF)", url: "assets/projets/Doc-TP-Switch-Saliou-TINE.pdf" }],
      competences: [5],
      contexte: "Travaux pratiques réalisés en septembre 2026, en salle de TP, sur un switch Cisco relié à mon poste par le câble console puis par un câble réseau. Il fallait configurer le switch pour trois services (comptabilité, DSI, ressources humaines) et pouvoir l'administrer à distance.",
      missions: [
        "Nommer le switch et créer trois VLAN : 10 (compta), 20 (dsi) et 30 (rh).",
        "Affecter les ports fa0/15 à fa0/20 au VLAN 20, en mode accès.",
        "Passer le port fa0/24 en mode trunk pour un routeur, limité aux VLAN 10, 20 et 30.",
        "Donner une adresse IP de gestion au switch sur le VLAN 1, avec une passerelle par défaut.",
        "Créer un utilisateur local et l'authentification sur la console.",
        "Ouvrir l'accès à distance en Telnet, puis en SSH version 2 uniquement."
      ],
      outils: ["Switch Cisco", "Cisco IOS", "PuTTY", "VLAN", "802.1Q", "Telnet", "SSH v2"],
      justifs: {
        5: "Mise en place d'un service et tests d'acceptation : configuration vérifiée (show vlan brief, show running-config), switch joignable par ping et administrable à distance en SSH."
      },
      preuves: [
        { src: "assets/preuves/switch-montage.jpg", legende: "Le montage : mon poste relié au switch par le câble console (bleu) et le câble réseau (blanc)" },
        { src: "assets/preuves/switch-vlan.png", legende: "Création des VLAN compta, DSI et RH, vérifiée avec show vlan brief" },
        { src: "assets/preuves/switch-ip.png", legende: "Adresse IP de gestion sur le VLAN 1 et passerelle par défaut" },
        { src: "assets/preuves/switch-trunk.png", legende: "Port fa0/24 en trunk, limité aux VLAN 10, 20 et 30" },
        { src: "assets/preuves/switch-utilisateur.png", legende: "Utilisateur local : le mot de passe apparaît en clair dans la configuration (masqué ici)" },
        { src: "assets/preuves/switch-ping.png", legende: "Le switch répond au ping sur son adresse de gestion" },
        { src: "assets/preuves/switch-telnet.png", legende: "Connexion à distance en Telnet, avec l'utilisateur local" },
        { src: "assets/preuves/switch-ssh.png", legende: "Configuration de SSH : clés RSA, SSH version 2 seul autorisé" }
      ],
      actif: true
    },
    {
      id: "glpi",
      groupe: "formation",
      periode: "10/2026",
      intitule: "Installation de GLPI – outil de gestion de parc sur un poste personnel",
      documents: [],
      docs: [],
      competences: [1, 5],
      contexte: "Installation d'un outil de gestion de parc, GLPI, sur un poste personnel.",
      missions: [
        "Installer GLPI sur un poste personnel."
      ],
      outils: ["GLPI"],
      justifs: {
        1: "Mise en place d'un outil de recensement des ressources numériques.",
        5: "Installation et mise en service de l'outil."
      },
      preuves: [],
      actif: true
    },
    {
      id: "contoso",
      groupe: "formation",
      periode: "12/2026",
      intitule: "Infrastructure Windows Server 2025 sous Hyper-V – annuaire redondant, DNS, DHCP avec basculement, stratégies de groupe et partages DFS",
      documents: ["Documentation technique (PDF)"],
      docs: [{ label: "Documentation technique (PDF)", url: "assets/projets/Doc-TP-Contoso-Saliou-TINE.pdf" }],
      competences: [1, 5],
      contexte: "TP du module Administration système de 2e année : fournir à une PME fictive, Contoso, un annuaire et des services réseau sans point de panne unique, des dossiers partagés disponibles sur deux serveurs, et des postes configurés automatiquement. Le labo tourne sous Hyper-V, avec 4 serveurs Windows Server 2025 (dont un en Server Core) et un poste Windows 11, dans le domaine corp.contoso.com. Chaque étape est faite en graphique puis en PowerShell.",
      missions: [
        "Créer le réseau virtuel interne et le NAT de l'hôte, puis les 5 machines virtuelles.",
        "Configurer les serveurs (nom, IP, DNS), dont FS2 entièrement en ligne de commande.",
        "Créer la forêt corp.contoso.com sur DC1, puis promouvoir DC2 et vérifier la réplication et les rôles FSMO.",
        "Organiser l'annuaire en OU et donner les droits selon la méthode AGDLP ; activer la corbeille AD.",
        "Joindre les serveurs et le poste au domaine, et les ranger dans les bonnes OU.",
        "Configurer le DNS : zone inversée, enregistrements A, PTR, CNAME et MX, redirecteurs.",
        "Configurer le DHCP avec une réservation et un basculement 50/50 entre DC1 et DC2.",
        "Déployer les stratégies de groupe : mots de passe, verrouillage, message légal, restrictions.",
        "Créer les partages Commun et Compta (NTFS, ABE), l'espace de noms DFS et la réplication DFS-R, et monter les lecteurs P: et S: par GPO."
      ],
      outils: ["Hyper-V", "Windows Server 2025", "Server Core", "Active Directory", "DNS", "DHCP", "GPO", "DFS-N", "DFS-R", "NTFS", "PowerShell", "Windows 11"],
      justifs: {
        1: "Habilitations au plus juste (AGDLP, droits NTFS, ABE) et continuité de service : deux contrôleurs de domaine, DHCP en basculement et partages répliqués sur deux serveurs.",
        5: "Déploiement des services d'annuaire, de réseau et de fichiers, testés depuis le poste client (session d'un utilisateur, gpresult, lecteurs P: et S:)."
      },
      preuves: [
        { src: "assets/preuves/contoso-tp1-vms.png", legende: "Les 5 machines virtuelles du labo" },
        { src: "assets/preuves/contoso-tp3-domaine.png", legende: "Le domaine corp.contoso.com, au niveau fonctionnel Windows Server 2025" },
        { src: "assets/preuves/contoso-tp4-dcs.png", legende: "DC1 et DC2, tous deux contrôleurs et catalogues globaux" },
        { src: "assets/preuves/contoso-tp5-agdlp.png", legende: "AGDLP : les comptables héritent du groupe DL_Compta_RW" },
        { src: "assets/preuves/contoso-tp7-srv.png", legende: "Les enregistrements SRV qui permettent au client de trouver DC1 et DC2" },
        { src: "assets/preuves/contoso-tp8-failover.png", legende: "Basculement DHCP entre DC1 et DC2 : équilibrage de charge 50/50" },
        { src: "assets/preuves/contoso-tp9-mdp.png", legende: "Stratégie du domaine : 12 caractères minimum, verrouillage après 5 erreurs" },
        { src: "assets/preuves/contoso-tp9-gpresult.png", legende: "gpresult /r : les GPO sont bien appliquées sur le poste" },
        { src: "assets/preuves/contoso-tp10-namespace.png", legende: "L'espace de noms DFS \\\\corp.contoso.com\\Public" },
        { src: "assets/preuves/contoso-tp10-lecteurs.png", legende: "Les lecteurs P: et S: déployés par GPO sur le poste d'une comptable" }
      ],
      actif: true
    },
    {
      id: "ccna",
      groupe: "formation",
      periode: "12/2026",
      intitule: "Le réseau Contoso sous Cisco Packet Tracer – TP CCNA : VLSM, VLAN, EtherChannel, routage inter-VLAN, OSPF authentifié, HSRP, ACL, SSH, IPv6 et tests de panne",
      documents: ["Documentation technique (PDF)"],
      docs: [{ label: "Documentation technique (PDF)", url: "assets/projets/Doc-TP-CCNA-Saliou-TINE.pdf" }],
      competences: [5],
      contexte: "TP du cours « Réseau 1 – Cisco CCNA », réalisé en décembre 2026 dans Cisco Packet Tracer : construire l'infrastructure réseau de l'entreprise fictive Contoso en mobilisant toutes les notions du cours. Il fallait séparer utilisateurs, administrateurs et serveurs, garder l'accès à Internet si un lien ou un routeur tombe, et protéger les serveurs et l'administration des équipements.",
      missions: [
        "Découper 172.16.10.0/24 en VLSM pour quatre réseaux, en justifiant chaque préfixe par 2^n − 2.",
        "Appliquer une configuration de base sécurisée sur les cinq équipements Cisco (enable secret, console, chiffrement des mots de passe, bannière).",
        "Créer les VLAN 10, 20, 30 et 99, et relier les deux switchs par un EtherChannel LACP en trunk.",
        "Router entre les VLAN avec le switch de niveau 3 (SVI et ip routing).",
        "Relier R1 et R2 à l'ISP par des routes statiques, avec une route flottante de secours.",
        "Échanger les routes avec OSPF authentifié en MD5, sans Hello vers les postes.",
        "Rendre la passerelle redondante avec HSRP (priorité, preempt, suivi du lien WAN).",
        "Protéger les serveurs avec l'ACL étendue PROTECT-SERVERS, et réserver l'administration SSH au VLAN Admin.",
        "Ajouter l'IPv6 (SLAAC) sur les VLAN Users et Admin, puis sauvegarder et provoquer des pannes pour tester la redondance."
      ],
      outils: ["Cisco Packet Tracer", "Cisco IOS", "Routeurs 2911", "Switch 3560 (niveau 3)", "Switch 2960", "VLSM", "EtherChannel LACP", "OSPF", "HSRP", "ACL", "SSH v2", "IPv6"],
      justifs: {
        5: "Déploiement d'un service réseau complet et tests d'acceptation : routage inter-VLAN, accès à Internet, filtrage et SSH vérifiés depuis les postes, puis tests de panne (lien coupé, routeur éteint, retour de R1)."
      },
      preuves: [
        { src: "assets/preuves/ccna-topologie.png", legende: "La topologie dans Packet Tracer, tous les liens actifs" },
        { src: "assets/preuves/ccna-vlan.png", legende: "Les VLAN et leurs ports sur SW-ACC, vérifiés avec show vlan brief" },
        { src: "assets/preuves/ccna-etherchannel.png", legende: "Po1 actif en LACP avec les deux ports, trunk limité aux VLAN 10, 20 et 30" },
        { src: "assets/preuves/ccna-svi.png", legende: "Les quatre SVI de SW-L3, actives, avec les bonnes adresses" },
        { src: "assets/preuves/ccna-ospf.png", legende: "R1 voit R2 et SW-L3 en voisins OSPF (FULL) et apprend les réseaux des VLAN (clé masquée)" },
        { src: "assets/preuves/ccna-hsrp-r1.png", legende: "R1 actif en HSRP, priorité 105 ; au-dessus, le décrément de 20 refusé par Packet Tracer" },
        { src: "assets/preuves/ccna-hsrp-r2.png", legende: "R2 en attente, après correction du numéro de groupe HSRP" },
        { src: "assets/preuves/ccna-tracert.png", legende: "Depuis PC-USER, Internet est joignable par SW-L3 puis R1" },
        { src: "assets/preuves/ccna-web.png", legende: "PC-USER accède au site de SRV-WEB" },
        { src: "assets/preuves/ccna-ssh-user.png", legende: "PC-USER : ping du serveur et connexion SSH refusés" },
        { src: "assets/preuves/ccna-ssh-config.png", legende: "SSH version 2 sur SW-L3, limité au réseau Admin par l'ACL 10 (mot de passe masqué)" },
        { src: "assets/preuves/ccna-ssh-admin.png", legende: "PC-ADMIN pingue le serveur et se connecte à SW-L3 en SSH" },
        { src: "assets/preuves/ccna-ipv6.png", legende: "PC-USER obtient une adresse IPv6 par SLAAC, avec fe80::1 comme passerelle" }
      ],
      actif: true
    },
    {
      id: "imprimantes",
      groupe: "annee1",
      periode: "10/2025 – 01/2026",
      intitule: "Renouvellement du parc d'imprimantes – remplacement des imprimantes de bureau de l'hôpital avec un prestataire : pilotes, partages, numérisation, VLAN et IPAM",
      documents: ["Documentation technique (PDF)"],
      docs: [{ label: "Documentation technique (PDF)", url: "assets/projets/Doc-Projet-Imprimantes-Saliou-TINE.pdf" }],
      competences: [1, 4, 5],
      contexte: "À l'Institut Curie, les imprimantes de bureau du site hospitalier, des Canon LBP253, étaient vieillissantes. Leur remplacement par des Canon 1440P est assuré par un prestataire, et j'ai rejoint le projet alors qu'il était déjà en cours. Le prestataire gérait le stock, la planification et la reprise des anciennes imprimantes ; nous faisions l'installation à deux, et je prenais en charge toute la partie technique.",
      missions: [
        "Préparer la prise des imprimantes réseau : brassage dans la baie et changement du VLAN du port sur le switch.",
        "Retirer l'ancienne imprimante et installer la nouvelle, avec le technicien du prestataire.",
        "Installer le pilote sur le poste et configurer l'imprimante depuis son interface web.",
        "Configurer le partage et mettre à jour le script VBS des postes concernés ; configurer la numérisation vers un dossier ou par mail.",
        "Pour une imprimante réseau : reprendre l'emplacement d'une imprimante qui ne répond plus sur le serveur d'impression, et déclarer sa nouvelle adresse MAC dans l'IPAM.",
        "Faire une impression et une numérisation de test avec l'utilisateur."
      ],
      outils: ["Interface web de l'imprimante", "Serveur d'impression", "Serveur IPAM", "Script VBS", "Switch (VLAN)", "Baie de brassage"],
      justifs: {
        1: "Suivi des adresses : chaque imprimante réseau est déclarée dans l'IPAM avec son adresse MAC.",
        4: "Travail en binôme avec un prestataire, avec une répartition claire des rôles et des interventions planifiées selon la disponibilité des services.",
        5: "Installation, configuration et test de chaque imprimante avec l'utilisateur, en conservant ses usages (partage, numérisation, impression en réseau)."
      },
      preuves: [],
      actif: true
    },
    {
      id: "alternance",
      groupe: "annee2",
      periode: "2025 – en cours",
      intitule: "Alternance à l'Institut Curie – traitement de tickets d'assistance aux utilisateurs et suivi de l'inventaire dans GLPI",
      documents: [],
      docs: [],
      competences: [1, 2],
      contexte: "Alternance au support informatique de l'Institut Curie, comme assistant technicien support.",
      missions: [
        "Traiter les tickets d'assistance des utilisateurs.",
        "Suivre l'inventaire du parc dans GLPI."
      ],
      outils: ["GLPI", "Support utilisateurs"],
      justifs: {
        1: "Suivi de l'inventaire du parc dans GLPI.",
        2: "Traitement des tickets d'assistance des utilisateurs."
      },
      preuves: [],
      actif: true
    },
    {
      id: "postes",
      groupe: "annee2",
      periode: "07/2026 – en cours",
      intitule: "Remplacement du parc de postes de travail – environ 230 postes : masterisation par démarrage réseau, remplacement sur site et suivi dans GLPI",
      documents: ["Documentation technique (PDF)"],
      docs: [{ label: "Documentation technique (PDF)", url: "assets/projets/Doc-Projet-Postes-Saliou-TINE.pdf" }],
      competences: [1, 4, 5],
      contexte: "Au sein de la DSI de l'Institut Curie, une migration de tout le parc vers Windows 11 est prévue. Une partie des postes du site, trop anciens, doit être remplacée avant : environ 230 postes, sans interrompre l'activité des services, y compris les services hospitaliers. Ce projet m'a été confié et je le mène seul. Au 21 décembre 2026, 109 postes sont remplacés.",
      missions: [
        "Préparer chaque poste neuf : BIOS en mode AHCI, démarrage réseau sur le serveur de masterisation, nommage selon la convention du site.",
        "Installer les mises à jour et les logiciels de l'ancien poste, dont des logiciels métier hospitaliers.",
        "Remplacer le poste sur site selon le planning, en reprenant l'adresse IP fixe de l'ancien et en reconnectant les imprimantes par script VBS.",
        "Pour les postes branchés derrière un téléphone IP, identifier le switch, le port et le VLAN avec un testeur réseau, et transmettre ces informations à un collègue du support qui libère le port.",
        "Tester le poste, puis mettre à jour GLPI (ancien et nouveau poste) et mon fichier de suivi."
      ],
      outils: ["Démarrage réseau (PXE)", "Serveur de masterisation", "Centre logiciel (SCCM)", "Windows Update", "GLPI", "Excel", "NetScout LinkRunner", "Script VBS"],
      justifs: {
        1: "Recensement du parc : GLPI et le fichier de suivi sont mis à jour pour l'ancien et le nouveau poste ; les anciens postes sont stockés, puis remis à un prestataire qui les détruit ou les reconditionne.",
        4: "Projet mené seul : planification avec les utilisateurs et les services, et suivi de l'avancement (109 postes remplacés sur environ 230).",
        5: "Préparation, déploiement et test de chaque poste sur site, avec la reprise de la configuration IP et des imprimantes de l'ancien poste."
      },
      preuves: [
        { src: "assets/preuves/postes-atelier.jpg", legende: "Des postes en cours de masterisation dans l'atelier de la DSI" },
        { src: "assets/preuves/postes-switch-atelier.jpg", legende: "Le switch de l'atelier, auquel les postes sont branchés pour être masterisés en réseau" },
        { src: "assets/preuves/postes-masterisation.jpg", legende: "La masterisation en cours sur plusieurs postes" },
        { src: "assets/preuves/postes-sur-site.jpg", legende: "Un nouveau poste branché derrière un téléphone IP, avec le testeur réseau sur la prise" },
        { src: "assets/preuves/postes-testeur.jpg", legende: "Le testeur identifie le switch, le port et les VLAN à transmettre pour faire libérer le port" },
        { src: "assets/preuves/postes-cable.jpg", legende: "Le nouveau poste est configuré avant d'être branché au réseau" },
        { src: "assets/preuves/postes-ip.jpg", legende: "Je reprends la configuration IP fixe de l'ancien poste (valeurs masquées)" },
        { src: "assets/preuves/postes-script.jpg", legende: "Le script VBS qui connecte les imprimantes au démarrage (noms masqués)" }
      ],
      actif: true
    }
  ]
};

/* ------------------------ Rendu de la page ------------------------ */
function renderSynthesePage() {
  const d = syntheseData;
  const cols = Object.keys(d.competences);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const check = `<svg class="syn-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const head = cols.map(n => `<th class="syn-comp" scope="col" title="${esc(d.competences[n].court)}"><span class="syn-comp-num">${n}</span><span class="syn-comp-name">${esc(d.competences[n].court)}</span></th>`).join('');

  const rows = Object.keys(d.groupes).map(g => {
    const items = d.realisations.filter(r => r.groupe === g && r.actif !== false);
    const body = items.length ? items.map(r => `
      <tr>
        <td class="syn-periode">${esc(r.periode)}</td>
        <td class="syn-real">${(() => {
          // L'intitulé est coupé au premier « – » : le nom en gras, le détail en dessous.
          const [nom, ...detail] = r.intitule.split(' – ');
          return `<a class="syn-link" href="#realisation-${r.id}" onclick="openRealisation('${r.id}'); return false;"><strong>${esc(nom)}</strong></a>
          ${detail.length ? `<span class="syn-real-detail">${esc(detail.join(' – '))}</span>` : ''}`;
        })()}
          <ul class="syn-docs">${r.documents.map(x => `<li><i class="fa-regular fa-file-lines" aria-hidden="true"></i>${esc(x)}</li>`).join('')}</ul></td>
        ${cols.map(n => {
          const on = r.competences.includes(Number(n));
          return `<td class="syn-cell ${on ? 'on' : ''}">${on ? check + '<span class="sr-only">Compétence mobilisée</span>' : ''}</td>`;
        }).join('')}
      </tr>`).join('') : `<tr><td colspan="${cols.length + 2}" class="syn-empty">Aucune réalisation renseignée.</td></tr>`;
    return `<tr class="syn-group"><th colspan="${cols.length + 2}" scope="colgroup">${esc(d.groupes[g])}</th></tr>${body}`;
  }).join('');

  const legend = cols.map(n => `
    <div class="syn-legend-item"><h3><span class="syn-comp-num">${n}</span>${esc(d.competences[n].court)}</h3>
    <ul>${d.competences[n].sous.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('');

  const c = d.candidat;
  return `
    <div id="synthese" class="page-section">
      <div class="syn-top">
        <h2 class="section-title">Tableau de synthèse</h2>
      </div>
      <p class="syn-sub">BTS Services informatiques aux organisations · Session 2027 · Épreuve E5 – Tableau de synthèse des réalisations professionnelles</p>

      <dl class="syn-id">
        <div><dt>Nom et prénom</dt><dd>${esc(c.nom)}</dd></div>
        ${c.numero ? `<div><dt>N° candidat</dt><dd>${esc(c.numero)}</dd></div>` : ''}
        <div><dt>Centre de formation</dt><dd>${esc(c.centre)}</dd></div>
        <div><dt>Option</dt><dd><span class="syn-opt on">${esc(c.option)}</span></dd></div>
        ${c.portfolio ? `<div class="syn-url"><dt>Adresse URL du portfolio</dt><dd><a href="${esc(c.portfolio)}" target="_blank" rel="noopener">${esc(c.portfolio)}</a></dd></div>` : ''}
      </dl>

      <div class="syn-scroll">
        <table class="syn-table">
          <thead><tr>
            <th class="syn-periode-h" scope="col">Période<small>mois/année</small></th>
            <th class="syn-real-h" scope="col">Réalisations professionnelles<small>intitulé et liste des documents et productions associés</small></th>
            ${head}
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="syn-hint">Clique sur l'intitulé d'une réalisation pour ouvrir sa page détail (contexte, missions, preuves).</p>

      <details class="syn-details">
        <summary>Détail des compétences du bloc 1 – Support et mise à disposition de services informatiques</summary>
        <div class="syn-legend">${legend}</div>
      </details>
    </div>
    ${renderRealisationPages()}`;
}

/* ---------------- Pages détail des réalisations ---------------- */
function renderRealisationPages() {
  const d = syntheseData;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return d.realisations.filter(r => r.actif !== false).map(r => `
    <div id="realisation-${r.id}" class="page-section real-page">
      <button class="real-back" type="button" onclick="closeRealisation()">&larr; Retour au tableau de synthèse</button>
      <p class="syn-sub">${esc(d.groupes[r.groupe])} · ${esc(r.periode)}</p>
      <h2 class="section-title">${esc(r.intitule)}</h2>

      <div class="real-chips">${r.competences.map(n => `<span class="real-chip"><span class="syn-comp-num">${n}</span>${esc(d.competences[n].court)}</span>`).join('')}</div>

      <section class="real-block"><h3>Contexte</h3><p>${esc(r.contexte)}</p></section>
      <section class="real-block"><h3>Ce que j'ai réalisé</h3><ul>${r.missions.map(m => `<li>${esc(m)}</li>`).join('')}</ul></section>
      <section class="real-block"><h3>Compétences mobilisées</h3>
        <ul class="real-comp">${r.competences.map(n => `<li><strong>${n}. ${esc(d.competences[n].court)}</strong><span>${esc((r.justifs && r.justifs[n]) || 'À compléter.')}</span></li>`).join('')}</ul></section>
      <section class="real-block"><h3>Outils et technologies</h3><div class="proj-techs">${r.outils.map(o => `<span class="proj-tech">${esc(o)}</span>`).join('')}</div></section>
      <section class="real-block"><h3>Documents et productions</h3>
        ${r.docs && r.docs.length ? `<ul class="real-docs">${r.docs.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a></li>`).join('')}</ul>` : '<p class="real-todo">Aucun document en ligne pour le moment.</p>'}</section>
      <section class="real-block"><h3>Preuves</h3>
        ${r.preuves && r.preuves.length ? `<div class="real-proofs">${r.preuves.map(x => `<figure><button type="button" class="proof-btn" onclick="openModal('${esc(x.legende).replace(/'/g, '&#39;')}', '${esc(x.src)}')" aria-label="Agrandir : ${esc(x.legende)}"><img src="${esc(x.src)}" alt="${esc(x.legende)}" loading="lazy" decoding="async"></button><figcaption>${esc(x.legende)}</figcaption></figure>`).join('')}</div>` : '<p class="real-todo">Pas de capture en ligne pour cette réalisation.</p>'}</section>
    </div>`).join('');
}

function showSection(id) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0 });
  const main = document.querySelector('.main-content');
  if (main) main.scrollTo({ top: 0 });
}
window.openRealisation = function (id) { showSection('realisation-' + id); };
window.closeRealisation = function () { showSection('synthese'); };

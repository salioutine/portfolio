const portfolioData = {
  profile: {
    name: "Saliou TINE",
    initials: "ST",
    photo: "assets/photo.png",       // même photo que le CV
    role: "BTS SIO option SISR · en alternance",
    bio: "Étudiant en BTS Services informatiques aux organisations, option Solutions d'infrastructure, systèmes et réseaux. J'effectue mon alternance au support informatique de l'Institut Curie. Après le BTS, je vise une licence réseaux, puis un master en cybersécurité.",
    location: "Nanterre (92)",
    email: "tine.salioupro@gmail.com",
    cv: "assets/pdf/CV-Saliou-TINE.pdf",
    // LinkedIn à ajouter quand le profil sera à jour :
    // { name: "LinkedIn", icon: "fa-linkedin-in", url: "https://www.linkedin.com/in/..." }
    socials: []
  },
  navigation: [
    { id: "parcours", label: "Mon parcours" },
    { id: "projets", label: "Réalisations" },
    { id: "competences", label: "Compétences" },
    { id: "synthese", label: "Tableau de synthèse" },
    { id: "veille", label: "Veille" }
  ],
  parcours: [
    {
      date: "2025 - 2027",
      title: "BTS SIO, option SISR",
      location: "IEF2I (Vincennes) · EPB (Gentilly)",
      logo: "assets/logos/logo-bts-sio.svg",
      icon: "fa-graduation-cap",
      schools: [
        { year: "2e année · 2026 - 2027", name: "IEF2I (Vincennes)", logo: "assets/logos/logo-ief2i.png" },
        { year: "1re année · 2025 - 2026", name: "EPB (Gentilly)", logo: "assets/logos/logo-epb.png" }
      ],
      branch: {
        date: "2025 ➔ en cours",
        title: "Assistant technicien support, en alternance",
        company: "Institut Curie",
        location: "Paris",
        logo: "assets/logos/logo-curie.png",
        icon: "fa-hospital",
        tasks: [
          "Traitement de tickets d'assistance aux utilisateurs.",
          "Remplacement du parc de postes de travail, mené en autonomie.",
          "Renouvellement des imprimantes de bureau du site hospitalier, avec un prestataire.",
          "Suivi de l'inventaire dans GLPI."
        ],
        techs: ["Support utilisateurs", "GLPI", "Masterisation (PXE)", "Imprimantes", "Gestion de parc"]
      }
    },
    {
      date: "2018 ➔ 2025",
      title: "Expériences précédentes",
      location: "Hors informatique",
      job: {
        date: "2018 ➔ 2025",
        title: "Hors informatique",
        company: "Expériences précédentes",
        location: "Restauration, son, vente",
        logo: "assets/logos/logo-experiences.png",
        icon: "fa-briefcase",
        tasks: [
          { text: "Équipier, formateur puis manager (équipe de 50 personnes) · McDonald's · 2018 – 2024", logo: "assets/logos/logo-mcdonalds.png" },
          { text: "Ingénieur du son freelance · GrandLuxe Music · 2020 – 2024", logo: "assets/logos/logo-grandluxe.png" },
          { text: "Vendeur · H&M · 2024 – 2025", logo: "assets/logos/logo-hm.png" },
          { text: "Conseiller de vente · Bouygues Telecom · 2025", logo: "assets/logos/logo-bouygues.png" }
        ],
        techs: ["Gestion d'équipe", "Formation de nouveaux arrivants", "Relation client"]
      }
    },
    {
      date: "2018",
      title: "Baccalauréat littéraire, spécialité arts plastiques",
      location: "Lycée Grandmont (Tours)",
      logo: "assets/logos/logo-grandmont.png",
      icon: "fa-award"
    }
  ],
  certifications: [],
  projets: [
    {
      title: "Remplacement du parc de postes de travail",
      date: "07/2026 – en cours",
      sortDate: "12/2026",              // projet en cours : classé en premier
      type: "Alternance",
      lieu: "Alternance à l'Institut Curie",
      categorie: ["Systèmes", "Support & parc", "En entreprise"],
      realisation: "postes",
      image: "assets/preuves/postes-masterisation.jpg",
      desc: "Un projet mené seul pour remplacer environ 230 postes devenus incompatibles avec Windows 11, sans interrompre les services hospitaliers. 109 postes déjà remplacés.",
      tech: ["PXE", "SCCM", "GLPI", "Testeur réseau"],
      pdf: "assets/projets/Doc-Projet-Postes-Saliou-TINE.pdf"
    },
    {
      title: "Infrastructure Windows Server 2025 sous Hyper-V",
      date: "12/2026",
      type: "Formation",
      categorie: ["Systèmes", "Réseau & sécurité", "En formation"],
      realisation: "contoso",
      banner: { kicker: "Labo · Infrastructure Windows", title: "Windows Server 2025", tags: ["Active Directory", "DNS · DHCP", "GPO", "DFS"] },
      desc: "L'infrastructure complète d'une PME fictive, Contoso, en 10 parties : réseau virtuel avec NAT, annuaire redondant, DNS, DHCP avec basculement, stratégies de groupe et partages DFS répliqués.",
      tech: ["Active Directory", "GPO", "DFS", "PowerShell"],
      pdf: "assets/projets/Doc-TP-Contoso-Saliou-TINE.pdf"
    },
    {
      title: "Renouvellement du parc d'imprimantes",
      date: "10/2025 – 01/2026",
      type: "Alternance",
      lieu: "Alternance à l'Institut Curie",
      categorie: ["Réseau & sécurité", "Support & parc", "En entreprise"],
      realisation: "imprimantes",
      banner: { kicker: "Projet · Institut Curie", title: "Parc d'imprimantes", tags: ["Pilotes", "Partages", "VLAN", "IPAM"] },
      desc: "Le remplacement des imprimantes de bureau de tout l'hôpital, en binôme avec le technicien d'un prestataire : installation, partages, numérisation et mise en réseau.",
      tech: ["Serveur d'impression", "IPAM", "VLAN", "Script VBS"],
      pdf: "assets/projets/Doc-Projet-Imprimantes-Saliou-TINE.pdf"
    },
    {
      title: "Configuration d'un switch Cisco",
      date: "09/2026",
      type: "Formation",
      categorie: ["Réseau & sécurité", "En formation"],
      realisation: "switch",
      image: "assets/preuves/switch-montage.jpg",
      desc: "Un TP en ligne de commande : 3 VLAN, port trunk, adresse de gestion, puis accès à distance en Telnet et en SSH.",
      tech: ["Cisco IOS", "VLAN", "SSH", "PuTTY"],
      pdf: "assets/projets/Doc-TP-Switch-Saliou-TINE.pdf"
    },
    {
      title: "Le réseau Contoso sous Cisco Packet Tracer",
      date: "12/2026",
      type: "Formation",
      categorie: ["Réseau & sécurité", "En formation"],
      realisation: "ccna",
      banner: { kicker: "TP · Cisco CCNA", title: "Réseau Contoso", tags: ["VLSM", "OSPF", "HSRP", "ACL · SSH"] },
      desc: "Le TP du cours Cisco CCNA : le réseau complet d'une PME, de la prise du poste jusqu'à Internet, avec deux routeurs qui se relaient en cas de panne, puis des tests de panne.",
      tech: ["Packet Tracer", "OSPF", "HSRP", "EtherChannel"],
      pdf: "assets/projets/Doc-TP-CCNA-Saliou-TINE.pdf"
    }
  ]
};

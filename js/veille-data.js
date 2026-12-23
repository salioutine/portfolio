/* =====================================================================
   VEILLE TECHNOLOGIQUE – compétence 6 « Organiser son développement
   professionnel » (veille informationnelle).
   Tout est modifiable ici : méthode, fréquence, sources.
   ===================================================================== */
const veilleInfo = {
  sujet: "L'intelligence artificielle dans l'industrie de la musique",
  objectif: "J'ai été ingénieur du son en freelance. L'IA arrive dans tous ces métiers, et elle pose des questions qui concernent aussi l'informatique : données utilisées pour l'entraînement, droits d'auteur, usage des outils par les professionnels.",
  frequence: "1 tri par semaine",
  // icone : nom d'une icône Font Awesome (facultatif)
  outils: [
    { texte: "Inoreader : les flux RSS de mes sources (presse généraliste, presse musicale, CISAC, Sacem)", icone: "fa-rss" },
    { texte: "Alertes Google sur « IA musique », « Suno », « Udio » et « Sacem IA »", icone: "fa-bell" },
    { texte: "Prise de notes : pour chaque article retenu, la date, la source, un résumé en deux lignes et mon avis", icone: "fa-pen-to-square" }
  ],
  sources: [
    { nom: "CISAC", type: "Étude économique", url: "https://www.cisac.org/fr/Actus-Media/news-releases/une-etude-economique-mondiale-etablit-que-lia-generative-menace-lavenir", usage: "La menace de l'IA générative pour les créateurs" },
    { nom: "Le Monde", type: "Presse", url: "https://www.lemonde.fr/idees/article/2025/10/14/l-ia-destabilise-dangereusement-le-marche-de-la-musique_6646627_3232.html", usage: "« L'IA déstabilise dangereusement le marché de la musique », octobre 2025" },
    { nom: "France Culture", type: "Podcast", url: "https://www.radiofrance.fr/franceculture/podcasts/questions-du-soir-le-debat/ia-l-industrie-musicale-peut-elle-basculer-7086756", usage: "« IA, l'industrie musicale peut-elle basculer ? »" },
    { nom: "France Bleu (ici)", type: "Radio", url: "https://www.francebleu.fr/emissions/bienvenue-chez-vous-le-dossier-du-jour-ici-champagne-ardenne/streaming-musique-ia-comment-freiner-l-explosion-du-budget-numerique-5235640", usage: "Streaming, musique et IA" },
    { nom: "Bpifrance Big Media", type: "Dossier", url: "https://bigmedia.bpifrance.fr/nos-dossiers/intelligence-artificielle-et-musique-une-revolution", usage: "Intelligence artificielle et musique : une révolution" },
    { nom: "The Hollywood Reporter", type: "Sondage", url: "https://www.hollywoodreporter.com/business/business-news/ai-artist-pay-streaming-music-poll-america-survey-1236428233/", usage: "L'IA, le streaming et la rémunération des artistes" }
  ]
};
function renderVeilleMethode() {
  const v = veilleInfo;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const outil = o => typeof o === 'string' ? { texte: o, icone: 'fa-check' } : o;
  return `
    <section class="veille-method">
      <div class="veille-method-head">
        <h2 class="veille-method-title">Ma méthode de veille</h2>
        <span class="real-chip"><span class="syn-comp-num">6</span>Organiser son développement professionnel</span>
      </div>
      <div class="vm-layout">
        <article class="vm-focus">
          <span class="vm-eyebrow">Sujet suivi</span>
          <h3>${esc(v.sujet)}</h3>
          <p>${esc(v.objectif)}</p>
          <div class="vm-pills">
            <span class="vm-pill"><i class="fa-regular fa-calendar" aria-hidden="true"></i>${esc(v.frequence)}</span>
            <span class="vm-pill"><i class="fa-solid fa-layer-group" aria-hidden="true"></i>${v.sources.length} sources suivies</span>
          </div>
        </article>
        <div class="vm-side">
          <div class="vm-group">
            <h3 class="vm-label">Sources</h3>
            <ul class="vm-sources">${v.sources.map(s => `
              <li><a class="vm-source" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
                <span class="vm-source-main"><strong>${esc(s.nom)}</strong><small>${esc(s.type)}</small></span>
                <span class="vm-source-use">${esc(s.usage)}</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a></li>`).join('')}</ul>
          </div>
          <div class="vm-group">
            <h3 class="vm-label">Outils</h3>
            <ul class="vm-tools">${v.outils.map(outil).map(o => `<li><span class="vm-tool-icon"><i class="fa-solid ${esc(o.icone || 'fa-check')}" aria-hidden="true"></i></span>${esc(o.texte)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </section>`;
}

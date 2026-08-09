/* Contenuto tradotto della HOME (index.html).
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   IMPORTANTE: mantenere il <div id="games-grid">,
   che viene riempito da script.js dopo la sostituzione. */
var PAGE_I18N = {
  it: `
      <p class="hero-kicker">// real games · real guides · real alarms</p>
      <h1 class="hero-h1">Sentinel <span class="accent">Game Academy</span></h1>
      <div class="hazard"></div>

      <p class="lead">Guide complete in italiano per i giochi mobile strategici dove la <strong>vigilanza</strong> fa la differenza: war game e survival lenti e a lungo termine, dove basta un attacco perso nel sonno per bruciare settimane di progressi.</p>

      <h2 id="giochi">I manuali disponibili</h2>
      <p>Scegli il tuo gioco.</p>
      <div class="games-grid" id="games-grid"></div>

      <h2>Come usare il sito</h2>
      <ul>
        <li><strong>Menu ☰</strong> in alto a sinistra: tutti i giochi e i capitoli.</li>
        <li><strong>Ricerca 🔍</strong>: cerca un gioco o un argomento (es. <code>rally</code>, <code>scudo</code>, <code>formazioni</code>) tra tutte le guide.</li>
        <li><strong>▶ Sentinel</strong> in alto: porta dritto all'app su Google Play.</li>
        <li><strong>Tema ☾/☀</strong>: passa da scuro a chiaro.</li>
      </ul>
    `,
  es: `
      <p class="hero-kicker">// juegos reales · guías reales · alarmas reales</p>
      <h1 class="hero-h1">Sentinel <span class="accent">Game Academy</span></h1>
      <div class="hazard"></div>

      <p class="lead">Guías completas para juegos móviles estratégicos donde la <strong>vigilancia</strong> marca la diferencia: war games y survival lentos y a largo plazo, donde un solo ataque perdido mientras dormías puede quemar semanas de progreso.</p>

      <h2 id="giochi">Manuales disponibles</h2>
      <p>Elige tu juego.</p>
      <div class="games-grid" id="games-grid"></div>

      <h2>Cómo usar el sitio</h2>
      <ul>
        <li><strong>Menú ☰</strong> arriba a la izquierda: todos los juegos y capítulos.</li>
        <li><strong>Buscar 🔍</strong>: busca un juego o un tema (p. ej. <code>rally</code>, <code>escudo</code>, <code>formaciones</code>) en todas las guías.</li>
        <li><strong>▶ Sentinel</strong> arriba: te lleva directo a la app en Google Play.</li>
        <li><strong>Tema ☾/☀</strong>: cambia entre oscuro y claro.</li>
      </ul>
`,
  fr: `
      <p class="hero-kicker">// vrais jeux · vrais guides · vraies alarmes</p>
      <h1 class="hero-h1">Sentinel <span class="accent">Game Academy</span></h1>
      <div class="hazard"></div>

      <p class="lead">Des guides complets pour les jeux mobiles stratégiques où la <strong>vigilance</strong> fait la différence : des war games et des jeux de survie lents et sur le long terme, où une seule attaque manquée pendant le sommeil peut brûler des semaines de progrès.</p>

      <h2 id="giochi">Manuels disponibles</h2>
      <p>Choisis ton jeu.</p>
      <div class="games-grid" id="games-grid"></div>

      <h2>Comment utiliser le site</h2>
      <ul>
        <li><strong>Menu ☰</strong> en haut à gauche : tous les jeux et chapitres.</li>
        <li><strong>Recherche 🔍</strong> : cherche un jeu ou un sujet (ex. <code>rally</code>, <code>bouclier</code>, <code>formations</code>) dans tous les guides.</li>
        <li><strong>▶ Sentinel</strong> en haut : t'emmène directement vers l'appli sur Google Play.</li>
        <li><strong>Thème ☾/☀</strong> : passe du sombre au clair.</li>
      </ul>
`
};

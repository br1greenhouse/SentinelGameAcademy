/* Contenuto tradotto del capitolo — Last War: Survival / 11 Alliance System.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Alleanza</h1>
      <div class="hazard"></div>

      <p class="lead">Le alleanze sono gruppi formati dai giocatori che cooperano su risorse, difesa, ricerca e combattimento, e competono contro alleanze rivali per territorio e premi.</p>

      <h2>Ruoli</h2>
      <ul>
        <li><strong>R5 (Leader):</strong> controllo totale; imposta la direzione dell'alleanza, gestisce la diplomazia, nomina gli ufficiali R4.</li>
        <li><strong>R4 (Ufficiale):</strong> può accettare/espellere membri, avviare rally, gestire il territorio.</li>
        <li><strong>Ranghi inferiori (R3-R1):</strong> membri generici con permessi di contributo/aiuto.</li>
      </ul>

      <h2>Territorio</h2>
      <ul>
        <li>Si conquista tramite <strong>Roccaforti Militari</strong> e <strong>Città</strong> sulla mappa di alleanza/zona di guerra.</li>
        <li>Ogni Città di Livello 1-5 conquistata aggiunge <strong>+1 slot di territorio</strong>; una Città di Livello 6 aggiunge <strong>+2</strong>.</li>
        <li>Il territorio forma "catene" connesse — perdere una roccaforte a metà di una catena <strong>disconnette tutto ciò che c'è oltre</strong>, quindi i percorsi di espansione vanno pianificati con attenzione.</li>
        <li>Rimanere dentro il territorio di alleanza garantisce protezione contro attacchi dei mostri e maledizioni/pericoli della mappa; le basi isolate fuori dal territorio alleato sono esposte.</li>
      </ul>

      <h2>Combattimento e rally</h2>
      <ul>
        <li>I <strong>rally</strong> sono l'unità base del combattimento a livello di alleanza: più giocatori combinano le proprie truppe sotto la marcia di un solo comandante per colpire un bersaglio che nessun singolo giocatore potrebbe abbattere da solo.</li>
        <li>I bonus eroe e di ricerca di chi guida il rally si applicano all'intera forza in marcia, quindi la guida del rally dovrebbe andare a chi ha i bonus rilevanti più forti.</li>
        <li>I <strong>punti di raccolta</strong> sono importanti durante le guerre: permettono alle truppe di muoversi più in fretta, nascondono le truppe in marcia dalle notifiche ed evitano di allertare il nemico quando si marcia da lontano.</li>
      </ul>

      <h2>Patti di alleanza (Stagione 6+)</h2>
      <ul>
        <li>Le alleanze della stessa fazione possono formare rapporti di <strong>Patto</strong>, condividendo l'uso reciproco del territorio e supporto in battaglia.</li>
        <li>Le alleanze legate da un Patto non possono attaccare le città occupate l'una dall'altra.</li>
        <li>Quando si attacca una città in una zona di guerra nemica, la città viene <strong>distrutta immediatamente invece che conquistata</strong>.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Fai guidare i rally sempre a chi ha i bonus eroe/ricerca più forti per quel tipo di bersaglio, non necessariamente al giocatore col livello più alto: il bonus del leader si applica a tutta la forza combinata.
      </div>

      <p class="sentinel-hint">Un rally in arrivo o una città sotto attacco possono arrivare in qualsiasi momento: imposta <strong>Sentinel</strong> su parole come <code>rally</code>, <code>attack</code> o <code>incoming</code> per un allarme reale che senti anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Entra in un'alleanza attiva il prima possibile: è il singolo passo più importante dei primi giorni (vedi capitolo 2).</li>
        <li>Pianifica l'espansione del territorio pensando alle catene: perdere il punto centrale disconnette tutto il resto.</li>
        <li>Usa i punti di raccolta durante le guerre per marciare senza allertare il nemico in anticipo.</li>
      </ul>
    `,
  es: `
      <h1>Alianza</h1>
      <div class="hazard"></div>

      <p class="lead">Las alianzas son grupos formados por jugadores que cooperan en recursos, defensa, investigación y combate, y compiten contra alianzas rivales por territorio y recompensas.</p>

      <h2>Roles</h2>
      <ul>
        <li><strong>R5 (Líder):</strong> control total; establece la dirección de la alianza, gestiona la diplomacia, nombra a los oficiales R4.</li>
        <li><strong>R4 (Oficial):</strong> puede aceptar/expulsar miembros, iniciar rallies, gestionar el territorio.</li>
        <li><strong>Rangos inferiores (R3-R1):</strong> miembros generales con permisos de contribución/ayuda.</li>
      </ul>

      <h2>Territorio</h2>
      <ul>
        <li>Se captura mediante <strong>Fortalezas Militares</strong> y <strong>Ciudades</strong> en el mapa de alianza/zona de guerra.</li>
        <li>Cada Ciudad de Nivel 1-5 capturada añade <strong>+1 espacio de territorio</strong>; una Ciudad de Nivel 6 añade <strong>+2</strong>.</li>
        <li>El territorio forma "cadenas" conectadas — perder una fortaleza en medio de una cadena <strong>desconecta todo lo que hay más allá</strong>, así que las rutas de expansión deben planificarse con cuidado.</li>
        <li>Permanecer dentro del territorio de la alianza otorga protección contra ataques de monstruos y maldiciones/peligros del mapa; las bases varadas fuera del territorio aliado quedan expuestas.</li>
      </ul>

      <h2>Combate y rallies</h2>
      <ul>
        <li>Los <strong>rallies</strong> son la unidad central del combate a nivel de alianza: varios jugadores combinan tropas bajo la marcha de un comandante para golpear un objetivo que ningún jugador individual podría derribar solo.</li>
        <li>Los bonos de héroe e investigación del líder del rally se aplican a toda la fuerza reunida, así que el liderazgo del rally debería recaer en quien tenga los mejores bonos relevantes.</li>
        <li>Los <strong>puntos de reunión</strong> son importantes durante las guerras: permiten que las tropas se muevan más rápido, ocultan las tropas en marcha de las notificaciones y evitan alertar al enemigo al marchar desde lejos.</li>
      </ul>

      <h2>Pactos de alianza (Temporada 6+)</h2>
      <ul>
        <li>Las alianzas dentro de la misma facción pueden formar relaciones de <strong>Pacto</strong>, compartiendo el uso mutuo del territorio y apoyo mutuo en batalla.</li>
        <li>Las alianzas vinculadas por un Pacto no pueden atacar las ciudades ocupadas de la otra.</li>
        <li>Al atacar una ciudad en una zona de guerra enemiga, la ciudad se <strong>destruye inmediatamente en vez de capturarse</strong>.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Da siempre el liderazgo del rally a quien tenga los mejores bonos de héroe/investigación para ese tipo de objetivo, no necesariamente al jugador de mayor nivel: el bono del líder se aplica a toda la fuerza combinada.
      </div>

      <p class="sentinel-hint">Un rally entrante o una ciudad bajo ataque pueden llegar en cualquier momento: configura <strong>Sentinel</strong> con palabras como <code>rally</code>, <code>attack</code> o <code>incoming</code> para una alarma real que oirás incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Únete a una alianza activa lo antes posible: es el paso más importante de los primeros días (ver capítulo 2).</li>
        <li>Planifica la expansión del territorio pensando en cadenas: perder el punto central desconecta todo lo demás.</li>
        <li>Usa puntos de reunión durante las guerras para marchar sin alertar al enemigo por adelantado.</li>
      </ul>
`,
  fr: `
      <h1>Alliance</h1>
      <div class="hazard"></div>

      <p class="lead">Les alliances sont des groupes formés par les joueurs qui coopèrent sur les ressources, la défense, la recherche et le combat, et rivalisent avec des alliances adverses pour le territoire et les récompenses.</p>

      <h2>Rôles</h2>
      <ul>
        <li><strong>R5 (Leader) :</strong> contrôle total ; définit la direction de l'alliance, gère la diplomatie, nomme les officiers R4.</li>
        <li><strong>R4 (Officier) :</strong> peut accepter/exclure des membres, lancer des rallyes, gérer le territoire.</li>
        <li><strong>Rangs inférieurs (R3-R1) :</strong> membres généraux avec permissions de contribution/aide.</li>
      </ul>

      <h2>Territoire</h2>
      <ul>
        <li>Capturé via les <strong>Forteresses Militaires</strong> et les <strong>Villes</strong> sur la carte d'alliance/zone de guerre.</li>
        <li>Chaque Ville de Niveau 1-5 capturée ajoute <strong>+1 emplacement de territoire</strong> ; une Ville de Niveau 6 en ajoute <strong>+2</strong>.</li>
        <li>Le territoire forme des « chaînes » connectées — perdre une forteresse au milieu d'une chaîne <strong>déconnecte tout ce qui se trouve au-delà</strong>, donc les voies d'expansion doivent être planifiées avec soin.</li>
        <li>Rester à l'intérieur du territoire de l'alliance accorde une protection contre les attaques de monstres et les malédictions/dangers de carte ; les bases isolées hors du territoire allié sont exposées.</li>
      </ul>

      <h2>Combat et rallyes</h2>
      <ul>
        <li>Les <strong>rallyes</strong> sont l'unité centrale du combat au niveau de l'alliance : plusieurs joueurs combinent leurs troupes sous la marche d'un commandant pour frapper une cible qu'aucun joueur seul ne pourrait abattre.</li>
        <li>Les bonus de héros et de recherche du chef de rallye s'appliquent à toute la force ralliée, donc le leadership du rallye devrait revenir à celui qui a les bonus pertinents les plus forts.</li>
        <li>Les <strong>points de rassemblement</strong> sont importants pendant les guerres : ils permettent aux troupes de se déplacer plus vite, cachent les troupes en marche des notifications et évitent d'alerter l'ennemi lors d'une marche depuis loin.</li>
      </ul>

      <h2>Pactes d'alliance (Saison 6+)</h2>
      <ul>
        <li>Les alliances d'une même faction peuvent former des relations de <strong>Pacte</strong>, partageant l'usage mutuel de leur territoire et un soutien mutuel en bataille.</li>
        <li>Les alliances liées par un Pacte ne peuvent pas attaquer les villes occupées l'une de l'autre.</li>
        <li>Lors de l'attaque d'une ville dans une zone de guerre ennemie, la ville est <strong>détruite immédiatement plutôt que capturée</strong>.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Confie toujours le leadership du rallye à celui qui a les meilleurs bonus de héros/recherche pour ce type de cible, pas nécessairement au joueur de plus haut niveau : le bonus du leader s'applique à toute la force combinée.
      </div>

      <p class="sentinel-hint">Un rallye entrant ou une ville attaquée peuvent survenir à tout moment : configure <strong>Sentinel</strong> sur des mots comme <code>rally</code>, <code>attack</code> ou <code>incoming</code> pour une vraie alarme que tu entendras même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Rejoins une alliance active le plus tôt possible : c'est l'étape la plus importante des premiers jours (voir chapitre 2).</li>
        <li>Planifie l'expansion du territoire en pensant aux chaînes : perdre le point central déconnecte tout le reste.</li>
        <li>Utilise les points de rassemblement pendant les guerres pour marcher sans alerter l'ennemi à l'avance.</li>
      </ul>
`
};

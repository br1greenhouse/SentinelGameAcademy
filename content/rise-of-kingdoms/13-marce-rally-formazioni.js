/* Contenuto tradotto del capitolo — Rise of Kingdoms / 13 Rallies, marches, formations.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Marce, rally e formazioni</h1>
      <div class="hazard"></div>
      <p class="lead">Come funziona un rally, la differenza con guarnigione/rinforzo, e come comporre le marce per ruolo.</p>

      <p>Un <strong>rally</strong> è un attacco di gruppo coordinato — l'unico modo per attaccare Barbarian Fort e la maggior parte delle strutture/città fortificate (i Barbarians normali possono essere attaccati da soli). La capacità di rally scala con il livello del tuo <strong>Castle</strong>.</p>

      <ul>
        <li>Il <strong>leader del rally</strong> imposta il timer di adesione e fornisce i comandanti i cui bonus si applicano all'intero gruppo; le skill del comandante di chi <strong>si unisce</strong> smettono di applicarsi una volta uniti al rally — contano solo i suoi tratti di +Velocità Marcia e +Capacità Truppe per arrivare in tempo. La velocità di marcia del rally è limitata dal tipo di truppa più lento inviato, quindi mandare Siege in un rally rallenta l'intero gruppo — un classico errore da principiante.</li>
        <li>La <strong>guarnigione/rinforzo</strong> è separata dal rally: i membri dell'alleanza possono inviare truppe per aiutare a difendere la città di un alleato o una roccaforte d'alleanza, limitata dalla capacità di rinforzo di quella struttura. Una parte delle truppe di rinforzo può andare persa se il bersaglio difeso cade, quindi rinforzare comporta un rischio reale.</li>
      </ul>

      <h2>Composizione delle truppe per tipo di squadra</h2>
      <ul>
        <li><strong>Squadre di rally</strong> sono in stragrande maggioranza cavalleria (vedi capitolo 10).</li>
        <li><strong>Squadre da campo/roaming</strong> sono tipicamente costruite attorno a un singolo tipo di truppa che corrisponde alla tua civiltà e ai comandanti disponibili, ottimizzate per scaramucce PvP in campo aperto.</li>
        <li><strong>Squadre di guarnigione</strong> sono a maggioranza fanteria, dato che la Fanteria ha la miglior difesa/salute e molti comandanti di fanteria portano bonus specifici da guarnigione; la cavalleria è esplicitamente debole in un ruolo di guarnigione.</li>
        <li><strong>Il Siege</strong> resta separato: una forza siege di tier alto dedicata per abbattere Watchtower/mura durante attacchi a città o forti, più uno stack economico di siege di tier basso puramente per la raccolta sulla mappa.</li>
      </ul>

      <p class="sentinel-hint">Un rally in arrivo o una marcia che sta per atterrare non aspetta che tu apra l'app: imposta <strong>Sentinel</strong> su parole come <code>rally</code> o <code>march</code> per un allarme reale anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Le marce a truppe miste (tutti e tre i tipi di combattimento insieme) sono comuni all'inizio ma perdono valore una volta che i tuoi comandanti raggiungono circa il livello 40 — la velocità di marcia viene limitata dalla tua unità più lenta, l'equipaggiamento non può ottimizzare per tre tipi contemporaneamente, e la maggior parte della ricerca di fine gioco è specifica per tipo. Stabilisciti su una specializzazione di truppa principale man mano che cresci.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Mai inviare Siege in un rally: rallenta l'intera marcia del gruppo.</li>
        <li>Le tue skill da comandante non contano quando ti unisci a un rally: contano solo velocità e capacità.</li>
        <li>Rinforzare comporta un rischio reale: capisci prima cosa può succedere se il bersaglio cade.</li>
      </ul>
    `,
  es: `
      <h1>Marchas, rallies y formaciones</h1>
      <div class="hazard"></div>
      <p class="lead">Cómo funciona un rally, la diferencia con guarnición/refuerzo, y cómo componer marchas según el rol.</p>

      <p>Un <strong>rally</strong> es un ataque de grupo coordinado — la única forma de atacar Barbarian Forts y la mayoría de estructuras/ciudades fortificadas (los Barbarians normales pueden atacarse en solitario). La capacidad de rally escala con el nivel de tu <strong>Castle</strong>.</p>

      <ul>
        <li>El <strong>líder del rally</strong> fija el temporizador de unión y aporta los comandantes cuyos bonos se aplican a todo el grupo; las habilidades del comandante de quien <strong>se une</strong> dejan de aplicarse al fusionarse con el rally — solo importan sus rasgos de +Velocidad de Marcha y +Capacidad de Tropas para llegar a tiempo. La velocidad de marcha del rally está limitada por el tipo de tropa más lento enviado, así que enviar Siege a un rally ralentiza a todo el grupo — un error clásico de principiante.</li>
        <li>La <strong>guarnición/refuerzo</strong> es distinta del rally: los miembros de la alianza pueden enviar tropas para ayudar a defender la ciudad de un aliado o una fortaleza de alianza, limitada por la capacidad de refuerzo de esa estructura. Una parte de las tropas de refuerzo puede perderse si el objetivo defendido cae, así que reforzar conlleva un riesgo real.</li>
      </ul>

      <h2>Composición de tropas por tipo de escuadrón</h2>
      <ul>
        <li><strong>Los escuadrones de rally</strong> son abrumadoramente de caballería (ver capítulo 10).</li>
        <li><strong>Los escuadrones de campo/roaming</strong> se construyen normalmente en torno a un único tipo de tropa que coincide con tu civilización y comandantes disponibles, optimizados para escaramuzas PvP en campo abierto.</li>
        <li><strong>Los escuadrones de guarnición</strong> son mayoritariamente de infantería, ya que la Infantería tiene la mejor defensa/salud y muchos comandantes de infantería llevan bonos específicos de guarnición; la caballería es explícitamente débil en un rol de guarnición.</li>
        <li><strong>El Siege</strong> se mantiene aparte: una fuerza de siege de tier alto dedicada para romper Watchtowers/murallas durante ataques a ciudades o fuertes, más un stack de siege de tier bajo barato puramente para la recolección en el mapa.</li>
      </ul>

      <p class="sentinel-hint">Un rally entrante o una marcha a punto de llegar no espera a que abras la app: configura <strong>Sentinel</strong> con palabras como <code>rally</code> o <code>march</code> para una alarma real incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Las marchas de tropas mixtas (los tres tipos de combate juntos) son comunes al principio pero pierden valor una vez que tus comandantes alcanzan aproximadamente el nivel 40 — la velocidad de marcha queda limitada por tu unidad más lenta, el equipo no puede optimizarse para tres tipos a la vez, y la mayoría de la investigación de final de partida es específica por tipo. Decántate por una especialización de tropa principal a medida que creces.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Nunca envíes Siege a un rally: ralentiza la marcha de todo el grupo.</li>
        <li>Tus habilidades de comandante no cuentan al unirte al rally de otra persona: solo importan velocidad y capacidad.</li>
        <li>Reforzar conlleva un riesgo real: entiende qué puede pasar si el objetivo cae antes de hacerlo.</li>
      </ul>
`,
  fr: `
      <h1>Marches, rallies et formations</h1>
      <div class="hazard"></div>
      <p class="lead">Comment fonctionne un rally, la différence avec garnison/renfort, et comment composer les marches selon le rôle.</p>

      <p>Un <strong>rally</strong> est une attaque de groupe coordonnée — le seul moyen d'attaquer les Barbarian Forts et la plupart des structures/villes fortifiées (les Barbarians classiques peuvent être attaqués en solo). La capacité de rally évolue avec le niveau de ton <strong>Castle</strong>.</p>

      <ul>
        <li>Le <strong>chef de rally</strong> fixe le minuteur d'adhésion et fournit les commandants dont les bonus s'appliquent à tout le groupe ; les compétences du commandant d'un <strong>participant</strong> cessent de s'appliquer une fois fusionné dans le rally — seuls comptent ses traits +Vitesse de Marche et +Capacité de Troupes pour arriver à temps. La vitesse de marche du rally est plafonnée par le type de troupe le plus lent envoyé, donc envoyer du Siege dans un rally ralentit tout le groupe — une erreur classique de débutant.</li>
        <li>La <strong>garnison/renfort</strong> est distincte du rally : les membres de l'alliance peuvent envoyer des troupes pour aider à défendre la ville d'un allié ou une place forte d'alliance, plafonnée par la capacité de renfort de cette structure. Une partie des troupes de renfort peut être perdue si la cible défendue tombe, donc renforcer comporte un vrai risque.</li>
      </ul>

      <h2>Composition des troupes par type d'escouade</h2>
      <ul>
        <li><strong>Les escouades de rally</strong> sont majoritairement en cavalerie (voir chapitre 10).</li>
        <li><strong>Les escouades de terrain/roaming</strong> sont généralement construites autour d'un seul type de troupe correspondant à ta civilisation et aux commandants disponibles, optimisées pour les escarmouches PvP en terrain ouvert.</li>
        <li><strong>Les escouades de garnison</strong> sont majoritairement en infanterie, car l'Infanterie a la meilleure défense/santé et de nombreux commandants d'infanterie portent des bonus spécifiques de garnison ; la cavalerie est explicitement faible dans un rôle de garnison.</li>
        <li><strong>Le Siege</strong> reste à part : une force de siege de tier élevé dédiée pour casser les Watchtowers/murailles lors des attaques de ville ou de fort, plus un stack de siege de tier bas bon marché uniquement pour la récolte sur la carte.</li>
      </ul>

      <p class="sentinel-hint">Un rally entrant ou une marche sur le point d'arriver n'attend pas que tu ouvres l'appli : configure <strong>Sentinel</strong> sur des mots comme <code>rally</code> ou <code>march</code> pour une vraie alarme même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Les marches à troupes mixtes (les trois types de combat ensemble) sont courantes au début mais perdent de la valeur une fois que tes commandants atteignent environ le niveau 40 — la vitesse de marche est plafonnée par ton unité la plus lente, l'équipement ne peut pas optimiser pour trois types à la fois, et la plupart de la recherche de fin de partie est spécifique à un type. Fixe-toi sur une spécialisation de troupe principale au fur et à mesure que tu progresses.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>N'envoie jamais de Siege dans un rally : ça ralentit la marche de tout le groupe.</li>
        <li>Tes compétences de commandant ne comptent pas quand tu rejoins le rally de quelqu'un d'autre : seules la vitesse et la capacité comptent.</li>
        <li>Renforcer comporte un vrai risque : comprends ce qui peut arriver si la cible tombe avant de le faire.</li>
      </ul>
`
};

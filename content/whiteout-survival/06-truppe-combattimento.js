/* Contenuto tradotto del capitolo — Whiteout Survival / 06 Troops & Combat Mechanics.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Truppe e combattimento</h1>
      <div class="hazard"></div>

      <h2>Tipi di truppa e sistema di contro</h2>
      <p>Tre tipi di truppa formano un ciclo carta-forbice-sasso: <strong>Fanteria batte Lance, Lance batte Tiratori, Tiratori battono Fanteria.</strong></p>
      <ul>
        <li><strong>Fanteria</strong> — tank di prima linea, alta difesa/resistenza, posizionata in prima fila.</li>
        <li><strong>Lance</strong> — unità mobile/burst bilanciata, posizionata in fila centrale; alcune abilità permettono alle Lance di aggirare la prima fila e colpire direttamente i Tiratori.</li>
        <li><strong>Tiratori</strong> — massimo attacco grezzo ma resistenza più bassa, posizionati in retroguardia.</li>
      </ul>
      <p>Un rapporto d'attacco di base spesso citato è 50% Fanteria / 20% Lance / 30% Tiratori, da adattare per contrastare direttamente ciò che schiera il nemico. Il combattimento è a turni: entrambe le parti scelgono i bersagli e attaccano simultaneamente ogni turno, con le unità che generalmente puntano prima alla prima fila nemica e avanzano alla fila successiva solo una volta liberata quella davanti.</p>

      <h2>Tier delle truppe e potenziamento</h2>
      <p>Le truppe hanno un tier che va da T1 fino al limite attuale — al momento di questa stesura, <strong>T1-T10 (standard), poi T11 "Helios", poi T12 "Exalted"</strong> (il tier più recente). Le caserme (Fanteria/Lance/Tiratori) regolano l'accesso ai tier grezzi man mano che salgono di livello; l'<strong>Accademia di Guerra</strong> governa lo sblocco di T11/T12 nello specifico tramite il proprio albero tecnologico (vedi capitolo 7 per come questo differisce dal Centro Ricerche principale).</p>
      <p>Due concetti distinti vale la pena tenere separati, dato che sono un punto comune di confusione tra i giocatori:</p>
      <ul>
        <li><strong>Promozione</strong> — una volta che una caserma raggiunge la sua soglia di promozione, le truppe di tier più basso già esistenti possono essere convertite direttamente nel tier più alto attualmente addestrabile, invece di dover addestrare solo nuove truppe partendo da T1.</li>
        <li><strong>Potenziamento con Cristalli di Fuoco</strong> — una volta che una caserma viene portata oltre il livello 30 usando i Cristalli di Fuoco, produce una versione più forte <em>dello stesso tier</em> (una truppa "tier FC"), non un salto al tier numerico successivo. La Promozione cambia il numero del tier; il potenziamento con Cristalli di Fuoco rafforza il tier attuale.</li>
      </ul>
      <p>T12 "Exalted" richiede specificamente il possesso di truppe T11, la costruzione di un nuovo <strong>Istituto di Energia Cristallina</strong>, e lo sblocco del ramo di ricerca "Tecnologia della Fiamma" dell'Accademia di Guerra — un investimento davvero di fine gioco, multi-mese o più lungo, non un obiettivo a breve termine.</p>

      <h2>Marcia, rally e guarnigione</h2>
      <ul>
        <li><strong>Capacità di marcia/dispiegamento</strong> (quante truppe può portare una marcia) scala col livello del Command Center e con la linea "Espansione dei Reggimenti" del Centro Ricerche.</li>
        <li><strong>Formazioni</strong> — preset salvati di rapporto truppe ed eroi, sbloccabili circa dal livello 10 del Command Center, con diversi slot preset disponibili per un riutilizzo rapido.</li>
        <li><strong>Rally</strong> — le marce di più giocatori combinate contro un unico bersaglio potente (un boss, o una città/fortezza nemica). La capacità di rally è una statistica separata e più grande di quella di marcia. In un rally, l'intero set di abilità eroe dell'iniziatore è attivo, mentre ogni giocatore che si unisce contribuisce solo con l'abilità del primo slot eroe.</li>
        <li><strong>Guarnigione</strong> — truppe (più eventuali rinforzi di alleanza) che difendono una città sotto attacco. Il difensore con i bonus statistici più alti viene usato automaticamente come fonte di bonus della guarnigione, e ogni alleato che rinforza contribuisce solo con l'abilità del suo eroe principale. La linea guida della community considera una difesa "riuscita" quando i difensori eliminano oltre metà della forza attaccante.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Fai in modo che i rinforzi arrivino <em>tra</em> un attacco e l'altro in arrivo, così la guarnigione resta sempre rifornita invece di essere colta impreparata proprio prima del colpo successivo.
      </div>

      <h2>Potenza di combattimento</h2>
      <p>Century Games descrive la "Potenza Squadra" solo come "una formula speciale basata su Potenza Eroe e Livello Truppe", senza pubblicare i pesi esatti. In pratica, la Potenza è una composizione di tier e numero delle truppe, livello/stelle/equip/abilità degli eroi, Equip del Capo e Ricerca completata — non esiste una formula pubblica unica, quindi conviene descrivere la Potenza come un punteggio composito piuttosto che presentare un'equazione inventata.</p>

      <h2>Cura e perdita di truppe</h2>
      <p>L'<strong>Infermeria</strong> tiene le truppe ferite dopo una battaglia costosa in modo che possano essere curate invece di andare perse permanentemente; quando è piena, una gran parte dell'eccedenza va all'Ufficio Arruolamento e può ancora essere recuperata, mentre il resto va perso. I tassi di perdita variano molto a seconda del tipo di battaglia: alcuni tipi di battaglia PvP hanno una percentuale di morte definitiva significativa per il lato perdente, mentre diversi eventi PvE (Bear Hunt, Miniera di Frostfire, Foundry Battle) non infliggono danni ai giocatori o concedono capacità Infermeria temporaneamente illimitata, eliminando il rischio di perdita permanente delle truppe durante quegli eventi specifici.</p>

      <p class="sentinel-hint">Un rally in arrivo o una guarnigione sotto attacco possono arrivare in qualsiasi momento: imposta <strong>Sentinel</strong> su parole come <code>attack</code>, <code>rally</code> o <code>incoming</code> per trasformare quella notifica in un allarme reale che senti anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Non confondere Promozione (cambia il numero di tier) con potenziamento Cristalli di Fuoco (rafforza lo stesso tier).</li>
        <li>Sfrutta gli eventi a Infermeria illimitata (Bear Hunt, Frostfire, Foundry Battle) per addestrare in sicurezza composizioni aggressive.</li>
        <li>T12 "Exalted" è un obiettivo multi-mese: non affrettarti se le caserme e l'Accademia di Guerra non sono ancora pronte.</li>
      </ul>
    `,
  es: `
      <h1>Tropas y mecánicas de combate</h1>
      <div class="hazard"></div>

      <h2>Tipos de tropa y sistema de contras</h2>
      <p>Tres tipos de tropa forman un ciclo de piedra-papel-tijera: <strong>Infantería vence a Lancero, Lancero vence a Tirador, Tirador vence a Infantería.</strong></p>
      <ul>
        <li><strong>Infantería</strong> — tanque de primera línea, alta defensa/resistencia, posicionada en la fila delantera.</li>
        <li><strong>Lancero</strong> — unidad equilibrada móvil/de daño explosivo, posicionada en la fila central; algunas habilidades permiten a los Lanceros saltarse la fila delantera para golpear directamente a los Tiradores.</li>
        <li><strong>Tirador</strong> — máximo ataque bruto pero menor resistencia, posicionado en la retaguardia.</li>
      </ul>
      <p>Una proporción de ataque base comúnmente citada es 50% Infantería / 20% Lancero / 30% Tirador, ajustada para contrarrestar directamente lo que despliegue el enemigo. El combate es por turnos: ambos bandos eligen objetivos y atacan simultáneamente cada turno, con las unidades apuntando generalmente primero a la fila delantera enemiga y avanzando a la siguiente fila solo una vez despejada la anterior.</p>

      <h2>Tiers de tropa y mejora</h2>
      <p>Las tropas tienen un tier que va de T1 hasta el límite actual — al momento de escribir esto, <strong>T1-T10 (estándar), luego T11 "Helios", luego T12 "Exalted"</strong> (el tier más nuevo). Los cuarteles (Infantería/Lancero/Tirador) regulan el acceso a los tiers brutos a medida que suben de nivel; la <strong>Academia de Guerra</strong> gobierna el desbloqueo de T11/T12 específicamente mediante su propio árbol tecnológico (ver capítulo 7 para en qué se diferencia del Centro de Investigación principal).</p>
      <p>Vale la pena mantener separados dos conceptos de mejora distintos, ya que son un punto común de confusión entre jugadores:</p>
      <ul>
        <li><strong>Promoción</strong> — una vez que un cuartel alcanza su umbral de promoción, las tropas de tier inferior ya existentes pueden convertirse directamente en el tier más alto entrenable actualmente, en vez de tener que entrenar solo tropas nuevas desde T1.</li>
        <li><strong>Mejora con Cristal de Fuego</strong> — una vez que un cuartel supera el nivel 30 usando Cristales de Fuego, produce una versión más fuerte del <em>mismo tier</em> (una tropa "de tier FC"), no un salto al siguiente tier numerado. La Promoción cambia el número de tier; la mejora con Cristal de Fuego refuerza el tier actual.</li>
      </ul>
      <p>T12 "Exalted" requiere específicamente ya poseer tropas T11, construir un nuevo <strong>Instituto de Energía de Cristal</strong>, y desbloquear la rama de investigación "Tecnología de Llama" de la Academia de Guerra — una inversión genuinamente de final de juego, de varios meses o más, no un objetivo a corto plazo.</p>

      <h2>Marcha, rally y guarnición</h2>
      <ul>
        <li><strong>Capacidad de marcha/despliegue</strong> (cuántas tropas puede llevar una marcha) escala con el nivel del Command Center y la línea "Expansión de Regimientos" del Centro de Investigación.</li>
        <li><strong>Formaciones</strong> — preajustes guardados de proporción de tropas y héroes, desbloqueables aproximadamente desde el nivel 10 del Command Center, con varias ranuras de preajuste disponibles para reutilización rápida.</li>
        <li><strong>Rally</strong> — las marchas de varios jugadores combinadas contra un solo objetivo poderoso (un jefe, o una ciudad/fortaleza enemiga). La capacidad de rally es una estadística separada y mayor que la de marcha. En un rally, todo el conjunto de habilidades de héroe del iniciador está activo, mientras que cada jugador que se une contribuye solo con la habilidad de su primera ranura de héroe.</li>
        <li><strong>Guarnición</strong> — tropas (más cualquier refuerzo de alianza) defendiendo una ciudad bajo ataque. El defensor con los mayores bonos de estadísticas se usa automáticamente como fuente de bono de la guarnición, y cada aliado que refuerza contribuye solo con la habilidad de su héroe principal. La orientación de la comunidad considera una defensa "exitosa" cuando los defensores eliminan más de la mitad de la fuerza atacante.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Calcula el tiempo de tus refuerzos para que lleguen <em>entre</em> ataques entrantes, así la guarnición se mantiene siempre reabastecida en vez de ser sorprendida agotada justo antes del siguiente golpe.
      </div>

      <h2>Poder de combate</h2>
      <p>Century Games describe el "Poder de Escuadra" solo como "una fórmula especial basada en el Poder de Héroe y el Nivel de Tropa", sin publicar los pesos exactos. En la práctica, el Poder es un compuesto del tier y cantidad de tropas, nivel/estrellas/equipo/habilidades de héroes, Equipo del Jefe e Investigación completada — no existe una fórmula pública única, así que lo mejor es describir el Poder como una puntuación compuesta en vez de presentar una ecuación inventada.</p>

      <h2>Curación y pérdida de tropas</h2>
      <p>La <strong>Enfermería</strong> retiene a las tropas heridas tras una batalla costosa para que puedan curarse en vez de perderse permanentemente; cuando está llena, una gran parte del excedente va a la Oficina de Alistamiento y aún se puede recuperar, mientras que el resto se pierde. Las tasas de bajas varían notablemente según el tipo de batalla: algunos tipos de batalla PvP tienen un porcentaje notable de muerte definitiva en el bando perdedor, mientras que varios eventos PvE (Bear Hunt, Mina de Frostfire, Foundry Battle) o no infligen daño de vuelta a los jugadores o conceden capacidad de Enfermería temporalmente ilimitada, eliminando el riesgo de pérdida permanente de tropas durante esos eventos específicos.</p>

      <p class="sentinel-hint">Un rally entrante o una guarnición bajo ataque pueden llegar en cualquier momento: configura <strong>Sentinel</strong> con palabras como <code>attack</code>, <code>rally</code> o <code>incoming</code> para convertir esa notificación en una alarma real que oirás incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>No confundas la Promoción (cambia el número de tier) con la mejora de Cristal de Fuego (refuerza el mismo tier).</li>
        <li>Aprovecha los eventos de Enfermería ilimitada (Bear Hunt, Frostfire, Foundry Battle) para entrenar composiciones agresivas con seguridad.</li>
        <li>T12 "Exalted" es un objetivo de varios meses: no te apresures si tus cuarteles y la Academia de Guerra aún no están listos.</li>
      </ul>
`,
  fr: `
      <h1>Troupes et mécaniques de combat</h1>
      <div class="hazard"></div>

      <h2>Types de troupes et système de contres</h2>
      <p>Trois types de troupes forment un cycle pierre-feuille-ciseaux : <strong>l'Infanterie bat le Lancier, le Lancier bat le Tireur, le Tireur bat l'Infanterie.</strong></p>
      <ul>
        <li><strong>Infanterie</strong> — tank de première ligne, haute défense/résistance, positionnée au premier rang.</li>
        <li><strong>Lancier</strong> — unité mobile/burst équilibrée, positionnée au rang central ; certaines compétences permettent aux Lanciers de contourner le premier rang pour frapper directement les Tireurs.</li>
        <li><strong>Tireur</strong> — attaque brute la plus élevée mais résistance la plus faible, positionné à l'arrière.</li>
      </ul>
      <p>Un ratio d'attaque de base souvent cité est 50% Infanterie / 20% Lancier / 30% Tireur, ajusté pour contrer directement ce que déploie l'ennemi. Le combat se déroule au tour par tour : les deux camps choisissent leurs cibles et attaquent simultanément à chaque tour, les unités ciblant généralement d'abord le premier rang ennemi et n'avançant vers le rang suivant qu'une fois celui-ci dégagé.</p>

      <h2>Tiers de troupes et amélioration</h2>
      <p>Les troupes ont un tier allant de T1 jusqu'au plafond actuel — au moment de cette rédaction, <strong>T1-T10 (standard), puis T11 "Helios", puis T12 "Exalted"</strong> (le tier le plus récent). Les casernes (Infanterie/Lancier/Tireur) conditionnent l'accès brut aux tiers à mesure qu'elles montent de niveau ; l'<strong>Académie de Guerre</strong> régit spécifiquement le déblocage de T11/T12 via son propre arbre technologique (voir chapitre 7 pour la différence avec le Centre de Recherche principal).</p>
      <p>Deux concepts d'amélioration distincts méritent d'être bien séparés, car ils sont une source fréquente de confusion chez les joueurs :</p>
      <ul>
        <li><strong>Promotion</strong> — une fois qu'une caserne atteint son seuil de promotion, les troupes de tier inférieur existantes peuvent être converties directement dans le tier le plus élevé actuellement entraînable, au lieu de devoir entraîner uniquement de nouvelles troupes depuis T1.</li>
        <li><strong>Amélioration par Cristal de Feu</strong> — une fois qu'une caserne dépasse le niveau 30 grâce aux Cristaux de Feu, elle produit une version plus forte du <em>même tier</em> (une troupe "de tier FC"), pas un saut vers le tier numéroté suivant. La Promotion change le numéro du tier ; l'amélioration par Cristal de Feu renforce le tier actuel.</li>
      </ul>
      <p>Le T12 "Exalted" nécessite spécifiquement de déjà posséder des troupes T11, de construire un nouvel <strong>Institut d'Énergie Cristalline</strong>, et de débloquer la branche de recherche "Technologie de Flamme" de l'Académie de Guerre — un investissement véritablement de fin de jeu, sur plusieurs mois ou plus, et non un objectif à court terme.</p>

      <h2>Marche, rallye et garnison</h2>
      <ul>
        <li><strong>Capacité de marche/déploiement</strong> (combien de troupes une marche peut transporter) augmente avec le niveau du Command Center et la ligne "Expansion des Régiments" du Centre de Recherche.</li>
        <li><strong>Formations</strong> — préréglages sauvegardés de ratio de troupes et de héros, débloquables à partir d'environ le niveau 10 du Command Center, avec plusieurs emplacements de préréglage disponibles pour une réutilisation rapide.</li>
        <li><strong>Rallye</strong> — les marches de plusieurs joueurs combinées contre une seule cible puissante (un boss, ou une ville/forteresse ennemie). La capacité de rallye est une statistique séparée et plus grande que la capacité de marche. Dans un rallye, l'ensemble complet des compétences de héros de l'initiateur est actif, tandis que chaque joueur qui rejoint ne contribue qu'avec la compétence de son premier emplacement de héros.</li>
        <li><strong>Garnison</strong> — troupes (plus d'éventuels renforts d'alliance) défendant une ville attaquée. Le défenseur ayant les bonus de statistiques les plus élevés est automatiquement utilisé comme source de bonus de la garnison, et chaque allié en renfort ne contribue qu'avec la compétence de son héros principal. Les recommandations communautaires considèrent une défense comme "réussie" dès que les défenseurs éliminent plus de la moitié de la force attaquante.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Planifie l'arrivée de tes renforts <em>entre</em> les attaques entrantes, afin que la garnison reste toujours fraîchement approvisionnée plutôt que d'être prise à court juste avant le prochain coup.
      </div>

      <h2>Puissance de combat</h2>
      <p>Century Games décrit la "Puissance d'Escouade" uniquement comme "une formule spéciale basée sur la Puissance de Héros et le Niveau des Troupes", sans publier les pondérations exactes. En pratique, la Puissance est un composite du tier et du nombre de troupes, du niveau/des étoiles/de l'équipement/des compétences des héros, de l'Équipement du Chef et de la Recherche accomplie — il n'existe pas de formule publique unique, donc il vaut mieux décrire la Puissance comme un score composite plutôt que de présenter une équation inventée.</p>

      <h2>Soins et perte de troupes</h2>
      <p>L'<strong>Infirmerie</strong> retient les troupes blessées après une bataille coûteuse afin qu'elles puissent être soignées plutôt que perdues définitivement ; quand elle est pleine, une grande partie du surplus va au Bureau d'Enrôlement et peut encore être récupérée, tandis que le reste est perdu. Les taux de pertes varient sensiblement selon le type de bataille : certains types de bataille PvP ont un pourcentage notable de mort définitive côté perdant, tandis que plusieurs événements PvE (Bear Hunt, Mine de Frostfire, Foundry Battle) n'infligent aucun dégât en retour aux joueurs ou accordent une capacité d'Infirmerie temporairement illimitée, supprimant le risque de perte définitive de troupes pendant ces événements spécifiques.</p>

      <p class="sentinel-hint">Un rallye entrant ou une garnison attaquée peuvent survenir à tout moment : configure <strong>Sentinel</strong> sur des mots comme <code>attack</code>, <code>rally</code> ou <code>incoming</code> pour transformer cette notification en une vraie alarme que tu entendras même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Ne confonds pas la Promotion (change le numéro de tier) avec l'amélioration par Cristal de Feu (renforce le même tier).</li>
        <li>Profite des événements à Infirmerie illimitée (Bear Hunt, Frostfire, Foundry Battle) pour entraîner en toute sécurité des compositions agressives.</li>
        <li>Le T12 "Exalted" est un objectif de plusieurs mois : ne le précipite pas si tes casernes et ton Académie de Guerre ne sont pas encore prêtes.</li>
      </ul>
`
};

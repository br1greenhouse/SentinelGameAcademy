/* Contenuto tradotto del capitolo — State of Survival / 04 Base & buildings.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Base ed edifici</h1>
      <div class="hazard"></div>

      <h2>Quartier Generale (HQ)</h2>
      <p>Il QG è l'edificio centrale; il suo livello vincola rigidamente il livello di ogni altro edificio. Man mano che cresce, la sua interfaccia sblocca schede per Skin, Set di Collezione, Bonus dell'Insediamento, Assegnazione Eroi, Livello Plasma e Sistema di Difesa.</p>

      <div class="table-wrap"><table>
        <tr><th>Livello QG</th><th>Note</th><th>Capacità di marcia</th></tr>
        <tr><td>1</td><td>Livello di partenza</td><td>350</td></tr>
        <tr><td>10</td><td>Richiede Hero Precinct 9 + Garage 9</td><td>7.720</td></tr>
        <tr><td>20</td><td>Richiede Hero Precinct 19 + Range 19</td><td>38.000</td></tr>
        <tr><td>30</td><td>Richiede Hero Precinct 29 + Barracks 29; ~39,5 giorni di build base pre-speedup</td><td>67.000</td></tr>
        <tr><td>31+</td><td>Diventa "Livello Plasma" (HQ P1, P2...), richiede l'Institute of Plasma e una nuova risorsa, i Plasma Core</td><td>—</td></tr>
      </table></div>

      <p>Il costo totale dal livello 1 al 30 è di circa 1,26 miliardi di Food, 1,26 miliardi di Wood, 343 milioni di Metal e 93 milioni di Gas — un buon contesto per spiegare perché il gioco è un investimento a lunghissimo termine.</p>

      <div class="box box-nrc">
        <span class="box-title">Nota sulla terminologia</span>
        I livelli oltre il 30 si chiamano "Livelli Plasma", non un tier di QG rinominato — il Livello Plasma 1 sblocca una Capacità di Marcia estesa, il Livello Plasma 4 sblocca la Capacità di Rally, e il Livello Plasma 5 sblocca le truppe "Special Forces" (T11).
      </div>

      <h2>Edifici chiave (roster confermato di State of Survival)</h2>
      <ul>
        <li><strong>Headquarters (HQ)</strong> — edificio centrale, sblocca strutture di livello più alto, aumenta la capacità di marcia.</li>
        <li><strong>Hero Precinct</strong> — potenzia gli eroi, ospita Hero Explore/Search, concede bonus di attacco alle truppe. (Funzionalmente simile a un'"accademia eroi": non va confuso con la Barracks qui sotto.)</li>
        <li><strong>Barricade</strong> — la struttura di muro/difesa; rallenta il tempo di sfondamento nemico e ospita gli eroi difensori assegnati.</li>
        <li><strong>Warehouse</strong> — protegge le risorse dal saccheggio; aumenta anche la capacità di listing al Trading Post.</li>
        <li><strong>Event Billboard</strong> — raccoglie le ricompense degli eventi, le ricompense giornaliere e le carte drop giornaliere.</li>
        <li><strong>Lookout Tower</strong> — allarme anticipato per le marce in arrivo; mostra dimensione della marcia, ETA, e se è un rally o un attacco solitario (livello massimo ~22 per il dettaglio completo).</li>
        <li><strong>Trading Post</strong> — spendi Biocaps in oggetti, o barattare risorse tramite un Market Stall.</li>
        <li><strong>Workshop</strong> — potenzia l'equip del Capo e l'equip degli eroi.</li>
        <li><strong>Assembly Point</strong> — regola i rinforzi ricevuti e il "Timer Help" dagli alleati; i potenziamenti aumentano la capacità di rinforzo e la durata/limiti del timer help.</li>
        <li><strong>Hospital</strong> — cura le truppe ferite; la capacità scala col livello (vedi capitolo 3).</li>
        <li><strong>Enlistment Office</strong> — la rete di sicurezza per l'eccedenza di truppe che altrimenti morirebbero quando l'Hospital è pieno (vedi capitolo 3).</li>
        <li><strong>Research Lab</strong> — ospita la ricerca Development, Battle ed Economic; può anche incubare Biocaps.</li>
        <li><strong>Command Station</strong> — necessaria per lanciare i rally; i potenziamenti aumentano la capacità di rally.</li>
        <li><strong>Blast Shelter</strong> — nasconde una marcia di truppe per 15 min / 1h / 4h / 8h; le truppe al riparo non possono essere attaccate né perse.</li>
        <li><strong>Range</strong> (addestra gli Hunter), <strong>Garage</strong> (addestra i Rider), <strong>Barracks</strong> (addestra la Fanteria).</li>
        <li><strong>Training Camps</strong> — potenziano capacità e velocità di addestramento in tutti e tre gli edifici di addestramento truppe.</li>
        <li><strong>Institute of Plasma</strong> — sblocca tecnologia/truppe avanzate al livello QG 31+.</li>
        <li><strong>M.I.G.O. Center</strong> — hub degli eventi, classifiche e informazioni correlate.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Nota sulla terminologia</span>
        Non esiste alcuna Embassy, Bank, "Furnace", Infirmary o "Chief Charm" in State of Survival sotto questi nomi — appartengono ad altri giochi del genere (Whiteout Survival, Last Shelter: Survival). Ometti questi termini o rimappali chiaramente sull'equivalente reale di SoS (Warehouse ≈ protezione risorse, Hospital ≈ infermeria).
      </div>

      <h2>Ordine di priorità consigliato per la costruzione</h2>
      <ol>
        <li><strong>QG per primo, sempre</strong> — vincola tutto il resto.</li>
        <li><strong>Hero Precinct al secondo posto</strong> — gli eroi contribuiscono più valore in combattimento delle statistiche grezze delle truppe, e il suo livello vincola il tetto massimo di livello degli eroi.</li>
        <li>Bilancia <strong>Barracks / Range / Garage insieme</strong> invece di massarne uno solo; molte guide raccomandano di portare tutti e tre al livello 16 relativamente presto per sbloccare le truppe di Tier 6.</li>
        <li>Tieni <strong>Warehouse</strong> e <strong>Research Lab</strong> potenziati in parallelo così che protezione delle risorse e bonus di ricerca passivi non restino indietro.</li>
      </ol>

      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Non lasciare mai una coda di costruzione vuota, nemmeno di notte — questa è la singola perdita di efficienza più evitabile per account F2P/basso spesa.
      </div>

      <div class="box box-f2p">
        <span class="box-title">Per giocatori F2P</span>
        Portare il QG al livello 6 nelle prime 8 ore per sbloccare la seconda coda di costruzione gratuita è uno degli obiettivi con il miglior rapporto qualità/prezzo di tutto il gioco.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>QG prima di tutto, poi Hero Precinct, poi le tre strutture di addestramento truppe in equilibrio.</li>
        <li>Non correre dietro solo a un tipo di truppa: portare tutte e tre le strutture al livello 16 sblocca il Tier 6 per tutte.</li>
        <li>Warehouse e Research Lab crescono in parallelo con il resto, non dopo.</li>
      </ul>
    `,
  es: `
      <h1>Base y edificios</h1>
      <div class="hazard"></div>

      <h2>Cuartel General (HQ)</h2>
      <p>El HQ es el edificio central; su nivel limita rígidamente el nivel de cualquier otro edificio. A medida que crece, su interfaz desbloquea pestañas para Skins, Sets de Colección, Bono de Asentamiento, Asignación de Héroes, Nivel Plasma y Sistema de Defensa.</p>

      <div class="table-wrap"><table>
        <tr><th>Nivel de HQ</th><th>Notas</th><th>Capacidad de marcha</th></tr>
        <tr><td>1</td><td>Nivel inicial</td><td>350</td></tr>
        <tr><td>10</td><td>Requiere Hero Precinct 9 + Garage 9</td><td>7.720</td></tr>
        <tr><td>20</td><td>Requiere Hero Precinct 19 + Range 19</td><td>38.000</td></tr>
        <tr><td>30</td><td>Requiere Hero Precinct 29 + Barracks 29; ~39,5 días de construcción base antes de speedups</td><td>67.000</td></tr>
        <tr><td>31+</td><td>Se convierte en "Nivel Plasma" (HQ P1, P2…), requiere el Institute of Plasma y un nuevo recurso, los Plasma Cores</td><td>—</td></tr>
      </table></div>

      <p>El coste total del nivel 1 al 30 es de aproximadamente 1.260 millones de Food, 1.260 millones de Wood, 343 millones de Metal y 93 millones de Gas — un buen contexto para explicar por qué el juego es una inversión a muy largo plazo.</p>

      <div class="box box-nrc">
        <span class="box-title">Nota de terminología</span>
        Los niveles más allá del 30 se llaman "Niveles Plasma", no un tier de HQ renombrado — el Nivel Plasma 1 desbloquea una Capacidad de Marcha ampliada, el Nivel Plasma 4 desbloquea la Capacidad de Rally, y el Nivel Plasma 5 desbloquea las tropas "Special Forces" (T11).
      </div>

      <h2>Edificios clave (roster confirmado de State of Survival)</h2>
      <ul>
        <li><strong>Headquarters (HQ)</strong> — edificio central, desbloquea estructuras de nivel superior, aumenta la capacidad de marcha.</li>
        <li><strong>Hero Precinct</strong> — mejora a los héroes, alberga Hero Explore/Search, concede bonos de ataque a las tropas. (Funcionalmente similar a una "academia de héroes": no lo confundas con el Barracks de abajo.)</li>
        <li><strong>Barricade</strong> — la estructura de muro/defensa; ralentiza el tiempo de ruptura enemiga y alberga a los héroes defensores asignados.</li>
        <li><strong>Warehouse</strong> — protege los recursos del saqueo; también aumenta la capacidad de listado en el Trading Post.</li>
        <li><strong>Event Billboard</strong> — recoge las recompensas de eventos, las recompensas diarias y las cartas de drop diarias.</li>
        <li><strong>Lookout Tower</strong> — aviso anticipado de marchas entrantes; muestra el tamaño de la marcha, la ETA, y si es un rally o un ataque individual (nivel máximo ~22 para el detalle completo).</li>
        <li><strong>Trading Post</strong> — gasta Biocaps en objetos, o intercambia recursos mediante un Market Stall.</li>
        <li><strong>Workshop</strong> — mejora el Chief Gear y el Hero Gear.</li>
        <li><strong>Assembly Point</strong> — regula los refuerzos recibidos y el "Timer Help" de los aliados; las mejoras aumentan la capacidad de refuerzo y la duración/límites del timer help.</li>
        <li><strong>Hospital</strong> — cura a las tropas heridas; la capacidad escala con el nivel (ver capítulo 3).</li>
        <li><strong>Enlistment Office</strong> — la red de seguridad para el excedente de tropas que de otro modo morirían cuando el Hospital está lleno (ver capítulo 3).</li>
        <li><strong>Research Lab</strong> — alberga la investigación Development, Battle y Economic; también puede incubar Biocaps.</li>
        <li><strong>Command Station</strong> — necesaria para lanzar rallies; las mejoras aumentan la capacidad de rally.</li>
        <li><strong>Blast Shelter</strong> — esconde una marcha de tropas durante 15 min / 1h / 4h / 8h; las tropas refugiadas no pueden ser atacadas ni perderse.</li>
        <li><strong>Range</strong> (entrena Hunters), <strong>Garage</strong> (entrena Riders), <strong>Barracks</strong> (entrena Infantería).</li>
        <li><strong>Training Camps</strong> — potencian capacidad y velocidad de entrenamiento en los tres edificios de entrenamiento de tropas.</li>
        <li><strong>Institute of Plasma</strong> — desbloquea tecnología/tropas avanzadas en el nivel de HQ 31+.</li>
        <li><strong>M.I.G.O. Center</strong> — hub de eventos, clasificaciones e información relacionada.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Nota de terminología</span>
        No existe ninguna Embassy, Bank, "Furnace", Infirmary o "Chief Charm" en State of Survival bajo esos nombres — pertenecen a otros juegos del género (Whiteout Survival, Last Shelter: Survival). Omítelos o reasígnalos claramente con el equivalente real de SoS (Warehouse ≈ protección de almacenamiento, Hospital ≈ enfermería).
      </div>

      <h2>Orden de prioridad recomendado para la construcción</h2>
      <ol>
        <li><strong>HQ primero, siempre</strong> — limita todo lo demás.</li>
        <li><strong>Hero Precinct en segundo lugar</strong> — los héroes aportan más valor de combate que las estadísticas brutas de las tropas, y su nivel limita el tope de nivel de los héroes.</li>
        <li>Equilibra <strong>Barracks / Range / Garage juntos</strong> en lugar de maximizar un solo tipo de tropa; muchas guías recomiendan llevar los tres al nivel 16 relativamente pronto para desbloquear las tropas de Tier 6.</li>
        <li>Mantén <strong>Warehouse</strong> y <strong>Research Lab</strong> mejorados en paralelo para que la protección de recursos y los bonos de investigación pasivos no se queden atrás.</li>
      </ol>

      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Nunca dejes una cola de construcción vacía, ni siquiera de noche — esta es la mayor pérdida de eficiencia evitable para cuentas F2P/de bajo gasto.
      </div>

      <div class="box box-f2p">
        <span class="box-title">Para jugadores F2P</span>
        Llevar el HQ al nivel 6 en las primeras 8 horas para desbloquear la segunda cola de construcción gratuita es uno de los objetivos con mejor relación calidad-precio de todo el juego.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>HQ primero, luego Hero Precinct, luego las tres estructuras de entrenamiento de tropas en equilibrio.</li>
        <li>No persigas solo un tipo de tropa: llevar las tres estructuras al nivel 16 desbloquea el Tier 6 para todas.</li>
        <li>Warehouse y Research Lab crecen en paralelo con todo lo demás, no después.</li>
      </ul>
`,
  fr: `
      <h1>Base et bâtiments</h1>
      <div class="hazard"></div>

      <h2>Quartier Général (QG)</h2>
      <p>Le QG est le bâtiment central ; son niveau plafonne rigidement le niveau de tout autre bâtiment. À mesure qu'il grandit, son interface débloque des onglets pour les Skins, les Sets de Collection, le Bonus de Colonie, l'Assignation des Héros, le Niveau Plasma et le Système de Défense.</p>

      <div class="table-wrap"><table>
        <tr><th>Niveau QG</th><th>Notes</th><th>Capacité de marche</th></tr>
        <tr><td>1</td><td>Niveau de départ</td><td>350</td></tr>
        <tr><td>10</td><td>Nécessite Hero Precinct 9 + Garage 9</td><td>7 720</td></tr>
        <tr><td>20</td><td>Nécessite Hero Precinct 19 + Range 19</td><td>38 000</td></tr>
        <tr><td>30</td><td>Nécessite Hero Precinct 29 + Barracks 29 ; ~39,5 jours de construction de base avant speedups</td><td>67 000</td></tr>
        <tr><td>31+</td><td>Devient « Niveau Plasma » (QG P1, P2…), nécessite l'Institute of Plasma et une nouvelle ressource, les Plasma Cores</td><td>—</td></tr>
      </table></div>

      <p>Le coût total du niveau 1 au niveau 30 est d'environ 1,26 milliard de Food, 1,26 milliard de Wood, 343 millions de Metal et 93 millions de Gas — un bon contexte pour expliquer pourquoi le jeu est un investissement à très long terme.</p>

      <div class="box box-nrc">
        <span class="box-title">Note de terminologie</span>
        Les niveaux au-delà de 30 sont appelés « Niveaux Plasma », pas un tier de QG renommé — le Niveau Plasma 1 débloque une Capacité de Marche étendue, le Niveau Plasma 4 débloque la Capacité de Rally, et le Niveau Plasma 5 débloque les troupes « Special Forces » (T11).
      </div>

      <h2>Bâtiments clés (roster confirmé de State of Survival)</h2>
      <ul>
        <li><strong>Headquarters (QG)</strong> — bâtiment central, débloque des structures de niveau supérieur, augmente la capacité de marche.</li>
        <li><strong>Hero Precinct</strong> — améliore les héros, héberge Hero Explore/Search, accorde des bonus d'attaque aux troupes. (Fonctionnellement semblable à une « académie de héros » — ne le confonds pas avec le Barracks ci-dessous.)</li>
        <li><strong>Barricade</strong> — la structure de mur/défense ; ralentit le temps de percée ennemie et héberge les héros défenseurs assignés.</li>
        <li><strong>Warehouse</strong> — protège les ressources du pillage ; augmente aussi la capacité de mise en vente au Trading Post.</li>
        <li><strong>Event Billboard</strong> — collecte les récompenses d'événements, les récompenses quotidiennes et les cartes de drop quotidiennes.</li>
        <li><strong>Lookout Tower</strong> — alerte précoce pour les marches entrantes ; affiche la taille de la marche, l'ETA, et s'il s'agit d'un rally ou d'une attaque solo (niveau max ~22 pour le détail complet).</li>
        <li><strong>Trading Post</strong> — dépense des Biocaps en objets, ou échange des ressources via un Market Stall.</li>
        <li><strong>Workshop</strong> — améliore le Chief Gear et le Hero Gear.</li>
        <li><strong>Assembly Point</strong> — régit les renforts reçus et le « Timer Help » des alliés ; les améliorations augmentent la capacité de renfort et la durée/les limites du timer help.</li>
        <li><strong>Hospital</strong> — soigne les troupes blessées ; la capacité évolue avec le niveau (voir chapitre 3).</li>
        <li><strong>Enlistment Office</strong> — le filet de sécurité pour le surplus de troupes qui mourraient sinon quand l'Hospital est plein (voir chapitre 3).</li>
        <li><strong>Research Lab</strong> — héberge la recherche Development, Battle et Economic ; peut aussi incuber des Biocaps.</li>
        <li><strong>Command Station</strong> — nécessaire pour lancer des rallies ; les améliorations augmentent la capacité de rally.</li>
        <li><strong>Blast Shelter</strong> — cache une marche de troupes pendant 15 min / 1h / 4h / 8h ; les troupes abritées ne peuvent être attaquées ni perdues.</li>
        <li><strong>Range</strong> (entraîne les Hunters), <strong>Garage</strong> (entraîne les Riders), <strong>Barracks</strong> (entraîne l'Infanterie).</li>
        <li><strong>Training Camps</strong> — boostent la capacité et la vitesse d'entraînement dans les trois bâtiments d'entraînement de troupes.</li>
        <li><strong>Institute of Plasma</strong> — débloque une technologie/des troupes avancées au niveau QG 31+.</li>
        <li><strong>M.I.G.O. Center</strong> — hub d'événements, classements et infos associées.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Note de terminologie</span>
        Aucune Embassy, Bank, « Furnace », Infirmary, ou « Chief Charm » n'existe dans State of Survival sous ces noms — ils appartiennent à d'autres jeux du genre (Whiteout Survival, Last Shelter: Survival). Omets-les ou renomme-les clairement avec les vrais équivalents de SoS (Warehouse ≈ protection du stockage, Hospital ≈ infirmerie).
      </div>

      <h2>Ordre de priorité recommandé pour la construction</h2>
      <ol>
        <li><strong>Le QG d'abord, toujours</strong> — il plafonne tout le reste.</li>
        <li><strong>Le Hero Precinct en second</strong> — les héros apportent plus de valeur au combat que les statistiques brutes des troupes, et son niveau plafonne le niveau maximum des héros.</li>
        <li>Équilibre <strong>Barracks / Range / Garage ensemble</strong> plutôt que de maximiser un seul type de troupe ; de nombreux guides recommandent de pousser les trois au niveau 16 relativement tôt pour débloquer les troupes de Tier 6.</li>
        <li>Garde <strong>Warehouse</strong> et <strong>Research Lab</strong> améliorés en parallèle pour que la protection des ressources et les bonus de recherche passifs ne prennent pas de retard.</li>
      </ol>

      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Ne laisse jamais une file de construction vide, même la nuit — c'est la plus grande perte d'efficacité évitable pour les comptes F2P/petit budget.
      </div>

      <div class="box box-f2p">
        <span class="box-title">Focus F2P</span>
        Rusher le QG au niveau 6 dans les 8 premières heures pour débloquer la deuxième file de construction gratuite est l'un des objectifs au meilleur rapport qualité-prix de tout le jeu.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Le QG d'abord, puis le Hero Precinct, puis les trois structures d'entraînement de troupes en équilibre.</li>
        <li>Ne poursuis pas un seul type de troupe : pousser les trois structures au niveau 16 débloque le Tier 6 pour toutes.</li>
        <li>Warehouse et Research Lab grandissent en parallèle du reste, pas après.</li>
      </ul>
`
};

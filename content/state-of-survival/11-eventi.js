/* Contenuto tradotto del capitolo — State of Survival / 11 Events.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Eventi</h1>
      <div class="hazard"></div>
      <p class="lead">Un riferimento rapido agli eventi ricorrenti, con note strategiche. Verifica gli eventi attualmente attivi sull'Event Billboard in gioco, dato che i contenuti ruotano stagionalmente.</p>

      <h2>Survival of the Fittest (SotF)</h2>
      <p>Mensile, focalizzato sugli eroi, 5-7 fasi su 1-2 giorni ciascuna. I compiti (costruzione, speedup, addestramento truppe, uccisioni, sviluppo eroi) guadagnano punti verso ricompense di frammenti eroe/capsule di completamento.</p>
      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Accumula azioni di addestramento truppe, azioni di sviluppo eroi e risorse a tempo limitato (Advanced/Epic Hero Search, speedup) per bruciarle specificamente durante le finestre di SotF, dato che si convertono direttamente in punti evento.
      </div>

      <h2>Capital Clash</h2>
      <p>Bisettimanale, a livello di Stato, ~8 ore (o finisce prima se un'alleanza tiene la Capitale per 4 ore consecutive). Le alleanze combattono per il controllo della Capitale al centro mappa e delle 4 Torri circostanti. Il leader dell'alleanza vincitrice nomina un <strong>Governatore</strong> di Stato per le due settimane successive — trattalo come un evento politico/di leadership, non solo di combattimento.</p>

      <h2>State vs State (SvS)</h2>
      <p>Mensile, l'evento cross-server di punta del gioco (richiede che lo Stato abbia 14+ settimane di vita). Fasi: Matching → Preparazione (5 sotto-fasi su ~5,5 giorni) → Warfare (15 ore, i giocatori possono attraversare fisicamente nello Stato nemico) → finestre di Revival/Guarigione (rivivi fino al 90% delle truppe morte tramite kit di rivitalizzazione vincolati ai Biocaps).</p>

      <h2>Kill Stage</h2>
      <p>Bisettimanale, 47 ore. I punti si guadagnano con rally/attacchi solitari agli insediamenti, difendendo il proprio, colpendo tile di risorse, Fortress Fight e Capital Clash — un sistema di punteggio sovrapposto all'attività PvP normale.</p>
      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Inviare truppe a raccogliere tile di risorse durante il Kill Stage o la State Warfare le espone come bersagli facili per i punti kill — usa invece guarnigione nelle torri o alleati più forti durante queste finestre.
      </div>

      <h2>Influencer Trap ("l'evento della Trappola")</h2>
      <p>I membri di alleanza donano Energy Cells (guadagnate uccidendo Infetti) per caricare una struttura al 100%, poi si attiva un combattimento contro un boss in rally di 30 minuti (cooldown ~47 ore). Se il boss non viene ucciso in tempo, appare invece un'orda di zombie che può comunque essere farmata.</p>
      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Sposta la composizione delle truppe verso il danno (Hunter/Rider) invece dell'Infanteria difensiva per questo evento, e dai priorità alla partecipazione a molti rally piuttosto che perfezionarne uno — le ricompense sono condivise con chiunque abbia donato o inflitto danno.
      </div>

      <h2>Return of the Brave / Evento di richiamo</h2>
      <p>Evento di 7 giorni per account inattivi. Entrare in un'alleanza garantisce forniture gratuite via mail; il login giornaliero sblocca livelli di buff; gli alleati ottengono ricompense bonus per il rally accanto a un giocatore di ritorno.</p>

      <h2>Eventi stagionali a tempo limitato</h2>
      <p>Rifatti tematicamente ogni stagione, tipicamente raggruppando diversi mini-giochi sotto un'unica valuta stagionale.</p>
      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Le valute esclusive degli eventi solitamente scadono o si convertono male alla fine dell'evento — spendile prima che l'evento chiuda, dando priorità a skin QG/marcia o materiali per l'equip del Capo/eroi rispetto ai puri cosmetici se costretto a scegliere.
      </div>

      <h2>Eventi di anniversario</h2>
      <p>Storicamente portano un nuovo eroe Legendary gratuito più bonus di login e una serie di mini-eventi bonus.</p>

      <p class="sentinel-hint">Molti di questi eventi hanno finestre strette e valute che scadono: imposta <strong>Sentinel</strong> su parole come <code>event</code> o il nome dell'evento per un allarme reale quando inizia, anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <div class="box box-nrc">
        <span class="box-title">Nota sulla terminologia</span>
        "Sunset Speedway", "Roaming Trials" e una modalità "KvK" letterale non sono stati confermati come contenuto di State of Survival in questa ricerca — SvS (State vs State) è il vero sistema PvP cross-server su larga scala del gioco e va usato al posto della terminologia "KvK".
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Accumula azioni ed eventi a tempo limitato per bruciarli durante la finestra dell'evento corrispondente.</li>
        <li>Non raccogliere risorse in campo aperto durante Kill Stage o State Warfare: sei un bersaglio facile.</li>
        <li>Capital Clash non è solo combattimento: la nomina del Governatore ha conseguenze politiche per due settimane.</li>
      </ul>
    `,
  es: `
      <h1>Eventos</h1>
      <div class="hazard"></div>
      <p class="lead">Una referencia rápida de eventos recurrentes, con notas de estrategia. Confirma los eventos activos actualmente en el Events Billboard del juego, ya que el contenido rota estacionalmente.</p>

      <h2>Survival of the Fittest (SotF)</h2>
      <p>Mensual, centrado en héroes, 5-7 etapas de 1-2 días cada una. Las tareas (construcción, speedups, entrenamiento de tropas, bajas, desarrollo de héroes) ganan puntos hacia recompensas de fragmentos de héroe/cápsulas de completado.</p>
      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Ahorra acciones de entrenamiento de tropas, acciones de desarrollo de héroes y recursos de tiempo limitado (Advanced/Epic Hero Searches, speedups) para gastarlos específicamente durante las ventanas de SotF, ya que se convierten directamente en puntos de evento.
      </div>

      <h2>Capital Clash</h2>
      <p>Quincenal, a nivel de Estado, ~8 horas (o termina antes si una alianza mantiene la Capital durante 4 horas consecutivas). Las alianzas luchan por el control de la Capital en el centro del mapa y las 4 Torres circundantes. El líder de la alianza ganadora nombra a un <strong>Gobernador</strong> de Estado para las dos semanas siguientes — trata esto como un evento político/de liderazgo, no solo de combate.</p>

      <h2>State vs State (SvS)</h2>
      <p>Mensual, el evento cross-server insignia del juego (requiere que el Estado tenga 14+ semanas de antigüedad). Fases: Matching → Preparación (5 sub-etapas en ~5,5 días) → Warfare (15 horas, los jugadores pueden cruzar físicamente al Estado enemigo) → ventanas de Revival/Curación (revive hasta el 90% de las tropas muertas mediante kits de reanimación limitados por Biocaps).</p>

      <h2>Kill Stage</h2>
      <p>Quincenal, 47 horas. Los puntos se obtienen haciendo rally/atacando en solitario asentamientos, defendiendo el propio, golpeando tiles de recursos, Fortress Fights y Capital Clash — un sistema de puntuación superpuesto a la actividad PvP normal.</p>
      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Enviar tropas a recolectar tiles de recursos durante el Kill Stage o la State Warfare las expone como objetivos fáciles de puntos de baja — usa en cambio guarnición en torres o aliados más fuertes durante estas ventanas.
      </div>

      <h2>Influencer Trap ("el evento de la Trampa")</h2>
      <p>Los miembros de la alianza donan Energy Cells (ganadas matando Infectados) para cargar una estructura al 100%, luego se activa un combate de jefe en rally de 30 minutos (cooldown ~47 horas). Si el jefe no se mata a tiempo, aparece una horda de zombis que aún puede ser farmada.</p>
      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Inclina la composición de tropas hacia el daño (Hunters/Riders) en lugar de la Infantería defensiva para este evento, y prioriza participar en muchos rallies en vez de perfeccionar uno — las recompensas se comparten con cualquiera que haya donado o infligido daño.
      </div>

      <h2>Return of the Brave / Evento de recuperación</h2>
      <p>Evento de 7 días para cuentas inactivas. Unirse a una alianza otorga suministros gratuitos por correo; el inicio de sesión diario desbloquea niveles de buff; los aliados obtienen recompensas extra por hacer rally junto a un jugador que regresa.</p>

      <h2>Eventos estacionales limitados</h2>
      <p>Rediseñados temáticamente cada temporada, normalmente agrupando varios minijuegos bajo una única moneda estacional.</p>
      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Las monedas exclusivas de evento suelen expirar o convertirse mal al final del evento — gástalas antes de que el evento cierre, priorizando skins de HQ/marcha o materiales de Chief/Hero Gear sobre lo puramente cosmético si te ves obligado a elegir.
      </div>

      <h2>Eventos de aniversario</h2>
      <p>Históricamente traen un nuevo héroe Legendary gratuito además de bonos de inicio de sesión y una serie de minieventos extra.</p>

      <p class="sentinel-hint">Muchos de estos eventos tienen ventanas ajustadas y monedas que expiran: configura <strong>Sentinel</strong> con palabras como <code>event</code> o el nombre del evento para una alarma real en el momento en que empieza, incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <div class="box box-nrc">
        <span class="box-title">Nota de terminología</span>
        "Sunset Speedway", "Roaming Trials" y un modo "KvK" literal no pudieron confirmarse como contenido de State of Survival en esta investigación — SvS (State vs State) es el verdadero sistema PvP cross-server a gran escala del juego y debería usarse en lugar de la terminología "KvK".
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Ahorra acciones y recursos de tiempo limitado para gastarlos durante la ventana del evento correspondiente.</li>
        <li>No recolectes a la intemperie durante el Kill Stage o la State Warfare: eres un objetivo fácil.</li>
        <li>Capital Clash no es solo combate: el nombramiento del Gobernador tiene consecuencias políticas durante dos semanas.</li>
      </ul>
`,
  fr: `
      <h1>Événements</h1>
      <div class="hazard"></div>
      <p class="lead">Une référence rapide des événements récurrents, avec des notes de stratégie. Confirme les événements actuellement en cours sur l'Events Billboard en jeu, car le contenu tourne selon les saisons.</p>

      <h2>Survival of the Fittest (SotF)</h2>
      <p>Mensuel, centré sur les héros, 5-7 étapes sur 1-2 jours chacune. Les tâches (construction, speedups, entraînement de troupes, kills, développement des héros) rapportent des points vers des récompenses de fragments de héros/capsules de complétion.</p>
      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Économise les actions d'entraînement de troupes, les actions de développement de héros et les ressources à durée limitée (Advanced/Epic Hero Searches, speedups) pour les brûler spécifiquement pendant les fenêtres du SotF, car elles se convertissent directement en points d'événement.
      </div>

      <h2>Capital Clash</h2>
      <p>Bihebdomadaire, à l'échelle de l'État, ~8 heures (ou se termine plus tôt si une alliance tient la Capitale pendant 4 heures consécutives). Les alliances se battent pour le contrôle de la Capitale au centre de la carte et des 4 Towers environnantes. Le leader de l'alliance gagnante nomme un <strong>Governor</strong> d'État pour les deux semaines suivantes — traite ceci comme un événement politique/de leadership, pas juste du combat.</p>

      <h2>State vs State (SvS)</h2>
      <p>Mensuel, l'événement phare cross-serveur du jeu (nécessite que l'État ait 14+ semaines d'existence). Phases : Matching → Préparation (5 sous-étapes sur ~5,5 jours) → Warfare (15 heures, les joueurs peuvent physiquement traverser vers l'État ennemi) → fenêtres de Revival/Guérison (ranime jusqu'à 90% des troupes mortes via des kits de réanimation limités par les Biocaps).</p>

      <h2>Kill Stage</h2>
      <p>Bihebdomadaire, 47 heures. Les points sont marqués en ralliant/attaquant en solo des colonies, en défendant la sienne, en frappant des tuiles de ressources, les Fortress Fights et le Capital Clash — un système de score superposé à l'activité PvP normale.</p>
      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Envoyer des troupes récolter des tuiles de ressources pendant le Kill Stage ou la State Warfare les expose comme cibles faciles de points de kill — garnis plutôt des tours ou des alliés plus forts pendant ces fenêtres.
      </div>

      <h2>Influencer Trap (« l'événement du Piège »)</h2>
      <p>Les membres de l'alliance donnent des Energy Cells (gagnées en tuant des Infectés) pour charger une structure à 100%, ce qui déclenche un combat de boss en rally de 30 minutes (cooldown ~47 heures). Si le boss n'est pas tué à temps, une horde de zombies apparaît à la place et peut toujours être farmée.</p>
      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Oriente la composition de troupes vers les dégâts (Hunters/Riders) plutôt que l'Infanterie défensive pour cet événement, et priorise la participation à de nombreux rallies plutôt que d'en peaufiner un seul — les récompenses sont partagées avec quiconque a donné ou infligé des dégâts.
      </div>

      <h2>Return of the Brave / Événement de rappel</h2>
      <p>Événement de 7 jours pour les comptes inactifs. Rejoindre une alliance rapporte des fournitures gratuites par mail ; la connexion quotidienne débloque des paliers de buff ; les alliés obtiennent des récompenses bonus pour ralliement aux côtés d'un joueur revenant.</p>

      <h2>Événements saisonniers limités</h2>
      <p>Reskinnés thématiquement chaque saison, regroupant généralement plusieurs mini-jeux sous une seule monnaie saisonnière.</p>
      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Les monnaies exclusives aux événements expirent généralement ou se convertissent mal à la fin de l'événement — dépense-les avant la fermeture, en priorisant les skins de QG/marche ou les matériaux de Chief/Hero Gear plutôt que le purement cosmétique si tu dois choisir.
      </div>

      <h2>Événements d'anniversaire</h2>
      <p>Apportent historiquement un nouveau héros Legendary gratuit plus des bonus de connexion et une série de mini-événements bonus.</p>

      <p class="sentinel-hint">Beaucoup de ces événements ont des fenêtres serrées et des monnaies qui expirent : configure <strong>Sentinel</strong> sur des mots comme <code>event</code> ou le nom de l'événement pour une vraie alarme au moment où il démarre, même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <div class="box box-nrc">
        <span class="box-title">Note de terminologie</span>
        « Sunset Speedway », « Roaming Trials », et un mode « KvK » littéral n'ont pas pu être confirmés comme contenu de State of Survival dans cette recherche — SvS (State vs State) est le véritable système PvP cross-serveur à grande échelle du jeu et devrait être utilisé à la place de la terminologie « KvK ».
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Économise les actions et ressources à durée limitée pour les brûler pendant la fenêtre de l'événement correspondant.</li>
        <li>Ne récolte pas à découvert pendant le Kill Stage ou la State Warfare : tu es une cible facile.</li>
        <li>Le Capital Clash n'est pas que du combat : la nomination du Governor a des conséquences politiques pendant deux semaines.</li>
      </ul>
`
};

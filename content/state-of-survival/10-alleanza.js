/* Contenuto tradotto del capitolo — State of Survival / 10 Alliance.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Alleanza</h1>
      <div class="hazard"></div>

      <h2>Entrare e struttura</h2>
      <p>Qualsiasi giocatore può fondare un'alleanza (costa 400 Biocaps se il QG è sotto il livello 8, gratis al livello 9+). I fondatori impostano nome, tag, motto, lingua e modalità di reclutamento (aperta o chiusa/su approvazione). I nuovi membri ricevono un <strong>Alliance Relocator</strong> gratuito — usalo subito per spostarti vicino al cluster dell'alleanza, dato che la vicinanza determina la velocità di rinforzo/rally.</p>

      <h2>Ranghi e permessi</h2>
      <p>Sei livelli, R0-R5:</p>
      <ul>
        <li><strong>R5 (Leader, 1 per alleanza):</strong> controllo completo — cambio di nome/tag/motto/lingua, trasferimento della leadership, scioglimento, costruzione di Alliance HQ/Torri, espulsione, modifica della bacheca messaggi, gestione reclutamento/inviti, spesa dei fondi di alleanza, avvio della tech di alleanza, promozione/retrocessione, mail a tutti, timer help, supporto risorse. Se il leader lascia senza trasferire la leadership, l'alleanza si scioglie.</li>
        <li><strong>R4 (Co-leader):</strong> quasi tutto ciò che può fare R5 tranne cambio nome/tag, trasferimento leadership, scioglimento, o costruire l'Alliance HQ.</li>
        <li><strong>R3:</strong> può promuovere/retrocedere ranghi inferiori, mandare mail a tutti i membri, dare timer help/supporto risorse.</li>
        <li><strong>R2:</strong> può mandare mail a tutti i membri, timer help, supporto risorse.</li>
        <li><strong>R1 (default all'approvazione):</strong> timer help, supporto risorse, visualizzazione membri, uscita.</li>
        <li><strong>R0:</strong> candidati in attesa, nessun permesso.</li>
        <li>Regola di promozione/retrocessione: un membro può essere promosso/retrocesso solo da qualcuno con due ranghi in più di lui.</li>
        <li><strong>Alliance Takeover:</strong> se un R5 è inattivo per 7+ giorni, i membri possono attivare una sostituzione della leadership per 200 Biocaps tramite il pannello Alliance Manage.</li>
        <li>Il livello dell'alleanza ha un tetto a 11; il numero massimo di membri parte da 50, espandibile a 100 tramite la tech di alleanza.</li>
      </ul>

      <p class="sentinel-hint">Un rally che sta per partire o una richiesta di rinforzo urgente sono momenti in cui i secondi contano: imposta <strong>Sentinel</strong> su parole come <code>rally</code> o <code>reinforce</code> per un allarme reale anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Tech di alleanza, aiuto e territorio</h2>
      <ul>
        <li><strong>Alliance Tech</strong> funziona come la ricerca personale ma va a beneficio di tutta l'alleanza; qualsiasi membro può donare risorse/oggetti per velocizzarla. Categorie: Development (tetto membri, numero/durata timer help, vari bonus di velocità), Territory e Battle.</li>
        <li><strong>Timer Help</strong> riduce i timer di costruzione/ricerca/addestramento truppe per gli alleati e guadagna Alliance Honor (una valuta legata al tuo account attraverso i cambi di alleanza, spendibile nell'Alliance Store).</li>
        <li><strong>Territorio di alleanza:</strong> le alleanze possono costruire un Alliance HQ (solo R5) e Alliance Towers (R4 può aiutare), e piantare bandiere di territorio per rivendicare zone di wilderness per il controllo di risorse/bonus.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Espandere eccessivamente il territorio di alleanza (rivendicando più bandiere di quante l'alleanza possa realmente difendere) è un errore documentato per gli ufficiali di alleanza più nuovi — espandi il territorio di pari passo con le truppe disponibili per difenderlo.
      </div>

      <h2>Competizioni tra alleanze</h2>
      <ul>
        <li><strong>Fortress Fight</strong> (settimanale, venerdì): 16 fortezze totali; occupa una fortezza continuativamente per 30 minuti durante una finestra di sfida di 2 ore per prenderne il controllo.</li>
        <li><strong>Alliance Showdown</strong> (settimanale, ~5 giorni): sei alleanze dello stesso tier raggruppate insieme; i giocatori impegnano la loro marcia più forte in una di tre corsie (le marce vengono "copiate", quindi nulla viene realmente rischiato); vinci 2 corsie su 3 per vincere il round.</li>
        <li><strong>Alliance Throwdown</strong> (bisettimanale, 6 giorni): competizione a punti contro alleanze di tier simile (5 tier totali); i membri completano compiti per punti e ricompense a livello di alleanza.</li>
        <li><strong>Reservoir Raid</strong> (bisettimanale, ~1 ora): due alleanze combattono per il controllo di tile/edifici di "acqua purificata"; le truppe vengono solo ferite qui, mai uccise permanentemente, abbassando la posta in gioco e incoraggiando un gioco aggressivo.</li>
        <li><strong>Doomsday Open</strong>: una versione stagionale più grande del Reservoir Raid giocata attraverso "Battle Zone" fino a 256 alleanze in un girone di qualificazione; le migliori alleanze registrate (fino a 640) si qualificano per Raid Score.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Strategia per il Reservoir Raid: non inviare in marcia i tuoi eroi migliori — tienili a casa in difesa — e assegna i tuoi 4-6 giocatori più forti come leader di rally per gli assalti agli edifici chiave.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Usa subito l'Alliance Relocator gratuito: la vicinanza al cluster determina la velocità di rinforzo.</li>
        <li>Espandi il territorio solo in proporzione alle truppe che l'alleanza può schierare per difenderlo.</li>
        <li>Il Reservoir Raid non uccide mai le truppe: ottimo per testare composizioni aggressive senza rischio.</li>
      </ul>
    `,
  es: `
      <h1>Alianza</h1>
      <div class="hazard"></div>

      <h2>Unirse y estructura</h2>
      <p>Cualquier jugador puede fundar una alianza (cuesta 400 Biocaps si el HQ está por debajo del nivel 8, gratis a partir del nivel 9). Los fundadores establecen nombre, etiqueta, lema, idioma y modo de reclutamiento (abierto o cerrado/con aprobación). Los nuevos miembros reciben un <strong>Alliance Relocator</strong> gratuito — úsalo de inmediato para acercarte al clúster de la alianza, ya que la proximidad determina la velocidad de refuerzo/rally.</p>

      <h2>Rangos y permisos</h2>
      <p>Seis niveles, R0–R5:</p>
      <ul>
        <li><strong>R5 (Líder, 1 por alianza):</strong> control total — cambios de nombre/etiqueta/lema/idioma, transferencia de liderazgo, disolución, construir Alliance HQ/Torres, expulsar, editar el tablón de mensajes, gestionar reclutamiento/invitaciones, gastar los fondos de la alianza, iniciar la tech de alianza, promover/degradar, enviar correo a todos, timer help, apoyo de recursos. Si el líder se va sin transferir el liderazgo, la alianza se disuelve.</li>
        <li><strong>R4 (Co-líder):</strong> casi todo lo que puede hacer R5 excepto cambios de nombre/etiqueta, transferencia de liderazgo, disolución, o construir el Alliance HQ.</li>
        <li><strong>R3:</strong> puede promover/degradar rangos inferiores, enviar correo a todos los miembros, dar timer help/apoyo de recursos.</li>
        <li><strong>R2:</strong> puede enviar correo a todos los miembros, timer help, apoyo de recursos.</li>
        <li><strong>R1 (por defecto tras aprobación):</strong> timer help, apoyo de recursos, ver miembros, salir.</li>
        <li><strong>R0:</strong> solicitantes pendientes, sin permisos.</li>
        <li>Regla de promoción/degradación: un miembro solo puede ser promovido/degradado por alguien con dos rangos por encima de él.</li>
        <li><strong>Alliance Takeover:</strong> si un R5 está inactivo 7+ días, los miembros pueden activar un reemplazo de liderazgo por 200 Biocaps mediante el panel de Alliance Manage.</li>
        <li>El nivel de alianza tiene un tope de 11; el número máximo de miembros comienza en 50, ampliable a 100 mediante la tech de alianza.</li>
      </ul>

      <p class="sentinel-hint">Un rally a punto de lanzarse o una solicitud urgente de refuerzo son momentos en los que los segundos importan: configura <strong>Sentinel</strong> con palabras como <code>rally</code> o <code>reinforce</code> para una alarma real incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Tech de alianza, ayuda y territorio</h2>
      <ul>
        <li><strong>Alliance Tech</strong> funciona como la investigación personal pero beneficia a toda la alianza; cualquier miembro puede donar recursos/objetos para acelerarla. Categorías: Development (tope de miembros, cantidad/duración de timer help, varios bonos de velocidad), Territory y Battle.</li>
        <li><strong>Timer Help</strong> reduce los tiempos de construcción/investigación/entrenamiento de tropas para los aliados y gana Alliance Honor (una moneda ligada a tu cuenta a través de los cambios de alianza, usable en la Alliance Store).</li>
        <li><strong>Territorio de alianza:</strong> las alianzas pueden construir un Alliance HQ (solo R5) y Alliance Towers (R4 puede ayudar), y plantar banderas de territorio para reclamar zonas de naturaleza para el control de recursos/bonos.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Sobreextender el territorio de la alianza (reclamando más banderas de las que la alianza puede realmente defender) es un problema documentado para los oficiales de alianza más nuevos — expande el territorio al ritmo de las tropas disponibles para defenderlo.
      </div>

      <h2>Competiciones entre alianzas</h2>
      <ul>
        <li><strong>Fortress Fight</strong> (semanal, viernes): 16 fortalezas en total; ocupa una continuamente durante 30 minutos en una ventana de desafío de 2 horas para tomar el control.</li>
        <li><strong>Alliance Showdown</strong> (semanal, ~5 días): seis alianzas del mismo tier agrupadas; los jugadores comprometen su marcha más fuerte en uno de tres carriles (las marchas se "copian", así que nada se arriesga realmente); gana 2 de 3 carriles para ganar la ronda.</li>
        <li><strong>Alliance Throwdown</strong> (quincenal, 6 días): competición basada en puntos contra alianzas de tier similar (5 tiers en total); los miembros completan tareas por puntos y recompensas a nivel de alianza.</li>
        <li><strong>Reservoir Raid</strong> (quincenal, ~1 hora): dos alianzas luchan por tiles/edificios de "agua purificada"; las tropas solo resultan heridas aquí, nunca muertas permanentemente, bajando el riesgo y fomentando el juego agresivo.</li>
        <li><strong>Doomsday Open</strong>: una versión estacional más grande del Reservoir Raid jugada a través de "Battle Zones" de hasta 256 alianzas en un cuadro clasificatorio; las mejores alianzas registradas (hasta 640) se clasifican por Raid Score.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Estrategia para el Reservoir Raid: no envíes a tus mejores héroes de marcha — mantenlos en casa defendiendo — y asigna a tus 4-6 jugadores más fuertes como líderes de rally para los asaltos a edificios clave.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Usa tu Alliance Relocator gratuito de inmediato: la proximidad al clúster determina la velocidad de refuerzo.</li>
        <li>Expande el territorio solo en proporción a las tropas que la alianza puede desplegar para defenderlo.</li>
        <li>El Reservoir Raid nunca mata tropas: genial para probar composiciones agresivas sin riesgo.</li>
      </ul>
`,
  fr: `
      <h1>Alliance</h1>
      <div class="hazard"></div>

      <h2>Rejoindre et structure</h2>
      <p>N'importe quel joueur peut fonder une alliance (coûte 400 Biocaps si le QG est en dessous du niveau 8, gratuit à partir du niveau 9). Les fondateurs définissent le nom, le tag, la devise, la langue et le mode de recrutement (ouvert ou fermé/sur approbation). Les nouveaux membres reçoivent un <strong>Alliance Relocator</strong> gratuit — utilise-le immédiatement pour te rapprocher du cluster de l'alliance, car la proximité détermine la vitesse de renfort/rally.</p>

      <h2>Rangs et permissions</h2>
      <p>Six paliers, R0–R5 :</p>
      <ul>
        <li><strong>R5 (Leader, 1 par alliance) :</strong> contrôle total — changements de nom/tag/devise/langue, transfert de leadership, dissolution, construction de l'Alliance HQ/Towers, exclusion, modification du tableau de messages, gestion du recrutement/invitations, dépense des fonds de l'alliance, lancement de la tech d'alliance, promotion/rétrogradation, mail à tous, timer help, soutien en ressources. Si le leader part sans transférer le leadership, l'alliance se dissout.</li>
        <li><strong>R4 (Co-leader) :</strong> presque tout ce que R5 peut faire sauf les changements de nom/tag, le transfert de leadership, la dissolution, ou la construction de l'Alliance HQ.</li>
        <li><strong>R3 :</strong> peut promouvoir/rétrograder les rangs inférieurs, mailer tous les membres, donner timer help/soutien en ressources.</li>
        <li><strong>R2 :</strong> peut mailer tous les membres, timer help, soutien en ressources.</li>
        <li><strong>R1 (par défaut après approbation) :</strong> timer help, soutien en ressources, voir les membres, quitter.</li>
        <li><strong>R0 :</strong> candidats en attente, aucune permission.</li>
        <li>Règle de promotion/rétrogradation : un membre ne peut être promu/rétrogradé que par quelqu'un ayant deux rangs de plus que lui.</li>
        <li><strong>Alliance Takeover :</strong> si un R5 est inactif 7+ jours, les membres peuvent déclencher un remplacement de leadership pour 200 Biocaps via le panneau Alliance Manage.</li>
        <li>Le niveau d'alliance plafonne à 11 ; le nombre maximum de membres commence à 50, extensible à 100 via la tech d'alliance.</li>
      </ul>

      <p class="sentinel-hint">Un rally sur le point d'être lancé ou une demande de renfort urgente sont des moments où chaque seconde compte : configure <strong>Sentinel</strong> sur des mots comme <code>rally</code> ou <code>reinforce</code> pour une vraie alarme même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Tech d'alliance, aide et territoire</h2>
      <ul>
        <li><strong>Alliance Tech</strong> fonctionne comme la recherche personnelle mais bénéficie à toute l'alliance ; n'importe quel membre peut donner des ressources/objets pour l'accélérer. Catégories : Development (plafond de membres, nombre/durée du timer help, divers bonus de vitesse), Territory et Battle.</li>
        <li><strong>Timer Help</strong> réduit les minuteries de construction/recherche/entraînement des troupes pour les alliés et gagne de l'Alliance Honor (une monnaie liée à ton compte à travers les changements d'alliance, utilisable dans l'Alliance Store).</li>
        <li><strong>Territoire d'alliance :</strong> les alliances peuvent construire un Alliance HQ (R5 seulement) et des Alliance Towers (R4 peut aider), et planter des drapeaux de territoire pour revendiquer des zones sauvages pour le contrôle de ressources/bonus.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Étendre excessivement le territoire de l'alliance (revendiquer plus de drapeaux que l'alliance ne peut réellement défendre) est un écueil documenté pour les officiers d'alliance débutants — étends le territoire au même rythme que les troupes disponibles pour le tenir.
      </div>

      <h2>Compétitions entre alliances</h2>
      <ul>
        <li><strong>Fortress Fight</strong> (hebdomadaire, vendredi) : 16 forteresses au total ; occupe-en une en continu pendant 30 minutes lors d'une fenêtre de défi de 2 heures pour en prendre le contrôle.</li>
        <li><strong>Alliance Showdown</strong> (hebdomadaire, ~5 jours) : six alliances du même tier regroupées ; les joueurs engagent leur marche la plus forte dans l'une des trois voies (les marches sont « copiées », donc rien n'est réellement risqué) ; gagne 2 voies sur 3 pour gagner le round.</li>
        <li><strong>Alliance Throwdown</strong> (bihebdomadaire, 6 jours) : compétition à points contre des alliances de tier similaire (5 tiers au total) ; les membres accomplissent des tâches pour des points et récompenses à l'échelle de l'alliance.</li>
        <li><strong>Reservoir Raid</strong> (bihebdomadaire, ~1 heure) : deux alliances se battent pour des tuiles/bâtiments d'« eau purifiée » ; les troupes sont seulement blessées ici, jamais tuées définitivement, ce qui réduit les enjeux et encourage un jeu agressif.</li>
        <li><strong>Doomsday Open</strong> : une version saisonnière plus grande du Reservoir Raid jouée à travers des « Battle Zones » de jusqu'à 256 alliances dans un tableau de qualification ; les meilleures alliances inscrites (jusqu'à 640) se qualifient par Raid Score.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Stratégie pour le Reservoir Raid : n'envoie pas tes meilleurs héros en marche — garde-les à la maison en défense — et assigne tes 4 à 6 joueurs les plus forts comme leaders de rally pour les assauts sur les bâtiments clés.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Utilise ton Alliance Relocator gratuit tout de suite : la proximité au cluster détermine la vitesse de renfort.</li>
        <li>N'étends le territoire qu'en proportion des troupes que l'alliance peut déployer pour le défendre.</li>
        <li>Le Reservoir Raid ne tue jamais les troupes : idéal pour tester des compositions agressives sans risque.</li>
      </ul>
`
};

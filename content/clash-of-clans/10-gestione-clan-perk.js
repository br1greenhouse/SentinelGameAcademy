/* Contenuto tradotto del capitolo — Clash of Clans / 10 Clan Management & Perks.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Gestione del clan e perk</h1>
      <div class="hazard"></div>
      <p class="lead">Un clan attivo e ben organizzato vale più di qualsiasi singolo upgrade: dà accesso a donazioni, guerre, Clan Games e Raid Weekend. Capire ruoli e perk aiuta a scegliere il clan giusto o a gestirne uno.</p>

      <h2>Ruoli nel clan</h2>
      <div class="table-wrap"><table>
        <tr><th>Ruolo</th><th>Permessi</th></tr>
        <tr><td>Leader</td><td>Controllo completo — avvia/dichiara guerre, cambia tutte le impostazioni del clan, promuove/degrada/espelle chiunque, trasferisce la leadership. Assegnato automaticamente a chi ha fondato il clan; può trasferirsi automaticamente a un Co-Leader dopo 60+ giorni di inattività.</td></tr>
        <tr><td>Co-Leader</td><td>Quasi tutti i poteri del Leader tranne alcune impostazioni di massimo livello — può invitare/espellere membri, promuovere/degradare fino a Elder, avviare guerre e gestire i roster di guerra/CWL.</td></tr>
        <tr><td>Elder</td><td>Può invitare nuovi membri ed espellere Membri normali (non altri Elder, Co-Leader o il Leader). Tipicamente un rango di fiducia guadagnato dai giocatori attivi e affidabili.</td></tr>
        <tr><td>Membro</td><td>Partecipazione piena a guerre, CWL, Clan Games e donazioni, senza permessi amministrativi.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Tieni basso il numero di Co-Leader e riservalo a veterani davvero fidati e attivi: promuovere troppo rischia guerre o roster gestiti male. Usa Elder come rango premio per i regolari affidabili che non hanno bisogno di potere amministrativo.
      </div>

      <h2>Perk del clan (sbloccati con livello/XP del clan)</h2>
      <p>L'XP del clan si accumula da vittorie in guerra, livelli dei Clan Games e Raid Weekend, aumentando il livello del clan e sbloccando:</p>
      <ul>
        <li><strong>Limite di donazione</strong> — aumenta quante truppe (ed eventualmente incantesimi/macchine d'assedio) si possono donare per richiesta oltre la base.</li>
        <li><strong>Bonus bottino di guerra</strong> — migliora ai livelli clan 3, 5, 7 e 9, aggiungendo bottino di guerra bonus oltre al bonus base di vittoria.</li>
        <li><strong>Upgrade donazione</strong> — potenzia automaticamente il livello di truppe/incantesimi donati a un compagno di clan; migliora ai livelli clan 5 e 10.</li>
      </ul>

      <h2>Clan Games</h2>
      <p>Un evento mensile ricorrente con un set condiviso di obiettivi (attaccare, donare, potenziare, spendere risorse e simili) suddivisi tra compiti di Home Village e Builder Base. Completare i compiti guadagna punti che contano per il totale condiviso del clan; sei livelli di ricompensa si sbloccano man mano che il totale punti combinato del clan sale, ognuno con la scelta tra una di tre ricompense (risorse, Gemme o Oggetti Magici). Ogni giocatore può guadagnare fino a un ampio tetto personale di punti per evento, con una ricompensa bonus extra disponibile dopo aver raggiunto una soglia personale.</p>

      <p class="sentinel-hint">Quando un compagno di clan chiede rinforzi o inizia un evento come i Clan Games, il gioco manda una notifica che si perde facilmente tra le altre. <strong>Sentinel</strong> può vigilare parole come <code>donation</code> o <code>clan games</code> e trasformarle in un allarme reale che non passa inosservato. <a href="../../sentinel.html">Come impostarlo</a></p>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Conserva i compiti "accumulabili" — donazioni di truppe, preparazione incantesimi, pulizia ostacoli — per i giorni appena prima dell'inizio dei Clan Games, così i punti si bruciano in fretta appena l'evento apre. Un roster più pieno e attivo supera prima le soglie condivise e lascia tutti giocare con calma invece di macinare da soli fino al proprio tetto personale.
      </div>
    `,
  es: `
      <h1>Gestión del clan y perks</h1>
      <div class="hazard"></div>
      <p class="lead">Un clan activo y bien organizado vale más que cualquier mejora individual: da acceso a donaciones, guerras, Clan Games y Raid Weekends. Entender roles y perks ayuda a elegir el clan correcto, o a dirigir uno.</p>

      <h2>Roles del clan</h2>
      <div class="table-wrap"><table>
        <tr><th>Rol</th><th>Permisos</th></tr>
        <tr><td>Líder</td><td>Control total — inicia/declara guerras, cambia toda la configuración del clan, asciende/degrada/expulsa a cualquiera, transfiere el liderazgo. Se asigna automáticamente a quien fundó el clan; puede transferirse automáticamente a un Colíder tras 60+ días de inactividad.</td></tr>
        <tr><td>Colíder</td><td>Casi todos los poderes del Líder excepto algunas configuraciones de máximo nivel — puede invitar/expulsar miembros, ascender/degradar hasta Ancião, iniciar guerras y gestionar los rosters de guerra/CWL.</td></tr>
        <tr><td>Ancião (Elder)</td><td>Puede invitar nuevos miembros y expulsar Miembros normales (no a otros Ancião, Colíderes o al Líder). Normalmente un rango de confianza ganado por jugadores activos y fiables.</td></tr>
        <tr><td>Miembro</td><td>Participación completa en Guerras, CWL, Clan Games y donaciones, sin permisos administrativos.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Mantén el número de Colíderes bajo y resérvalo para veteranos realmente fiables y activos; ascender de más arriesga guerras o rosters mal gestionados. Usa Ancião como el rango premio para los habituales fiables que no necesitan poder administrativo.
      </div>

      <h2>Perks del clan (desbloqueados por Nivel de Clan / XP de Clan)</h2>
      <p>El XP de clan se acumula con victorias en guerra, niveles de Clan Games y Raid Weekends, subiendo el nivel del clan y desbloqueando:</p>
      <ul>
        <li><strong>Límite de Donación</strong> — aumenta cuántas tropas (y eventualmente hechizos/Máquinas de Asedio) se pueden donar por petición por encima de la cantidad base.</li>
        <li><strong>Bono de Botín de Guerra</strong> — mejora en los Niveles de Clan 3, 5, 7 y 9, añadiendo botín de guerra extra sobre el bono base de victoria.</li>
        <li><strong>Mejora de Donación</strong> — mejora automáticamente el nivel de tropas/hechizos donados a un compañero de clan; mejora en los Niveles de Clan 5 y 10.</li>
      </ul>

      <h2>Clan Games</h2>
      <p>Un evento mensual recurrente que ofrece un conjunto compartido de tareas de desafío (atacar, donar, mejorar, gastar recursos y similares) repartidas entre tareas de Home Village y Builder Base. Completar tareas gana puntos que cuentan para el total compartido del clan; se desbloquean seis niveles de recompensa a medida que sube el total de puntos combinado del clan, cada uno con la opción de elegir una de tres recompensas (recursos, Gemas u Objetos Mágicos). Los jugadores individuales pueden ganar hasta un gran tope personal de puntos por evento, con una recompensa bonus extra disponible tras alcanzar un umbral personal.</p>

      <p class="sentinel-hint">Cuando un compañero de clan pide refuerzos o empieza un evento como los Clan Games, el juego envía una notificación fácil de perder entre las demás. <strong>Sentinel</strong> puede vigilar palabras como <code>donation</code> o <code>clan games</code> y convertirlas en una alarma real que no pasarás por alto. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Guarda las tareas "acumulables" — donaciones de tropas, preparación de hechizos, limpieza de obstáculos — para los días justo antes de que empiecen los Clan Games, para poder quemar puntos rápido en cuanto abra el evento. Un roster más lleno y activo supera antes los umbrales compartidos y deja que todos jueguen con calma en vez de grindear solos hasta su propio tope personal.
      </div>
`,
  fr: `
      <h1>Gestion du clan et perks</h1>
      <div class="hazard"></div>
      <p class="lead">Un clan actif et bien organisé vaut plus que n'importe quelle amélioration : il donne accès aux dons, aux guerres, aux Clan Games et aux Raid Weekend. Comprendre les rôles et les perks aide à choisir le bon clan, ou à en diriger un.</p>

      <h2>Rôles dans le clan</h2>
      <div class="table-wrap"><table>
        <tr><th>Rôle</th><th>Permissions</th></tr>
        <tr><td>Chef</td><td>Contrôle total — lance/déclare les guerres, change tous les paramètres du clan, promeut/rétrograde/exclut n'importe qui, transfère le leadership. Assigné automatiquement au fondateur du clan ; peut se transférer automatiquement à un Co-Chef après 60+ jours d'inactivité.</td></tr>
        <tr><td>Co-Chef</td><td>Presque tous les pouvoirs du Chef sauf quelques paramètres de haut niveau — peut inviter/exclure des membres, promouvoir/rétrograder jusqu'à Aîné, lancer des guerres et gérer les rosters de guerre/CWL.</td></tr>
        <tr><td>Aîné (Elder)</td><td>Peut inviter de nouveaux membres et exclure des Membres normaux (pas d'autres Aînés, Co-Chefs ou le Chef). Typiquement un rang de confiance gagné par des joueurs actifs et fiables.</td></tr>
        <tr><td>Membre</td><td>Participation complète aux Guerres, CWL, Clan Games et dons, sans permissions administratives.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Garde le nombre de Co-Chefs restreint et réservé à des vétérans vraiment fiables et actifs ; trop promouvoir risque des guerres ou des rosters mal gérés. Utilise Aîné comme rang récompense pour les habitués fiables qui n'ont pas besoin de pouvoir administratif.
      </div>

      <h2>Perks de clan (débloqués par Niveau de Clan / XP de Clan)</h2>
      <p>L'XP de clan s'accumule via les victoires en guerre, les paliers de Clan Games et les Raid Weekend, augmentant le niveau du clan et débloquant :</p>
      <ul>
        <li><strong>Limite de Don</strong> — augmente le nombre de troupes (et éventuellement de sorts/Machines de Siège) pouvant être données par requête au-delà du montant de base.</li>
        <li><strong>Bonus de Butin de Guerre</strong> — s'améliore aux Niveaux de Clan 3, 5, 7 et 9, ajoutant du butin de guerre bonus en plus du bonus de victoire de base.</li>
        <li><strong>Amélioration de Don</strong> — améliore automatiquement le niveau des troupes/sorts donnés à un membre du clan ; s'améliore aux Niveaux de Clan 5 et 10.</li>
      </ul>

      <h2>Clan Games</h2>
      <p>Un événement mensuel récurrent proposant un ensemble commun de tâches de défi (attaquer, donner, améliorer, dépenser des ressources et similaires) réparties entre tâches Home Village et Builder Base. Compléter des tâches rapporte des points comptant pour le total partagé du clan ; six paliers de récompense se débloquent à mesure que le total de points combiné du clan augmente, chacun offrant le choix entre l'une de trois récompenses (ressources, Gemmes ou Objets Magiques). Chaque joueur peut gagner jusqu'à un grand plafond personnel de points par événement, avec un choix de récompense bonus supplémentaire disponible après avoir atteint un seuil personnel.</p>

      <p class="sentinel-hint">Quand un membre du clan demande des renforts ou qu'un événement comme les Clan Games commence, le jeu envoie une notification facile à manquer parmi les autres. <strong>Sentinel</strong> peut surveiller des mots comme <code>donation</code> ou <code>clan games</code> et les transformer en une vraie alarme que tu ne rateras pas. <a href="../../sentinel.html">Comment le configurer</a></p>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Garde les tâches « accumulables » — dons de troupes, préparation de sorts, nettoyage d'obstacles — pour les jours juste avant le début des Clan Games, afin de pouvoir brûler des points rapidement dès l'ouverture de l'événement. Un roster plus complet et actif franchit plus vite les seuils partagés et permet à tout le monde de jouer tranquillement plutôt que de grinder seul jusqu'à son propre plafond personnel.
      </div>
`
};

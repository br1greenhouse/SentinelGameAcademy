/* Contenuto tradotto del capitolo — Clash of Clans / 04 Army buildings, troops & spells.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Edifici militari, truppe e incantesimi</h1>
      <div class="hazard"></div>
      <p class="lead">L'esercito è quello che porti in attacco: sapere cosa fa ogni truppa e ogni incantesimo è la base per costruire una composizione che funziona, non solo per riconoscerli in battaglia.</p>

      <h2>Edifici militari</h2>
      <div class="table-wrap"><table>
        <tr><th>Edificio</th><th>Ruolo</th></tr>
        <tr><td>Accampamento</td><td>Ospita le truppe addestrate (spazio alloggio); l'unico edificio militare costruibile in più copie.</td></tr>
        <tr><td>Caserma</td><td>Addestra truppe Elixir; potenziarla sblocca nuovi tipi di truppa.</td></tr>
        <tr><td>Caserma Oscura</td><td>Addestra truppe Dark Elixir.</td></tr>
        <tr><td>Laboratorio</td><td>Potenzia il livello di truppe, incantesimi e Macchine d'Assedio — l'edificio con la priorità più costante di tutto il gioco.</td></tr>
        <tr><td>Fabbrica Incantesimi</td><td>Prepara gli incantesimi Elixir.</td></tr>
        <tr><td>Fabbrica Incantesimi Oscuri</td><td>Prepara gli incantesimi Dark.</td></tr>
        <tr><td>Officina d'Assedio</td><td>Costruisce le Macchine d'Assedio; sbloccata a TH12.</td></tr>
        <tr><td>Casa dei Pet</td><td>Ospita i Pet, ognuno abbinato a un Eroe.</td></tr>
        <tr><td>Fabbro</td><td>Forgia e potenzia l'Equipaggiamento Eroi usando il Minerale.</td></tr>
        <tr><td>Hero Hall</td><td>Il centro che sblocca ogni Eroe man mano che viene potenziato.</td></tr>
      </table></div>

      <h2>Truppe Elixir (addestrate in Caserma)</h2>
      <div class="table-wrap"><table>
        <tr><th>Truppa</th><th>Ruolo</th></tr>
        <tr><td>Barbaro</td><td>Melee economico e veloce; buono per assorbire danno e ripulire edifici minori.</td></tr>
        <tr><td>Arciere</td><td>Danno a distanza economico, senza area; utile per colpire fuori dalla portata delle difese.</td></tr>
        <tr><td>Gigante</td><td>Tank di terra ad alta vita che punta prima le difese.</td></tr>
        <tr><td>Goblin</td><td>Veloce, punta gli edifici risorsa — la classica truppa da farming.</td></tr>
        <tr><td>Rompimuro</td><td>Unità suicida con danno bonus enorme contro le Mura, aprendo i compartimenti al resto dell'esercito.</td></tr>
        <tr><td>Pallone</td><td>Volante lento che punta le difese; forte contro basi con poca copertura antiaerea.</td></tr>
        <tr><td>Mago</td><td>Incantatore a distanza con danno ad area, efficace contro truppe o edifici ravvicinati.</td></tr>
        <tr><td>Guaritrice</td><td>Volante che non attacca, cura in continuo una truppa di terra designata.</td></tr>
        <tr><td>Drago</td><td>Volante generalista con danno ad area contro terra e aria.</td></tr>
        <tr><td>P.E.K.K.A</td><td>Melee pesante a bersaglio singolo con vita altissima, senza area.</td></tr>
        <tr><td>Cucciolo di Drago</td><td>Volante con danno ad area e bonus contro bersagli aerei.</td></tr>
        <tr><td>Minatore</td><td>Scava sottoterra per bypassare alcune difese e le Mura prima di riemergere; danno ad area.</td></tr>
        <tr><td>Drago Elettrico</td><td>Volante con danno ad area a fulmine incatenato sui bersagli vicini.</td></tr>
        <tr><td>Yeti</td><td>Tank di terra che genera piccoli "Yetimite" mentre subisce danno.</td></tr>
        <tr><td>Cavaliere Drago</td><td>Volante ad alta vita e alto danno che punta soprattutto le difese; esplode alla morte.</td></tr>
        <tr><td>Titano Elettrico</td><td>Unità melee terra/aria ad altissima vita con aura elettrica costante e fulmine stordente sugli attacchi.</td></tr>
        <tr><td>Cavalcaradici</td><td>Truppa di terra ad alta vita che abbatte naturalmente le Mura muovendosi, eliminando il bisogno dei Rompimuro; punta le difese.</td></tr>
        <tr><td>Lanciatore</td><td>Truppa a distanza che lancia proiettili; ottimo danno ma vulnerabile senza tank davanti.</td></tr>
        <tr><td>Meteor Golem</td><td>La truppa Elixir di livello più alto attuale; si divide e lancia una parte di sé sul bersaglio per un grosso danno ad area.</td></tr>
      </table></div>

      <h2>Truppe Dark Elixir (addestrate in Caserma Oscura)</h2>
      <div class="table-wrap"><table>
        <tr><th>Truppa</th><th>Ruolo</th></tr>
        <tr><td>Minion</td><td>Sciame volante economico, veloce e fragile.</td></tr>
        <tr><td>Cavaliere Cinghiale</td><td>Truppa di terra veloce che salta le Mura e punta direttamente le difese.</td></tr>
        <tr><td>Valchiria</td><td>Melee che roteando colpisce più bersagli adiacenti.</td></tr>
        <tr><td>Golem</td><td>Tank di terra a vita enorme che si divide in due "Golemiti" più deboli alla morte.</td></tr>
        <tr><td>Strega</td><td>Incantatrice a distanza che evoca in continuo Scheletri al suo fianco.</td></tr>
        <tr><td>Segugio della Lava</td><td>Tank volante ad altissima vita che attira il fuoco della Difesa Aerea; si divide in "Cuccioli di Lava" alla morte.</td></tr>
        <tr><td>Bowler</td><td>Truppa a distanza i cui colpi rimbalzano su più bersagli in linea — forte contro Mura allineate.</td></tr>
        <tr><td>Golem di Ghiaccio</td><td>Tank più economico e lento del Golem; congela brevemente i nemici vicini alla morte.</td></tr>
        <tr><td>Cacciatore di Teste</td><td>Truppa a distanza che può saltare e punta specificamente gli Eroi nemici per finirli.</td></tr>
        <tr><td>Apprendista Warden</td><td>Incantatore di supporto con attacco a distanza più un'aura passiva che aumenta la resistenza delle truppe vicine.</td></tr>
        <tr><td>Druido</td><td>Unità di supporto che non attacca, rimbalza cure tra le truppe vicine, poi si trasforma in un Orso aggressivo se sufficientemente provocato.</td></tr>
        <tr><td>Fornace</td><td>Truppa stazionaria che genera in continuo piccole "Fiammette" con danno nel tempo sugli edifici.</td></tr>
        <tr><td>Strega delle Rovine</td><td>La truppa Dark più recente; si sposta sulle macerie degli edifici distrutti, le assorbe ed evoca un combattente ("Cavaliere delle Rovine") dai detriti.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Le "Super Truppe" (varianti temporanee potenziate come Super Barbaro, Super Mago, Super Minatore) si attivano con Dark Elixir per un numero limitato di giorni: un buon modo per provare una versione più forte di una truppa familiare prima di investire risorse di Laboratorio altrove.
      </div>

      <h2>Incantesimi Elixir (preparati in Fabbrica Incantesimi)</h2>
      <div class="table-wrap"><table>
        <tr><th>Incantesimo</th><th>Funzione</th></tr>
        <tr><td>Fulmine</td><td>Danno istantaneo ad area ridotta — ottimo per colpire una difesa esposta.</td></tr>
        <tr><td>Cura</td><td>Cura nel tempo le truppe di terra nel suo raggio.</td></tr>
        <tr><td>Furia</td><td>Aumenta danno e velocità delle truppe nel raggio per una durata.</td></tr>
        <tr><td>Salto</td><td>Fa attraversare le Mura alle truppe di terra come se non esistessero, per una durata.</td></tr>
        <tr><td>Congelamento</td><td>Blocca difese o truppe sul posto per una durata.</td></tr>
        <tr><td>Clonazione</td><td>Crea copie temporanee delle truppe nel suo raggio.</td></tr>
        <tr><td>Invisibilità</td><td>Rende le truppe scelte non bersagliabili dalle difese per pochi secondi.</td></tr>
        <tr><td>Richiamo</td><td>Ritira le truppe schierate dal campo per ridispiegarle più tardi.</td></tr>
        <tr><td>Rianimazione</td><td>Rianima le truppe cadute sul campo di battaglia.</td></tr>
        <tr><td>Totem</td><td>Piazza un totem ad alta vita che distrae difese di terra e aria per un periodo esteso, senza far scattare trappole o truppe del Castello del Clan.</td></tr>
      </table></div>

      <h2>Incantesimi Oscuri (preparati in Fabbrica Incantesimi Oscuri)</h2>
      <div class="table-wrap"><table>
        <tr><th>Incantesimo</th><th>Funzione</th></tr>
        <tr><td>Veleno</td><td>Nube di danno nel tempo che rallenta anche movimento e velocità d'attacco nemici.</td></tr>
        <tr><td>Terremoto</td><td>Danno percentuale solo agli edifici (si somma con più lanci).</td></tr>
        <tr><td>Fretta</td><td>Aumenta la velocità di movimento (non d'attacco) delle truppe nel raggio.</td></tr>
        <tr><td>Scheletro</td><td>Evoca un gruppo di Scheletri nel punto bersaglio.</td></tr>
        <tr><td>Pipistrello</td><td>Evoca uno sciame di Pipistrelli volanti nel punto bersaglio.</td></tr>
        <tr><td>Overgrowth</td><td>Intrappola gli edifici nel raggio rendendoli invisibili e invulnerabili per una durata.</td></tr>
        <tr><td>Blocco di Ghiaccio</td><td>Immobilizza un singolo bersaglio — truppa, Eroe o edificio — in un blocco di ghiaccio.</td></tr>
        <tr><td>Rabbia</td><td>Il più recente incantesimo Dark; fa infuriare le truppe nel raggio così puntano specificamente le Difese per un periodo.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Il tempismo degli incantesimi conta quanto la scelta: la Furia rende di più lanciata quando le truppe sono già ammassate su un bersaglio di valore, non nell'istante in cui vengono schierate; il Veleno rende molto di più lanciato direttamente sulle truppe del Castello del Clan nemico che su terreno vuoto, perché truppe avvelenate senza nulla da combattere si allontanano dalla nube.
      </div>
    `,
  es: `
      <h1>Edificios militares, tropas y hechizos</h1>
      <div class="hazard"></div>
      <p class="lead">El ejército es lo que llevas al ataque: saber qué hace cada tropa y cada hechizo es la base para construir una composición que funcione, no solo para reconocerlos en una repetición.</p>

      <h2>Edificios militares</h2>
      <div class="table-wrap"><table>
        <tr><th>Edificio</th><th>Rol</th></tr>
        <tr><td>Campamento</td><td>Aloja las tropas entrenadas (espacio de alojamiento); el único edificio militar construible en varias copias.</td></tr>
        <tr><td>Cuartel</td><td>Entrena tropas de Elixir; mejorarlo desbloquea nuevos tipos de tropa.</td></tr>
        <tr><td>Cuartel Oscuro</td><td>Entrena tropas de Dark Elixir.</td></tr>
        <tr><td>Laboratorio</td><td>Mejora el nivel de poder de tropas, hechizos y Máquinas de Asedio — el edificio priorizado de forma más constante en todo el juego.</td></tr>
        <tr><td>Fábrica de Hechizos</td><td>Prepara hechizos de Elixir.</td></tr>
        <tr><td>Fábrica de Hechizos Oscuros</td><td>Prepara hechizos Oscuros.</td></tr>
        <tr><td>Taller de Asedio</td><td>Construye Máquinas de Asedio; se desbloquea en TH12.</td></tr>
        <tr><td>Casa de Mascotas</td><td>Aloja a las Mascotas, cada una emparejada con un Héroe.</td></tr>
        <tr><td>Herrería</td><td>Forja y mejora el Equipo de Héroe usando Mineral.</td></tr>
        <tr><td>Hero Hall</td><td>El centro que desbloquea cada Héroe a medida que se mejora.</td></tr>
      </table></div>

      <h2>Tropas de Elixir (entrenadas en el Cuartel)</h2>
      <div class="table-wrap"><table>
        <tr><th>Tropa</th><th>Rol</th></tr>
        <tr><td>Bárbaro</td><td>Relleno cuerpo a cuerpo barato y rápido; bueno para absorber daño y limpiar edificios menores.</td></tr>
        <tr><td>Arquero</td><td>Daño a distancia barato, sin área; útil para francotirar fuera del alcance defensivo.</td></tr>
        <tr><td>Gigante</td><td>Tanque terrestre de mucha vida que prioriza las defensas.</td></tr>
        <tr><td>Goblin</td><td>Rápido, prioriza los edificios de recursos — la tropa clásica de farmeo.</td></tr>
        <tr><td>Rompemuros</td><td>Unidad suicida con daño bonus masivo contra los Muros, abriendo compartimentos para el resto del ejército.</td></tr>
        <tr><td>Globo</td><td>Volador lento que prioriza las defensas; fuerte contra bases con poca cobertura antiaérea.</td></tr>
        <tr><td>Mago</td><td>Lanzador a distancia con daño en área, eficaz contra tropas o edificios agrupados.</td></tr>
        <tr><td>Sanadora</td><td>Voladora que no ataca, cura de forma continua a una tropa terrestre designada.</td></tr>
        <tr><td>Dragón</td><td>Volador polivalente con daño en área contra tierra y aire.</td></tr>
        <tr><td>P.E.K.K.A</td><td>Cuerpo a cuerpo pesado de daño a blanco único con vida muy alta, sin área.</td></tr>
        <tr><td>Bebé Dragón</td><td>Volador con daño en área y bonus contra objetivos aéreos.</td></tr>
        <tr><td>Minero</td><td>Se entierra para esquivar algunas defensas y Muros antes de salir a la superficie; daño en área.</td></tr>
        <tr><td>Dragón Eléctrico</td><td>Volador con daño en área de rayo en cadena hacia objetivos cercanos.</td></tr>
        <tr><td>Yeti</td><td>Tanque terrestre que genera pequeños "Yetimites" al recibir daño.</td></tr>
        <tr><td>Jinete Dragón</td><td>Volador de mucha vida y mucho daño que prioriza las defensas por encima de todo; explota al morir.</td></tr>
        <tr><td>Titán Eléctrico</td><td>Unidad cuerpo a cuerpo tierra/aire de vida altísima con aura eléctrica constante y ataques de rayo aturdidor.</td></tr>
        <tr><td>Jinete de Raíces</td><td>Tropa terrestre de mucha vida que rompe los Muros de forma natural al moverse, eliminando la necesidad de Rompemuros; prioriza las defensas.</td></tr>
        <tr><td>Lanzador</td><td>Tropa a distancia que lanza proyectiles; gran daño pero vulnerable sin tanques delante.</td></tr>
        <tr><td>Meteor Golem</td><td>La tropa de Elixir de nivel más alto actual; se divide y lanza parte de sí mismo al objetivo para un gran daño en área.</td></tr>
      </table></div>

      <h2>Tropas de Dark Elixir (entrenadas en el Cuartel Oscuro)</h2>
      <div class="table-wrap"><table>
        <tr><th>Tropa</th><th>Rol</th></tr>
        <tr><td>Minion</td><td>Unidad enjambre voladora barata, rápida y frágil.</td></tr>
        <tr><td>Jinete Jabalí</td><td>Tropa terrestre rápida que salta los Muros y prioriza las defensas directamente.</td></tr>
        <tr><td>Valquiria</td><td>Tropa cuerpo a cuerpo que gira golpeando múltiples objetivos adyacentes.</td></tr>
        <tr><td>Golem</td><td>Tanque terrestre de vida masiva que se divide en dos "Golemites" más débiles al morir.</td></tr>
        <tr><td>Bruja</td><td>Lanzadora a distancia que invoca continuamente Esqueletos a su lado.</td></tr>
        <tr><td>Perro de Lava</td><td>Tanque volador de vida enorme que atrae el fuego de la Defensa Antiaérea; se divide en "Cachorros de Lava" al morir.</td></tr>
        <tr><td>Bowler</td><td>Tropa a distancia cuyos disparos rebotan en varios objetivos en línea — fuerte contra Muros alineados.</td></tr>
        <tr><td>Golem de Hielo</td><td>Tanque más barato y lento que el Golem; congela brevemente a los enemigos cercanos al morir.</td></tr>
        <tr><td>Cazarrecompensas</td><td>Tropa a distancia que puede saltar y prioriza específicamente a los Héroes enemigos para rematarlos.</td></tr>
        <tr><td>Aprendiz de Warden</td><td>Lanzador de apoyo con ataque a distancia más un aura pasiva que aumenta la resistencia de las tropas cercanas.</td></tr>
        <tr><td>Druida</td><td>Unidad de apoyo que no ataca, rebota curación entre tropas cercanas, luego se transforma en un Oso agresivo si se le provoca lo suficiente.</td></tr>
        <tr><td>Horno</td><td>Tropa estacionaria que genera continuamente pequeñas "Llamitas" con daño en el tiempo sobre edificios.</td></tr>
        <tr><td>Bruja de las Ruinas</td><td>La tropa Oscura más reciente; se desplaza hasta los escombros de edificios destruidos, los absorbe e invoca un combatiente ("Caballero de las Ruinas") desde los restos.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Las "Súper Tropas" (variantes temporales potenciadas como Súper Bárbaro, Súper Mago, Súper Minero) se activan con Dark Elixir por un número limitado de días — una buena forma de probar una versión más fuerte de una tropa conocida antes de invertir recursos de Laboratorio en otra parte.
      </div>

      <h2>Hechizos de Elixir (preparados en la Fábrica de Hechizos)</h2>
      <div class="table-wrap"><table>
        <tr><th>Hechizo</th><th>Función</th></tr>
        <tr><td>Rayo</td><td>Daño instantáneo en un área pequeña — bueno para francotirar una defensa expuesta.</td></tr>
        <tr><td>Curación</td><td>Cura con el tiempo a las tropas terrestres en su radio.</td></tr>
        <tr><td>Furia</td><td>Aumenta daño y velocidad de las tropas dentro de su radio durante un tiempo.</td></tr>
        <tr><td>Salto</td><td>Permite a las tropas terrestres atravesar los Muros como si no existieran, durante un tiempo.</td></tr>
        <tr><td>Congelación</td><td>Congela defensas o tropas en su sitio durante un tiempo.</td></tr>
        <tr><td>Clonación</td><td>Crea copias temporales de las tropas dentro de su radio.</td></tr>
        <tr><td>Invisibilidad</td><td>Hace que las tropas elegidas no puedan ser objetivo de las defensas durante unos segundos.</td></tr>
        <tr><td>Retirada</td><td>Retira del campo las tropas desplegadas para redesplegarlas más tarde.</td></tr>
        <tr><td>Reanimación</td><td>Reanima a las tropas caídas en el campo de batalla.</td></tr>
        <tr><td>Tótem</td><td>Coloca un tótem de mucha vida que distrae a las defensas de tierra y aire durante un periodo extendido, sin activar trampas ni tropas del Castillo del Clan.</td></tr>
      </table></div>

      <h2>Hechizos Oscuros (preparados en la Fábrica de Hechizos Oscuros)</h2>
      <div class="table-wrap"><table>
        <tr><th>Hechizo</th><th>Función</th></tr>
        <tr><td>Veneno</td><td>Nube de daño en el tiempo que además ralentiza el movimiento y la velocidad de ataque enemigos.</td></tr>
        <tr><td>Terremoto</td><td>Daño porcentual solo a edificios (se acumula con varios lanzamientos).</td></tr>
        <tr><td>Prisa</td><td>Aumenta la velocidad de movimiento (no de ataque) de las tropas dentro de su radio.</td></tr>
        <tr><td>Esqueleto</td><td>Invoca un grupo de Esqueletos en el punto objetivo.</td></tr>
        <tr><td>Murciélago</td><td>Invoca un enjambre de Murciélagos voladores en el punto objetivo.</td></tr>
        <tr><td>Overgrowth</td><td>Atrapa los edificios en su radio haciéndolos invisibles e invulnerables durante un tiempo.</td></tr>
        <tr><td>Bloque de Hielo</td><td>Inmoviliza un único objetivo — tropa, Héroe o edificio — dentro de un bloque de hielo.</td></tr>
        <tr><td>Furioso</td><td>El hechizo Oscuro más reciente; enfurece a las tropas en su radio para que prioricen específicamente las Defensas durante un periodo.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        El momento en que lanzas un hechizo importa tanto como cuál eliges: la Furia rinde mucho más cuando las tropas ya están agrupadas sobre un objetivo de valor, no en el instante en que se despliegan; el Veneno es mucho más efectivo lanzado directamente sobre las tropas del Castillo del Clan enemigo que sobre terreno vacío, ya que un defensor envenenado sin nada que combatir simplemente sale de la nube.
      </div>
`,
  fr: `
      <h1>Bâtiments militaires, troupes et sorts</h1>
      <div class="hazard"></div>
      <p class="lead">Ton armée, c'est ce que tu emmènes à l'attaque : savoir ce que fait chaque troupe et chaque sort est la base pour construire une composition qui fonctionne, pas seulement pour les reconnaître dans une rediffusion.</p>

      <h2>Bâtiments militaires</h2>
      <div class="table-wrap"><table>
        <tr><th>Bâtiment</th><th>Rôle</th></tr>
        <tr><td>Camp d'Armée</td><td>Héberge les troupes entraînées (place de logement) ; le seul bâtiment militaire constructible en plusieurs exemplaires.</td></tr>
        <tr><td>Caserne</td><td>Entraîne les troupes d'Elixir ; l'améliorer débloque de nouveaux types de troupes.</td></tr>
        <tr><td>Caserne Sombre</td><td>Entraîne les troupes de Dark Elixir.</td></tr>
        <tr><td>Laboratoire</td><td>Améliore le niveau de puissance des troupes, sorts et Machines de Siège — le bâtiment le plus systématiquement priorisé du jeu.</td></tr>
        <tr><td>Fabrique de Sorts</td><td>Prépare les sorts d'Elixir.</td></tr>
        <tr><td>Fabrique de Sorts Sombres</td><td>Prépare les sorts Sombres.</td></tr>
        <tr><td>Atelier de Siège</td><td>Construit les Machines de Siège ; débloqué à l'HDV12.</td></tr>
        <tr><td>Maison des Familiers</td><td>Héberge les Familiers, chacun associé à un Héros.</td></tr>
        <tr><td>Forge</td><td>Forge et améliore l'Équipement de Héros avec du Minerai.</td></tr>
        <tr><td>Hero Hall</td><td>Le centre qui débloque chaque Héros à mesure qu'il est amélioré.</td></tr>
      </table></div>

      <h2>Troupes d'Elixir (entraînées à la Caserne)</h2>
      <div class="table-wrap"><table>
        <tr><th>Troupe</th><th>Rôle</th></tr>
        <tr><td>Barbare</td><td>Corps à corps bon marché et rapide ; bon pour absorber les dégâts et nettoyer les petits bâtiments.</td></tr>
        <tr><td>Archère</td><td>Dégâts à distance bon marché, sans zone ; utile pour sniper hors de portée défensive.</td></tr>
        <tr><td>Géant</td><td>Tank terrestre à haute vie qui cible d'abord les défenses.</td></tr>
        <tr><td>Gobelin</td><td>Rapide, priorise les bâtiments de ressources — la troupe classique de farming.</td></tr>
        <tr><td>Casseur de Murs</td><td>Unité suicide infligeant des dégâts bonus massifs aux Murs, ouvrant des compartiments pour le reste de l'armée.</td></tr>
        <tr><td>Ballon</td><td>Volant lent qui cible les défenses ; fort contre les bases à faible couverture antiaérienne.</td></tr>
        <tr><td>Sorcier</td><td>Lanceur à distance à dégâts de zone, efficace contre des troupes ou bâtiments regroupés.</td></tr>
        <tr><td>Guérisseuse</td><td>Volante qui n'attaque pas, soigne en continu une troupe terrestre désignée.</td></tr>
        <tr><td>Dragon</td><td>Volant polyvalent à dégâts de zone touchant terre et air.</td></tr>
        <tr><td>P.E.K.K.A</td><td>Corps à corps lourd à cible unique avec une vie très élevée, sans zone.</td></tr>
        <tr><td>Bébé Dragon</td><td>Volant à dégâts de zone avec bonus contre les cibles aériennes.</td></tr>
        <tr><td>Mineur</td><td>Creuse sous terre pour contourner certaines défenses et Murs avant de refaire surface ; dégâts de zone.</td></tr>
        <tr><td>Dragon Électrique</td><td>Volant à dégâts de zone en éclair chaîné vers les cibles proches.</td></tr>
        <tr><td>Yeti</td><td>Tank terrestre qui fait apparaître de petits « Yetimites » en subissant des dégâts.</td></tr>
        <tr><td>Chevalier Dragon</td><td>Volant à haute vie et fort dégâts qui priorise avant tout les défenses ; explose à sa mort.</td></tr>
        <tr><td>Titan Électrique</td><td>Unité corps à corps terre/air à très haute vie avec une aura électrique constante et des attaques électriques étourdissantes.</td></tr>
        <tr><td>Cavalier des Racines</td><td>Troupe terrestre à haute vie qui brise naturellement les Murs en se déplaçant, rendant les Casseurs de Murs inutiles ; cible les défenses.</td></tr>
        <tr><td>Lanceur</td><td>Troupe à distance qui projette des projectiles ; bons dégâts mais vulnérable sans tanks devant.</td></tr>
        <tr><td>Meteor Golem</td><td>La troupe d'Elixir la plus haute actuellement ; se divise et projette une partie d'elle-même sur la cible pour un lourd dégât de zone.</td></tr>
      </table></div>

      <h2>Troupes de Dark Elixir (entraînées à la Caserne Sombre)</h2>
      <div class="table-wrap"><table>
        <tr><th>Troupe</th><th>Rôle</th></tr>
        <tr><td>Minion</td><td>Unité d'essaim volante bon marché, rapide et fragile.</td></tr>
        <tr><td>Cavalier Sanglier</td><td>Troupe terrestre rapide qui saute par-dessus les Murs et cible directement les défenses.</td></tr>
        <tr><td>Valkyrie</td><td>Troupe corps à corps qui tourne sur elle-même pour toucher plusieurs cibles adjacentes.</td></tr>
        <tr><td>Golem</td><td>Tank terrestre à vie massive qui se divise en deux « Golemites » plus faibles à sa mort.</td></tr>
        <tr><td>Sorcière</td><td>Lanceuse à distance qui invoque en continu des Squelettes à ses côtés.</td></tr>
        <tr><td>Chien de Lave</td><td>Tank volant à vie énorme qui attire les tirs de la Défense Antiaérienne ; se divise en « Petits de Lave » à sa mort.</td></tr>
        <tr><td>Bowler</td><td>Troupe à distance dont les tirs rebondissent sur plusieurs cibles alignées — forte contre des Murs en ligne.</td></tr>
        <tr><td>Golem de Glace</td><td>Tank moins cher et plus lent que le Golem ; gèle brièvement les ennemis proches à sa mort.</td></tr>
        <tr><td>Chasseur de Têtes</td><td>Troupe à distance qui peut sauter et cible spécifiquement les Héros ennemis pour les achever.</td></tr>
        <tr><td>Apprenti Warden</td><td>Lanceur de soutien avec une attaque à distance plus une aura passive augmentant l'endurance des troupes proches.</td></tr>
        <tr><td>Druide</td><td>Unité de soutien qui n'attaque pas, fait rebondir des soins entre les troupes proches, puis se transforme en Ours agressif une fois suffisamment provoquée.</td></tr>
        <tr><td>Fournaise</td><td>Troupe stationnaire qui fait apparaître en continu de petites « Flammèches » infligeant des dégâts sur la durée aux bâtiments.</td></tr>
        <tr><td>Sorcière des Ruines</td><td>La troupe Sombre la plus récente ; se déplace vers les décombres de bâtiments détruits, les absorbe et invoque un combattant (« Chevalier des Ruines ») à partir des débris.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Les « Super Troupes » (variantes temporaires boostées comme Super Barbare, Super Sorcier, Super Mineur) s'activent avec du Dark Elixir pour un nombre limité de jours — une bonne façon d'essayer une version plus forte d'une troupe familière avant d'investir des ressources de Laboratoire ailleurs.
      </div>

      <h2>Sorts d'Elixir (préparés à la Fabrique de Sorts)</h2>
      <div class="table-wrap"><table>
        <tr><th>Sort</th><th>Fonction</th></tr>
        <tr><td>Foudre</td><td>Dégâts instantanés sur une petite zone — bon pour sniper une défense exposée.</td></tr>
        <tr><td>Soin</td><td>Soigne dans le temps les troupes terrestres dans son rayon.</td></tr>
        <tr><td>Rage</td><td>Augmente dégâts et vitesse des troupes dans son rayon pendant une durée.</td></tr>
        <tr><td>Saut</td><td>Permet aux troupes terrestres de traverser les Murs comme s'ils n'existaient pas, pendant une durée.</td></tr>
        <tr><td>Gel</td><td>Gèle défenses ou troupes sur place pendant une durée.</td></tr>
        <tr><td>Clonage</td><td>Crée des copies temporaires des troupes présentes dans son rayon.</td></tr>
        <tr><td>Invisibilité</td><td>Rend les troupes ciblées impossibles à cibler par les défenses pendant quelques secondes.</td></tr>
        <tr><td>Rappel</td><td>Retire du champ de bataille les troupes déployées pour les redéployer plus tard.</td></tr>
        <tr><td>Résurrection</td><td>Ressuscite les troupes tombées sur le champ de bataille.</td></tr>
        <tr><td>Totem</td><td>Dépose un totem à haute vie qui distrait défenses terrestres et aériennes pendant une période prolongée, sans déclencher les pièges ni les troupes du Château de Clan.</td></tr>
      </table></div>

      <h2>Sorts Sombres (préparés à la Fabrique de Sorts Sombres)</h2>
      <div class="table-wrap"><table>
        <tr><th>Sort</th><th>Fonction</th></tr>
        <tr><td>Poison</td><td>Nuage de dégâts sur la durée qui ralentit aussi le mouvement et la vitesse d'attaque ennemis.</td></tr>
        <tr><td>Tremblement de Terre</td><td>Dégâts en pourcentage aux bâtiments uniquement (se cumule avec plusieurs lancers).</td></tr>
        <tr><td>Hâte</td><td>Augmente la vitesse de déplacement (pas d'attaque) des troupes dans son rayon.</td></tr>
        <tr><td>Squelette</td><td>Invoque un groupe de Squelettes à l'emplacement ciblé.</td></tr>
        <tr><td>Chauve-souris</td><td>Invoque un essaim de Chauves-souris volantes à l'emplacement ciblé.</td></tr>
        <tr><td>Overgrowth</td><td>Piège les bâtiments dans son rayon, les rendant invisibles et invulnérables pendant une durée.</td></tr>
        <tr><td>Bloc de Glace</td><td>Immobilise une cible unique — troupe, Héros ou bâtiment — dans un bloc de glace.</td></tr>
        <tr><td>Enragé</td><td>Le sort Sombre le plus récent ; enrage les troupes dans son rayon pour qu'elles ciblent spécifiquement les Défenses pendant une période.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Le moment où tu lances un sort compte autant que le choix du sort : la Rage rapporte bien plus une fois les troupes déjà regroupées sur une cible de valeur, pas à l'instant du déploiement ; le Poison est bien plus efficace lancé directement sur les troupes du Château de Clan ennemi que sur du terrain vide, car un défenseur empoisonné sans rien à combattre sort simplement du nuage.
      </div>
`
};

/* Contenuto tradotto del capitolo — Clash of Clans / 05 Heroes, Hero Equipment, Pets & Siege Machines.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Eroi, equipaggiamento, pet e macchine d'assedio</h1>
      <div class="hazard"></div>
      <p class="lead">Eroi, equipaggiamento e pet sono il moltiplicatore più forte di un attacco: a differenza delle truppe normali non si consumano, e un eroe forte con l'equip giusto vale più di livelli extra su tutto il resto.</p>

      <h2>Eroi (6 attuali)</h2>
      <div class="table-wrap"><table>
        <tr><th>Eroe</th><th>Ruolo</th></tr>
        <tr><td>Barbarian King</td><td>Eroe tank melee; l'abilità richiama rinforzi Barbari.</td></tr>
        <tr><td>Archer Queen</td><td>Eroe DPS a distanza; l'abilità dà invisibilità temporanea con una raffica di danno.</td></tr>
        <tr><td>Grand Warden</td><td>Eroe di supporto; in modalità terrestre dà un'aura di buff ad area, può passare in modalità volante e dare invulnerabilità temporanea alle truppe vicine.</td></tr>
        <tr><td>Royal Champion</td><td>A distanza, molto mobile, ottima per ripulire difese e trappole a distanza; l'abilità schiera uno scudo che cerca bersagli.</td></tr>
        <tr><td>Minion Prince</td><td>Eroe aereo/di supporto legato al Dark Elixir; l'abilità include danno ad area e buff alle truppe Dark vicine. La community lo tratta più come "secondo eroe" o rifinitore che come apertura ideale contro una base fresca.</td></tr>
        <tr><td>Dragon Duke</td><td>L'eroe più recente, sbloccato a Hero Hall 9 (TH15). Un secondo eroe volante che diventa "infuriato" — grande bonus di danno e meno danno dalle trappole — proprio quando non ci sono altre truppe volanti amiche vicine: uno stile da lupo solitario, non da inserire in un grande esercito aereo.</td></tr>
      </table></div>

      <h2>Equipaggiamento Eroi</h2>
      <p>L'Equipaggiamento Eroi si costruisce e potenzia al <strong>Fabbro</strong> usando il <strong>Minerale</strong>, e ogni Eroe può indossare due pezzi contemporaneamente, scelti dal proprio pool sbloccato.</p>
      <p>Esistono due rarità:</p>
      <ul>
        <li><strong>Equipaggiamento Comune</strong> — sbloccato potenziando il Fabbro stesso.</li>
        <li><strong>Equipaggiamento Epico</strong> — sbloccato tramite eventi speciali (di solito legati al Gold Pass stagionale); generalmente più forte e più incisivo sullo stile di gioco.</li>
      </ul>
      <p>Il Minerale ha tre livelli di rarità crescente — <strong>Minerale Splendente</strong> (usato a tutti i livelli), <strong>Minerale Lucente</strong> (serve per i livelli chiave di entrambe le rarità) e <strong>Minerale Stellare</strong> (il più raro, per i livelli massimi dell'Epico) — guadagnati soprattutto da Star Bonus e guerre di clan. A differenza degli upgrade di edificio, i potenziamenti del Fabbro si completano all'istante appena c'è abbastanza Minerale.</p>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Il consenso della community è che da Municipio 15 in su la qualità dell'Equipaggiamento Eroi conta almeno quanto i livelli grezzi delle truppe. Un esercito al massimo può comunque fallire un attacco se gli Eroi schierati hanno equip debole o mal abbinato: pianifica la spesa del Minerale con la stessa attenzione degli upgrade di Laboratorio.
      </div>

      <h2>Pet (ospitati nella Casa dei Pet)</h2>
      <p>Ogni Pet si abbina uno a uno con un Eroe, attivo solo mentre quell'Eroe è schierato.</p>
      <div class="table-wrap"><table>
        <tr><th>Pet</th><th>Ruolo</th></tr>
        <tr><td>L.A.S.S.I</td><td>Melee veloce e a bassa vita che può saltare le Mura.</td></tr>
        <tr><td>Gufo Elettrico</td><td>Rimbalza attacchi elettrici tra più bersagli, orientato agli edifici.</td></tr>
        <tr><td>Yak Possente</td><td>Sfonda le Mura per aprire strade all'esercito.</td></tr>
        <tr><td>Unicorno</td><td>Cura in continuo il suo Eroe abbinato.</td></tr>
        <tr><td>Frosty</td><td>Congela e rallenta i nemici con il fiato gelido, rilascia minion in autonomia.</td></tr>
        <tr><td>Diggy</td><td>Scava sottoterra e riemerge vicino al bersaglio per attaccare.</td></tr>
        <tr><td>Lucertola Velenosa</td><td>Sputa tossina che rallenta e danneggia i nemici nel tempo.</td></tr>
        <tr><td>Fenice</td><td>Rianima il suo Eroe abbinato a vita ridotta se viene messo KO.</td></tr>
        <tr><td>Volpe Spirito</td><td>Dà invisibilità breve a sé stessa e al suo Eroe.</td></tr>
        <tr><td>Gelatina Furiosa</td><td>Costringe il suo Eroe a puntare solo le Difese per un periodo.</td></tr>
        <tr><td>Sneezy</td><td>Genera periodicamente minion che danneggiano gli edifici; diventa un cacciatore di difese a corto raggio e alto DPS se il suo Eroe viene messo KO.</td></tr>
        <tr><td>Corvo Avido</td><td>Danno bonus specifico contro gli Edifici Risorsa — l'unico Pet specializzato nel colpire l'economia nemica.</td></tr>
      </table></div>

      <h2>Macchine d'assedio (costruite in Officina)</h2>
      <p>Ogni Macchina d'Assedio porta le truppe del Castello del Clan in campo in un modo diverso.</p>
      <div class="table-wrap"><table>
        <tr><th>Macchina</th><th>Funzione</th></tr>
        <tr><td>Distruttore di Mura</td><td>Avanza verso il Municipio sfondando Mura ed edifici, poi rilascia il carico.</td></tr>
        <tr><td>Dirigibile da Battaglia</td><td>Vola sopra le difese di terra, portando le truppe in profondità dietro la prima linea.</td></tr>
        <tr><td>Rullo d'Assalto</td><td>Punta e passa sopra gli edifici difensivi invece di puntare dritto al Municipio.</td></tr>
        <tr><td>Caserma d'Assedio</td><td>Resta fuori dalla base e rilascia truppe periodicamente nel tempo.</td></tr>
        <tr><td>Lanciatronchi</td><td>Spara tronchi che rotolano verso il Municipio, danneggiando le strutture sul percorso.</td></tr>
        <tr><td>Lanciafiamme d'Assedio</td><td>Stazionario, lancia palle di fuoco sulle difese a distanza invece di trasportare truppe.</td></tr>
        <tr><td>Trapano da Battaglia</td><td>Scava un percorso attraverso gli ostacoli verso l'area bersaglio.</td></tr>
        <tr><td>Lanciatruppe</td><td>Lancia le truppe del Castello del Clan direttamente verso l'area bersaglio.</td></tr>
        <tr><td>Carro Alato</td><td>Macchina d'assedio aerea che rilascia "barili" di truppe di rinforzo a metà battaglia, a supporto delle spinte aeree.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Non schierare l'Eroe più forte per primo per abitudine: fallo in base al ruolo che serve in quell'attacco specifico. Un Grand Warden in modalità volante che protegge il resto dell'esercito vale spesso più di un Barbarian King mandato avanti da solo.
      </div>
    `,
  es: `
      <h1>Héroes, Equipo de Héroe, mascotas y máquinas de asedio</h1>
      <div class="hazard"></div>
      <p class="lead">Héroes, equipo y mascotas son el multiplicador más fuerte de un ataque: a diferencia de las tropas normales no se consumen, y un héroe fuerte con el equipo correcto vale más que niveles extra en todo lo demás.</p>

      <h2>Héroes (6 actuales)</h2>
      <div class="table-wrap"><table>
        <tr><th>Héroe</th><th>Rol</th></tr>
        <tr><td>Barbarian King</td><td>Héroe tanque cuerpo a cuerpo; su habilidad invoca refuerzos Bárbaros.</td></tr>
        <tr><td>Archer Queen</td><td>Héroe DPS a distancia; su habilidad da invisibilidad temporal con una ráfaga de daño.</td></tr>
        <tr><td>Grand Warden</td><td>Héroe de apoyo; en modo terrestre da un aura de bono en área, puede pasar a modo volador y dar invulnerabilidad temporal a las tropas cercanas.</td></tr>
        <tr><td>Royal Champion</td><td>A distancia, muy móvil, ideal para limpiar defensas y trampas desde lejos; su habilidad despliega un escudo buscador.</td></tr>
        <tr><td>Minion Prince</td><td>Héroe aéreo/de apoyo ligado al Dark Elixir; su habilidad incluye daño en área y bonos a las tropas Oscuras cercanas. La comunidad lo trata más como "segundo héroe" o rematador que como apertura ideal contra una base fresca.</td></tr>
        <tr><td>Dragon Duke</td><td>El héroe más reciente, desbloqueado en Hero Hall 9 (TH15). Un segundo héroe volador que se "enfurece" — gran bono de daño y menos daño de trampas — precisamente cuando no hay otras tropas voladoras aliadas cerca: un estilo lobo solitario, no para integrar en un gran ejército aéreo.</td></tr>
      </table></div>

      <h2>Equipo de Héroe</h2>
      <p>El Equipo de Héroe se construye y mejora en la <strong>Herrería</strong> usando <strong>Mineral</strong>, y cada Héroe puede llevar dos piezas a la vez, elegidas de su pool desbloqueado.</p>
      <p>Existen dos rarezas:</p>
      <ul>
        <li><strong>Equipo Común</strong> — se desbloquea mejorando la propia Herrería.</li>
        <li><strong>Equipo Épico</strong> — se desbloquea mediante eventos especiales (normalmente ligados al Gold Pass estacional); generalmente más fuerte y más determinante para el estilo de juego.</li>
      </ul>
      <p>El Mineral tiene tres niveles de rareza creciente — <strong>Mineral Brillante</strong> (usado en todos los niveles), <strong>Mineral Luminoso</strong> (necesario para los niveles clave de ambas rarezas) y <strong>Mineral Estelar</strong> (el más raro, para los niveles máximos del Épico) — ganados sobre todo con Star Bonus y guerras de clan. A diferencia de las mejoras de edificios, las mejoras de la Herrería se completan al instante en cuanto hay suficiente Mineral.</p>

      <div class="box box-adv">
        <span class="box-title">Avanzado</span>
        El consenso de la comunidad es que desde Ayuntamiento 15 en adelante, la calidad del Equipo de Héroe importa al menos tanto como los niveles brutos de las tropas. Un ejército al máximo puede seguir fallando un ataque si los Héroes desplegados llevan equipo débil o mal combinado: planifica el gasto de Mineral con la misma atención que las mejoras de Laboratorio.
      </div>

      <h2>Mascotas (alojadas en la Casa de Mascotas)</h2>
      <p>Cada Mascota se empareja uno a uno con un Héroe, activa solo mientras ese Héroe está desplegado.</p>
      <div class="table-wrap"><table>
        <tr><th>Mascota</th><th>Rol</th></tr>
        <tr><td>L.A.S.S.I</td><td>Mascota cuerpo a cuerpo rápida y de poca vida que puede saltar los Muros.</td></tr>
        <tr><td>Búho Eléctrico</td><td>Rebota ataques eléctricos entre varios objetivos, centrado en edificios.</td></tr>
        <tr><td>Yak Poderoso</td><td>Rompe Muros para abrir caminos al ejército.</td></tr>
        <tr><td>Unicornio</td><td>Cura de forma continua a su Héroe emparejado.</td></tr>
        <tr><td>Frosty</td><td>Congela y ralentiza enemigos con su aliento helado, liberando minions por su cuenta.</td></tr>
        <tr><td>Diggy</td><td>Se entierra y sale cerca de su objetivo para atacar.</td></tr>
        <tr><td>Lagarto Venenoso</td><td>Escupe toxina que ralentiza y daña a los enemigos con el tiempo.</td></tr>
        <tr><td>Fénix</td><td>Reanima a su Héroe emparejado con vida reducida si ese Héroe es derribado.</td></tr>
        <tr><td>Zorro Espíritu</td><td>Da invisibilidad breve a sí mismo y a su Héroe.</td></tr>
        <tr><td>Gelatina Furiosa</td><td>Obliga a su Héroe a centrarse exclusivamente en las Defensas durante un periodo.</td></tr>
        <tr><td>Sneezy</td><td>Genera minions periódicamente que dañan edificios; se convierte en cazador de defensas de corto alcance y alto DPS si su Héroe es derribado.</td></tr>
        <tr><td>Cuervo Codicioso</td><td>Daño bonus específico contra Edificios de Recursos — la única Mascota especializada en golpear la economía enemiga.</td></tr>
      </table></div>

      <h2>Máquinas de asedio (construidas en el Taller)</h2>
      <p>Cada Máquina de Asedio lleva las tropas del Castillo del Clan al campo de batalla de una forma distinta.</p>
      <div class="table-wrap"><table>
        <tr><th>Máquina</th><th>Función</th></tr>
        <tr><td>Destructor de Muros</td><td>Avanza hacia el Ayuntamiento rompiendo Muros/edificios, luego libera su carga.</td></tr>
        <tr><td>Dirigible de Batalla</td><td>Vuela por encima de las defensas terrestres, entregando tropas en profundidad tras la primera línea.</td></tr>
        <tr><td>Aplastador de Piedra</td><td>Apunta y pasa por encima de los edificios defensivos en vez de ir directo al Ayuntamiento.</td></tr>
        <tr><td>Cuartel de Asedio</td><td>Se queda fuera de la base y libera tropas periódicamente con el tiempo.</td></tr>
        <tr><td>Lanzatroncos</td><td>Dispara troncos que ruedan hacia el Ayuntamiento, dañando estructuras en el camino.</td></tr>
        <tr><td>Lanzallamas de Asedio</td><td>Estacionario, lanza bolas de fuego a las defensas desde la distancia en vez de transportar tropas.</td></tr>
        <tr><td>Taladro de Batalla</td><td>Excava un camino a través de obstáculos hacia el área objetivo.</td></tr>
        <tr><td>Lanzatropas</td><td>Lanza las tropas del Castillo del Clan directamente hacia el área objetivo.</td></tr>
        <tr><td>Carro Aéreo</td><td>Máquina de asedio aérea que suelta "barriles" de tropas de refuerzo a mitad de batalla, apoyando los empujes aéreos.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        No despliegues a tu Héroe más fuerte primero por costumbre: despliega según el rol que necesite ese ataque concreto. Un Grand Warden en modo volador protegiendo al resto del ejército suele valer más que un Barbarian King enviado solo.
      </div>
`,
  fr: `
      <h1>Héros, Équipement de Héros, familiers et machines de siège</h1>
      <div class="hazard"></div>
      <p class="lead">Héros, équipement et familiers sont le multiplicateur le plus puissant d'une attaque : contrairement aux troupes classiques, ils ne sont pas consommés, et un héros fort avec le bon équipement vaut plus que des niveaux supplémentaires sur tout le reste.</p>

      <h2>Héros (6 actuellement)</h2>
      <div class="table-wrap"><table>
        <tr><th>Héros</th><th>Rôle</th></tr>
        <tr><td>Barbarian King</td><td>Héros tank corps à corps ; son aptitude invoque des renforts de Barbares.</td></tr>
        <tr><td>Archer Queen</td><td>Héros DPS à distance ; son aptitude donne une invisibilité temporaire avec une salve de dégâts.</td></tr>
        <tr><td>Grand Warden</td><td>Héros de soutien ; en mode terrestre confère une aura de bonus en zone, peut passer en mode volant et rendre les troupes proches temporairement invulnérables.</td></tr>
        <tr><td>Royal Champion</td><td>À distance, très mobile, idéal pour nettoyer défenses et pièges à distance ; son aptitude déploie un bouclier chercheur.</td></tr>
        <tr><td>Minion Prince</td><td>Héros aérien/de soutien à saveur Dark Elixir ; son aptitude inclut des dégâts de zone et des bonus aux troupes Sombres proches. La communauté le considère plutôt comme un « second héros » ou un finisseur que comme l'ouverture idéale contre une base fraîche.</td></tr>
        <tr><td>Dragon Duke</td><td>Le héros le plus récent, débloqué à Hero Hall 9 (HDV15). Un second héros volant qui devient « enragé » — gros bonus de dégâts et dégâts de pièges réduits — précisément quand aucune autre troupe volante alliée n'est proche : un style loup solitaire, pas à intégrer dans une grande armée aérienne.</td></tr>
      </table></div>

      <h2>Équipement de Héros</h2>
      <p>L'Équipement de Héros se construit et s'améliore à la <strong>Forge</strong> avec du <strong>Minerai</strong>, et chaque Héros peut porter deux pièces à la fois, choisies dans son pool débloqué.</p>
      <p>Deux raretés existent :</p>
      <ul>
        <li><strong>Équipement Commun</strong> — débloqué en améliorant la Forge elle-même.</li>
        <li><strong>Équipement Épique</strong> — débloqué via des événements spéciaux (généralement liés au Gold Pass saisonnier) ; généralement plus fort et plus déterminant pour le style de jeu.</li>
      </ul>
      <p>Le Minerai existe en trois paliers de rareté croissante — le <strong>Minerai Brillant</strong> (utilisé à tous les niveaux), le <strong>Minerai Luisant</strong> (nécessaire aux niveaux clés des deux raretés) et le <strong>Minerai Étoilé</strong> (le plus rare, pour les paliers ultimes de l'Épique) — obtenus surtout via les Star Bonus et les guerres de clan. Contrairement aux améliorations de bâtiments, les améliorations de la Forge se terminent instantanément dès qu'il y a assez de Minerai.</p>

      <div class="box box-adv">
        <span class="box-title">Avancé</span>
        Le consensus de la communauté est qu'à partir de l'Hôtel de Ville 15, la qualité de l'Équipement de Héros compte au moins autant que les niveaux bruts des troupes. Une armée maximisée peut encore échouer une attaque si les Héros déployés ont un équipement faible ou mal assorti : planifie tes dépenses de Minerai avec autant de soin que les améliorations de Laboratoire.
      </div>

      <h2>Familiers (hébergés à la Maison des Familiers)</h2>
      <p>Chaque Familier est associé un pour un à un Héros, actif seulement tant que ce Héros est déployé.</p>
      <div class="table-wrap"><table>
        <tr><th>Familier</th><th>Rôle</th></tr>
        <tr><td>L.A.S.S.I</td><td>Familier corps à corps rapide et à faible vie qui peut sauter par-dessus les Murs.</td></tr>
        <tr><td>Chouette Électrique</td><td>Fait rebondir des attaques électriques entre plusieurs cibles, orientée bâtiments.</td></tr>
        <tr><td>Yak Puissant</td><td>Défonce les Murs pour ouvrir des passages à l'armée.</td></tr>
        <tr><td>Licorne</td><td>Soigne en continu son Héros associé.</td></tr>
        <tr><td>Frosty</td><td>Gèle et ralentit les ennemis avec son souffle glacial, relâchant des minions de sa propre initiative.</td></tr>
        <tr><td>Diggy</td><td>Creuse sous terre et remonte près de sa cible pour attaquer.</td></tr>
        <tr><td>Lézard Empoisonné</td><td>Crache une toxine qui ralentit et endommage les ennemis dans le temps.</td></tr>
        <tr><td>Phénix</td><td>Ressuscite son Héros associé avec des PV réduits si ce Héros est mis KO.</td></tr>
        <tr><td>Renard Esprit</td><td>Accorde une brève invisibilité à lui-même et à son Héros.</td></tr>
        <tr><td>Gelée Enragée</td><td>Force son Héros à se concentrer exclusivement sur les Défenses pendant une période.</td></tr>
        <tr><td>Sneezy</td><td>Fait apparaître périodiquement des minions qui endommagent les bâtiments ; devient un chasseur de défenses à courte portée et haut DPS si son Héros est mis KO.</td></tr>
        <tr><td>Corbeau Avide</td><td>Dégâts bonus spécifiquement contre les Bâtiments de Ressources — le seul Familier spécialisé pour frapper l'économie ennemie.</td></tr>
      </table></div>

      <h2>Machines de siège (construites à l'Atelier)</h2>
      <p>Chaque Machine de Siège emmène les troupes du Château de Clan sur le champ de bataille d'une façon différente.</p>
      <div class="table-wrap"><table>
        <tr><th>Machine</th><th>Fonction</th></tr>
        <tr><td>Broyeur de Murs</td><td>Avance vers l'Hôtel de Ville en détruisant Murs/bâtiments, puis libère sa cargaison.</td></tr>
        <tr><td>Dirigeable de Combat</td><td>Survole entièrement les défenses terrestres, livrant les troupes loin derrière la ligne de front.</td></tr>
        <tr><td>Concasseur de Pierre</td><td>Cible et roule sur les bâtiments défensifs plutôt que de foncer droit vers l'Hôtel de Ville.</td></tr>
        <tr><td>Caserne de Siège</td><td>Reste hors de la base et libère des troupes périodiquement dans le temps.</td></tr>
        <tr><td>Lance-Rondins</td><td>Tire des rondins qui roulent vers l'Hôtel de Ville, endommageant les structures sur leur passage.</td></tr>
        <tr><td>Lance-Flammes de Siège</td><td>Stationnaire, lance des boules de feu sur les défenses à distance au lieu de transporter des troupes.</td></tr>
        <tr><td>Foreuse de Combat</td><td>Creuse un chemin à travers les obstacles vers la zone cible.</td></tr>
        <tr><td>Lance-Troupes</td><td>Lance directement les troupes du Château de Clan vers la zone cible.</td></tr>
        <tr><td>Chariot Aérien</td><td>Machine de siège aérienne qui largue des « barils » de troupes de renfort en pleine bataille, en soutien des poussées aériennes.</td></tr>
      </table></div>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Ne déploie pas ton Héros le plus fort en premier par habitude : déploie selon le rôle dont cette attaque précise a besoin. Un Grand Warden en mode volant protégeant le reste de l'armée vaut souvent plus qu'un Barbarian King envoyé seul.
      </div>
`
};

/* Contenuto tradotto del capitolo — Whiteout Survival / 05 Hero Skills, Gear & Squad Composition.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Abilità, equip e squadre</h1>
      <div class="hazard"></div>

      <h2>Due famiglie di abilità</h2>
      <p>Questo è il meccanismo eroe più importante da capire bene, perché è uno dei punti di confusione più frequenti tra i giocatori:</p>
      <ul>
        <li><strong>Abilità Esplorazione</strong> (fino a 3, solo eroi) — abilità attive usate in battaglie che coinvolgono solo eroi: la scheda Esplorazione, l'Arena e la modalità "Viaggio dell'Eroe" del Faro. Nessuna truppa è coinvolta; le battaglie sono 5 eroi contro 5 eroi, giocabili in automatico o manualmente.</li>
        <li><strong>Abilità Spedizione</strong> (fino a 3, per lo più buff passivi alle truppe) — attive solo quando gli eroi guidano truppe: marce sulla mappa mondo, rally (inclusi rally contro boss), raccolta risorse, o eventi città-contro-città e di Stato. Gli eroi di sotto-classe Costruzione/Crescita hanno abilità Spedizione che potenziano l'economia cittadina anche quando non sono schierati in combattimento.</li>
      </ul>
      <p>Entrambe le famiglie di abilità si potenziano con Manuali Abilità della rarità corrispondente (gli eroi Rari richiedono manuali Rari, e così via, con pool di manuali separati per ciascuna famiglia).</p>

      <h2>Equip Eroe (Equip Esclusivo / Arma Speciale)</h2>
      <p>Una volta che un eroe è completamente stellato, si sblocca uno slot di <strong>Equip Esclusivo ("Arma Speciale")</strong>, creato e potenziato con i <strong>Widget Eroe</strong> (e, per gli eroi Mitici spinti oltre il tetto normale, le <strong>Pietre dell'Essenza</strong>). Questo equip potenzia le statistiche dell'eroe stesso più bonus "Comando" a tutte le truppe, e sblocca due abilità bonus aggiuntive man mano che viene potenziato. È un sistema distinto dall'<strong>Equip del Capo</strong> (capitolo 8), indossato dall'avatar del proprio Capo e che potenzia tutte le truppe indipendentemente da quali eroi le guidano: i due sistemi sono facili da confondere ma sono meccanicamente separati.</p>

      <h2>Composizione delle squadre</h2>
      <ul>
        <li><strong>Squadre da Spedizione</strong> (marce, rally): composte da un eroe Fanteria + uno Lance + uno Tiratori, ciascuno alla guida del tipo di truppa corrispondente, per sfruttare appieno il ciclo di contro Fanteria→Lance→Tiratori→Fanteria. Un rapporto d'attacco spesso citato è circa 50% Fanteria / 20% Lance / 30% Tiratori; un rapporto difensivo/guarnigione tende più verso 60% Fanteria / 40% Lance / 0% Tiratori, dato che i Tiratori contribuiscono poco al conteggio delle uccisioni in guarnigione.</li>
        <li><strong>Meccanica del capitano di rally:</strong> chi avvia un rally sceglie la squadra di 3 eroi le cui abilità Spedizione determinano i bonus concessi a tutti coloro che si uniscono — fino a 9 tipi di buff impilati. Questo rende "chi guida il rally" una decisione strategica distinta rispetto a una normale composizione da marcia in solitaria.</li>
        <li><strong>Battaglie di Esplorazione</strong> (scheda Esplorazione, Arena, Viaggio dell'Eroe): formazioni da 5 eroi, nessuna truppa coinvolta.</li>
        <li><strong>Difesa in guarnigione:</strong> un ruolo eroe separato per presidiare/difendere un edificio; alcuni eroi sono specificamente tarati per questo ruolo piuttosto che per l'attacco.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Nota F2P</span>
        L'Ordine del Capo (tramite la Casa del Capo) e l'Equip/Amuleti del Capo (capitolo 8) <strong>non</strong> sono sistemi specifici degli eroi, anche se è facile confonderli con la progressione eroi. L'Ordine del Capo potenzia temporaneamente tutta la città; Equip e Amuleti del Capo potenziano tutte le truppe tramite l'avatar del proprio Capo, indipendentemente da quali eroi guidano una data squadra.
      </div>

      <p class="sentinel-hint">Quando un Manuale Abilità o un pacchetto di Equip Eroe finisce di essere creato, la notifica passa spesso inosservata se sei lontano dal telefono: imposta <strong>Sentinel</strong> su parole come <code>hero</code> o <code>gear</code> per non perdere il momento giusto per assegnarlo. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Non confondere Abilità Esplorazione (solo eroi) con Abilità Spedizione (con truppe): decidono in modalità completamente diverse.</li>
        <li>Scegli sempre con cura chi guida un rally: la sua squadra da 3 eroi determina i buff per tutti i partecipanti.</li>
        <li>Costruisci prima l'Equip Esclusivo dell'eroe che guida più spesso le tue marce e i tuoi rally.</li>
      </ul>
    `,
  es: `
      <h1>Habilidades de héroe, equipo y composición de escuadras</h1>
      <div class="hazard"></div>

      <h2>Dos familias de habilidades</h2>
      <p>Esta es la mecánica de héroe más importante que hay que entender bien, ya que es uno de los puntos de confusión más frecuentes entre los jugadores:</p>
      <ul>
        <li><strong>Habilidades de Exploración</strong> (hasta 3, solo héroes) — habilidades activas usadas en batallas solo de héroes: la pestaña Exploración, la Arena y el modo "Viaje del Héroe" del Faro. No hay tropas implicadas; las batallas son 5 héroes contra 5 héroes, jugables en automático o manualmente.</li>
        <li><strong>Habilidades de Expedición</strong> (hasta 3, mayormente bonos pasivos a tropas) — activas solo cuando los héroes lideran tropas: marchas en el mapa mundial, rallies (incluidos rallies contra jefes), recolección, o eventos de ciudad contra ciudad y de Estado. Los héroes de subclase Construcción/Crecimiento tienen habilidades de Expedición que mejoran la economía de la ciudad incluso cuando no están desplegados en combate.</li>
      </ul>
      <p>Ambas familias de habilidades se suben de nivel con Manuales de Habilidad de la rareza correspondiente (los héroes Raros necesitan manuales Raros, y así sucesivamente, con reservas de manuales separadas por familia de habilidad).</p>

      <h2>Equipo de Héroe (Equipo Exclusivo/Arma Especial)</h2>
      <p>Una vez que un héroe está completamente estrellado, se desbloquea una ranura de <strong>Equipo Exclusivo ("Arma Especial")</strong>, creado y mejorado con <strong>Widgets de Héroe</strong> (y, para los héroes Míticos llevados más allá del límite normal, <strong>Piedras de Esencia</strong>). Este equipo mejora las estadísticas propias del héroe más bonos de "Mando" a todas las tropas, y desbloquea dos habilidades bonus adicionales a medida que se mejora. Es distinto del <strong>Equipo del Jefe</strong> (capítulo 8), que lleva el propio avatar del Jefe del jugador y mejora todas las tropas independientemente de qué héroes las lideren — los dos sistemas son fáciles de confundir pero mecánicamente están separados.</p>

      <h2>Composición de escuadras</h2>
      <ul>
        <li><strong>Escuadras de Expedición</strong> (marchas, rallies): formadas por un héroe de Infantería + uno de Lancero + uno de Tirador, cada uno liderando el tipo de tropa correspondiente, para aprovechar al máximo el ciclo de contras Infantería→Lancero→Tirador→Infantería. Una proporción de ataque comúnmente citada es aproximadamente 50% Infantería / 20% Lancero / 30% Tirador; una proporción defensiva/de guarnición se inclina más hacia 60% Infantería / 40% Lancero / 0% Tirador, ya que los Tiradores contribuyen poco al recuento de bajas en guarnición.</li>
        <li><strong>Mecánica del capitán de rally:</strong> quien inicia un rally elige la escuadra de 3 héroes cuyas habilidades de Expedición determinan los bonos otorgados a todos los que se unen — hasta 9 tipos de bonos apilados. Esto convierte a "quién lidera el rally" en una decisión estratégica distinta de una alineación de marcha en solitario normal.</li>
        <li><strong>Batallas de Exploración</strong> (pestaña Exploración, Arena, Viaje del Héroe): formaciones de 5 héroes, sin tropas implicadas.</li>
        <li><strong>Defensa de guarnición:</strong> un rol de héroe separado para ocupar/defender un edificio; algunos héroes están específicamente ajustados para este rol en vez de para la ofensiva.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Nota F2P</span>
        La Orden del Jefe (mediante la Chief's House) y el Equipo/Amuletos del Jefe (capítulo 8) <strong>no</strong> son sistemas específicos de héroes, aunque es fácil agruparlos con la progresión de héroes. La Orden del Jefe potencia temporalmente toda la ciudad; el Equipo y los Amuletos del Jefe mejoran todas las tropas a través del propio avatar del Jefe del jugador, independientemente de qué héroes lideren una escuadra dada.
      </div>

      <p class="sentinel-hint">Cuando termina de crearse un Manual de Habilidad o una pieza de Equipo de Héroe, la notificación suele pasar desapercibida si estás lejos del teléfono: configura <strong>Sentinel</strong> con palabras como <code>hero</code> o <code>gear</code> para no perder el momento adecuado de asignarlo. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>No confundas las Habilidades de Exploración (solo héroes) con las de Expedición (con tropas): luchan en modos completamente distintos.</li>
        <li>Elige siempre con cuidado a tu capitán de rally: su escuadra de 3 héroes determina los bonos para todos los que se unen.</li>
        <li>Construye primero el Equipo Exclusivo del héroe que más a menudo lidera tus marchas y rallies.</li>
      </ul>
`,
  fr: `
      <h1>Compétences de héros, équipement et composition d'escouades</h1>
      <div class="hazard"></div>

      <h2>Deux familles de compétences</h2>
      <p>C'est la mécanique de héros la plus importante à bien comprendre, car c'est l'un des points de confusion les plus fréquents chez les joueurs :</p>
      <ul>
        <li><strong>Compétences d'Exploration</strong> (jusqu'à 3, héros seulement) — capacités actives utilisées dans les batailles impliquant uniquement des héros : l'onglet Exploration, l'Arène et le mode "Voyage du Héros" du Phare. Aucune troupe n'est impliquée ; les batailles opposent 5 héros à 5 héros, jouables en automatique ou manuellement.</li>
        <li><strong>Compétences d'Expédition</strong> (jusqu'à 3, principalement des bonus passifs aux troupes) — actives uniquement quand les héros mènent des troupes : marches sur la carte du monde, rallyes (y compris contre des boss), collecte, ou événements ville-contre-ville et d'État. Les héros de sous-classe Construction/Croissance ont des compétences d'Expédition qui améliorent l'économie de la ville même sans être déployés au combat.</li>
      </ul>
      <p>Les deux familles de compétences se montent de niveau avec des Manuels de Compétence de la rareté correspondante (les héros Rares ont besoin de manuels Rares, et ainsi de suite, avec des réserves de manuels séparées par famille de compétence).</p>

      <h2>Équipement de Héros (Équipement Exclusif/Arme Spéciale)</h2>
      <p>Une fois qu'un héros est entièrement étoilé, un emplacement d'<strong>Équipement Exclusif ("Arme Spéciale")</strong> se débloque, fabriqué et amélioré avec des <strong>Widgets de Héros</strong> (et, pour les héros Mythiques poussés au-delà du plafond normal, des <strong>Pierres d'Essence</strong>). Cet équipement améliore les statistiques propres du héros ainsi que des bonus de "Commandement" pour toutes les troupes, et débloque deux compétences bonus supplémentaires à mesure qu'il est amélioré. C'est distinct de l'<strong>Équipement du Chef</strong> (chapitre 8), porté par l'avatar de Chef du joueur lui-même et qui améliore toutes les troupes quels que soient les héros qui les mènent — les deux systèmes sont faciles à confondre mais mécaniquement séparés.</p>

      <h2>Composition des escouades</h2>
      <ul>
        <li><strong>Escouades d'Expédition</strong> (marches, rallyes) : composées d'un héros d'Infanterie + un de Lancier + un de Tireur, chacun menant le type de troupe correspondant, pour exploiter pleinement le cycle de contres Infanterie→Lancier→Tireur→Infanterie. Un ratio d'attaque souvent cité est d'environ 50% Infanterie / 20% Lancier / 30% Tireur ; un ratio défensif/de garnison penche plutôt vers 60% Infanterie / 40% Lancier / 0% Tireur, les Tireurs contribuant peu au décompte des éliminations en garnison.</li>
        <li><strong>Mécanique du capitaine de rallye :</strong> celui qui lance un rallye choisit l'escouade de 3 héros dont les compétences d'Expédition déterminent les bonus accordés à tous ceux qui rejoignent — jusqu'à 9 types de bonus cumulés. Cela fait de "qui mène le rallye" une décision stratégique distincte d'une composition de marche en solo classique.</li>
        <li><strong>Batailles d'Exploration</strong> (onglet Exploration, Arène, Voyage du Héros) : formations de 5 héros, aucune troupe impliquée.</li>
        <li><strong>Défense de garnison :</strong> un rôle de héros séparé pour tenir/défendre un bâtiment ; certains héros sont spécifiquement calibrés pour ce rôle plutôt que pour l'offensive.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Note F2P</span>
        L'Ordre du Chef (via la Chief's House) et l'Équipement/les Amulettes du Chef (chapitre 8) <strong>ne sont pas</strong> des systèmes spécifiques aux héros, même s'il est facile de les confondre avec la progression des héros. L'Ordre du Chef booste temporairement toute la ville ; l'Équipement et les Amulettes du Chef améliorent toutes les troupes via l'avatar de Chef du joueur, indépendamment des héros qui mènent une escouade donnée.
      </div>

      <p class="sentinel-hint">Quand la fabrication d'un Manuel de Compétence ou d'une pièce d'Équipement de Héros se termine, la notification passe souvent inaperçue si tu es loin de ton téléphone : configure <strong>Sentinel</strong> sur des mots comme <code>hero</code> ou <code>gear</code> pour ne pas rater le bon moment pour l'assigner. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Ne confonds pas les Compétences d'Exploration (héros seulement) avec celles d'Expédition (avec troupes) : elles combattent dans des modes complètement différents.</li>
        <li>Choisis toujours ton capitaine de rallye avec soin : son escouade de 3 héros détermine les bonus pour tous ceux qui rejoignent.</li>
        <li>Construis en premier l'Équipement Exclusif du héros qui mène le plus souvent tes marches et tes rallyes.</li>
      </ul>
`
};

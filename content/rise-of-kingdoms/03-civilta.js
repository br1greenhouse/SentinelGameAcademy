/* Contenuto tradotto del capitolo — Rise of Kingdoms / 03 Civilizations.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Civiltà</h1>
      <div class="hazard"></div>
      <p class="lead">Le 15 Civiltà di Rise of Kingdoms non sono fazioni con edifici propri: sono pacchetti di bonus cosmetici e statistici.</p>

      <h2>Cosa dà davvero una Civiltà</h2>
      <p>Ogni civiltà garantisce esattamente tre cose: un Comandante iniziale gratuito, un'unità di Tier 4 speciale esclusiva di quella civiltà (sbloccata solo dopo aver ricercato la relativa tecnologia T4), e tre bonus statistici passivi. Anche gli edifici ricevono una skin visiva specifica della civiltà (puramente cosmetica).</p>
      <p>Esistono attualmente 15 civiltà: Roma, Grecia, Germania, Britannia, Francia, Cina, Vichinghi, Egitto, Giappone, Corea, Spagna, Arabia, Ottomani, Bisanzio, Maya. Puoi cambiare civiltà in seguito con un oggetto Cambio Civiltà (10.000 gemme, oppure 2.000.000 di Crediti Alleanza dal Negozio dell'Alleanza) senza perdere edifici, ricerca o comandanti.</p>

      <h2>Tabella di riferimento delle civiltà</h2>
      <div class="table-wrap"><table>
        <tr><th>Civiltà</th><th>Comandante iniziale</th><th>Unità speciale (T4)</th><th>Bonus</th></tr>
        <tr><td>Roma</td><td>Scipio Africanus</td><td>Legionary (Fanteria)</td><td>+5% difesa fanteria, +5% velocità marcia, +10% velocità raccolta cibo</td></tr>
        <tr><td>Grecia</td><td>Pericles</td><td>Argyraspide (Fanteria)</td><td>+5% salute fanteria, +5% danno esercito in rally, +10% velocità raccolta pietra</td></tr>
        <tr><td>Germania</td><td>Hermann</td><td>Teutonic Knight (Cavalleria)</td><td>+5% attacco cavalleria, +5% velocità addestramento, +10% recupero punti azione</td></tr>
        <tr><td>Britannia</td><td>Boudica</td><td>Longbowman (Arcieri)</td><td>+5% attacco arcieri, +5% velocità addestramento, +10% capacità guarnigione</td></tr>
        <tr><td>Francia</td><td>Joan of Arc</td><td>Unità Chivalry (Cavalleria)</td><td>+3% salute truppe, +10% velocità raccolta legno, +20% velocità cura ospedale</td></tr>
        <tr><td>Cina</td><td>Sun Tzu</td><td>Chu-Ko-Nu (Arcieri)</td><td>+3% difesa truppe, +5% recupero punti azione, +5% velocità costruzione</td></tr>
        <tr><td>Vichinghi</td><td>Bjorn Ironside</td><td>Berserker (Fanteria)</td><td>+5% attacco fanteria, +3% danno contrattacco, +10% carico truppe</td></tr>
        <tr><td>Egitto</td><td>Imhotep</td><td>Maryannu (Cavalleria)</td><td>+5% attacco arcieri, +5% danno esercito in rally, +1,5% velocità costruzione/ricerca</td></tr>
        <tr><td>Giappone</td><td>Kusunoki Masashige</td><td>Samurai (Fanteria)</td><td>+3% attacco truppe, +30% velocità marcia scout, +5% velocità raccolta risorse</td></tr>
        <tr><td>Corea</td><td>Eulji Mundeok</td><td>Hwarang (Arcieri)</td><td>+5% difesa arcieri, +15% capacità ospedale, +3% velocità ricerca</td></tr>
        <tr><td>Spagna</td><td>Pelagius</td><td>Conquistador (Cavalleria)</td><td>+5% difesa cavalleria, +10% EXP da barbari/unità neutrali, +20% produzione risorse</td></tr>
        <tr><td>Arabia</td><td>Baibars</td><td>Mamluk (Cavalleria)</td><td>+5% attacco cavalleria, +5% danno a barbari/unità neutrali, +50% danno esercito in rally (solo leader del rally)</td></tr>
        <tr><td>Ottomani</td><td>Osman I</td><td>Janissary (Arcieri)</td><td>+5% salute arcieri, +5% velocità marcia truppe, +5% danno skill comandante</td></tr>
        <tr><td>Bisanzio</td><td>Belisarius</td><td>Cataphract (Cavalleria)</td><td>+5% salute cavalleria, +10% velocità raccolta pietra, +15% capacità ospedale</td></tr>
        <tr><td>Maya</td><td>Wak Chanil Ajaw</td><td>Spear Thrower (Arcieri)</td><td>+5% difesa arcieri, +3% danno normale (tutti i tipi di truppa), +10% velocità raccolta oro</td></tr>
      </table></div>

      <h2>Note sulla forza delle civiltà</h2>
      <ul>
        <li><strong>Cina</strong> è ampiamente considerata la scelta generalista più forte, specialmente per gli account nuovi: il +5% piatto alla velocità di costruzione si accumula per tutta la partita.</li>
        <li><strong>Arabia</strong> è la scelta migliore per chi guida rally dedicati e per il KvK: il suo bonus del +50% al danno dell'esercito in rally è uno dei singoli bonus PvP a più alto valore del gioco.</li>
        <li><strong>Corea</strong> è adatta ad account orientati alla ricerca e con alto investimento: velocità di ricerca più un ampio buffer ospedaliero per le perdite di guerra.</li>
        <li><strong>Germania</strong> è adatta ad account orientati a crescita/economia: addestramento truppe più veloce e recupero punti azione si traducono in un farming dei barbari più rapido.</li>
        <li><strong>Giappone</strong> e <strong>Spagna</strong> sono civiltà forti per il farming/raccolta.</li>
        <li><strong>Bisanzio</strong> e <strong>Francia</strong> sono favorite dagli account orientati alla guerra grazie a capacità ospedaliera e velocità di cura.</li>
      </ul>

      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Se sei indeciso, scegli Cina come nuovo giocatore. Non ha punti deboli evidenti e il suo bonus alla velocità di costruzione ripaga fin dal primo giorno, indipendentemente dal ruolo che sceglierai in seguito.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>La civiltà non definisce un albero tecnologico unico: dà solo comandante, unità T4 e bonus passivi.</li>
        <li>Il cambio civiltà è possibile ma costoso: pianifica la prima scelta con cura, ma non temere di dover cambiare in futuro.</li>
        <li>Se non sai ancora che ruolo avrai (rally leader, farmer, ricerca), Cina resta la scelta più sicura.</li>
      </ul>
    `,
  es: `
      <h1>Civilizaciones</h1>
      <div class="hazard"></div>
      <p class="lead">Las 15 Civilizaciones de Rise of Kingdoms no son facciones con edificios propios: son paquetes de bonos cosméticos y estadísticos.</p>

      <h2>Qué te da realmente una Civilización</h2>
      <p>Cada civilización otorga exactamente tres cosas: un Comandante inicial gratuito, una tropa especial de Tier 4 exclusiva de esa civilización (desbloqueada al investigar la tecnología T4 correspondiente), y tres bonos de estadísticas pasivos. Los edificios también reciben una skin visual específica de la civilización (solo cosmética).</p>
      <p>Actualmente existen 15 civilizaciones: Roma, Grecia, Alemania, Gran Bretaña, Francia, China, Vikingos, Egipto, Japón, Corea, España, Arabia, Otomanos, Bizancio, Maya. Puedes cambiar de civilización más adelante mediante un objeto de Cambio de Civilización (10.000 gemas, o 2.000.000 de Créditos de Alianza en la Tienda de Alianza) sin perder edificios, investigación o comandantes.</p>

      <h2>Tabla de referencia de civilizaciones</h2>
      <div class="table-wrap"><table>
        <tr><th>Civilización</th><th>Comandante inicial</th><th>Unidad especial (T4)</th><th>Bonos</th></tr>
        <tr><td>Roma</td><td>Scipio Africanus</td><td>Legionary (Infantería)</td><td>+5% defensa infantería, +5% velocidad de marcha, +10% velocidad recolección de comida</td></tr>
        <tr><td>Grecia</td><td>Pericles</td><td>Argyraspide (Infantería)</td><td>+5% salud infantería, +5% daño de ejército en rally, +10% velocidad recolección de piedra</td></tr>
        <tr><td>Alemania</td><td>Hermann</td><td>Teutonic Knight (Caballería)</td><td>+5% ataque caballería, +5% velocidad de entrenamiento, +10% recuperación de puntos de acción</td></tr>
        <tr><td>Gran Bretaña</td><td>Boudica</td><td>Longbowman (Arqueros)</td><td>+5% ataque arqueros, +5% velocidad de entrenamiento, +10% capacidad de guarnición</td></tr>
        <tr><td>Francia</td><td>Joan of Arc</td><td>Unidad Chivalry (Caballería)</td><td>+3% salud de tropas, +10% velocidad recolección de madera, +20% velocidad curación hospital</td></tr>
        <tr><td>China</td><td>Sun Tzu</td><td>Chu-Ko-Nu (Arqueros)</td><td>+3% defensa de tropas, +5% recuperación de puntos de acción, +5% velocidad de construcción</td></tr>
        <tr><td>Vikingos</td><td>Bjorn Ironside</td><td>Berserker (Infantería)</td><td>+5% ataque infantería, +3% daño de contraataque, +10% carga de tropas</td></tr>
        <tr><td>Egipto</td><td>Imhotep</td><td>Maryannu (Caballería)</td><td>+5% ataque arqueros, +5% daño de ejército en rally, +1,5% velocidad construcción/investigación</td></tr>
        <tr><td>Japón</td><td>Kusunoki Masashige</td><td>Samurai (Infantería)</td><td>+3% ataque de tropas, +30% velocidad de marcha de exploradores, +5% velocidad recolección de recursos</td></tr>
        <tr><td>Corea</td><td>Eulji Mundeok</td><td>Hwarang (Arqueros)</td><td>+5% defensa arqueros, +15% capacidad hospital, +3% velocidad de investigación</td></tr>
        <tr><td>España</td><td>Pelagius</td><td>Conquistador (Caballería)</td><td>+5% defensa caballería, +10% EXP de bárbaros/unidades neutrales, +20% producción de recursos</td></tr>
        <tr><td>Arabia</td><td>Baibars</td><td>Mamluk (Caballería)</td><td>+5% ataque caballería, +5% daño a bárbaros/unidades neutrales, +50% daño de ejército en rally (solo líder de rally)</td></tr>
        <tr><td>Otomanos</td><td>Osman I</td><td>Janissary (Arqueros)</td><td>+5% salud arqueros, +5% velocidad de marcha, +5% daño de habilidad de comandante</td></tr>
        <tr><td>Bizancio</td><td>Belisarius</td><td>Cataphract (Caballería)</td><td>+5% salud caballería, +10% velocidad recolección de piedra, +15% capacidad hospital</td></tr>
        <tr><td>Maya</td><td>Wak Chanil Ajaw</td><td>Spear Thrower (Arqueros)</td><td>+5% defensa arqueros, +3% daño normal (todos los tipos de tropa), +10% velocidad recolección de oro</td></tr>
      </table></div>

      <h2>Notas sobre la fuerza de cada civilización</h2>
      <ul>
        <li><strong>China</strong> se considera ampliamente la mejor opción generalista, especialmente para cuentas nuevas: el +5% plano a la velocidad de construcción se acumula durante todo el juego.</li>
        <li><strong>Arabia</strong> es la mejor opción para líderes de rally dedicados y para el KvK: su bono de +50% al daño del ejército en rally es uno de los bonos PvP de mayor valor del juego.</li>
        <li><strong>Corea</strong> conviene a cuentas centradas en investigación y de alta inversión: velocidad de investigación más un gran colchón de hospital para las pérdidas de guerra.</li>
        <li><strong>Alemania</strong> conviene a cuentas de crecimiento/economía: entrenamiento de tropas más rápido y recuperación de puntos de acción se traducen en un farmeo de bárbaros más rápido.</li>
        <li><strong>Japón</strong> y <strong>España</strong> son civilizaciones fuertes para farmeo/recolección.</li>
        <li><strong>Bizancio</strong> y <strong>Francia</strong> son favorecidas por cuentas centradas en la guerra gracias a la capacidad del hospital y la velocidad de curación.</li>
      </ul>

      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Si no estás seguro, elige China como jugador nuevo. No tiene debilidades evidentes y su bono de velocidad de construcción rinde desde el primer día, sin importar el rol que asumas más adelante.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>La civilización no define un árbol tecnológico único: solo otorga un comandante, una unidad T4 y bonos pasivos.</li>
        <li>Cambiar de civilización es posible pero costoso: planifica tu primera elección con cuidado, pero no temas cambiar más adelante.</li>
        <li>Si aún no conoces tu rol (líder de rally, farmer, investigación), China sigue siendo la elección más segura.</li>
      </ul>
`,
  fr: `
      <h1>Civilisations</h1>
      <div class="hazard"></div>
      <p class="lead">Les 15 Civilisations de Rise of Kingdoms ne sont pas des factions avec leurs propres bâtiments : ce sont des packages de bonus cosmétiques et statistiques.</p>

      <h2>Ce qu'une Civilisation te donne vraiment</h2>
      <p>Chaque civilisation accorde exactement trois choses : un Commandant de départ gratuit, une troupe spéciale de Tier 4 propre à cette civilisation (débloquée une fois la technologie T4 correspondante recherchée), et trois bonus de statistiques passifs. Les bâtiments reçoivent aussi un skin visuel propre à la civilisation (purement cosmétique).</p>
      <p>Il existe actuellement 15 civilisations : Rome, Grèce, Allemagne, Grande-Bretagne, France, Chine, Vikings, Égypte, Japon, Corée, Espagne, Arabie, Ottomans, Byzance, Maya. Tu peux changer de civilisation plus tard via un objet Changement de Civilisation (10 000 gemmes, ou 2 000 000 de Crédits d'Alliance à la Boutique d'Alliance) sans perdre bâtiments, recherche ou commandants.</p>

      <h2>Tableau de référence des civilisations</h2>
      <div class="table-wrap"><table>
        <tr><th>Civilisation</th><th>Commandant de départ</th><th>Unité spéciale (T4)</th><th>Bonus</th></tr>
        <tr><td>Rome</td><td>Scipio Africanus</td><td>Legionary (Infanterie)</td><td>+5% défense infanterie, +5% vitesse de marche, +10% vitesse récolte de nourriture</td></tr>
        <tr><td>Grèce</td><td>Pericles</td><td>Argyraspide (Infanterie)</td><td>+5% santé infanterie, +5% dégâts armée en rally, +10% vitesse récolte de pierre</td></tr>
        <tr><td>Allemagne</td><td>Hermann</td><td>Teutonic Knight (Cavalerie)</td><td>+5% attaque cavalerie, +5% vitesse d'entraînement, +10% récupération de points d'action</td></tr>
        <tr><td>Grande-Bretagne</td><td>Boudica</td><td>Longbowman (Archers)</td><td>+5% attaque archers, +5% vitesse d'entraînement, +10% capacité de garnison</td></tr>
        <tr><td>France</td><td>Joan of Arc</td><td>Unité Chivalry (Cavalerie)</td><td>+3% santé des troupes, +10% vitesse récolte de bois, +20% vitesse de soins à l'hôpital</td></tr>
        <tr><td>Chine</td><td>Sun Tzu</td><td>Chu-Ko-Nu (Archers)</td><td>+3% défense des troupes, +5% récupération de points d'action, +5% vitesse de construction</td></tr>
        <tr><td>Vikings</td><td>Bjorn Ironside</td><td>Berserker (Infanterie)</td><td>+5% attaque infanterie, +3% dégâts de contre-attaque, +10% charge des troupes</td></tr>
        <tr><td>Égypte</td><td>Imhotep</td><td>Maryannu (Cavalerie)</td><td>+5% attaque archers, +5% dégâts armée en rally, +1,5% vitesse construction/recherche</td></tr>
        <tr><td>Japon</td><td>Kusunoki Masashige</td><td>Samurai (Infanterie)</td><td>+3% attaque des troupes, +30% vitesse de marche des éclaireurs, +5% vitesse récolte de ressources</td></tr>
        <tr><td>Corée</td><td>Eulji Mundeok</td><td>Hwarang (Archers)</td><td>+5% défense archers, +15% capacité hôpital, +3% vitesse de recherche</td></tr>
        <tr><td>Espagne</td><td>Pelagius</td><td>Conquistador (Cavalerie)</td><td>+5% défense cavalerie, +10% EXP contre barbares/unités neutres, +20% production de ressources</td></tr>
        <tr><td>Arabie</td><td>Baibars</td><td>Mamluk (Cavalerie)</td><td>+5% attaque cavalerie, +5% dégâts contre barbares/unités neutres, +50% dégâts armée en rally (chef de rally uniquement)</td></tr>
        <tr><td>Ottomans</td><td>Osman I</td><td>Janissary (Archers)</td><td>+5% santé archers, +5% vitesse de marche des troupes, +5% dégâts de compétence de commandant</td></tr>
        <tr><td>Byzance</td><td>Belisarius</td><td>Cataphract (Cavalerie)</td><td>+5% santé cavalerie, +10% vitesse récolte de pierre, +15% capacité hôpital</td></tr>
        <tr><td>Maya</td><td>Wak Chanil Ajaw</td><td>Spear Thrower (Archers)</td><td>+5% défense archers, +3% dégâts normaux (tous types de troupe), +10% vitesse récolte d'or</td></tr>
      </table></div>

      <h2>Notes sur la force des civilisations</h2>
      <ul>
        <li><strong>La Chine</strong> est largement considérée comme le meilleur choix généraliste, surtout pour les nouveaux comptes : le +5% fixe à la vitesse de construction se cumule sur toute la partie.</li>
        <li><strong>L'Arabie</strong> est le meilleur choix pour les chefs de rally dédiés et le KvK : son bonus de +50% aux dégâts de l'armée en rally est l'un des bonus PvP à plus forte valeur du jeu.</li>
        <li><strong>La Corée</strong> convient aux comptes axés recherche et à fort investissement : vitesse de recherche plus un large tampon d'hôpital pour les pertes de guerre.</li>
        <li><strong>L'Allemagne</strong> convient aux comptes croissance/économie : entraînement des troupes plus rapide et récupération de points d'action se traduisent par un farming des barbares plus rapide.</li>
        <li><strong>Le Japon</strong> et <strong>l'Espagne</strong> sont de solides civilisations de farming/récolte.</li>
        <li><strong>Byzance</strong> et <strong>la France</strong> sont favorisées par les comptes axés guerre grâce à la capacité de l'hôpital et à la vitesse de soins.</li>
      </ul>

      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Si tu hésites, choisis la Chine en tant que nouveau joueur. Elle n'a pas de faiblesse flagrante et son bonus de vitesse de construction paie dès le premier jour, quel que soit le rôle que tu adopteras plus tard.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>La civilisation ne définit pas un arbre technologique unique : elle n'accorde qu'un commandant, une unité T4 et des bonus passifs.</li>
        <li>Changer de civilisation est possible mais coûteux : planifie ton premier choix avec soin, mais n'aie pas peur de changer plus tard.</li>
        <li>Si tu ne connais pas encore ton rôle (chef de rally, farmer, recherche), la Chine reste le choix le plus sûr.</li>
      </ul>
`
};

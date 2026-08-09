/* Contenuto tradotto del capitolo — State of Survival / 07 Heroes.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Eroi</h1>
      <div class="hazard"></div>

      <h2>Tier di rarità</h2>
      <p>State of Survival non usa la nomenclatura "SR/SSR". La scala reale è:</p>
      <ul>
        <li><strong>Rare/Elite</strong> (blu) — tier più basso; solo due eroi restano qui in modo permanente (Rusty, Ghost).</li>
        <li><strong>Epic</strong> (viola) — tier medio, ottenuto tramite Hero Search (a pagamento con Biocaps) e missioni Intel; orientato verso specialisti "anti-infetti" (Sarge, Eva, Mike, Jane, Travis, Nanami).</li>
        <li><strong>Legendary</strong> (giallo/arancione) — tier standard più alto, ottenuto tramite eventi speciali, sblocchi di trama e bundle a pagamento; quasi tutti gli eroi "di Generazione" vivono qui (Nikola, Maddie & Frank, Jeb, Trish, Wolfe, Miho, Zoe, Ash, ecc.).</li>
        <li><strong>Eroi Risonanti</strong> — una categoria speciale, non gerarchizzata per potenza (Wacko, Daryl, Joker, e il crossover Resident Evil Leon S. Kennedy). Non hanno statistiche indipendenti — rispecchiano livello, rank, livello skill ed equip di un altro eroe dello <strong>stesso tipo di truppa</strong> che designi tu, agendo come una "seconda copia" gratuita di un investimento che hai già fatto. Alto valore se risuonati col tuo eroe migliore di quel tipo, comunemente sprecati altrimenti.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Nota sulla terminologia</span>
        Non esiste un tier di rarità confermato sopra Legendary. Il livello di potenza di punta arriva invece da <strong>Hero Completion / Awakening</strong> (un sistema di progressione, non una nuova rarità — vedi sotto).
      </div>

      <h2>Ruoli eroe</h2>
      <p>Tre ruoli, ciascuno legato 1:1 a un tipo di truppa e a una posizione di combattimento fissa nell'Explorer Trail:</p>
      <ul>
        <li><strong>Brawler</strong> guida la <strong>Infanteria</strong> — HP più alti dei tre, raggio più corto, bersagliato per primo. Investimento prioritario per i leader di rally, dato che una prima linea morta fa collassare l'intera marcia.</li>
        <li><strong>Marksman</strong> guida le truppe <strong>Hunter</strong> — Attacco più alto, HP più bassi, raggio più lungo; il principale danno grezzo; bersagliato per secondo.</li>
        <li><strong>Scout</strong> guida le truppe <strong>Rider</strong> — mobilità, utilità, guarigione e controllo folla piuttosto che danno puro; bersagliato per ultimo.</li>
      </ul>
      <p>Oltre al ruolo, ogni eroe ha anche una classificazione di <strong>Beneficio</strong> (fino a due per eroe): Development, Gathering, Infected-killing, Patrol (guarnigione/difesa), Rally o Siege (attacco a basi nemiche/PvP). Ecco perché lo stesso eroe può essere descritto in modo diverso tra le guide.</p>

      <h2>Eroi notevoli</h2>
      <p><em>(illustrativo — verifica i nomi attuali in-game prima di pubblicare, dato che il roster si espande regolarmente)</em></p>
      <ul>
        <li><strong>PvP / rally leader:</strong> Buzz (miglior rally lead Infanteria), Cardini (Hunter, debuff veleno/fuoco + bonus PV di rally), Lucky (Rider, mobilità + salute truppe in rally), Jeb (Hunter, penetrazione armatura + bonus attacco truppe), Tina (Hunter, lifesteal + bonus attacco/PV di rally), Maddie & Frank (Rider, tuttofare valido da F2P), Ray & Rolex (specialista guarnigione/siege PvP), Nikola (Infanteria, ampiamente considerato il miglior eroe da guarnigione/difesa torre).</li>
        <li><strong>PvE / Explorer Trail:</strong> Trish (supporto Rider — rigenerazione HP, CC da congelamento, rallentamento), Wolfe (Infanteria — debuff difesa + auto-cura, forte scelta PvE), Eva (top pick per l'Explorer, si abbina a Wolfe), Travis (riduce il costo di Stamina nella caccia agli infetti — pick iniziale quasi obbligatorio), Ghost (Rare, raccolta gas + danno anti-infetti per le prime pulizie in wilderness).</li>
        <li><strong>Specialisti di raccolta risorse:</strong> Mike = food, Rusty = metal, Chef = wood, Ghost = gas.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Investire troppo negli eroi iniziali (Ghost, Rusty, Sarge) è un errore quasi universale dei principianti — usali solo per utilità/raccolta economica iniziale, e conserva frammenti/manuali per gli eroi Legendary.
      </div>

      <h2>Skill, livellamento e Awakening</h2>
      <ul>
        <li>Ogni eroe ha <strong>3 skill base</strong> (attive e/o passive). Le skill attive possono essere disabilitate da effetti Silence nemici; le passive sono immuni al Silence.</li>
        <li>Le skill hanno due binari di effetto separati: un <strong>effetto Explorer</strong> (usato quando controlli direttamente l'eroe nell'Explorer Trail) e un <strong>effetto Militare/truppa</strong> (un bonus passivo applicato a tutto l'esercito in marcia in contesti PvP/rally/wilderness).</li>
        <li>Gli eroi più vecchi salgono di livello le skill tramite Skill Book specifici per rarità; dagli eroi Legendary di 4ª generazione in poi, i livelli skill si auto-potenziano col Rank dell'eroe.</li>
        <li><strong>Awakening/Hero Completion</strong> è il vero livello di potenza sopra Legendary: concede 3 skill uniche aggiuntive (oltre alle 3 base) tramite Limitless Capsule e Completion Potion, ciascuna che sale fino al livello 10, con il livello 10 vincolato a una Limitless Syringe più i Limitless Talents completamente ricercati. Il Completion assegna anche a ogni eroe una <strong>Build</strong> — Control, Offense o Defense — in un ciclo di contro Control > Offense > Defense > Control, che aggiunge profondità di composizione di squadra.</li>
      </ul>

      <h2>Rank e Livello (SoS non usa la nomenclatura "star-up")</h2>
      <p>Due binari paralleli:</p>
      <ul>
        <li><strong>Livello:</strong> tetto 1–80, alzato con i Combat Manual (tier I–V), guadagnati dalle uccisioni nell'Explorer Trail/wilderness/eventi.</li>
        <li><strong>Rank:</strong> il vero gate di tier, pagato in Frammenti Eroe + Distintivi Eroe, con tetto massimo a <strong>General</strong>. Frammenti totali approssimativi per raggiungere il rank Colonel: <strong>~1.200</strong> — le guide notano che questo può richiedere mesi per eroe, rafforzando il consiglio "concentrati su 3-4 eroi" qui sotto.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Spargere i Frammenti Eroe su troppi eroi invece di concentrarsi su 3-4 è definito l'errore relativo agli eroi più ripetuto nella community.
      </div>

      <h2>Equip eroe</h2>
      <p>Si sblocca automaticamente al Workshop/QG livello 16. Ogni ruolo eroe ha il proprio set da 3 pezzi (Testa, Corpo/Petto, Piedi/Gamba), attraverso 5 tier (Common → Uncommon → Rare → Epic → Legendary). Materiali: Hero Gear Parts (farmabili giornalmente, notevolmente dall'evento Influencer Trap) e Hero Gear Design.</p>

      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Per i leader di rally, massimizza per prima la corazza Infanteria (Salute — mantiene viva la prima linea). Per i non-leader, dai priorità alla corazza Hunter (output di danno). L'equip Rider è generalmente la priorità più bassa.
      </div>

      <h2>Frammenti Eroe</h2>
      <p>Chiamati Fragments, non "shard". Quattro categorie — Legendary, Epic, Rare/Elite, Resonating — ognuna scambiabile in General Hero Fragments, che si convertono 1:1 in frammenti per qualsiasi eroe posseduto (con alcune eccezioni nominate che non possono essere ottenute così). Le fonti di farming per i frammenti Legendary includono VIP 7+ (1 gratis/giorno), Alliance Throwdown (bisettimanale), il Reservoir Store, le ricompense di State vs State e i bundle a pagamento.</p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Concentra sempre su 3-4 eroi (uno per tipo di truppa più copertura dei ruoli): il rank costa molto più del livello.</li>
        <li>Non sprecare frammenti su eroi iniziali: sono utili solo per utilità/raccolta economica.</li>
        <li>Gli Eroi Risonanti valgono solo se risuonati con il tuo eroe migliore dello stesso tipo di truppa.</li>
      </ul>
    `,
  es: `
      <h1>Héroes</h1>
      <div class="hazard"></div>

      <h2>Tiers de rareza</h2>
      <p>State of Survival no usa la nomenclatura "SR/SSR". La escala real es:</p>
      <ul>
        <li><strong>Rare/Elite</strong> (azul) — el tier más bajo; solo dos héroes permanecen aquí de forma permanente (Rusty, Ghost).</li>
        <li><strong>Epic</strong> (morado) — tier medio, obtenido mediante Hero Search (de pago con Biocaps) y misiones Intel; se inclina hacia especialistas "anti-infectados" (Sarge, Eva, Mike, Jane, Travis, Nanami).</li>
        <li><strong>Legendary</strong> (amarillo/naranja) — el tier estándar más alto, obtenido mediante eventos especiales, desbloqueos de historia y paquetes de pago; casi todos los héroes "de Generación" viven aquí (Nikola, Maddie & Frank, Jeb, Trish, Wolfe, Miho, Zoe, Ash, etc.).</li>
        <li><strong>Héroes Resonantes</strong> — una categoría especial, sin jerarquía de poder (Wacko, Daryl, Joker, y el crossover de Resident Evil Leon S. Kennedy). No tienen estadísticas independientes — reflejan el nivel, rango, nivel de habilidad y equipo de otro héroe del <strong>mismo tipo de tropa</strong> que designes, actuando como una "segunda copia" gratuita de una inversión que ya has hecho. Alto valor si se resuenan con tu mejor héroe de ese tipo, comúnmente desperdiciados en otro caso.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Nota de terminología</span>
        No hay un tier de rareza confirmado por encima de Legendary. La capa de poder de gama alta viene en cambio de <strong>Hero Completion / Awakening</strong> (un sistema de progresión, no una nueva rareza — ver abajo).
      </div>

      <h2>Roles de héroe</h2>
      <p>Tres roles, cada uno vinculado 1:1 a un tipo de tropa y a una posición de combate fija en el Explorer Trail:</p>
      <ul>
        <li><strong>Brawler</strong> lidera la <strong>Infantería</strong> — el HP más alto de los tres, el alcance más corto, el primero en ser atacado. Inversión prioritaria para los líderes de rally, ya que una primera línea muerta colapsa toda la marcha.</li>
        <li><strong>Marksman</strong> lidera las tropas <strong>Hunter</strong> — el Ataque más alto, el HP más bajo, el alcance más largo; el principal generador de daño bruto; atacado en segundo lugar.</li>
        <li><strong>Scout</strong> lidera las tropas <strong>Rider</strong> — movilidad, utilidad, curación y control de masas en lugar de daño puro; atacado en último lugar.</li>
      </ul>
      <p>Además del rol, cada héroe también tiene una clasificación de <strong>Beneficio</strong> (hasta dos por héroe): Development, Gathering, Infected-killing, Patrol (guarnición/defensa), Rally o Siege (ataque a bases enemigas/PvP). Por eso el mismo héroe puede describirse de forma diferente entre guías.</p>

      <h2>Héroes destacados</h2>
      <p><em>(ilustrativo — verifica los nombres actuales en el juego antes de publicar, ya que el roster se expande regularmente)</em></p>
      <ul>
        <li><strong>PvP / líderes de rally:</strong> Buzz (mejor líder de rally de Infantería), Cardini (Hunter, debuffs de veneno/quemadura + bono de PV de rally), Lucky (Rider, movilidad + salud de tropas en rally), Jeb (Hunter, penetración de armadura + bono de ataque de tropas), Tina (Hunter, robo de vida + bono de ataque/PV de rally), Maddie & Frank (Rider, todoterreno viable en F2P), Ray & Rolex (especialista en guarnición/siege PvP), Nikola (Infantería, ampliamente considerado el mejor héroe de guarnición/defensa de torre).</li>
        <li><strong>PvE / Explorer Trail:</strong> Trish (soporte Rider — regeneración de HP, CC de congelación, ralentización), Wolfe (Infantería — debuff de defensa + autocuración, fuerte elección PvE), Eva (mejor elección para el Explorer, se combina con Wolfe), Travis (reduce el coste de Estamina al cazar infectados — elección temprana casi obligatoria), Ghost (Rare, recolección de gas + daño anti-infectados para las primeras limpiezas en la naturaleza).</li>
        <li><strong>Especialistas en recolección de recursos:</strong> Mike = food, Rusty = metal, Chef = wood, Ghost = gas.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Sobre-invertir en héroes iniciales (Ghost, Rusty, Sarge) es un error casi universal entre principiantes — úsalos solo para utilidad/recolección económica inicial, y guarda fragmentos/manuales para héroes Legendary.
      </div>

      <h2>Habilidades, subida de nivel y Awakening</h2>
      <ul>
        <li>Cada héroe tiene <strong>3 habilidades base</strong> (activas y/o pasivas). Las habilidades activas pueden ser desactivadas por efectos Silence enemigos; las pasivas son inmunes al Silence.</li>
        <li>Las habilidades tienen dos vías de efecto separadas: un <strong>efecto Explorer</strong> (usado al controlar directamente al héroe en el Explorer Trail) y un <strong>efecto Militar/de tropa</strong> (un bono pasivo aplicado a todo el ejército en marcha en contextos PvP/rally/naturaleza).</li>
        <li>Los héroes más antiguos suben de nivel las habilidades mediante Skill Books específicos de rareza; desde los héroes Legendary de 4ª generación en adelante, los niveles de habilidad se auto-mejoran con el Rango del héroe.</li>
        <li><strong>Awakening/Hero Completion</strong> es la verdadera capa de poder por encima de Legendary: otorga 3 habilidades únicas adicionales (además de las 3 base) mediante Limitless Capsules y Completion Potions, cada una subiendo hasta el nivel 10, con el nivel 10 condicionado a una Limitless Syringe más los Limitless Talents completamente investigados. El Completion también asigna a cada héroe una <strong>Build</strong> — Control, Offense o Defense — en un bucle de contras Control > Offense > Defense > Control, añadiendo profundidad a la composición de equipo.</li>
      </ul>

      <h2>Rango y Nivel (SoS no usa la nomenclatura "star-up")</h2>
      <p>Dos vías paralelas:</p>
      <ul>
        <li><strong>Nivel:</strong> tope 1–80, elevado con Combat Manuals (tiers I–V), ganados con las muertes del Explorer Trail/naturaleza/eventos.</li>
        <li><strong>Rango:</strong> el verdadero límite de tier, pagado en Fragmentos de Héroe + Insignias de Héroe, con tope en <strong>General</strong>. Fragmentos totales aproximados necesarios para alcanzar el rango Colonel: <strong>~1.200</strong> — las guías señalan que esto puede llevar meses por héroe, reforzando el consejo de "concéntrate en 3-4 héroes" de abajo.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Repartir los Fragmentos de Héroe entre demasiados héroes en lugar de concentrarse en 3-4 se considera el error relacionado con héroes más repetido en la comunidad.
      </div>

      <h2>Equipo de héroe</h2>
      <p>Se desbloquea automáticamente en el Workshop/HQ nivel 16. Cada rol de héroe tiene su propio set de 3 piezas (Cabeza, Cuerpo/Pecho, Pies/Pierna), a través de 5 tiers (Common → Uncommon → Rare → Epic → Legendary). Materiales: Hero Gear Parts (farmables a diario, notablemente del evento Influencer Trap) y Hero Gear Designs.</p>

      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Para los líderes de rally, maximiza primero el equipo de pecho de Infantería (Salud — mantiene viva la primera línea). Para los no líderes, prioriza el equipo de pecho Hunter (producción de daño). El equipo Rider es generalmente la prioridad más baja.
      </div>

      <h2>Fragmentos de Héroe</h2>
      <p>Se llaman Fragments, no "shards". Cuatro categorías — Legendary, Epic, Rare/Elite, Resonating — cada una intercambiable por General Hero Fragments, que se convierten 1:1 en fragmentos para cualquier héroe poseído (con algunas excepciones nombradas que no se pueden obtener así). Las fuentes de granjeo para fragmentos Legendary incluyen VIP 7+ (1 gratis/día), Alliance Throwdown (quincenal), la Reservoir Store, las recompensas de State vs State y los paquetes de pago.</p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Concéntrate siempre en 3-4 héroes (uno por tipo de tropa más cobertura de roles): el Rango cuesta mucho más que el Nivel.</li>
        <li>No desperdicies fragmentos en héroes iniciales: solo son útiles para utilidad/recolección económica inicial.</li>
        <li>Los Héroes Resonantes solo valen la pena cuando se resuenan con tu mejor héroe del mismo tipo de tropa.</li>
      </ul>
`,
  fr: `
      <h1>Héros</h1>
      <div class="hazard"></div>

      <h2>Tiers de rareté</h2>
      <p>State of Survival n'utilise pas la nomenclature « SR/SSR ». L'échelle réelle est :</p>
      <ul>
        <li><strong>Rare/Elite</strong> (bleu) — le tier le plus bas ; seuls deux héros y restent en permanence (Rusty, Ghost).</li>
        <li><strong>Epic</strong> (violet) — tier intermédiaire, obtenu via Hero Search (payant en Biocaps) et les missions Intel ; penche vers des spécialistes « anti-infectés » (Sarge, Eva, Mike, Jane, Travis, Nanami).</li>
        <li><strong>Legendary</strong> (jaune/orange) — le tier standard le plus élevé, obtenu via des événements spéciaux, des débloquages d'histoire et des packs payants ; presque tous les héros « de Génération » se trouvent ici (Nikola, Maddie & Frank, Jeb, Trish, Wolfe, Miho, Zoe, Ash, etc.).</li>
        <li><strong>Héros Résonnants</strong> — une catégorie spéciale, sans hiérarchie de puissance (Wacko, Daryl, Joker, et le crossover Resident Evil Leon S. Kennedy). Ils n'ont pas de statistiques indépendantes — ils reflètent le niveau, le rang, le niveau de compétence et l'équipement d'un autre héros du <strong>même type de troupe</strong> que tu désignes, agissant comme une « deuxième copie » gratuite d'un investissement déjà réalisé. Grande valeur s'ils résonnent avec ton meilleur héros de ce type, souvent gaspillés sinon.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Note de terminologie</span>
        Il n'existe aucun tier de rareté confirmé au-dessus de Legendary. La couche de puissance de pointe vient plutôt de <strong>Hero Completion / Awakening</strong> (un système de progression, pas une nouvelle rareté — voir ci-dessous).
      </div>

      <h2>Rôles de héros</h2>
      <p>Trois rôles, chacun lié 1:1 à un type de troupe et à une position de combat fixe dans l'Explorer Trail :</p>
      <ul>
        <li><strong>Brawler</strong> dirige l'<strong>Infanterie</strong> — le plus de PV des trois, la portée la plus courte, ciblé en premier. Investissement prioritaire pour les leaders de rally, car une première ligne morte fait s'effondrer toute la marche.</li>
        <li><strong>Marksman</strong> dirige les troupes <strong>Hunter</strong> — la plus haute Attaque, les PV les plus bas, la plus longue portée ; le principal dégât brut ; ciblé en second.</li>
        <li><strong>Scout</strong> dirige les troupes <strong>Rider</strong> — mobilité, utilité, soin et contrôle de foule plutôt que dégât pur ; ciblé en dernier.</li>
      </ul>
      <p>En plus du rôle, chaque héros a aussi une classification de <strong>Bénéfice</strong> (jusqu'à deux par héros) : Development, Gathering, Infected-killing, Patrol (garnison/défense), Rally, ou Siege (attaque de bases ennemies/PvP). C'est pourquoi le même héros peut être décrit différemment selon les guides.</p>

      <h2>Héros notables</h2>
      <p><em>(illustratif — vérifie les noms actuels en jeu avant de publier, car le roster s'étend régulièrement)</em></p>
      <ul>
        <li><strong>PvP / leaders de rally :</strong> Buzz (meilleur leader de rally Infanterie), Cardini (Hunter, debuffs poison/brûlure + bonus PV de rally), Lucky (Rider, mobilité + santé des troupes en rally), Jeb (Hunter, pénétration d'armure + bonus d'attaque des troupes), Tina (Hunter, vol de vie + bonus attaque/PV de rally), Maddie & Frank (Rider, polyvalent viable en F2P), Ray & Rolex (spécialiste garnison/siège PvP), Nikola (Infanterie, largement considéré comme le meilleur héros de garnison/défense de tour).</li>
        <li><strong>PvE / Explorer Trail :</strong> Trish (support Rider — régénération de PV, CC de gel, ralentissement), Wolfe (Infanterie — debuff de défense + autoguérison, fort choix PvE), Eva (meilleur choix Explorer, se combine avec Wolfe), Travis (réduit le coût en Stamina de la chasse aux infectés — choix précoce quasi obligatoire), Ghost (Rare, récolte de gaz + dégâts anti-infectés pour les premiers nettoyages en pleine nature).</li>
        <li><strong>Spécialistes de récolte de ressources :</strong> Mike = food, Rusty = metal, Chef = wood, Ghost = gas.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Sur-investir dans les héros de départ (Ghost, Rusty, Sarge) est une erreur quasi universelle des débutants — utilise-les uniquement pour l'utilité/récolte bon marché en début de partie, et garde les fragments/manuels pour les héros Legendary.
      </div>

      <h2>Compétences, montée de niveau et Awakening</h2>
      <ul>
        <li>Chaque héros a <strong>3 compétences de base</strong> (actives et/ou passives). Les compétences actives peuvent être désactivées par les effets Silence ennemis ; les passives sont immunisées au Silence.</li>
        <li>Les compétences ont deux voies d'effet distinctes : un <strong>effet Explorer</strong> (utilisé quand tu contrôles directement le héros dans l'Explorer Trail) et un <strong>effet Militaire/troupe</strong> (un bonus passif appliqué à toute l'armée en marche dans les contextes PvP/rally/pleine nature).</li>
        <li>Les héros plus anciens montent leurs compétences de niveau via des Skill Books spécifiques à la rareté ; à partir des héros Legendary de 4ᵉ génération, les niveaux de compétence s'améliorent automatiquement avec le Rang du héros.</li>
        <li><strong>Awakening/Hero Completion</strong> est la vraie couche de puissance au-dessus de Legendary : elle accorde 3 compétences uniques supplémentaires (en plus des 3 de base) via les Limitless Capsules et Completion Potions, chacune montant jusqu'au niveau 10, le niveau 10 étant conditionné à une Limitless Syringe plus les Limitless Talents entièrement recherchés. Le Completion assigne aussi à chaque héros une <strong>Build</strong> — Control, Offense ou Defense — dans une boucle de contres Control > Offense > Defense > Control, ajoutant de la profondeur à la composition d'équipe.</li>
      </ul>

      <h2>Rang et Niveau (SoS n'utilise pas la nomenclature « star-up »)</h2>
      <p>Deux voies parallèles :</p>
      <ul>
        <li><strong>Niveau :</strong> plafond 1–80, relevé avec des Combat Manuals (tiers I–V), gagnés grâce aux kills de l'Explorer Trail/pleine nature/événements.</li>
        <li><strong>Rang :</strong> le véritable palier de tier, payé en Fragments de Héros + Badges de Héros, plafonné à <strong>General</strong>. Fragments totaux approximatifs nécessaires pour atteindre le rang Colonel : <strong>~1 200</strong> — les guides notent que cela peut prendre des mois par héros, renforçant le conseil « concentre-toi sur 3-4 héros » ci-dessous.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Disperser les Fragments de Héros sur trop de héros au lieu de se concentrer sur 3-4 est considéré comme l'erreur liée aux héros la plus répétée dans la communauté.
      </div>

      <h2>Équipement de héros</h2>
      <p>Se débloque automatiquement au Workshop/QG niveau 16. Chaque rôle de héros a son propre set de 3 pièces (Tête, Corps/Torse, Pieds/Jambe), sur 5 tiers (Common → Uncommon → Rare → Epic → Legendary). Matériaux : Hero Gear Parts (récoltables quotidiennement, notamment via l'événement Influencer Trap) et Hero Gear Designs.</p>

      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Pour les leaders de rally, maximise d'abord le plastron d'Infanterie (Santé — maintient la première ligne en vie). Pour les non-leaders, priorise le plastron Hunter (production de dégâts). L'équipement Rider est généralement la priorité la plus basse.
      </div>

      <h2>Fragments de Héros</h2>
      <p>Appelés Fragments, pas « shards ». Quatre catégories — Legendary, Epic, Rare/Elite, Resonating — chacune échangeable contre des General Hero Fragments, qui se convertissent 1:1 en fragments pour n'importe quel héros possédé (avec quelques exceptions nommées qui ne peuvent pas être obtenues ainsi). Les sources de farming pour les fragments Legendary incluent VIP 7+ (1 gratuit/jour), Alliance Throwdown (bihebdomadaire), la Reservoir Store, les récompenses de State vs State et les packs payants.</p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Concentre-toi toujours sur 3-4 héros (un par type de troupe plus une couverture de rôles) : le Rang coûte bien plus cher que le Niveau.</li>
        <li>Ne gaspille pas de fragments sur les héros de départ : ils ne sont utiles que pour l'utilité/récolte bon marché en début de partie.</li>
        <li>Les Héros Résonnants ne valent la peine que résonnés avec ton meilleur héros du même type de troupe.</li>
      </ul>
`
};

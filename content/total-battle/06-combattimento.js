var PAGE_I18N = {
  it: `
      <h1>Meccaniche di combattimento e stacking delle truppe</h1>
      <div class="hazard"></div>
      <p class="lead">Le battaglie in Total Battle non si decidono solo con il numero di truppe: il modo in cui impili il tuo esercito conta quanto la sua dimensione.</p>

      <h2>Come si risolvono le battaglie</h2>
      <p>Ogni tipo di unità punta automaticamente il proprio tipo contromossa, quindi il confronto tra eserciti è in gran parte deciso ancora prima che parta il primo colpo. I primi tre round di combattimento sono semi-deterministici: un lato ottiene un attacco casuale iniziale, poi i due lati si alternano nei round 2 e 3, mentre dal round 4 in poi tutto diventa casuale. Fondamentale: il combattimento si risolve a livello di <strong>squadra (stack)</strong>, non di singola unità: le squadre si attaccano a vicenda in base alla salute totale della squadra, e la squadra con più salute viene bersagliata per prima. Questa singola regola è il motivo per cui pianificare la composizione delle truppe conta quanto il loro numero grezzo — vedi <a href="05-truppe.html">Truppe: Guardie, Specialisti e altro</a> per come ogni tipo di truppa si inserisce in un esercito.</p>

      <h2>Stacking delle truppe: costruire la piramide</h2>
      <p>Lo <strong>Stacking delle truppe</strong> è la tecnica di ottimizzazione principale, sia PvE che PvP, in Total Battle. L'idea è costruire un esercito a "piramidi" a livelli: una regola empirica spesso citata è raddoppiare la quantità di ogni tier progressivamente più basso (un rapporto 2:1), in modo che le truppe deboli ed economiche assorbano i primi colpi e muoiano per prime, mentre le truppe più forti — e più costose —, insieme a Mostri e Mercenari, sopravvivono per continuare a infliggere danno.</p>

      <h2>I tre pool di capacità</h2>
      <p>Tre pool di capacità separati determinano quanto può essere grande uno stack. Ognuno è influenzato in modo indipendente dalla scelta di Eroe/Capitano (vedi <a href="07-eroe-capitani.html">Eroe e Capitani</a>), dall'equipaggiamento, dai titoli e dalla ricerca dell'Accademia.</p>

      <div class="table-wrap"><table>
        <tr><th>Pool</th><th>Governa</th></tr>
        <tr><td><strong>Leadership</strong></td><td>Truppe addestrate (Guardie, Specialisti, Ingegneri)</td></tr>
        <tr><td><strong>Autorità</strong></td><td>Mercenari</td></tr>
        <tr><td><strong>Dominio</strong></td><td>Mostri</td></tr>
      </table></div>

      <h2>Rianimazione dopo una sconfitta</h2>
      <p>Le truppe morte possono essere parzialmente rianimate al Tempio usando Oro o Pozioni di Rianimazione — fino al 90% quando si attacca (mostri o giocatori), ma solo il 75% quando si difende. Questa asimmetria è una leva di design deliberata: rende lo scudo proattivo una strategia predefinita più forte rispetto alla guarnigione passiva per gli account più deboli, dato che anche una difesa riuscita perde truppe a un tasso peggiore rispetto a un attacco riuscito. Le truppe Argento di tier basso conviene generalmente riaddestrarle piuttosto che rianimarle.</p>

      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Poiché il tasso di rianimazione in difesa è più basso di quello in attacco, gli account più deboli ottengono più valore a lungo termine da uno scudo disciplinato che dal tentativo di guarnigione contro gli attacchi in arrivo. Approfondisci in <a href="10-difesa.html">Difesa della città: mura, trappole, scudi e Torre di Guardia</a>.
      </div>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Quando pianifichi un assedio a una Cittadella o una spinta PvP pesante, posiziona deliberatamente il Corpo Ingegneri o i tier economici di Guardie in prima linea nella piramide, anche oltre il punto in cui contribuiscono un danno significativo — il loro unico compito è morire per primi e proteggere il nucleo dello stack che infligge danno.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Costruisci ogni esercito come una piramide: truppe economiche davanti, le tue truppe più forti e Mostri/Mercenari dietro.</li>
        <li>Tieni traccia separatamente dei tuoi cap di Leadership, Autorità e Dominio: massimizzarne uno non significa aver massimizzato anche gli altri.</li>
        <li>Non rianimare le truppe Argento economiche: di solito riaddestrarle costa meno.</li>
        <li>Preferisci lo scudo alla guarnigione finché il tuo account è debole, dato che i tassi di rianimazione in difesa sono peggiori di quelli in attacco.</li>
      </ul>
    `,
  es: `
      <h1>Mecánicas de combate y stacking de tropas</h1>
      <div class="hazard"></div>
      <p class="lead">Las batallas en Total Battle no se deciden solo por el número de tropas: cómo apilas tu ejército importa tanto como su tamaño.</p>

      <h2>Cómo se resuelven las batallas</h2>
      <p>Cada tipo de unidad apunta automáticamente a su tipo contrario, así que el enfrentamiento entre ejércitos queda en gran parte decidido antes de que caiga el primer golpe. Las primeras tres rondas de combate son semideterministas: un bando obtiene un primer golpe aleatorio, luego ambos bandos se alternan en las rondas 2 y 3, mientras que a partir de la ronda 4 todo se vuelve aleatorio. Algo crucial: el combate se resuelve a nivel de <strong>escuadrón (stack)</strong>, no de unidad individual: los escuadrones se atacan entre sí según la salud total del escuadrón, y el escuadrón con más salud es el objetivo prioritario. Esta única regla es la razón por la que planificar la composición de tropas importa tanto como su número bruto — consulta <a href="05-truppe.html">Tropas: Guardias, Especialistas y más</a> para ver cómo encaja cada tipo de tropa en un ejército.</p>

      <h2>Stacking de tropas: construir la pirámide</h2>
      <p>El <strong>Stacking de tropas</strong> es la técnica de optimización clave tanto en PvE como en PvP en Total Battle. La idea es construir un ejército en "pirámides" por niveles: una regla general muy citada es duplicar la cantidad de cada tier sucesivamente inferior (una proporción 2:1), de modo que las tropas débiles y baratas absorban los primeros golpes y mueran primero, mientras que las tropas más fuertes —y más caras—, junto con Monstruos y Mercenarios, sobreviven para seguir infligiendo daño.</p>

      <h2>Los tres fondos de capacidad</h2>
      <p>Tres fondos de capacidad separados determinan cuán grande puede ser un stack. Cada uno se ve afectado de forma independiente por tu elección de Héroe/Capitán (consulta <a href="07-eroe-capitani.html">Héroe y Capitanes</a>), el equipo, los títulos y la investigación de la Academia.</p>

      <div class="table-wrap"><table>
        <tr><th>Fondo</th><th>Rige</th></tr>
        <tr><td><strong>Liderazgo</strong></td><td>Tropas entrenadas (Guardias, Especialistas, Ingenieros)</td></tr>
        <tr><td><strong>Autoridad</strong></td><td>Mercenarios</td></tr>
        <tr><td><strong>Dominio</strong></td><td>Monstruos</td></tr>
      </table></div>

      <h2>Revivir tras una derrota</h2>
      <p>Las tropas muertas pueden revivirse parcialmente en el Templo usando Oro o Pociones de Revivir — hasta un 90% al atacar (monstruos o jugadores), pero solo un 75% al defender. Esta asimetría es una palanca de diseño deliberada: hace que el escudo proactivo sea una estrategia predeterminada más sólida que la guarnición pasiva para cuentas débiles, ya que incluso una defensa exitosa pierde tropas a un ritmo peor que un ataque exitoso. Las tropas de Plata de tier bajo suelen ser más baratas de reentrenar que de revivir.</p>

      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Como el ratio de revivir en defensa es más bajo que en ataque, las cuentas más débiles obtienen más valor a largo plazo de un escudo disciplinado que de intentar guarnecer y aguantar los ataques entrantes. Más detalles en <a href="10-difesa.html">Defensa de la ciudad: murallas, trampas, escudos y Torre de Vigilancia</a>.
      </div>

      <div class="box box-adv">
        <span class="box-title">Para jugadores avanzados</span>
        Al planificar un asedio a una Ciudadela o un empujón fuerte de PvP, coloca deliberadamente el Cuerpo de Ingenieros o tiers baratos de Guardias al frente de la pirámide, incluso más allá del punto en que aportan daño significativo — su único trabajo es morir primero y proteger el núcleo del stack que inflige el daño.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Construye cada ejército como una pirámide: tropas baratas delante, tus tropas más fuertes y Monstruos/Mercenarios detrás.</li>
        <li>Controla tus topes de Liderazgo, Autoridad y Dominio por separado: maximizar uno no significa que los otros también lo estén.</li>
        <li>No revivas tropas de Plata baratas: normalmente sale más barato reentrenarlas.</li>
        <li>Prefiere el escudo a la guarnición mientras tu cuenta sea débil, ya que los ratios de revivir en defensa son peores que en ataque.</li>
      </ul>
`,
  fr: `
      <h1>Mécaniques de combat et empilement des troupes</h1>
      <div class="hazard"></div>
      <p class="lead">Dans Total Battle, les batailles ne se décident pas qu'au nombre de troupes : la façon dont tu empiles ton armée compte autant que sa taille.</p>

      <h2>Comment se résolvent les batailles</h2>
      <p>Chaque type d'unité cible automatiquement son type contraire, donc l'affrontement entre armées est en grande partie joué avant même le premier coup. Les trois premiers rounds de combat sont semi-déterministes : un camp obtient une première frappe aléatoire, puis les deux camps alternent aux rounds 2 et 3, tandis qu'à partir du round 4 tout devient aléatoire. Point crucial : le combat se résout au niveau de l'<strong>escouade (stack)</strong>, pas de l'unité individuelle : les escouades s'attaquent entre elles selon la santé totale de l'escouade, et l'escouade avec le plus de santé est ciblée en premier. Cette règle unique explique pourquoi planifier la composition des troupes compte autant que leur nombre brut — voir <a href="05-truppe.html">Troupes : Gardes, Spécialistes et plus</a> pour comprendre comment chaque type de troupe s'intègre dans une armée.</p>

      <h2>Empilement des troupes : construire la pyramide</h2>
      <p>L'<strong>empilement des troupes</strong> (Troop Stacking) est la technique d'optimisation centrale, en PvE comme en PvP, dans Total Battle. L'idée est de construire une armée en « pyramides » à paliers : une règle empirique souvent citée consiste à doubler la quantité de chaque tier successivement inférieur (un ratio 2:1), afin que les troupes faibles et bon marché absorbent les premiers coups et meurent en premier, pendant que les troupes les plus fortes — et les plus coûteuses —, ainsi que les Monstres et Mercenaires, survivent pour continuer à infliger des dégâts.</p>

      <h2>Les trois réserves de capacité</h2>
      <p>Trois réserves de capacité distinctes déterminent la taille possible d'un stack. Chacune est influencée indépendamment par ton choix de Héros/Capitaine (voir <a href="07-eroe-capitani.html">Héros et Capitaines</a>), l'équipement, les titres et la recherche de l'Académie.</p>

      <div class="table-wrap"><table>
        <tr><th>Réserve</th><th>Régit</th></tr>
        <tr><td><strong>Commandement</strong></td><td>Troupes entraînées (Gardes, Spécialistes, Ingénieurs)</td></tr>
        <tr><td><strong>Autorité</strong></td><td>Mercenaires</td></tr>
        <tr><td><strong>Domination</strong></td><td>Monstres</td></tr>
      </table></div>

      <h2>Réanimation après une défaite</h2>
      <p>Les troupes mortes peuvent être partiellement réanimées au Temple avec de l'Or ou des Potions de Réanimation — jusqu'à 90 % en attaque (contre des monstres ou des joueurs), mais seulement 75 % en défense. Cette asymétrie est un levier de design délibéré : elle fait du bouclier proactif une stratégie par défaut plus solide que la garnison passive pour les comptes plus faibles, puisque même une défense réussie perd des troupes à un taux pire qu'une attaque réussie. Les troupes Argent de bas tier sont généralement moins chères à réentraîner qu'à réanimer.</p>

      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Comme le taux de réanimation en défense est plus bas qu'en attaque, les comptes plus faibles tirent plus de valeur à long terme d'un bouclier discipliné que d'une tentative de garnison face aux attaques entrantes. Plus de détails dans <a href="10-difesa.html">Défense de la ville : murailles, pièges, boucliers et Tour de Guet</a>.
      </div>

      <div class="box box-adv">
        <span class="box-title">Pour joueurs avancés</span>
        Lors de la planification d'un siège de Citadelle ou d'une grosse poussée PvP, place délibérément le Corps du Génie ou des tiers de Gardes bon marché en tête de la pyramide, même au-delà du point où ils apportent des dégâts significatifs — leur seul rôle est de mourir en premier et de protéger le cœur du stack qui inflige les dégâts.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Construis chaque armée comme une pyramide : troupes bon marché devant, tes troupes les plus fortes et Monstres/Mercenaires derrière.</li>
        <li>Suis tes plafonds de Commandement, Autorité et Domination séparément : maximiser l'un ne veut pas dire que les autres le sont aussi.</li>
        <li>Ne réanime pas les troupes Argent bon marché : les réentraîner coûte généralement moins cher.</li>
        <li>Privilégie le bouclier à la garnison tant que ton compte est faible, car les taux de réanimation en défense sont pires qu'en attaque.</li>
      </ul>
`
};

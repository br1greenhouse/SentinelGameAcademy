/* Contenuto tradotto del capitolo — Last War: Survival / 05 Troops.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Truppe</h1>
      <div class="hazard"></div>

      <h2>Le tre classi di truppa</h2>
      <p>Last War: Survival usa un pulito triangolo carta-forbice-sasso su tre classi di truppa basate su veicoli (non la nomenclatura "fanteria/cavalleria/arcieri" usata in altri giochi di base building):</p>
      <ul>
        <li><strong>Tank</strong> — classe resistente in prima linea. Subisce <strong>-20% danni dai Veicoli Missilistici</strong>, rendendola forte contro gli attaccanti a lungo raggio.</li>
        <li><strong>Veicolo Missilistico</strong> — infligge <strong>+20% danni agli Aerei</strong> e subisce danni ridotti da loro; forte contro di essi a distanza.</li>
        <li><strong>Aereo</strong> — veloce e agile; infligge <strong>+20% danni ai Tank</strong>, eccelle nel fiancheggiamento e nello sfruttare le debolezze di posizionamento.</li>
      </ul>
      <p>Catena di contro: <strong>Aereo batte Tank → Tank batte Veicolo Missilistico → Veicolo Missilistico batte Aereo.</strong></p>

      <h2>Tier delle truppe (T1-T11)</h2>
      <ul>
        <li>Le truppe si addestrano in tier crescenti, da T1 fino a <strong>T11</strong> (il T10 è spesso commercializzato in gioco come "<strong>Unit X</strong>").</li>
        <li><strong>Gioco iniziale:</strong> più truppe battono truppe di tier più alto — un esercito più numeroso assorbe le perdite e completa i compiti più in fretta, anche a tier più basso. Non rincorrere i tier a scapito della dimensione totale dell'esercito nelle prime fasi.</li>
        <li><strong>T9</strong> rappresenta il primo grande salto di potenza di metà gioco — un balzo sostanziale in attacco, difesa e sopravvivenza rispetto a T8, e lo sblocco più importante prima che T10 diventi raggiungibile.</li>
        <li><strong>T10 (Unit X)</strong> è il singolo salto di potenza più grande prima dei contenuti di pre-stagione/endgame — drammaticamente più forte di T9 in ogni statistica. L'addestramento richiede la Caserma relativa al <strong>livello 30</strong>.</li>
        <li><strong>T11</strong> si sblocca più avanti tramite il sistema dell'Istituto degli Armamenti (contenuto di endgame).</li>
        <li>La <strong>capacità di carico</strong> (quante risorse/truppe può trasportare una marcia) scala fortemente col tier delle truppe — i tier più alti trasportano molto di più, rendendo la progressione dei tier il principale rimedio ai colli di bottiglia di capacità, insieme ai bonus di eroi ed edifici.</li>
      </ul>

      <h2>Efficienza dell'addestramento</h2>
      <ul>
        <li>Invece di addestrare truppe T10 da zero, è molto più efficiente in risorse/tempo <strong>promuovere le truppe T9 esistenti a T10</strong> — richiede una frazione del tempo di addestramento per un costo in risorse simile.</li>
        <li>Bilancia il rapporto tra classi di truppa in base alle esigenze della tua alleanza e alla classe del tuo roster di eroi (le squadre di classe unica sono molto più forti — vedi capitolo 7), ma un rapporto generalista sicuro all'inizio è circa paritario tra le tre classi finché non ti impegni su un archetipo di squadra preciso.</li>
        <li>La dimensione della marcia / capacità massima di truppe aumenta con: livelli eroe, livelli/perk VIP, ricerca e alcuni eroi specifici sbloccabili (es. un eroe di supporto sbloccato a VIP 8 fornisce un aumento passivo della dimensione di marcia ed è una delle leve non-eroe più impattanti per questo valore).</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Non addestrare truppe T10 da zero se hai già truppe T9: la promozione costa una frazione del tempo per un risultato quasi identico.
      </div>

      <p class="sentinel-hint">Un addestramento di truppe che finisce mentre sei lontano dal telefono è tempo sprecato in coda vuota: imposta <strong>Sentinel</strong> su parole come <code>training</code> o <code>troops ready</code> per un allarme reale anche col telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Nelle prime fasi, più truppe battono truppe di tier più alto: non rincorrere i tier a scapito del numero.</li>
        <li>T9 è il traguardo di metà gioco da rincorrere prima di consolidare.</li>
        <li>Promuovi, non addestrare da zero, quando il tier successivo diventa disponibile.</li>
      </ul>
    `,
  es: `
      <h1>Tropas</h1>
      <div class="hazard"></div>

      <h2>Las tres clases de tropa</h2>
      <p>Last War: Survival usa un triángulo de contras limpio de piedra-papel-tijera entre tres clases de tropa basadas en vehículos (no la nomenclatura "infantería/caballería/arqueros" usada en otros juegos de construcción de base):</p>
      <ul>
        <li><strong>Tanque</strong> — clase resistente de primera línea. Recibe <strong>-20% de daño de los Vehículos de Misiles</strong>, lo que lo hace fuerte contra atacantes de largo alcance.</li>
        <li><strong>Vehículo de Misiles</strong> — inflige <strong>+20% de daño a Aviones</strong> y recibe daño reducido de ellos; contra a distancia fuerte contra unidades aéreas.</li>
        <li><strong>Avión</strong> — rápido y ágil; inflige <strong>+20% de daño a Tanques</strong>, sobresale en el flanqueo y en explotar debilidades de posicionamiento.</li>
      </ul>
      <p>Cadena de contras: <strong>Avión vence a Tanque → Tanque vence a Vehículo de Misiles → Vehículo de Misiles vence a Avión.</strong></p>

      <h2>Tiers de tropa (T1-T11)</h2>
      <ul>
        <li>Las tropas se entrenan en tiers ascendentes, de T1 hasta <strong>T11</strong> (el T10 suele comercializarse en el juego como "<strong>Unit X</strong>").</li>
        <li><strong>Juego temprano:</strong> más tropas vencen a tropas de tier más alto — un ejército más grande absorbe pérdidas y completa tareas más rápido, incluso en un tier inferior. No te apresures con los tiers a costa del tamaño total del ejército al principio.</li>
        <li><strong>T9</strong> representa el primer gran salto de poder de mitad de juego — un salto sustancial en ataque, defensa y supervivencia respecto a T8, y el desbloqueo más importante antes de que T10 sea alcanzable.</li>
        <li><strong>T10 (Unit X)</strong> es el mayor salto de poder individual antes del contenido de pre-temporada/endgame — dramáticamente más fuerte que T9 en cada estadística. El entrenamiento requiere el Cuartel correspondiente en <strong>nivel 30</strong>.</li>
        <li><strong>T11</strong> se desbloquea más adelante mediante el sistema del Instituto de Armamento (contenido de endgame).</li>
        <li>La <strong>capacidad de carga</strong> (cuántos recursos/tropas puede llevar una marcha) escala fuertemente con el tier de tropa — los tiers más altos cargan sustancialmente más, haciendo de la progresión de tiers el principal remedio a los cuellos de botella de capacidad, junto con los bonos de héroes y edificios.</li>
      </ul>

      <h2>Eficiencia del entrenamiento</h2>
      <ul>
        <li>En vez de entrenar tropas T10 completamente nuevas, es mucho más eficiente en recursos/tiempo <strong>promover las tropas T9 existentes a T10</strong> — esto toma una fracción del tiempo de entrenamiento por un coste de recursos ampliamente similar.</li>
        <li>Equilibra tu proporción de clases de tropa según las necesidades de tu alianza y la clase de tu plantilla de héroes (los escuadrones de clase pura son notablemente más fuertes — ver capítulo 7), pero una proporción generalista segura al inicio es aproximadamente pareja entre las tres clases hasta que te comprometas con un arquetipo de escuadrón.</li>
        <li>El tamaño de marcha / capacidad máxima de tropas aumenta con: niveles de héroe, niveles/perks VIP, investigación y ciertos héroes desbloqueables (p. ej., un héroe de apoyo desbloqueado en VIP 8 otorga un aumento pasivo del tamaño de marcha y es una de las palancas no relacionadas con el nivel de héroe más impactantes para este valor).</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        No entrenes tropas T10 completamente nuevas si ya tienes T9: promover cuesta una fracción del tiempo por un resultado casi idéntico.
      </div>

      <p class="sentinel-hint">Un entrenamiento de tropas que termina mientras estás lejos de tu teléfono es tiempo de cola desperdiciado: configura <strong>Sentinel</strong> con palabras como <code>training</code> o <code>troops ready</code> para una alarma real incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>En el juego temprano, más tropas vencen a tropas de tier más alto: no te apresures con los tiers a costa de los números.</li>
        <li>T9 es el hito de mitad de juego que vale la pena perseguir antes de consolidar.</li>
        <li>Promueve, no entrenes desde cero, cuando el siguiente tier esté disponible.</li>
      </ul>
`,
  fr: `
      <h1>Troupes</h1>
      <div class="hazard"></div>

      <h2>Les trois classes de troupes</h2>
      <p>Last War: Survival utilise un triangle de contres pierre-feuille-ciseaux bien défini entre trois classes de troupes basées sur des véhicules (pas la nomenclature « infanterie/cavalerie/archers » utilisée dans d'autres jeux de construction de base) :</p>
      <ul>
        <li><strong>Tank</strong> — classe résistante de première ligne. Subit <strong>-20% de dégâts des Véhicules Missiles</strong>, ce qui le rend fort contre les attaquants à longue portée.</li>
        <li><strong>Véhicule Missile</strong> — inflige <strong>+20% de dégâts aux Avions</strong> et subit des dégâts réduits de leur part ; fort contre à distance contre les unités aériennes.</li>
        <li><strong>Avion</strong> — rapide et agile ; inflige <strong>+20% de dégâts aux Tanks</strong>, excelle au flanquement et à l'exploitation des faiblesses de positionnement.</li>
      </ul>
      <p>Chaîne de contres : <strong>l'Avion bat le Tank → le Tank bat le Véhicule Missile → le Véhicule Missile bat l'Avion.</strong></p>

      <h2>Tiers de troupes (T1-T11)</h2>
      <ul>
        <li>Les troupes s'entraînent par tiers croissants, de T1 jusqu'à <strong>T11</strong> (le T10 est souvent commercialisé en jeu sous le nom « <strong>Unit X</strong> »).</li>
        <li><strong>Début de partie :</strong> plus de troupes battent des troupes de tier supérieur — une armée plus nombreuse absorbe les pertes et termine les tâches plus vite, même à tier inférieur. Ne précipite pas les tiers au détriment de la taille totale de l'armée au début.</li>
        <li><strong>T9</strong> représente le premier grand pic de puissance de milieu de partie — un saut substantiel en attaque, défense et survie par rapport au T8, et le déblocage le plus important avant que le T10 devienne accessible.</li>
        <li><strong>T10 (Unit X)</strong> est le plus grand saut de puissance individuel avant le contenu de pré-saison/endgame — nettement plus fort que le T9 dans chaque statistique. L'entraînement nécessite la Caserne concernée au <strong>niveau 30</strong>.</li>
        <li><strong>T11</strong> se débloque plus tard via le système de l'Institut d'Armement (contenu d'endgame).</li>
        <li>La <strong>capacité de charge</strong> (combien de ressources/troupes une marche peut transporter) augmente fortement avec le tier des troupes — les tiers supérieurs transportent nettement plus, faisant de la progression des tiers le principal remède aux goulots d'étranglement de capacité, avec les bonus de héros et de bâtiments.</li>
      </ul>

      <h2>Efficacité de l'entraînement</h2>
      <ul>
        <li>Plutôt que d'entraîner des troupes T10 toutes neuves, il est bien plus efficace en ressources/temps de <strong>promouvoir les troupes T9 existantes vers T10</strong> — cela prend une fraction du temps d'entraînement pour un coût en ressources globalement similaire.</li>
        <li>Équilibre ton ratio de classes de troupes selon les besoins de ton alliance et la classe de ton effectif de héros (les escouades de classe pure sont nettement plus fortes — voir chapitre 7), mais un ratio généraliste sûr au départ est à peu près égal entre les trois classes tant que tu ne t'engages pas sur un archétype d'escouade.</li>
        <li>La taille de marche / capacité maximale de troupes augmente grâce à : niveaux de héros, niveaux/avantages VIP, recherche et certains héros débloquables (ex : un héros de soutien débloqué au VIP 8 offre une augmentation passive de la taille de marche et est l'un des leviers non liés au niveau des héros les plus impactants pour cette valeur).</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        N'entraîne pas de troupes T10 toutes neuves si tu as déjà des T9 : la promotion coûte une fraction du temps pour un résultat quasi identique.
      </div>

      <p class="sentinel-hint">Un entraînement de troupes qui se termine loin de ton téléphone, c'est du temps de file perdu : configure <strong>Sentinel</strong> sur des mots comme <code>training</code> ou <code>troops ready</code> pour une vraie alarme même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>En début de partie, plus de troupes battent des troupes de tier supérieur : ne précipite pas les tiers au détriment du nombre.</li>
        <li>Le T9 est le palier de milieu de partie à viser avant de consolider.</li>
        <li>Promeus, n'entraîne pas depuis zéro, dès que le tier suivant devient disponible.</li>
      </ul>
`
};

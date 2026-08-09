/* Contenuto tradotto del capitolo — Lords Mobile / 14 Traps & city defense.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Trappole e difesa della città</h1>
      <div class="hazard"></div>
      <p class="lead">Mura, trappole, Garrison, Reinforcement, Scudo e Shelter: come proteggere la tua città e come funzionano gli account trappola.</p>

      <h2>Mura e trappole</h2>
      <p><strong>Le trappole si costruiscono sulle Mura del Castello.</strong> Potenziare le Mura ne aumenta HP, velocità di riparazione e capacità massima di trappole. Finché le Mura reggono, assorbono i colpi e le trappole infliggono danno passivo agli attaccanti — più a lungo reggono, più danno cumulativo da trappole subiscono gli attaccanti.</p>

      <h2>Garrison e Reinforcement: la differenza che conta</h2>
      <ul>
        <li><strong>Garrison (Guarnigione):</strong> mandare le tue truppe a difendere il castello di un compagno di gilda. Gli invasori devono prima combattere contro le truppe in Garrison — ma queste truppe <strong>non</strong> beneficiano delle Mura/Trappole dell'ospite.</li>
        <li><strong>Reinforcement (Rinforzo):</strong> posizionare le tue truppe <em>dentro</em> le difese di un compagno di gilda — queste truppe <strong>beneficiano</strong> delle Mura, delle Trappole e dei bonus dell'ospite.</li>
      </ul>

      <h2>Opzioni di protezione</h2>
      <ul>
        <li>Uno <strong>Scudo (Shield)</strong> protegge completamente la tua città dagli attacchi (costoso da mantenere attivo a lungo).</li>
        <li>Un <strong>Rifugio (Shelter)</strong> è un meccanismo gratuito per mettere al sicuro le truppe senza uno scudo.</li>
        <li>La <strong>Torre di guardia</strong> al livello 25 sblocca "Fortify", che riduce del 10% l'ATK delle truppe attaccanti.</li>
        <li>Anche le trappole hanno tier (all'incirca T1-T4) che corrispondono ai valori punteggio di distruzione trappola usati nel KvK.</li>
      </ul>

      <p class="sentinel-hint">Quando la tua città viene attaccata o rilevata da uno scout, il gioco manda una notifica immediata — <strong>Sentinel</strong> può trasformarla in un allarme reale che ti sveglia anche di notte: imposta parole come <code>attack</code> o <code>scout</code>. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Account trappola (archetipo avanzato)</h2>
      <p>Una strategia ben nota nella community: costruire un account che appare debole (Might visibile basso, offensiva minima visibile) mentre in segreto massimizza la capacità di trappole e gli HP delle Mura — attirando attaccanti troppo sicuri di sé verso perdite catastrofiche di truppe.</p>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Rapporti approssimativi di conversione trappola citati dalle guide sugli account trappola: 1 truppa T4 ≈ 1,5 T3 ≈ 2,25 T2 ≈ 4,5 T1 (verifica sempre i rapporti attuali in gioco, dato che cambiano con gli aggiornamenti di bilanciamento).
      </div>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Non dare per scontato che lo Scudo sia una rete di sicurezza per tutto. Protegge dagli attacchi diretti ma non aiuta le truppe colte fuori a raccogliere: pianifica lo schieramento delle truppe separatamente dai tempi dello Scudo.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Non lasciare mai le truppe fuori senza copertura quando lo Scudo sta per scadere.</li>
        <li>Se punti a un profilo da trappola, evita di mostrare Might elevato in modo visibile: rovinerebbe l'esca.</li>
        <li>Riparare le trappole appena danneggiate costa meno che ricostruirle da zero: non rimandare.</li>
      </ul>
    `,
  es: `
      <h1>Trampas y defensa de la ciudad</h1>
      <div class="hazard"></div>
      <p class="lead">Murallas, trampas, Garrison, Reinforcement, Escudo y Refugio: cómo proteger tu ciudad, y cómo funcionan las cuentas trampa.</p>

      <h2>Murallas y trampas</h2>
      <p><strong>Las trampas se construyen sobre la Muralla del Castillo.</strong> Mejorar la Muralla aumenta su HP, su velocidad de reparación y su capacidad máxima de trampas. Mientras la Muralla resista, absorbe golpes y las trampas infligen daño pasivo a los atacantes — cuanto más tiempo resiste, más daño acumulado de trampas reciben los atacantes.</p>

      <h2>Garrison frente a Reinforcement: la diferencia que importa</h2>
      <ul>
        <li><strong>Garrison (Guarnición):</strong> enviar tus propias tropas para defender el castillo de un compañero de gilda. Los invasores deben luchar primero contra las tropas en Garrison — pero estas tropas <strong>no</strong> se benefician de la Muralla/Trampas del anfitrión.</li>
        <li><strong>Reinforcement (Refuerzo):</strong> colocar tus tropas <em>dentro</em> de las defensas de un compañero de gilda — estas tropas <strong>sí</strong> se benefician de la Muralla, las Trampas y los bonos del anfitrión.</li>
      </ul>

      <h2>Opciones de protección</h2>
      <ul>
        <li>Un <strong>Escudo (Shield)</strong> protege por completo tu ciudad de ataques (costoso de mantener de forma continua).</li>
        <li>Un <strong>Refugio (Shelter)</strong> es un mecanismo gratuito para poner a salvo a las tropas sin escudo.</li>
        <li>La <strong>Torre de vigilancia</strong> en el nivel 25 desbloquea "Fortify", que reduce el ATK de las tropas atacantes en un 10%.</li>
        <li>Las propias trampas tienen tiers (aproximadamente T1-T4) que coinciden con los valores de puntos por destrucción de tier de tropa usados en la puntuación del KvK.</li>
      </ul>

      <p class="sentinel-hint">Cuando tu ciudad es atacada o explorada, el juego envía una notificación inmediata — <strong>Sentinel</strong> puede convertirla en una alarma real que te despierte incluso de noche: configura palabras como <code>attack</code> o <code>scout</code>. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Cuentas trampa (arquetipo avanzado)</h2>
      <p>Una estrategia muy conocida en la comunidad: construir una cuenta que parezca débil (Might visible bajo, ofensiva visible mínima) mientras en secreto se maximiza la capacidad de trampas y el HP de la Muralla — atrayendo a atacantes demasiado confiados hacia pérdidas catastróficas de tropas.</p>

      <div class="box box-adv">
        <span class="box-title">Para jugadores avanzados</span>
        Ratios aproximados de conversión de trampas citados por guías de cuentas trampa: 1 tropa T4 ≈ 1,5 T3 ≈ 2,25 T2 ≈ 4,5 T1 (verifica siempre los ratios actuales en el juego, ya que cambian con las actualizaciones de balance).
      </div>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        No asumas que el Escudo es una red de seguridad para todo. Protege contra ataques directos pero no ayuda a las tropas sorprendidas recolectando: planifica el despliegue de tropas por separado del tiempo de tu Escudo.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Nunca dejes tropas fuera sin cobertura cuando tu Escudo esté a punto de expirar.</li>
        <li>Si buscas un perfil trampa, evita mostrar un Might visible alto: arruinaría el cebo.</li>
        <li>Reparar trampas dañadas cuesta menos que reconstruirlas desde cero: no lo postergues.</li>
      </ul>
`,
  fr: `
      <h1>Pièges et défense de la ville</h1>
      <div class="hazard"></div>
      <p class="lead">Murailles, pièges, Garrison, Reinforcement, Bouclier et Abri : comment protéger ta ville, et comment fonctionnent les comptes pièges.</p>

      <h2>Murailles et pièges</h2>
      <p><strong>Les pièges se construisent sur la Muraille du Château.</strong> Améliorer la Muraille augmente ses PV, sa vitesse de réparation et sa capacité maximale de pièges. Tant que la Muraille tient, elle absorbe les coups et les pièges infligent des dégâts passifs aux attaquants — plus elle tient longtemps, plus les attaquants subissent de dégâts cumulés de pièges.</p>

      <h2>Garrison vs Reinforcement : la différence qui compte</h2>
      <ul>
        <li><strong>Garrison :</strong> envoyer tes propres troupes défendre le château d'un membre de guilde. Les envahisseurs doivent d'abord combattre les troupes en Garrison — mais ces troupes ne bénéficient <strong>pas</strong> de la Muraille/des Pièges de l'hôte.</li>
        <li><strong>Reinforcement :</strong> placer tes troupes <em>à l'intérieur</em> des défenses d'un membre de guilde — ces troupes <strong>bénéficient</strong> de la Muraille, des Pièges et des buffs de l'hôte.</li>
      </ul>

      <h2>Options de protection</h2>
      <ul>
        <li>Un <strong>Bouclier (Shield)</strong> protège entièrement ta ville des attaques (coûteux à maintenir en continu).</li>
        <li>Un <strong>Abri (Shelter)</strong> est un mécanisme gratuit pour mettre les troupes en sécurité sans bouclier.</li>
        <li>La <strong>Tour de guet</strong> au niveau 25 débloque « Fortify », qui réduit de 10% l'ATK des troupes attaquantes.</li>
        <li>Les pièges eux-mêmes ont des tiers (environ T1-T4) correspondant aux valeurs de points de destruction par tier de troupe utilisées dans le score du KvK.</li>
      </ul>

      <p class="sentinel-hint">Quand ta ville est attaquée ou espionnée, le jeu envoie une notification immédiate — <strong>Sentinel</strong> peut la transformer en véritable alarme qui te réveille même la nuit : configure des mots-clés comme <code>attack</code> ou <code>scout</code>. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Comptes pièges (archétype avancé)</h2>
      <p>Une stratégie bien connue de la communauté : construire un compte qui paraît faible (Might visible bas, offensive visible minimale) tout en maximisant secrètement la capacité de pièges et les PV de la Muraille — attirant des attaquants trop confiants vers des pertes catastrophiques de troupes.</p>

      <div class="box box-adv">
        <span class="box-title">Pour les joueurs avancés</span>
        Ratios approximatifs de conversion des pièges cités par les guides de comptes pièges : 1 troupe T4 ≈ 1,5 T3 ≈ 2,25 T2 ≈ 4,5 T1 (vérifie toujours les ratios actuels en jeu, car ils évoluent avec les mises à jour d'équilibrage).
      </div>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Ne suppose pas que le Bouclier est un filet de sécurité pour tout. Il protège contre les attaques directes mais n'aide pas les troupes surprises en train de récolter : planifie le déploiement des troupes séparément du timing de ton Bouclier.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Ne laisse jamais de troupes dehors sans couverture quand ton Bouclier est sur le point d'expirer.</li>
        <li>Si tu vises un profil piège, évite d'afficher un Might visible élevé : ça gâcherait l'appât.</li>
        <li>Réparer des pièges endommagés coûte moins cher que les reconstruire de zéro : ne remets pas ça à plus tard.</li>
      </ul>
`
};

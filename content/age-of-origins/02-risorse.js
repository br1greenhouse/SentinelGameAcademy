/* Contenuto tradotto del capitolo — Age of Origins / 02 Resources.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. es: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Risorse</h1>
      <div class="hazard"></div>
      <p class="lead">Le risorse sono il carburante di tutto: edifici, ricerche, truppe. Chi gestisce bene le risorse cresce il doppio a parità di tempo.</p>

      <h2>Le risorse principali</h2>
      <div class="table-wrap"><table>
        <tr><th>Risorsa</th><th>Serve soprattutto per</th><th>Note</th></tr>
        <tr><td><strong>Food</strong> (cibo)</td><td>Truppe, ricerche</td><td>Le truppe consumano food nel tempo: un saldo negativo è normale a fine gioco</td></tr>
        <tr><td><strong>Oil</strong> (petrolio)</td><td>Edifici, ricerche</td><td>Richiestissimo per gli upgrade della Main Hall</td></tr>
        <tr><td><strong>Steel</strong> (acciaio)</td><td>Edifici alti, truppe avanzate</td><td>Si sblocca più avanti, diventa il collo di bottiglia</td></tr>
        <tr><td><strong>Minerals</strong> (minerali)</td><td>Ricerche e upgrade di alto livello</td><td>La risorsa più scarsa: non sprecarla mai</td></tr>
      </table></div>
      <p>Alcune meccaniche avanzate (titani, componenti) usano <strong>materiali dedicati</strong> che si ottengono da eventi e mostri: valgono più delle risorse base, conservali per i potenziamenti pianificati.</p>

      <h2>Raccolta sui tile</h2>
      <ul>
        <li>Manda le squadre sui <strong>tile di risorse</strong> della mappa: più il livello del tile è alto, più raccogli velocemente.</li>
        <li>Usa truppe con <strong>carico alto</strong> (spesso i veicoli) e riempi la marcia al massimo.</li>
        <li>Raccogli <strong>dentro il territorio dell'alleanza</strong>: bonus di velocità e meno rischio di attacchi.</li>
        <li>Prima di dormire: tile pieni e lontani. Durante il giorno: tile veloci e vicini.</li>
      </ul>
      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Non raccogliere fuori bubble durante le KE (Kill Event) o le guerre: una squadra su un tile è il bersaglio preferito di chi cerca punti facili. Vedi <a href="06-combattimento.html">Combattimento</a>.
      </div>

      <h2>Protezione delle risorse</h2>
      <ul>
        <li>Il <strong>Depot</strong> (magazzino) protegge una quota di risorse dal saccheggio: tienilo di livello adeguato.</li>
        <li><strong>Spendi prima di essere attaccato</strong>: le risorse investite in upgrade non si possono rubare.</li>
        <li>Non aprire i <strong>pacchetti risorse</strong> dell'inventario finché non ti servono: nell'inventario sono al sicuro al 100%.</li>
        <li>Se sei un bersaglio, tieni la <strong>bubble</strong> attiva o resta sotto la soglia di risorse che attira i predoni.</li>
      </ul>
      <p class="sentinel-hint">Una squadra che raccoglie fuori dal territorio è un bersaglio: se ti colpiscono il tile mentre sei via, perdi carico e truppe senza accorgertene. <strong>Sentinel</strong> può vigilare la notifica di attacco alla marcia — parole come <code>attack</code> o <code>march</code> — e trasformarla in un allarme reale, anche a telefono in silenzioso. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Uso intelligente degli speed-up</h2>
      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Gli speed-up si usano quasi solo durante gli eventi che premiano ciò che acceleri: costruzione durante i giorni "costruzione", ricerca nei giorni "ricerca", addestramento prima delle KE. Così ogni minuto di speed-up vale doppio: progresso + punti evento.
      </div>
      <ul>
        <li>Speed-up <strong>generici</strong>: i più preziosi, tienili per le emergenze e gli eventi maggiori.</li>
        <li>Speed-up <strong>di addestramento</strong>: accumulali per le fasi di preparazione guerra.</li>
        <li>Speed-up <strong>di guarigione</strong>: usali liberamente, l'ospedale pieno blocca tutto.</li>
      </ul>

      <h2>Farm account</h2>
      <p>Un <strong>farm</strong> è un secondo account usato solo per produrre risorse da trasferire al principale (via commercio di alleanza o "raccolta" concordata). È pratica comune tra i giocatori avanzati.</p>
      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Se gestisci farm: tienile nella stessa alleanza o in un'alleanza-accademia, massimizza Depot e produzione food/oil, e non lasciarci mai truppe di valore. Ricorda che gestire troppe farm diventa un secondo lavoro.
      </div>
      <p>Stanco di saccheggiare la tua farm a mano? <a href="19-tools-script.html#farm-attack">AOO Farm Attack</a>, in <strong>Tools e script</strong>, ripete gli attacchi al posto tuo con un PC Windows e un telefono Android (strumento non ufficiale: l'automazione può violare i Termini di Servizio del gioco).</p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Le tre code (costruzione, ricerca, addestramento) non si fermano mai: è la regola d'oro.</li>
        <li>Riscuoti gli aiuti alleanza: riducono i tempi gratis.</li>
        <li>Guarda sempre cosa costa il <em>prossimo</em> grande upgrade e accumula in anticipo.</li>
      </ul>
    `,
  es: `
      <h1>Recursos</h1>
      <div class="hazard"></div>
      <p class="lead">Los recursos son el combustible de todo: edificios, investigaciones, tropas. Quien gestiona bien los recursos crece el doble en el mismo tiempo.</p>

      <h2>Los recursos principales</h2>
      <div class="table-wrap"><table>
        <tr><th>Recurso</th><th>Sirve sobre todo para</th><th>Notas</th></tr>
        <tr><td><strong>Food</strong> (comida)</td><td>Tropas, investigaciones</td><td>Las tropas consumen food con el tiempo: un saldo negativo es normal a final de partida</td></tr>
        <tr><td><strong>Oil</strong> (petróleo)</td><td>Edificios, investigaciones</td><td>Muy demandado para las mejoras del Main Hall</td></tr>
        <tr><td><strong>Steel</strong> (acero)</td><td>Edificios altos, tropas avanzadas</td><td>Se desbloquea más adelante, se convierte en el cuello de botella</td></tr>
        <tr><td><strong>Minerals</strong> (minerales)</td><td>Investigaciones y mejoras de alto nivel</td><td>El recurso más escaso: nunca lo desperdicies</td></tr>
      </table></div>
      <p>Algunas mecánicas avanzadas (titanes, componentes) usan <strong>materiales dedicados</strong> que se obtienen de eventos y monstruos: valen más que los recursos base, guárdalos para mejoras planificadas.</p>

      <h2>Recolección en tiles</h2>
      <ul>
        <li>Manda escuadras a los <strong>tiles de recursos</strong> del mapa: cuanto más alto el nivel del tile, más rápido recolectas.</li>
        <li>Usa tropas con <strong>carga alta</strong> (a menudo los vehículos) y llena la marcha al máximo.</li>
        <li>Recolecta <strong>dentro del territorio de la alianza</strong>: bono de velocidad y menos riesgo de ataques.</li>
        <li>Antes de dormir: tiles llenos y lejanos. Durante el día: tiles rápidos y cercanos.</li>
      </ul>
      <div class="box box-err">
        <span class="box-title">Error que evitar</span>
        No recolectes fuera de tu bubble durante los KE (Kill Events) o guerras: una escuadra en un tile es el blanco favorito de quien busca puntos fáciles. Ver <a href="06-combattimento.html">Combate</a>.
      </div>

      <h2>Protección de los recursos</h2>
      <ul>
        <li>El <strong>Depot</strong> (almacén) protege una cuota de tus recursos del saqueo: mantenlo a un nivel adecuado.</li>
        <li><strong>Gasta antes de que te ataquen</strong>: los recursos invertidos en mejoras no se pueden robar.</li>
        <li>No abras los <strong>paquetes de recursos</strong> del inventario hasta que los necesites: en el inventario están 100% seguros.</li>
        <li>Si eres un blanco, mantén la <strong>bubble</strong> activa o quédate bajo el umbral de recursos que atrae a los saqueadores.</li>
      </ul>
      <p class="sentinel-hint">Una escuadra recolectando fuera de tu territorio es un blanco: si te golpean el tile mientras estás fuera, pierdes la carga y las tropas sin darte cuenta. <strong>Sentinel</strong> puede vigilar la notificación de ataque a tu marcha — palabras como <code>attack</code> o <code>march</code> — y convertirla en una alarma real, incluso con el teléfono en silencio. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Uso inteligente de los speed-up</h2>
      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Los speed-up se usan casi solo durante los eventos que premian lo que aceleras: construcción en los días "construcción", investigación en los días "investigación", entrenamiento antes de los KE. Así cada minuto de speed-up vale doble: progreso + puntos de evento.
      </div>
      <ul>
        <li>Speed-up <strong>genéricos</strong>: los más valiosos, guárdalos para emergencias y grandes eventos.</li>
        <li>Speed-up de <strong>entrenamiento</strong>: acumúlalos para las fases de preparación de guerra.</li>
        <li>Speed-up de <strong>curación</strong>: úsalos libremente, el hospital lleno bloquea todo.</li>
      </ul>

      <h2>Cuentas farm</h2>
      <p>Un <strong>farm</strong> es una segunda cuenta usada solo para producir recursos que transferir a la principal (vía comercio de alianza o "recolección" acordada). Es práctica común entre jugadores avanzados.</p>
      <div class="box box-adv">
        <span class="box-title">Para jugadores avanzados</span>
        Si gestionas farms: mantenlas en la misma alianza o en una alianza-academia, maximiza Depot y producción de food/oil, y nunca dejes tropas de valor en ellas. Recuerda que gestionar demasiados farms se convierte en un segundo trabajo.
      </div>
      <p>¿Cansado de saquear tu farm a mano? <a href="19-tools-script.html#farm-attack">AOO Farm Attack</a>, en <strong>Herramientas y scripts</strong>, repite los ataques por ti con un PC con Windows y un teléfono Android (herramienta no oficial: la automatización puede infringir los Términos de Servicio del juego).</p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Las tres colas (construcción, investigación, entrenamiento) nunca se detienen: es la regla de oro.</li>
        <li>Reclama las ayudas de alianza: reducen los tiempos gratis.</li>
        <li>Mira siempre cuánto cuesta la <em>próxima</em> gran mejora y acumula con antelación.</li>
      </ul>
`,
  fr: `
      <h1>Ressources</h1>
      <div class="hazard"></div>
      <p class="lead">Les ressources sont le carburant de tout : bâtiments, recherches, troupes. Qui gère bien les ressources grandit deux fois plus vite dans le même temps.</p>

      <h2>Les ressources principales</h2>
      <div class="table-wrap"><table>
        <tr><th>Ressource</th><th>Sert surtout pour</th><th>Notes</th></tr>
        <tr><td><strong>Food</strong> (nourriture)</td><td>Troupes, recherches</td><td>Les troupes consomment de la food avec le temps : un solde négatif est normal en fin de partie</td></tr>
        <tr><td><strong>Oil</strong> (pétrole)</td><td>Bâtiments, recherches</td><td>Très demandé pour les améliorations du Main Hall</td></tr>
        <tr><td><strong>Steel</strong> (acier)</td><td>Bâtiments élevés, troupes avancées</td><td>Se débloque plus tard, devient le goulot d'étranglement</td></tr>
        <tr><td><strong>Minerals</strong> (minerais)</td><td>Recherches et améliorations de haut niveau</td><td>La ressource la plus rare : ne la gaspille jamais</td></tr>
      </table></div>
      <p>Certaines mécaniques avancées (titans, composants) utilisent des <strong>matériaux dédiés</strong> obtenus des événements et des monstres : ils valent plus que les ressources de base, garde-les pour les améliorations planifiées.</p>

      <h2>Récolte sur les tuiles</h2>
      <ul>
        <li>Envoie des escouades sur les <strong>tuiles de ressources</strong> de la carte : plus le niveau de la tuile est élevé, plus tu récoltes vite.</li>
        <li>Utilise des troupes à <strong>charge élevée</strong> (souvent les véhicules) et remplis la marche au maximum.</li>
        <li>Récolte <strong>à l'intérieur du territoire de l'alliance</strong> : bonus de vitesse et moins de risque d'attaques.</li>
        <li>Avant de dormir : tuiles pleines et lointaines. Pendant la journée : tuiles rapides et proches.</li>
      </ul>
      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Ne récolte pas hors de ta bubble pendant les KE (Kill Events) ou les guerres : une escouade sur une tuile est la cible préférée de qui cherche des points faciles. Voir <a href="06-combattimento.html">Combat</a>.
      </div>

      <h2>Protection des ressources</h2>
      <ul>
        <li>Le <strong>Depot</strong> (entrepôt) protège une part de tes ressources du pillage : garde-le à un niveau adéquat.</li>
        <li><strong>Dépense avant d'être attaqué</strong> : les ressources investies dans des améliorations ne peuvent pas être volées.</li>
        <li>N'ouvre pas les <strong>packs de ressources</strong> de l'inventaire avant d'en avoir besoin : dans l'inventaire ils sont sûrs à 100%.</li>
        <li>Si tu es une cible, garde ta <strong>bubble</strong> active ou reste sous le seuil de ressources qui attire les pillards.</li>
      </ul>
      <p class="sentinel-hint">Une escouade qui récolte hors de ton territoire est une cible : si on te frappe la tuile pendant ton absence, tu perds la cargaison et les troupes sans t'en rendre compte. <strong>Sentinel</strong> peut surveiller la notification d'attaque sur ta marche — des mots comme <code>attack</code> ou <code>march</code> — et la transformer en une vraie alarme, même téléphone en silencieux. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Utilisation intelligente des speed-up</h2>
      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Les speed-up s'utilisent presque uniquement pendant les événements qui récompensent ce que tu accélères : construction les jours "construction", recherche les jours "recherche", entraînement avant les KE. Ainsi chaque minute de speed-up vaut double : progrès + points d'événement.
      </div>
      <ul>
        <li>Speed-up <strong>génériques</strong> : les plus précieux, garde-les pour les urgences et les grands événements.</li>
        <li>Speed-up d'<strong>entraînement</strong> : accumule-les pour les phases de préparation de guerre.</li>
        <li>Speed-up de <strong>soin</strong> : utilise-les librement, un hôpital plein bloque tout.</li>
      </ul>

      <h2>Comptes farm</h2>
      <p>Un <strong>farm</strong> est un second compte utilisé uniquement pour produire des ressources à transférer au principal (via le commerce d'alliance ou une "récolte" arrangée). C'est une pratique courante chez les joueurs avancés.</p>
      <div class="box box-adv">
        <span class="box-title">Pour les joueurs avancés</span>
        Si tu gères des farms : garde-les dans la même alliance ou une alliance-académie, maximise Depot et production food/oil, et n'y laisse jamais de troupes de valeur. Gérer trop de farms devient un second travail.
      </div>
      <p>Marre de piller ta farm à la main ? <a href="19-tools-script.html#farm-attack">AOO Farm Attack</a>, dans <strong>Outils et scripts</strong>, répète les attaques à ta place avec un PC Windows et un téléphone Android (outil non officiel : l'automatisation peut enfreindre les Conditions d'utilisation du jeu).</p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Les trois files (construction, recherche, entraînement) ne s'arrêtent jamais : c'est la règle d'or.</li>
        <li>Récupère les aides d'alliance : elles réduisent les délais gratuitement.</li>
        <li>Regarde toujours combien coûte la <em>prochaine</em> grande amélioration et accumule à l'avance.</li>
      </ul>
`
};

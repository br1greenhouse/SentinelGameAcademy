/* Contenuto tradotto del capitolo — Age of Origins / 05 Troops. */
var PAGE_I18N = {
  it: `
      <h1>Truppe</h1>
      <div class="hazard"></div>
      <p class="lead">Le truppe sono il tuo esercito e la parte più costosa del tuo BP. Capire chi fa cosa in battaglia decide vittorie e perdite.</p>

      <h2>Tipologie e righe di combattimento</h2>
      <p>In battaglia l'esercito è schierato su righe. Semplificando:</p>
      <div class="table-wrap"><table>
        <tr><th>Riga</th><th>Tipologia</th><th>Ruolo</th></tr>
        <tr><td><strong>Front row (melee)</strong></td><td>Fanteria da mischia / unità corazzate</td><td>Assorbe i danni e protegge le righe dietro</td></tr>
        <tr><td><strong>Mid-range</strong></td><td>Tiratori a media distanza / veicoli</td><td>Danno costante, equilibrio tra resistenza e attacco</td></tr>
        <tr><td><strong>Long-range</strong></td><td>Artiglieria / lanciarazzi</td><td>Danno massimo, fragilissime se raggiunte</td></tr>
      </table></div>
      <p>Regola pratica: <strong>il front row muore per far sparare il long range</strong>. Un esercito senza prima linea perde le unità più costose subito.</p>

      <h2>Tier delle truppe</h2>
      <ul>
        <li>Le truppe hanno livelli (T1, T2, ... fino ai tier massimi) sbloccati da edifici e ricerche.</li>
        <li>Un tier superiore ha statistiche migliori su tutto: <strong>poche truppe alte battono molte truppe basse</strong>, a parità di consumo.</li>
        <li>Le truppe basse restano utili come raccoglitrici e come "carne" sacrificabile in prima fila.</li>
      </ul>

      <h2>Come leggere gli attributi</h2>
      <div class="table-wrap"><table>
        <tr><th>Attributo</th><th>Significato</th></tr>
        <tr><td>Attack</td><td>Danno inflitto</td></tr>
        <tr><td>Defense</td><td>Riduce il danno subito</td></tr>
        <tr><td>HP</td><td>Punti vita: quanti colpi regge</td></tr>
        <tr><td>Lethality</td><td>Aumenta le perdite definitive inflitte al nemico</td></tr>
        <tr><td>Speed</td><td>Velocità di marcia sulla mappa</td></tr>
        <tr><td>Load</td><td>Quante risorse trasporta (raccolta e saccheggio)</td></tr>
      </table></div>

      <h2>Addestrare, promuovere o sacrificare</h2>
      <ul>
        <li><strong>Addestra</strong> sempre il tier più alto disponibile quando prepari guerre o eventi KE.</li>
        <li><strong>Promuovi</strong> (upgrade delle truppe esistenti) quando sblocchi un tier nuovo: costa meno che addestrare da zero e spesso dà punti evento.</li>
        <li><strong>Sacrifica/congeda</strong> truppe basse solo se il food è fuori controllo o se un evento premia la sostituzione.</li>
      </ul>
      <p class="sentinel-hint">Reclutare un grosso lotto di truppe richiede ore: finché non torni, la caserma resta ferma. <strong>Sentinel</strong> intercetta la notifica di <em>addestramento completato</em> e te lo ricorda con un allarme reale, così non lasci il Camp inattivo mezza giornata — imposta parole come <code>training</code>. <a href="../../sentinel.html">Impostala così</a></p>

      <h2>Composizioni base</h2>
      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Composizione generica da cui partire: <strong>una quota ridotta di front row, una di mid e la massa in long range</strong>, poi adattata al bersaglio. Le percentuali esatte dipendono da mostri o PvP: vedi <a href="07-formazioni.html">Formazioni</a>.
      </div>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Addestrare "un po' di tutto in parti uguali". Gli eserciti equilibrati al 33% sono deboli ovunque. Specializzati (di solito long range) e usa le altre righe come protezione.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio NRC</span>
        Prima di una guerra, comunica agli R4/R5 quante truppe del tuo tier massimo hai: i rally si costruiscono sui numeri reali, non su quelli sperati.
      </div>
    `,
  es: `
      <h1>Tropas</h1>
      <div class="hazard"></div>
      <p class="lead">Las tropas son tu ejército y la parte más cara de tu BP. Entender quién hace qué en batalla decide victorias y derrotas.</p>

      <h2>Tipologías y filas de combate</h2>
      <p>En batalla el ejército se despliega en filas. Simplificando:</p>
      <div class="table-wrap"><table>
        <tr><th>Fila</th><th>Tipología</th><th>Rol</th></tr>
        <tr><td><strong>Front row (melee)</strong></td><td>Infantería cuerpo a cuerpo / unidades acorazadas</td><td>Absorbe el daño y protege las filas de detrás</td></tr>
        <tr><td><strong>Mid-range</strong></td><td>Tiradores a media distancia / vehículos</td><td>Daño constante, equilibrio entre resistencia y ataque</td></tr>
        <tr><td><strong>Long-range</strong></td><td>Artillería / lanzacohetes</td><td>Daño máximo, muy frágiles si son alcanzadas</td></tr>
      </table></div>
      <p>Regla práctica: <strong>la front row muere para que dispare la long range</strong>. Un ejército sin primera línea pierde primero sus unidades más caras.</p>

      <h2>Tiers de las tropas</h2>
      <ul>
        <li>Las tropas tienen niveles (T1, T2... hasta los tiers máximos) desbloqueados por edificios e investigaciones.</li>
        <li>Un tier superior tiene mejores estadísticas en todo: <strong>pocas tropas altas vencen a muchas tropas bajas</strong>, con el mismo consumo.</li>
        <li>Las tropas bajas siguen siendo útiles como recolectoras y como "carne" sacrificable en primera fila.</li>
      </ul>

      <h2>Cómo leer los atributos</h2>
      <div class="table-wrap"><table>
        <tr><th>Atributo</th><th>Significado</th></tr>
        <tr><td>Attack</td><td>Daño infligido</td></tr>
        <tr><td>Defense</td><td>Reduce el daño recibido</td></tr>
        <tr><td>HP</td><td>Puntos de vida: cuántos golpes aguanta</td></tr>
        <tr><td>Lethality</td><td>Aumenta las pérdidas definitivas infligidas al enemigo</td></tr>
        <tr><td>Speed</td><td>Velocidad de marcha en el mapa</td></tr>
        <tr><td>Load</td><td>Cuántos recursos transporta (recolección y saqueo)</td></tr>
      </table></div>

      <h2>Entrenar, promover o sacrificar</h2>
      <ul>
        <li><strong>Entrena</strong> siempre el tier más alto disponible cuando prepares guerras o eventos KE.</li>
        <li><strong>Promueve</strong> (mejora de tropas existentes) cuando desbloquees un tier nuevo: cuesta menos que entrenar desde cero y a menudo da puntos de evento.</li>
        <li><strong>Sacrifica/licencia</strong> tropas bajas solo si el food está fuera de control o si un evento premia la sustitución.</li>
      </ul>
      <p class="sentinel-hint">Entrenar un gran lote de tropas lleva horas: hasta que vuelvas, el cuartel se queda parado. <strong>Sentinel</strong> capta la notificación de <em>entrenamiento completado</em> y te lo recuerda con una alarma real, así no dejas el Camp parado medio día — configura palabras como <code>training</code>. <a href="../../sentinel.html">Configúralo así</a></p>

      <h2>Composiciones básicas</h2>
      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Composición genérica de la que partir: <strong>una cuota reducida de front row, una de mid y la masa en long range</strong>, luego adaptada al objetivo. Los porcentajes exactos dependen de monstruos o PvP: ver <a href="07-formazioni.html">Formaciones</a>.
      </div>

      <div class="box box-err">
        <span class="box-title">Error que evitar</span>
        Entrenar "un poco de todo en partes iguales". Los ejércitos equilibrados al 33% son débiles en todas partes. Especialízate (normalmente long range) y usa las otras filas como protección.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Consejo NRC</span>
        Antes de una guerra, dile a tus R4/R5 cuántas tropas de tu tier máximo tienes: los rallies se construyen sobre números reales, no sobre los deseados.
      </div>
`,
  fr: `
      <h1>Troupes</h1>
      <div class="hazard"></div>
      <p class="lead">Les troupes sont ton armée et la partie la plus coûteuse de ton BP. Comprendre qui fait quoi au combat décide des victoires et des défaites.</p>

      <h2>Types et rangs de combat</h2>
      <p>En bataille l'armée se déploie en rangs. En simplifiant :</p>
      <div class="table-wrap"><table>
        <tr><th>Rang</th><th>Type</th><th>Rôle</th></tr>
        <tr><td><strong>Front row (mêlée)</strong></td><td>Infanterie de mêlée / unités blindées</td><td>Absorbe les dégâts et protège les rangs derrière</td></tr>
        <tr><td><strong>Mid-range</strong></td><td>Tireurs à moyenne distance / véhicules</td><td>Dégâts constants, équilibre entre résistance et attaque</td></tr>
        <tr><td><strong>Long-range</strong></td><td>Artillerie / lance-roquettes</td><td>Dégâts maximaux, très fragiles si atteintes</td></tr>
      </table></div>
      <p>Règle pratique : <strong>la front row meurt pour laisser tirer la long range</strong>. Une armée sans première ligne perd d'abord ses unités les plus coûteuses.</p>

      <h2>Tiers des troupes</h2>
      <ul>
        <li>Les troupes ont des niveaux (T1, T2... jusqu'aux tiers maximaux) débloqués par les bâtiments et les recherches.</li>
        <li>Un tier supérieur a de meilleures statistiques partout : <strong>peu de troupes hautes battent beaucoup de troupes basses</strong>, à consommation égale.</li>
        <li>Les troupes basses restent utiles comme récolteuses et comme "chair à canon" sacrifiable en première ligne.</li>
      </ul>

      <h2>Comment lire les attributs</h2>
      <div class="table-wrap"><table>
        <tr><th>Attribut</th><th>Signification</th></tr>
        <tr><td>Attack</td><td>Dégâts infligés</td></tr>
        <tr><td>Defense</td><td>Réduit les dégâts subis</td></tr>
        <tr><td>HP</td><td>Points de vie : combien de coups ça encaisse</td></tr>
        <tr><td>Lethality</td><td>Augmente les pertes définitives infligées à l'ennemi</td></tr>
        <tr><td>Speed</td><td>Vitesse de marche sur la carte</td></tr>
        <tr><td>Load</td><td>Combien de ressources ça transporte (récolte et pillage)</td></tr>
      </table></div>

      <h2>Entraîner, promouvoir ou sacrifier</h2>
      <ul>
        <li><strong>Entraîne</strong> toujours le tier le plus élevé disponible quand tu prépares des guerres ou des événements KE.</li>
        <li><strong>Promeus</strong> (amélioration des troupes existantes) quand tu débloques un nouveau tier : ça coûte moins cher qu'entraîner depuis zéro et donne souvent des points d'événement.</li>
        <li><strong>Sacrifie/licencie</strong> les troupes basses seulement si la food est hors de contrôle ou si un événement récompense le remplacement.</li>
      </ul>
      <p class="sentinel-hint">Entraîner un gros lot de troupes prend des heures : tant que tu n'es pas revenu, la caserne reste à l'arrêt. <strong>Sentinel</strong> capte la notification d'<em>entraînement terminé</em> et te le rappelle avec une vraie alarme, pour ne pas laisser le Camp inactif une demi-journée — configure des mots comme <code>training</code>. <a href="../../sentinel.html">Configure-le ainsi</a></p>

      <h2>Compositions de base</h2>
      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Composition générique de départ : <strong>une petite part de front row, une de mid et la masse en long range</strong>, puis adaptée à la cible. Les pourcentages exacts dépendent des monstres ou du PvP : voir <a href="07-formazioni.html">Formations</a>.
      </div>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Entraîner "un peu de tout à parts égales". Les armées équilibrées à 33% sont faibles partout. Spécialise-toi (généralement long range) et utilise les autres rangs comme protection.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Conseil NRC</span>
        Avant une guerre, dis à tes R4/R5 combien de troupes de ton tier maximal tu as : les rallies se construisent sur des chiffres réels, pas espérés.
      </div>
`
};

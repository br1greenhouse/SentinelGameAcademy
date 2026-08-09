/* Contenuto tradotto del capitolo — Clash of Clans / 13 Ranked Mode & League System.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Modalità Ranked e leghe</h1>
      <div class="hazard"></div>
      <p class="lead">Il multiplayer dell'Home Village è diviso in due modalità distinte, con regole diverse su scudo, attacchi e cosa conta per la classifica in lega.</p>

      <h2>Battles vs Ranked Battles</h2>
      <p>Da una ristrutturazione recente, il multiplayer dell'Home Village è diviso in due modalità separate:</p>
      <ul>
        <li><strong>Battles</strong> — casuale, attacchi illimitati, abbinato per livello di Municipio; è di fatto la modalità "farming", con regole di scudo semplificate e nessun effetto sulla classifica in lega.</li>
        <li><strong>Ranked Battles</strong> — sbloccata a <strong>Municipio 7</strong>, abbinata per lega/posizione Trofei, con un numero limitato di attacchi e difese a settimana. I Trofei si guadagnano o perdono solo qui.</li>
      </ul>
      <p>Entrambe le modalità contano per lo Star Bonus giornaliero, ma solo le Ranked Battle influenzano la posizione in lega.</p>

      <h2>La scala delle leghe</h2>
      <p>La scala attuale attraversa 33 livelli di sotto-lega prima di raggiungere lo status Legend: <strong>Unranked → Skeleton (1-3) → Barbarian (4-6) → Archer (7-9) → Wizard (10-12) → Valkyrie (13-15) → Witch (16-18) → Golem (19-21) → P.E.K.K.A (22-24) → Titan/Electro Titan (25-27) → Dragon (28-30) → Electro/Electro Dragon (31-33) → Legend</strong>. Ogni livello di Municipio ha una lega minima fissa sotto cui non può retrocedere (un "pavimento di lega"); potenziare il Municipio a metà torneo può promuovere automaticamente al nuovo pavimento.</p>

      <h2>Legend League</h2>
      <p>La Legend League è ora divisa in tre livelli, ciascuno con Star Bonus e League Bonus identici ma <strong>Modificatori di Battaglia</strong> (buff/malus a difesa e attacco) e struttura diverse:</p>
      <div class="table-wrap"><table>
        <tr><th>Livello</th><th>Formato</th><th>Attacchi</th><th>Promozione</th></tr>
        <tr><td>Legend III</td><td>Torneo settimanale</td><td>24 battaglie/settimana</td><td>Top 5 di ogni girone da 100 giocatori promuove ogni settimana</td></tr>
        <tr><td>Legend II</td><td>Torneo settimanale</td><td>30 battaglie/settimana</td><td>Top 3 di ogni girone promuove ogni settimana</td></tr>
        <tr><td>Legend I</td><td>Torneo di 4 settimane</td><td>8 battaglie/giorno</td><td>Chi è sotto una certa soglia retrocede ogni settimana</td></tr>
      </table></div>
      <p>I Modificatori di Battaglia crescono attraverso i livelli — Legend I applica il bonus difensivo più grande e la penalità più grande agli Eroi attaccanti, rendendo la difesa top-tier molto più difficile da sfondare rispetto a Legend III.</p>
      <p>Un aggiornamento recente ha anche rilassato molto le regole di inattività: i giocatori ora hanno circa <strong>4 settimane</strong> prima che scatti qualsiasi retrocessione (prima molto meno), con la retrocessione successiva limitata a un rango ogni ulteriori 4 settimane invece di un calo immediato.</p>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        I numeri esatti su attacchi per livello e soglie di promozione in Legend League cambiano periodicamente con gli aggiornamenti del gioco: prima di trattarli come regole fisse, conferma i valori attuali direttamente in gioco.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Se stai spingendo verso una lega più alta a fine stagione, calcola quanti attacchi ti restano davvero prima del reset: un attacco rischioso da 3 stelle contro un bersaglio troppo difficile vale meno di due attacchi sicuri contro bersagli alla tua portata.
      </div>
    `,
  es: `
      <h1>Modo Ranked y sistema de ligas</h1>
      <div class="hazard"></div>
      <p class="lead">El multijugador de Home Village se divide en dos modos distintos, con reglas diferentes sobre escudos, ataques y qué cuenta para la posición en liga.</p>

      <h2>Battles vs. Ranked Battles</h2>
      <p>Tras una reestructuración reciente, el multijugador de Home Village se divide en dos modos separados:</p>
      <ul>
        <li><strong>Battles</strong> — casual, ataques ilimitados, emparejado por nivel de Ayuntamiento; es en la práctica el modo "farmeo", con reglas de Escudo simplificadas y sin efecto en la posición de liga.</li>
        <li><strong>Ranked Battles</strong> — se desbloquea en <strong>Ayuntamiento 7</strong>, emparejado por posición de liga/Trofeos, con un número limitado de ataques y defensas por semana. Los Trofeos se ganan o pierden solo aquí.</li>
      </ul>
      <p>Ambos modos cuentan para el Star Bonus diario, pero solo las Ranked Battles afectan a la posición de liga.</p>

      <h2>La escala de ligas</h2>
      <p>La escala actual recorre 33 niveles de subliga con nombre antes de llegar al estatus Legend: <strong>Unranked → Skeleton (1-3) → Barbarian (4-6) → Archer (7-9) → Wizard (10-12) → Valkyrie (13-15) → Witch (16-18) → Golem (19-21) → P.E.K.K.A (22-24) → Titan/Electro Titan (25-27) → Dragon (28-30) → Electro/Electro Dragon (31-33) → Legend</strong>. Cada nivel de Ayuntamiento tiene una liga mínima fija de la que no puede descender (un "piso de liga"); mejorar el Ayuntamiento a mitad de torneo puede ascender automáticamente al jugador a su nuevo piso.</p>

      <h2>Legend League</h2>
      <p>La Legend League ahora está dividida en tres niveles, cada uno con recompensas idénticas de Star Bonus y League Bonus pero distintos <strong>Modificadores de Batalla</strong> (bonos y penalizaciones de ataque/defensa) y estructura:</p>
      <div class="table-wrap"><table>
        <tr><th>Nivel</th><th>Formato</th><th>Ataques</th><th>Promoción</th></tr>
        <tr><td>Legend III</td><td>Torneo semanal</td><td>24 batallas/semana</td><td>Top 5 de cada grupo de 100 jugadores asciende cada semana</td></tr>
        <tr><td>Legend II</td><td>Torneo semanal</td><td>30 batallas/semana</td><td>Top 3 de cada grupo asciende cada semana</td></tr>
        <tr><td>Legend I</td><td>Torneo de 4 semanas</td><td>8 batallas/día</td><td>Jugadores por debajo de un corte descienden cada semana</td></tr>
      </table></div>
      <p>Los Modificadores de Batalla se intensifican en los niveles superiores — Legend I aplica el mayor bono defensivo y la mayor penalización a los Héroes atacantes, haciendo que la defensa de alto nivel sea notablemente más difícil de superar que en Legend III.</p>
      <p>Una actualización reciente también relajó bastante las reglas de inactividad: los jugadores ahora tienen aproximadamente <strong>4 semanas</strong> antes de que empiece cualquier descenso (antes mucho menos), con descensos posteriores limitados a un rango cada 4 semanas adicionales en vez de una caída inmediata.</p>

      <div class="box box-adv">
        <span class="box-title">Avanzado</span>
        Los topes exactos de ataques por nivel y los cortes de promoción en Legend League cambian periódicamente con las actualizaciones del juego: antes de tratarlos como reglas fijas, confirma los números actuales directamente en el juego.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Si estás empujando hacia una liga más alta al final de una temporada, calcula cuántos ataques te quedan realmente antes del reinicio: un intento arriesgado de 3 estrellas contra un objetivo demasiado difícil vale menos que dos ataques seguros contra objetivos a tu alcance.
      </div>
`,
  fr: `
      <h1>Mode Ranked et système de ligues</h1>
      <div class="hazard"></div>
      <p class="lead">Le multijoueur du Home Village est divisé en deux modes distincts, avec des règles différentes sur les boucliers, les attaques, et ce qui compte pour le classement en ligue.</p>

      <h2>Battles vs. Ranked Battles</h2>
      <p>Suite à une restructuration récente, le multijoueur du Home Village est divisé en deux modes séparés :</p>
      <ul>
        <li><strong>Battles</strong> — décontracté, attaques illimitées, apparié par niveau d'Hôtel de Ville ; c'est en pratique le mode « farming », avec des règles de Bouclier simplifiées et aucun effet sur le classement en ligue.</li>
        <li><strong>Ranked Battles</strong> — débloqué à l'<strong>Hôtel de Ville 7</strong>, apparié par classement de ligue/Trophées, avec un nombre limité d'attaques et de défenses par semaine. Les Trophées ne se gagnent ou se perdent qu'ici.</li>
      </ul>
      <p>Les deux modes comptent pour le Star Bonus quotidien, mais seules les Ranked Battles affectent la position en ligue.</p>

      <h2>L'échelle des ligues</h2>
      <p>L'échelle actuelle traverse 33 paliers de sous-ligue nommés avant d'atteindre le statut Legend : <strong>Unranked → Skeleton (1-3) → Barbarian (4-6) → Archer (7-9) → Wizard (10-12) → Valkyrie (13-15) → Witch (16-18) → Golem (19-21) → P.E.K.K.A (22-24) → Titan/Electro Titan (25-27) → Dragon (28-30) → Electro/Electro Dragon (31-33) → Legend</strong>. Chaque niveau d'Hôtel de Ville a une ligue minimale fixe sous laquelle il ne peut être rétrogradé (un « plancher de ligue ») ; améliorer l'Hôtel de Ville en cours de tournoi peut promouvoir automatiquement le joueur à son nouveau plancher.</p>

      <h2>Legend League</h2>
      <p>La Legend League est désormais divisée en trois paliers, chacun avec des récompenses identiques de Star Bonus et League Bonus mais des <strong>Modificateurs de Bataille</strong> (bonus et pénalités d'attaque/défense) et une structure différents :</p>
      <div class="table-wrap"><table>
        <tr><th>Palier</th><th>Format</th><th>Attaques</th><th>Promotion</th></tr>
        <tr><td>Legend III</td><td>Tournoi hebdomadaire</td><td>24 batailles/semaine</td><td>Top 5 de chaque groupe de 100 joueurs promu chaque semaine</td></tr>
        <tr><td>Legend II</td><td>Tournoi hebdomadaire</td><td>30 batailles/semaine</td><td>Top 3 de chaque groupe promu chaque semaine</td></tr>
        <tr><td>Legend I</td><td>Tournoi de 4 semaines</td><td>8 batailles/jour</td><td>Les joueurs sous un seuil sont rétrogradés chaque semaine</td></tr>
      </table></div>
      <p>Les Modificateurs de Bataille s'intensifient à travers les paliers — Legend I applique le plus gros bonus défensif et la plus grosse pénalité aux Héros attaquants, rendant la défense du plus haut niveau nettement plus difficile à percer qu'en Legend III.</p>
      <p>Une mise à jour récente a aussi beaucoup assoupli les règles d'inactivité : les joueurs ont désormais environ <strong>4 semaines</strong> avant qu'une rétrogradation ne commence (bien moins auparavant), la rétrogradation suivante étant ensuite limitée à un rang par tranche de 4 semaines supplémentaires plutôt qu'une chute immédiate.</p>

      <div class="box box-adv">
        <span class="box-title">Avancé</span>
        Les plafonds d'attaques exacts par palier et les seuils de promotion en Legend League changent périodiquement avec les mises à jour du jeu : avant de les traiter comme des règles figées, confirme les chiffres actuels directement en jeu.
      </div>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Si tu vises une ligue supérieure en fin de saison, calcule combien d'attaques il te reste réellement avant la réinitialisation : une tentative risquée à 3 étoiles contre une cible trop difficile vaut moins que deux attaques sûres contre des cibles à ta portée.
      </div>
`
};

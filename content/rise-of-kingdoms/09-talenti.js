/* Contenuto tradotto del capitolo — Rise of Kingdoms / 09 Talent trees.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Alberi dei talenti</h1>
      <div class="hazard"></div>
      <p class="lead">I tre rami colore, i punti talento e come scegliere un comandante adatto a un ruolo specifico.</p>

      <p>Ogni comandante attinge da <strong>3 delle 15 specialità totali dell'albero dei talenti</strong>, organizzate in tre rami colorati:</p>
      <ul>
        <li><strong>Ramo rosso</strong> — quale tipo di truppa il comandante potenzia: Fanteria, Cavalleria, Arcieri, o un percorso generalista (Leadership/Integration) che potenzia tutti i tipi di truppa.</li>
        <li><strong>Ramo giallo</strong> — l'attività in cui il comandante eccelle: Garrison, Conquering, Gathering, Peacekeeping, Support, o Versatility.</li>
        <li><strong>Ramo blu</strong> — il focus esecutivo in combattimento, il più delle volte Attack, Defense, Mobility, Support, o Skill.</li>
      </ul>

      <p><strong>Punti talento:</strong> se ne guadagna uno ogni volta che un comandante sale di livello XP, più punti bonus ai livelli stella 5 e 6, per un massimo comunemente citato di <strong>74 punti</strong> al livello 60.</p>

      <h2>Raggruppamenti per specialità del ramo giallo</h2>
      <p>Utile per scegliere un comandante adatto a un compito specifico:</p>
      <ul>
        <li><strong>Garrison</strong> (difesa): Charles Martel, Constantine I, Eulji Mundeok, Hermann, Kusunoki Masashige, Pelagius, Richard I, Yi Seong-Gye.</li>
        <li><strong>Conquering</strong> (rally/attacco città): Baibars, Frederick I, Hannibal Barca, Julius Caesar, Mehmed II, Osman I, Saladin, Scipio Africanus.</li>
        <li><strong>Peacekeeping</strong> (PvE/barbari): Belisarius, Boudica, Cao Cao, Lohar, Minamoto no Yoshitsune.</li>
        <li><strong>Gathering</strong>: Centurion, Cleopatra VII, Constance, Gaius Marius.</li>
        <li><strong>Skill</strong> (il gruppo più ampio — danno da skill/generazione rage): Baibars, Boudica, Constance, El Cid, Frederick I, Gaius Marius, Hermann, Kusunoki Masashige, Mehmed II, Minamoto no Yoshitsune, Osman I, Pelagius, Sun Tzu, Yi Seong-Gye.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Riassegnare i punti talento è possibile tramite un oggetto Talent Reset, ma è costoso e scala con i punti già spesi. Non investire talenti su un comandante prima di essere sicuro del ruolo che avrà.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Il ramo giallo definisce il "lavoro" del comandante: parti da lì per capire a cosa serve.</li>
        <li>74 punti al livello 60 non bastano per riempire tutti e tre i rami: concentrati su un piano preciso prima di investire.</li>
        <li>Un Talent Reset è costoso: pianifica bene prima di assegnare i punti, non dopo.</li>
      </ul>
    `,
  es: `
      <h1>Árboles de talentos</h1>
      <div class="hazard"></div>
      <p class="lead">Las tres ramas por colores, los puntos de talento y cómo elegir un comandante adecuado para un rol específico.</p>

      <p>Cada comandante utiliza <strong>3 de las 15 especialidades totales del árbol de talentos</strong>, organizadas en tres ramas por colores:</p>
      <ul>
        <li><strong>Árbol rojo</strong> — qué tipo de tropa potencia el comandante: Infantería, Caballería, Arqueros, o un camino generalista (Leadership/Integration) que potencia todos los tipos de tropa.</li>
        <li><strong>Árbol amarillo</strong> — la actividad en la que destaca el comandante: Garrison, Conquering, Gathering, Peacekeeping, Support, o Versatility.</li>
        <li><strong>Árbol azul</strong> — el enfoque de ejecución en combate, con mayor frecuencia Attack, Defense, Mobility, Support, o Skill.</li>
      </ul>

      <p><strong>Puntos de talento:</strong> se otorga uno cada vez que un comandante sube un nivel de XP, más puntos extra en los niveles de estrella 5 y 6, para un máximo comúnmente citado de <strong>74 puntos</strong> en el nivel 60.</p>

      <h2>Agrupaciones por especialidad del árbol amarillo</h2>
      <p>Útil para elegir un comandante para un trabajo específico:</p>
      <ul>
        <li><strong>Garrison</strong> (defensa): Charles Martel, Constantine I, Eulji Mundeok, Hermann, Kusunoki Masashige, Pelagius, Richard I, Yi Seong-Gye.</li>
        <li><strong>Conquering</strong> (rally/ataque de ciudad): Baibars, Frederick I, Hannibal Barca, Julius Caesar, Mehmed II, Osman I, Saladin, Scipio Africanus.</li>
        <li><strong>Peacekeeping</strong> (PvE/bárbaros): Belisarius, Boudica, Cao Cao, Lohar, Minamoto no Yoshitsune.</li>
        <li><strong>Gathering</strong>: Centurion, Cleopatra VII, Constance, Gaius Marius.</li>
        <li><strong>Skill</strong> (el grupo más grande — daño de habilidad/generación de rage): Baibars, Boudica, Constance, El Cid, Frederick I, Gaius Marius, Hermann, Kusunoki Masashige, Mehmed II, Minamoto no Yoshitsune, Osman I, Pelagius, Sun Tzu, Yi Seong-Gye.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Reasignar puntos de talento es posible mediante un objeto Talent Reset, pero es caro y escala con los puntos ya gastados. No invicrtas talentos en un comandante antes de estar seguro de su rol previsto.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>El árbol amarillo define el "trabajo" del comandante: empieza por ahí para entender para qué sirve.</li>
        <li>74 puntos en el nivel 60 no bastan para llenar las tres ramas: define un plan antes de invertir.</li>
        <li>Un Talent Reset es caro: planifica bien antes de asignar puntos, no después.</li>
      </ul>
`,
  fr: `
      <h1>Arbres de talents</h1>
      <div class="hazard"></div>
      <p class="lead">Les trois branches colorées, les points de talent, et comment choisir un commandant adapté à un rôle spécifique.</p>

      <p>Chaque commandant puise dans <strong>3 des 15 spécialités totales de l'arbre de talents</strong>, organisées en trois branches colorées :</p>
      <ul>
        <li><strong>Arbre rouge</strong> — quel type de troupe le commandant renforce : Infanterie, Cavalerie, Archers, ou un chemin généraliste (Leadership/Integration) qui renforce tous les types de troupe.</li>
        <li><strong>Arbre jaune</strong> — l'activité dans laquelle le commandant excelle : Garrison, Conquering, Gathering, Peacekeeping, Support, ou Versatility.</li>
        <li><strong>Arbre bleu</strong> — l'axe d'exécution au combat, le plus souvent Attack, Defense, Mobility, Support, ou Skill.</li>
      </ul>

      <p><strong>Points de talent :</strong> un point est accordé à chaque niveau d'XP gagné par un commandant, plus des points bonus aux niveaux d'étoile 5 et 6, pour un maximum couramment cité de <strong>74 points</strong> au niveau 60.</p>

      <h2>Regroupements par spécialité de l'arbre jaune</h2>
      <p>Utile pour choisir un commandant pour une tâche spécifique :</p>
      <ul>
        <li><strong>Garrison</strong> (défense) : Charles Martel, Constantine I, Eulji Mundeok, Hermann, Kusunoki Masashige, Pelagius, Richard I, Yi Seong-Gye.</li>
        <li><strong>Conquering</strong> (rally/attaque de ville) : Baibars, Frederick I, Hannibal Barca, Julius Caesar, Mehmed II, Osman I, Saladin, Scipio Africanus.</li>
        <li><strong>Peacekeeping</strong> (PvE/barbares) : Belisarius, Boudica, Cao Cao, Lohar, Minamoto no Yoshitsune.</li>
        <li><strong>Gathering</strong> : Centurion, Cleopatra VII, Constance, Gaius Marius.</li>
        <li><strong>Skill</strong> (le plus grand groupe — dégâts de compétence/génération de rage) : Baibars, Boudica, Constance, El Cid, Frederick I, Gaius Marius, Hermann, Kusunoki Masashige, Mehmed II, Minamoto no Yoshitsune, Osman I, Pelagius, Sun Tzu, Yi Seong-Gye.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Réattribuer les points de talent est possible via un objet Talent Reset, mais c'est coûteux et ça augmente avec les points déjà dépensés. N'investis pas de talents sur un commandant avant d'être sûr de son rôle prévu.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>L'arbre jaune définit le « métier » du commandant : commence par là pour comprendre à quoi il sert.</li>
        <li>74 points au niveau 60 ne suffisent pas pour remplir les trois branches : arrête un plan avant d'investir.</li>
        <li>Un Talent Reset est coûteux : planifie bien avant d'assigner les points, pas après.</li>
      </ul>
`
};

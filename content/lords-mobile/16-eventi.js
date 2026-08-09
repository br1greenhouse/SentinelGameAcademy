/* Contenuto tradotto del capitolo — Lords Mobile / 16 Events calendar.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Calendario eventi</h1>
      <div class="hazard"></div>
      <p class="lead">Guild Fest e tutti gli altri eventi di Gilda, Regno, mostri e Turf: cosa aspettarsi e come prepararti.</p>

      <h2>Eventi di Gilda</h2>
      <p>Chaos Arena, Darknest Crusade, Dragon Arena, Guild Bash, Guild Expedition, Guild Fest, Guild Showdown.</p>

      <h2>Eventi di Regno</h2>
      <p>Kingdom Clash (KvK), Lords Cup.</p>

      <h2>Eventi mostri</h2>
      <p>Code 66, Phantom Pains.</p>

      <h2>Eventi Turf (individuali)</h2>
      <p>24h Challenge, Hell Event, Solo Event, Bargain Store, Labyrinth Alert, Limited Challenge, Super Gem Time.</p>

      <h2>Eventi Wonder Battle</h2>
      <p>Battle Royal, Feudal War, War for the Chalice, War of Wonders.</p>

      <h2>Guild Fest (dettaglio)</h2>
      <p>Un evento della <strong>durata di 7 giorni</strong>, tipicamente organizzato poco dopo il KvK. Struttura: 2 slot di Solo Quest + 20 slot di Guild Quest su una board condivisa, con centinaia di missioni possibili che valgono all'incirca 93-319 punti ciascuna (es. colpire mostri, completare Hero Stage, raccogliere risorse, colpire Essenze Darknest di alto livello, addestrare truppe, completare Hell Event). Tentativi extra di missione si possono acquistare per 1.000 Gemme l'uno dopo che quelli gratuiti sono finiti.</p>

      <div class="box box-f2p">
        <span class="box-title">Per giocatori F2P</span>
        Le ricompense del Guild Fest non sempre giustificano la spesa necessaria a raggiungere le soglie di punteggio competitive — trattalo come un bel bonus, non come un evento da vincere a tutti i costi, se non stai investendo soldi veri.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Segna sul calendario il KvK e il Guild Fest: sono gli eventi con l'impatto maggiore sulla pianificazione settimanale.</li>
        <li>Non sottovalutare gli eventi Turf individuali (Hell Event, Solo Event): sono i canali F2P più affidabili.</li>
        <li>Controlla la board del Guild Fest ogni giorno: molte missioni si completano quasi gratis con azioni che faresti comunque.</li>
      </ul>
    `,
  es: `
      <h1>Calendario de eventos</h1>
      <div class="hazard"></div>
      <p class="lead">Guild Fest y todos los demás eventos de Gilda, Reino, monstruos y Turf: qué esperar y cómo prepararte.</p>

      <h2>Eventos de Gilda</h2>
      <p>Chaos Arena, Darknest Crusade, Dragon Arena, Guild Bash, Guild Expedition, Guild Fest, Guild Showdown.</p>

      <h2>Eventos de Reino</h2>
      <p>Kingdom Clash (KvK), Lords Cup.</p>

      <h2>Eventos de monstruos</h2>
      <p>Code 66, Phantom Pains.</p>

      <h2>Eventos de Turf (individuales)</h2>
      <p>24h Challenge, Hell Event, Solo Event, Bargain Store, Labyrinth Alert, Limited Challenge, Super Gem Time.</p>

      <h2>Eventos de Wonder Battle</h2>
      <p>Battle Royal, Feudal War, War for the Chalice, War of Wonders.</p>

      <h2>Guild Fest (en detalle)</h2>
      <p>Un evento de <strong>7 días de duración</strong>, normalmente celebrado poco después del KvK. Estructura: 2 slots de Solo Quest + 20 slots de Guild Quest en un tablero compartido, con cientos de misiones posibles que valen aproximadamente entre 93 y 319 puntos cada una (por ejemplo, golpear monstruos, completar Hero Stages, recolectar, golpear Esencias de Darknest de nivel alto, entrenar tropas, completar Hell Events). Se pueden comprar intentos extra de misión por 1.000 Gemas cada uno una vez agotados los gratuitos.</p>

      <div class="box box-f2p">
        <span class="box-title">Para jugadores F2P</span>
        Las recompensas del Guild Fest no siempre compensan el gasto necesario para alcanzar los umbrales de puntuación competitivos — trátalo como un bono agradable, no como un evento que hay que ganar sí o sí, si no vas a invertir dinero real.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Marca el KvK y el Guild Fest en tu calendario: son los eventos con mayor impacto en tu planificación semanal.</li>
        <li>No subestimes los eventos individuales de Turf (Hell Event, Solo Event): son los canales F2P más fiables.</li>
        <li>Revisa el tablero del Guild Fest cada día: muchas misiones se completan casi gratis con acciones que harías de todos modos.</li>
      </ul>
`,
  fr: `
      <h1>Calendrier des événements</h1>
      <div class="hazard"></div>
      <p class="lead">Guild Fest et tous les autres événements de Guilde, de Royaume, de monstres et de Turf : à quoi s'attendre et comment se préparer.</p>

      <h2>Événements de Guilde</h2>
      <p>Chaos Arena, Darknest Crusade, Dragon Arena, Guild Bash, Guild Expedition, Guild Fest, Guild Showdown.</p>

      <h2>Événements de Royaume</h2>
      <p>Kingdom Clash (KvK), Lords Cup.</p>

      <h2>Événements de monstres</h2>
      <p>Code 66, Phantom Pains.</p>

      <h2>Événements Turf (individuels)</h2>
      <p>24h Challenge, Hell Event, Solo Event, Bargain Store, Labyrinth Alert, Limited Challenge, Super Gem Time.</p>

      <h2>Événements Wonder Battle</h2>
      <p>Battle Royal, Feudal War, War for the Chalice, War of Wonders.</p>

      <h2>Guild Fest (en détail)</h2>
      <p>Un événement de <strong>7 jours</strong>, généralement organisé peu après le KvK. Structure : 2 emplacements Solo Quest + 20 emplacements Guild Quest sur un tableau partagé, avec des centaines de quêtes possibles valant environ 93 à 319 points chacune (par exemple frapper des monstres, terminer des Hero Stages, récolter, frapper des Essences de Darknest de haut niveau, entraîner des troupes, terminer des Hell Events). Des tentatives de quête supplémentaires peuvent être achetées pour 1 000 Gemmes chacune une fois les gratuites épuisées.</p>

      <div class="box box-f2p">
        <span class="box-title">Pour les joueurs F2P</span>
        Les récompenses du Guild Fest ne correspondent pas toujours à la dépense nécessaire pour atteindre les seuils de score compétitifs — traite-le comme un bon bonus, pas comme un événement à absolument gagner, si tu n'investis pas d'argent réel.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Note le KvK et le Guild Fest dans ton calendrier : ce sont les événements ayant le plus d'impact sur ta planification hebdomadaire.</li>
        <li>Ne sous-estime pas les événements Turf individuels (Hell Event, Solo Event) : ce sont les canaux F2P les plus fiables.</li>
        <li>Vérifie le tableau du Guild Fest chaque jour : de nombreuses quêtes se terminent presque gratuitement avec des actions que tu ferais de toute façon.</li>
      </ul>
`
};

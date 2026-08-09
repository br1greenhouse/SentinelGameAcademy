/* Contenuto tradotto del capitolo — State of Survival / 09 Marches, rallies & combat.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Marce, rally e combattimento</h1>
      <div class="hazard"></div>

      <h2>Slot marcia e formazione</h2>
      <ul>
        <li><strong>Slot marcia:</strong> base + ricerca + tetto VIP arriva a 6 totali. Ricerca: Leadership I-IV (+1 slot ciascuno). VIP: +1 slot al livello VIP 8.</li>
        <li><strong>Dimensione/capacità di marcia:</strong> determinata principalmente dal livello QG, sommata a una linea di ricerca March Capacity, contributi da rank/livello eroe, oggetti consumabili e Equip/Amuleti del Capo.</li>
        <li><strong>Formazione:</strong> fino a 3 eroi per marcia — 1 Captain (fissa i bonus primari) + fino a 2 eroi di supporto. La formazione delle truppe è automatica per tipo (Infanteria in prima linea, Rider in mezzo, Hunter in retroguardia), non posizionabile manualmente.</li>
        <li><strong>Timer di lancio rally:</strong> i leader di rally impostano una finestra di lancio (5/15/30/60 minuti); gli alleati devono marciare fisicamente fino alla città del leader prima che scatti, altrimenti il rally fallisce il lancio.</li>
        <li><strong>Tetto dimensione rally:</strong> tetto massimo comunemente documentato di 20 membri di alleanza per rally con casse di ricompensa.</li>
        <li><strong>Rinforzo:</strong> l'Assembly Point gestisce i rinforzi inviati agli alleati; ogni membro di alleanza può inviare una marcia di rinforzo a una data città. Criticamente, <strong>vengono usate le statistiche di combattimento del giocatore che rinforza</strong>, non quelle del proprietario della base — il che significa che un alleato forte che rinforza un account debole può cambiare drasticamente la forza difensiva di quell'account.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Tattica per rally leader: dato che l'allocazione dei punti ricerca può essere resettata liberamente, alcuni top rally leader massimizzano temporaneamente ogni nodo di ricerca rally/capacità di marcia, aprono il rally, lo lasciano riempire, poi tornano a una build focalizzata sulle statistiche (Letalità/Attacco/Difesa/Salute) una volta che il rally è bloccato — mantenendo la dimensione più grande beneficiando al contempo di statistiche di combattimento più forti per lo scontro vero e proprio.
      </div>

      <h2>Meccaniche di combattimento</h2>
      <ul>
        <li>Statistiche core: <strong>Attacco, Letalità, Difesa, Salute</strong>. Non c'è una statistica critica separata — la Letalità funziona come il moltiplicatore che governa sia il danno inflitto sia quante truppe nemiche muoiono direttamente contro quante restano solo ferite.</li>
        <li>La dimensione dell'esercito attaccante oltre il totale del difensore ha rendimenti decrescenti — un esercito sovradimensionato non può impegnarsi del tutto; le truppe in eccesso oltre un rapporto approssimativo di 3:1 restano in gran parte inattive in un dato scontro.</li>
        <li>Le truppe si affaticano leggermente a ogni round di combattimento, infliggendo danno marginalmente inferiore man mano che uno scontro si prolunga.</li>
        <li>Ogni 20 round, i sotto-tipi Biker/Sniper ottengono un passaggio di bypass per colpire Hunter/Rider direttamente, saltando l'Infanteria.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Per giocatori avanzati</span>
        Il rapporto tra truppe ha un grande impatto sulle perdite negli scontri equilibrati. I test della community hanno rilevato che la suddivisione di default 33/33/33 non è ottimale: a parità di dimensione esercito in uno scenario di sconfitta risicata, le perdite variavano di circa 5 volte solo in base al rapporto. Consigliato: <strong>60/20/20 (Infanteria/Rider/Hunter)</strong> se lo scontro potrebbe essere perso; <strong>50/25/25</strong> per una vittoria quasi garantita; suddivisioni pressoché uguali solo quando la vittoria è già assicurata e l'obiettivo è massimizzare il conteggio uccisioni.
      </div>

      <h2>Explorer Trail (PvE)</h2>
      <p>Ospitato nell'Hero Precinct: <strong>12 percorsi × 12 sfide ciascuno</strong>, vincolati da una risorsa separata chiamata <strong>Squad Stamina</strong> (si rigenera 6/ora, tetto a 100). I giocatori scelgono direttamente fino a 3 eroi e attivano le loro skill contro ondate di zombie — Brawler al centro davanti, Marksman a sinistra, Scout a destra — seguendo l'effetto Explorer di ogni eroe piuttosto che l'effetto Militare usato nel PvP.</p>

      <div class="box box-nrc">
        <span class="box-title">Nota sulla terminologia</span>
        "Explorer Camp" non è il nome in-game corretto — la funzionalità reale è l'<strong>Explorer Trail</strong>.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Un esercito sovradimensionato oltre un rapporto di 3:1 rispetto al difensore spreca truppe: non serve inviarne più del necessario.</li>
        <li>Nei combattimenti al limite, il rapporto di truppa conta quanto la dimensione dell'esercito: prova 60/20/20 quando rischi di perdere.</li>
        <li>Fai la Squad Stamina dell'Explorer Trail ogni giorno: si rigenera lentamente e ha un tetto basso.</li>
      </ul>
    `,
  es: `
      <h1>Marchas, rallies y combate</h1>
      <div class="hazard"></div>

      <h2>Slots de marcha y formación</h2>
      <ul>
        <li><strong>Slots de marcha:</strong> base + investigación + tope de VIP llegan a 6 en total. Investigación: Leadership I–IV (+1 slot cada una). VIP: +1 slot en el nivel VIP 8.</li>
        <li><strong>Tamaño/capacidad de marcha:</strong> determinado principalmente por el nivel de HQ, sumado a una línea de investigación de Capacidad de Marcha, contribuciones de rango/nivel de héroe, objetos consumibles y Chief Gear/Amuletos.</li>
        <li><strong>Formación:</strong> hasta 3 héroes por marcha — 1 Captain (fija los bonos primarios) + hasta 2 héroes de Soporte. La formación de tropas es automática por tipo (Infantería al frente, Riders en el medio, Hunters atrás), no posicionable manualmente.</li>
        <li><strong>Temporizadores de lanzamiento de rally:</strong> los líderes de rally fijan una ventana de lanzamiento (5/15/30/60 minutos); los aliados deben marchar físicamente hasta la ciudad del líder antes de que se dispare o el rally falla al lanzarse.</li>
        <li><strong>Tope de tamaño de rally:</strong> máximo comúnmente documentado de 20 miembros de alianza por rally para rallies con cajas de recompensa.</li>
        <li><strong>Refuerzo:</strong> el Assembly Point gestiona los refuerzos enviados a aliados; cada miembro de alianza puede enviar una marcha de refuerzo a una ciudad dada. Críticamente, <strong>se usan las propias estadísticas de combate del jugador que refuerza</strong>, no las del propietario de la base — lo que significa que un aliado fuerte que refuerza a una cuenta débil puede cambiar drásticamente la fuerza defensiva de esa cuenta.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Táctica avanzada</span>
        Táctica de líder de rally: como la asignación de puntos de investigación puede resetearse libremente, algunos de los mejores líderes de rally maximizan temporalmente cada nodo de investigación de rally/capacidad de marcha, abren el rally, lo dejan llenarse, y luego vuelven a una build centrada en estadísticas (Letalidad/Ataque/Defensa/Salud) una vez que el rally está bloqueado — conservando el tamaño mayor mientras se benefician de estadísticas de combate más fuertes para el combate en sí.
      </div>

      <h2>Mecánicas de combate</h2>
      <ul>
        <li>Estadísticas básicas: <strong>Ataque, Letalidad, Defensa, Salud</strong>. No hay una estadística de crítico separada — la Letalidad funciona como el multiplicador que rige tanto el daño infligido como cuántas tropas enemigas mueren directamente frente a cuántas quedan solo heridas.</li>
        <li>El tamaño del ejército atacante más allá del total del defensor tiene rendimientos decrecientes — un ejército sobredimensionado no puede comprometerse por completo; las tropas excedentes más allá de una proporción aproximada de 3:1 quedan en gran parte inactivas en un enfrentamiento dado.</li>
        <li>Las tropas se fatigan ligeramente en cada ronda de combate, infligiendo un daño marginalmente menor a medida que el combate se prolonga.</li>
        <li>Cada 20 rondas, los sub-tipos Biker/Sniper obtienen un pase de bypass para golpear a Hunters/Riders directamente, saltándose la Infantería.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Táctica avanzada</span>
        La proporción de tropas tiene un gran impacto en las bajas en combates ajustados. Las pruebas de la comunidad encontraron que la división por defecto 33/33/33 no es óptima: para el mismo tamaño de ejército en un escenario de casi derrota, las bajas variaron aproximadamente 5 veces solo según la proporción. Recomendado: <strong>60/20/20 (Infantería/Rider/Hunter)</strong> si el combate podría perderse; <strong>50/25/25</strong> para una victoria casi garantizada; divisiones aproximadamente iguales solo cuando la victoria ya está asegurada y el objetivo es maximizar el número de bajas.
      </div>

      <h2>Explorer Trail (PvE)</h2>
      <p>Alojado en el Hero Precinct: <strong>12 senderos × 12 desafíos cada uno</strong>, restringido por un recurso separado llamado <strong>Squad Stamina</strong> (se regenera 6/hora, tope de 100). Los jugadores eligen directamente hasta 3 héroes y activan sus habilidades contra oleadas de zombis — Brawler al frente-centro, Marksman a la izquierda, Scout a la derecha — siguiendo el efecto Explorer de cada héroe en lugar del efecto Militar usado en PvP.</p>

      <div class="box box-nrc">
        <span class="box-title">Nota de terminología</span>
        "Explorer Camp" no es el nombre correcto en el juego — la función real es el <strong>Explorer Trail</strong>.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Un ejército sobredimensionado más allá de una proporción aproximada de 3:1 contra el defensor desperdicia tropas: no hace falta enviar más de lo necesario.</li>
        <li>En combates ajustados, la proporción de tropas importa tanto como el tamaño del ejército: prueba 60/20/20 cuando arriesgas perder.</li>
        <li>Haz la Squad Stamina de tu Explorer Trail cada día: se regenera lentamente y tiene un tope bajo.</li>
      </ul>
`,
  fr: `
      <h1>Marches, rallies et combat</h1>
      <div class="hazard"></div>

      <h2>Slots de marche et formation</h2>
      <ul>
        <li><strong>Slots de marche :</strong> base + recherche + plafond VIP atteignent 6 au total. Recherche : Leadership I–IV (+1 slot chacun). VIP : +1 slot au niveau VIP 8.</li>
        <li><strong>Taille/capacité de marche :</strong> déterminée principalement par le niveau du QG, complétée par une ligne de recherche March Capacity, les contributions de rang/niveau de héros, les objets consommables et le Chief Gear/Talismans.</li>
        <li><strong>Formation :</strong> jusqu'à 3 héros par marche — 1 Captain (fixe les bonus primaires) + jusqu'à 2 héros de Soutien. La formation des troupes est automatique par type (Infanterie devant, Riders au milieu, Hunters à l'arrière), non positionnable manuellement.</li>
        <li><strong>Minuteries de lancement de rally :</strong> les leaders de rally fixent une fenêtre de lancement (5/15/30/60 minutes) ; les alliés doivent physiquement marcher jusqu'à la ville du leader avant qu'il ne se déclenche, sinon le rally échoue au lancement.</li>
        <li><strong>Plafond de taille de rally :</strong> maximum couramment documenté de 20 membres d'alliance par rally pour les rallies à caisses de récompense.</li>
        <li><strong>Renfort :</strong> l'Assembly Point gère les renforts envoyés aux alliés ; chaque membre d'alliance peut envoyer une marche de renfort vers une ville donnée. Point critique, <strong>les propres statistiques de combat du joueur qui renforce sont utilisées</strong> pour ces troupes, pas celles du propriétaire de la base — ce qui signifie qu'un allié fort renforçant un compte faible peut considérablement changer la force défensive de ce compte.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Tactique avancée</span>
        Tactique de leader de rally : comme l'allocation des points de recherche peut être réinitialisée librement, certains des meilleurs leaders de rally maximisent temporairement chaque nœud de recherche rally/capacité de marche, ouvrent le rally, le laissent se remplir, puis reviennent à une configuration axée sur les statistiques (Létalité/Attaque/Défense/Santé) une fois le rally verrouillé — conservant la plus grande taille tout en bénéficiant de statistiques de combat plus fortes pour le combat lui-même.
      </div>

      <h2>Mécaniques de combat</h2>
      <ul>
        <li>Statistiques de base : <strong>Attaque, Létalité, Défense, Santé</strong>. Il n'y a pas de statistique de critique séparée — la Létalité fonctionne comme le multiplicateur régissant à la fois les dégâts infligés et combien de troupes ennemies meurent directement contre combien sont simplement blessées.</li>
        <li>La taille de l'armée attaquante au-delà du total du défenseur a des rendements décroissants — une armée surdimensionnée ne peut pas s'engager entièrement ; les troupes excédentaires au-delà d'un ratio approximatif de 3:1 restent largement inactives dans un engagement donné.</li>
        <li>Les troupes se fatiguent légèrement à chaque round de combat, infligeant des dégâts marginalement moindres à mesure que le combat se prolonge.</li>
        <li>Tous les 20 rounds, les sous-types Biker/Sniper obtiennent un passage de contournement pour frapper les Hunters/Riders directement, en sautant l'Infanterie.</li>
      </ul>

      <div class="box box-adv">
        <span class="box-title">Tactique avancée</span>
        Le ratio de troupes a un fort impact sur les pertes lors de combats serrés. Les tests de la communauté ont montré que la répartition par défaut 33/33/33 n'est pas optimale : pour la même taille d'armée dans un scénario de quasi-défaite, les pertes variaient d'environ 5x selon uniquement le ratio. Recommandé : <strong>60/20/20 (Infanterie/Rider/Hunter)</strong> si le combat risque d'être perdu ; <strong>50/25/25</strong> pour une victoire quasi garantie ; des répartitions à peu près égales seulement une fois la victoire déjà assurée et l'objectif étant de maximiser le nombre de kills.
      </div>

      <h2>Explorer Trail (PvE)</h2>
      <p>Hébergé dans le Hero Precinct : <strong>12 sentiers × 12 défis chacun</strong>, contraint par une ressource séparée appelée <strong>Squad Stamina</strong> (se régénère à 6/heure, plafond à 100). Les joueurs choisissent directement jusqu'à 3 héros et déclenchent leurs compétences contre des vagues de zombies — Brawler au centre-avant, Marksman à gauche, Scout à droite — en suivant l'effet Explorer de chaque héros plutôt que l'effet Militaire utilisé en PvP.</p>

      <div class="box box-nrc">
        <span class="box-title">Note de terminologie</span>
        « Explorer Camp » n'est pas le nom correct en jeu — la fonctionnalité réelle est l'<strong>Explorer Trail</strong>.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Une armée surdimensionnée au-delà d'un ratio d'environ 3:1 contre le défenseur gaspille des troupes : inutile d'en envoyer plus que nécessaire.</li>
        <li>Dans les combats serrés, le ratio de troupes compte autant que la taille de l'armée : essaie 60/20/20 quand tu risques de perdre.</li>
        <li>Fais la Squad Stamina de ton Explorer Trail tous les jours : elle se régénère lentement et a un plafond bas.</li>
      </ul>
`
};

/* Contenuto tradotto del capitolo — State of Survival / 03 Resources & economy.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Risorse ed economia</h1>
      <div class="hazard"></div>

      <h2>Risorse base</h2>
      <p>State of Survival usa <strong>quattro risorse base</strong>: <strong>Food, Wood, Metal e Gas</strong> (attenzione: questa è la nomenclatura propria di SoS — non confonderla con "Meat/Coal/Steel/Gasoline", che appartengono a un altro gioco dello stesso genere). La valuta premium/hard è <strong>Biocaps</strong>.</p>

      <h2>Come si ottengono le risorse</h2>
      <ul>
        <li>Produzione passiva dagli edifici di risorse in base.</li>
        <li>Casse di rifornimento dall'inventario.</li>
        <li>Raccolta di tile di risorse sulla mappa del mondo (9 livelli di tile; i tile di livello più alto contengono più risorse e si trovano progressivamente più vicino al centro mappa, l'"<strong>Oasi</strong>"/"<strong>Capitale</strong>").</li>
        <li>Attacco/saccheggio degli insediamenti di altri giocatori.</li>
        <li>Apertura/riciclo di casse.</li>
        <li>Uccisione di Infetti e rally contro i Fiend Infetti.</li>
        <li>Completamento di missioni Intel.</li>
        <li>Partecipazione agli eventi.</li>
        <li>Commercio tramite il Market Stall / Supply Convoy.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Dividere un grande esercito di raccolta in due marce più piccole e uguali raccoglie lo stesso totale di risorse in circa la metà del tempo (finché la capacità del tile lo supporta) — raddoppiando di fatto la resa di raccolta per lo stesso numero di slot marcia.
      </div>

      <div class="box box-prio">
        <span class="box-title">Priorità</span>
        Investi presto nei nodi Wood/Food/Metal Haulage dell'albero dei Talenti Economici per aumentare sia la velocità di raccolta sia la capacità di marcia per le spedizioni di raccolta.
      </div>

      <h2>Protezione delle risorse</h2>
      <p>L'edificio <strong>Warehouse</strong> protegge una parte di ogni tipo di risorsa dal saccheggio quando la tua base viene attaccata; potenziarlo aumenta sia la quantità protetta sia quanto puoi mettere in vendita al Trading Post.</p>

      <h3>Oggetti scudo</h3>
      <ul>
        <li><strong>Peace Flare</strong> — scudo generale anti-attacco/recon, in durate di 2h / 8h / 24h. Si compra nell'Alliance Store con le Alliance Donation Coins; vengono concessi periodicamente alcuni Peace Flare gratuiti da 8 ore (circa uno a settimana da alcune fonti), più Peace Flare gratuiti da 24 ore legati alla partecipazione a State Warfare.</li>
        <li><strong>Recon Jammer</strong> — blocca o degrada i tentativi di recon nemici contro il tuo insediamento (un nemico può comunque inviare una marcia di recon ma ottiene meno dettagli). Segnalato dalle guide come un buff "da attivare sempre" durante eventi PvP come Capital Clash o Reservoir Raid.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Errore da evitare</span>
        Attaccare o fare recon su qualcun altro mentre il tuo Peace Flare è attivo annulla immediatamente il tuo stesso scudo.
      </div>

      <h2>Ospedale, truppe ferite e perdite permanenti</h2>
      <p>Questa è la meccanica difensiva più importante da capire bene:</p>
      <ul>
        <li>Le truppe ferite vanno prima all'<strong>Hospital</strong>. La capacità dell'Hospital scala con il suo livello (fino al livello Plasma 10 negli aggiornamenti recenti, portando la capacità totale su un account maxato a sei cifre).</li>
        <li>Un <strong>tetto massimo del 35% della dimensione di una marcia</strong> si applica a quante truppe possono diventare "gravemente ferite" da una singola battaglia persa — inviare 100.000 truppe in uno scontro perdente limita i feriti gravi a 35.000, non importa quanto vada male la battaglia.</li>
        <li>Una volta che l'Hospital è completamente pieno, le truppe che altrimenti morirebbero vengono reindirizzate all'<strong>Enlistment Office</strong> — ma viene catturato solo il <strong>70% di quell'eccedenza</strong> (il 30% va perso permanentemente); la capacità dell'Enlistment Office è <strong>4× quella dell'Hospital</strong>. Tutto ciò che supera la capacità combinata è perso per sempre.</li>
        <li><strong>Le perdite da un attacco all'insediamento di un altro giocatore non hanno alcuna rete di sicurezza dell'Enlistment Office</strong> — quelle sono sempre perdite completamente permanenti, a differenza delle perdite difensive. Questo è un punto critico da tenere a mente: l'attacco spericolato è molto più rischioso della difesa.</li>
        <li>L'Enlistment Office accumula lentamente "<strong>Duty</strong>" nel tempo (influenzato dal livello QG, dal numero attuale di feriti, dal completamento di compiti giornalieri e dall'attività di raccolta); il Duty si spende per convertire i sopravvissuti arruolati in truppe di nuovo utilizzabili.</li>
        <li><strong>Instant Healing</strong> può essere usata una volta ogni 24 ore per guarire istantaneamente il 10% delle truppe attualmente ferite, senza costo in risorse — un prezioso "reset" gratuito dopo una brutta battaglia.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Per giocatori F2P</span>
        Non spendere Biocaps in speedup o acquisti di risorse ordinari — entrambi sono considerati usi a basso valore, dato che gli speedup si accumulano naturalmente da Daily Rewards/Growth Missions/eventi, e le risorse andrebbero farmate piuttosto che comprate.
      </div>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Dividi le marce di raccolta in due per raddoppiare la resa a parità di slot marcia.</li>
        <li>Tieni il Warehouse potenziato in parallelo con il resto: proteggi ciò che non puoi ancora spendere.</li>
        <li>Ricorda: le perdite da attacco (non da difesa) non hanno rete di sicurezza dell'Enlistment Office.</li>
      </ul>
    `,
  es: `
      <h1>Recursos y economía</h1>
      <div class="hazard"></div>

      <h2>Recursos básicos</h2>
      <p>State of Survival usa <strong>cuatro recursos básicos</strong>: <strong>Food, Wood, Metal y Gas</strong> (atención: esta es la nomenclatura propia de SoS — no la confundas con "Meat/Coal/Steel/Gasoline", que pertenecen a otro juego del mismo género). La moneda premium/dura es <strong>Biocaps</strong>.</p>

      <h2>Cómo obtener recursos</h2>
      <ul>
        <li>Producción pasiva de los edificios de recursos en la base.</li>
        <li>Cajas de suministro del inventario.</li>
        <li>Recolección de tiles de recursos en el mapa del mundo (9 niveles de tile; los tiles de nivel más alto contienen más recursos y están progresivamente más cerca del centro del mapa, el "<strong>Oasis</strong>"/"<strong>Capital</strong>").</li>
        <li>Atacar/saquear los asentamientos de otros jugadores.</li>
        <li>Abrir/reciclar cajas.</li>
        <li>Matar Infectados y hacer rally contra los Fiends Infectados.</li>
        <li>Completar misiones Intel.</li>
        <li>Participación en eventos.</li>
        <li>Comerciar mediante el Market Stall / Supply Convoy.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        Dividir un gran ejército de recolección en dos marchas más pequeñas e iguales recolecta el mismo total de recursos en aproximadamente la mitad del tiempo (siempre que la capacidad del tile lo soporte) — duplicando efectivamente el rendimiento de recolección para el mismo número de slots de marcha.
      </div>

      <div class="box box-prio">
        <span class="box-title">Prioridad</span>
        Invierte pronto en los nodos Wood/Food/Metal Haulage del árbol de Talentos Económicos para aumentar tanto la velocidad de recolección como la capacidad de marcha para las expediciones de recolección.
      </div>

      <h2>Protección de recursos</h2>
      <p>El edificio <strong>Warehouse</strong> protege una parte de cada tipo de recurso del saqueo cuando tu base es atacada; mejorarlo aumenta tanto la cantidad protegida como cuánto puede listarse para comerciar en el Trading Post.</p>

      <h3>Objetos de escudo</h3>
      <ul>
        <li><strong>Peace Flare</strong> — escudo general anti-ataque/recon, en duraciones de 2h / 8h / 24h. Se compra en la Alliance Store con Alliance Donation Coins; se conceden periódicamente algunos Peace Flare gratuitos de 8 horas (aproximadamente uno por semana según algunas fuentes), más Peace Flare gratuitos de 24 horas ligados a la participación en State Warfare.</li>
        <li><strong>Recon Jammer</strong> — bloquea o degrada los intentos de recon enemigos contra tu asentamiento (un enemigo aún puede enviar una marcha de recon pero obtiene menos detalle). Señalado por las guías como un buff "de activación obligatoria" durante eventos PvP como Capital Clash o Reservoir Raid.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Error a evitar</span>
        Atacar o hacer recon a otra persona mientras tu propio Peace Flare está activo cancela inmediatamente tu propio escudo.
      </div>

      <h2>Hospital, tropas heridas y pérdidas permanentes</h2>
      <p>Esta es la mecánica defensiva individual más importante de entender bien:</p>
      <ul>
        <li>Las tropas heridas van primero al <strong>Hospital</strong>. La capacidad del Hospital escala con su nivel (hasta el nivel Plasma 10 en actualizaciones recientes, llevando la capacidad total en una cuenta maximizada a seis cifras).</li>
        <li>Se aplica un <strong>tope máximo del 35% del tamaño de una marcha</strong> a cuántas tropas pueden quedar "gravemente heridas" por una sola batalla perdida — enviar 100.000 tropas a un combate perdedor limita los heridos graves a 35.000, sin importar lo mal que vaya la batalla.</li>
        <li>Una vez que el Hospital está completamente lleno, las tropas que de otro modo morirían son redirigidas al <strong>Enlistment Office</strong> — pero solo se captura allí el <strong>70% de ese excedente</strong> (el 30% se pierde permanentemente); la capacidad del Enlistment Office es <strong>4× la capacidad del Hospital</strong>. Todo lo que supere la capacidad combinada se pierde para siempre.</li>
        <li><strong>Las pérdidas por atacar el asentamiento de otro jugador no tienen ninguna red de seguridad del Enlistment Office</strong> — esas son siempre pérdidas completamente permanentes, a diferencia de las pérdidas defensivas. Ten esto en cuenta: la ofensiva imprudente es mucho más arriesgada que la defensa.</li>
        <li>El Enlistment Office acumula lentamente "<strong>Duty</strong>" con el tiempo (influenciado por el nivel de HQ, el número actual de heridos, la finalización de tareas diarias y la actividad de recolección); el Duty se gasta para convertir a los supervivientes alistados de nuevo en tropas utilizables.</li>
        <li><strong>Instant Healing</strong> puede usarse una vez cada 24 horas para curar instantáneamente el 10% de las tropas actualmente heridas, sin coste de recursos — un valioso "reinicio" gratuito tras una mala batalla.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Para jugadores F2P</span>
        No gastes Biocaps en speedups o compras de recursos rutinarias — ambos son usos de bajo valor, ya que los speedups se acumulan naturalmente con Daily Rewards/Growth Missions/eventos, y los recursos deberían granjearse en vez de comprarse.
      </div>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>Divide las marchas de recolección en dos para duplicar tu rendimiento con los mismos slots de marcha.</li>
        <li>Mantén el Warehouse mejorado en paralelo con todo lo demás: protege lo que aún no puedes gastar.</li>
        <li>Recuerda: las pérdidas por atacar (no por defender) no tienen red de seguridad del Enlistment Office.</li>
      </ul>
`,
  fr: `
      <h1>Ressources et économie</h1>
      <div class="hazard"></div>

      <h2>Ressources de base</h2>
      <p>State of Survival utilise <strong>quatre ressources de base</strong> : <strong>Food, Wood, Metal et Gas</strong> (attention : c'est la nomenclature propre à SoS — ne la confonds pas avec « Meat/Coal/Steel/Gasoline », qui appartiennent à un autre jeu du même genre). La monnaie premium/dure est <strong>Biocaps</strong>.</p>

      <h2>Comment obtenir des ressources</h2>
      <ul>
        <li>Production passive des bâtiments de ressources dans la base.</li>
        <li>Caisses de ravitaillement de l'inventaire.</li>
        <li>Récolte de tuiles de ressources sur la carte du monde (9 niveaux de tuiles ; les tuiles de niveau supérieur contiennent plus de ressources et se trouvent progressivement plus près du centre de la carte, l'« <strong>Oasis</strong> »/« <strong>Capitale</strong> »).</li>
        <li>Attaquer/piller les colonies d'autres joueurs.</li>
        <li>Ouvrir/recycler des caisses.</li>
        <li>Tuer des Infectés et faire des rallies contre les Fiends Infectés.</li>
        <li>Terminer des missions Intel.</li>
        <li>Participation aux événements.</li>
        <li>Commercer via le Market Stall / Supply Convoy.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Diviser une grande armée de récolte en deux marches plus petites et égales récolte le même total de ressources en environ la moitié du temps (tant que la capacité de la tuile le permet) — doublant ainsi le rendement de récolte pour le même nombre de slots de marche.
      </div>

      <div class="box box-prio">
        <span class="box-title">Priorité</span>
        Investis tôt dans les nœuds Wood/Food/Metal Haulage de l'arbre des Talents Économiques pour booster à la fois la vitesse de récolte et la capacité de marche pour les expéditions de récolte.
      </div>

      <h2>Protection des ressources</h2>
      <p>Le bâtiment <strong>Warehouse</strong> protège une partie de chaque type de ressource du pillage lorsque ta base est attaquée ; l'améliorer augmente à la fois le montant protégé et ce qui peut être mis en vente au Trading Post.</p>

      <h3>Objets de bouclier</h3>
      <ul>
        <li><strong>Peace Flare</strong> — bouclier général anti-attaque/recon, en durées de 2h / 8h / 24h. Acheté à l'Alliance Store avec des Alliance Donation Coins ; quelques Peace Flare gratuits de 8 heures sont accordés périodiquement (environ un par semaine selon certaines sources), plus des Peace Flare gratuits de 24 heures liés à la participation à la State Warfare.</li>
        <li><strong>Recon Jammer</strong> — bloque ou dégrade les tentatives de recon ennemies contre ta colonie (un ennemi peut toujours envoyer une marche de recon mais obtient moins de détails). Signalé par les guides comme un buff « à activer absolument » pendant les événements PvP comme Capital Clash ou Reservoir Raid.</li>
      </ul>

      <div class="box box-err">
        <span class="box-title">Erreur à éviter</span>
        Attaquer ou reconnaître quelqu'un d'autre pendant que ton propre Peace Flare est actif annule immédiatement ton propre bouclier.
      </div>

      <h2>Hôpital, troupes blessées et pertes permanentes</h2>
      <p>C'est la mécanique défensive la plus importante à bien comprendre :</p>
      <ul>
        <li>Les troupes blessées vont d'abord à l'<strong>Hospital</strong>. La capacité de l'Hospital évolue avec son niveau (jusqu'au niveau Plasma 10 dans les mises à jour récentes, portant la capacité totale sur un compte maximisé à six chiffres).</li>
        <li>Un <strong>plafond strict de 35% de la taille d'une marche</strong> s'applique au nombre de troupes pouvant devenir « gravement blessées » suite à une seule bataille perdue — envoyer 100 000 troupes dans un combat perdant plafonne les blessés graves à 35 000, peu importe à quel point la bataille tourne mal.</li>
        <li>Une fois l'Hospital complètement plein, les troupes qui mourraient autrement sont redirigées vers l'<strong>Enlistment Office</strong> — mais seulement <strong>70% de ce surplus</strong> y est capturé (30% est perdu définitivement) ; la capacité de l'Enlistment Office est <strong>4× celle de l'Hospital</strong>. Tout ce qui dépasse la capacité combinée est perdu pour de bon.</li>
        <li><strong>Les pertes dues à l'attaque de la colonie d'un autre joueur ne bénéficient d'aucun filet de sécurité de l'Enlistment Office</strong> — elles sont toujours des pertes totalement permanentes, contrairement aux pertes défensives. Garde ça en tête : l'offensive imprudente est bien plus risquée que la défense.</li>
        <li>L'Enlistment Office accumule lentement du « <strong>Duty</strong> » au fil du temps (influencé par le niveau du QG, le nombre actuel de blessés, l'accomplissement des tâches quotidiennes et l'activité de récolte) ; le Duty est dépensé pour reconvertir les survivants enrôlés en troupes utilisables.</li>
        <li><strong>Instant Healing</strong> peut être utilisé une fois toutes les 24 heures pour soigner instantanément 10% des troupes actuellement blessées, sans coût en ressources — une précieuse remise à zéro gratuite après une mauvaise bataille.</li>
      </ul>

      <div class="box box-f2p">
        <span class="box-title">Focus F2P</span>
        Ne dépense pas de Biocaps en speedups ou achats de ressources courants — les deux sont des usages à faible valeur puisque les speedups s'accumulent naturellement via les Daily Rewards/Growth Missions/événements, et les ressources devraient être récoltées plutôt qu'achetées.
      </div>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Divise les marches de récolte en deux pour doubler ton rendement avec le même nombre de slots de marche.</li>
        <li>Garde le Warehouse amélioré en parallèle du reste : protège ce que tu ne peux pas encore dépenser.</li>
        <li>Retiens bien : les pertes dues à l'attaque (pas à la défense) n'ont aucun filet de sécurité de l'Enlistment Office.</li>
      </ul>
`
};

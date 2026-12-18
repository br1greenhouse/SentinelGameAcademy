/* Contenuto tradotto del capitolo — Age of Origins / 19 Tools & scripts.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre lingue. */
var PAGE_I18N = {
  it: `
      <h1>Tools e script</h1>
      <div class="hazard"></div>
      <p class="lead">Risorse e utility che tolgono il lavoro ripetitivo da <strong>Age of Origins</strong> (titolo completo nel gioco: <strong>Age of Z Origins</strong>). Qui se ne aggiungeranno altre col tempo.</p>

      <div class="box box-err">
        <span class="box-title">Prima di usarli</span>
        Sono strumenti non ufficiali della community. Non sono realizzati, approvati o supportati dagli sviluppatori o dal publisher del gioco. Automatizzare un gioco può violarne i Termini di Servizio e portare ad avvisi o al ban: usali a tuo rischio e solo sui tuoi account.
      </div>

      <h2>Strumenti disponibili</h2>
      <div class="table-wrap"><table>
        <tr><th>Strumento</th><th>Cosa fa</th><th>Funziona su</th><th>Link</th></tr>
        <tr><td><strong><a href="#farm-attack">AOO Farm Attack</a></strong></td><td>Ripete per te i raid sulla farm</td><td>PC Windows + telefono Android</td><td><a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">Scarica</a></td></tr>
      </table></div>

      <h2 id="farm-attack">AOO Farm Attack: automatizza i raid ripetuti sulla farm</h2>
      <p><strong>Download:</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">ultima release</a> · <strong>Sorgente e manuale completo (in inglese):</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack" target="_blank" rel="noopener">github.com/br1greenhouse/aoo-farm-attack</a></p>

      <h3>Cos'è</h3>
      <p>AOO Farm Attack è uno script gratuito di attacco automatico per <strong>Age of Origins (AOO)</strong>. È un piccolo script Windows che ripete al posto tuo il ciclo più noioso del gioco: mandare le armate a saccheggiare sempre la stessa città. Colleghi un telefono Android a un PC Windows via USB e lo script preme i pulsanti del gioco tramite <code>adb</code>, lo strumento di debug standard di Android.</p>
      <p>Non c'è nulla da installare: PowerShell è già incluso in Windows 10/11 e, se manca <code>adb</code>, lo script lo scarica da solo da Google. Niente Python, niente root, niente mod del gioco.</p>

      <h3>Il problema che risolve</h3>
      <p>In Age of Z Origins puoi attaccare le città degli altri giocatori e saccheggiare le risorse non protette (food, oil, iron, rare earth). Una tattica molto comune è la <strong>farm</strong>: un secondo account di basso livello, tuo (o di un amico o di un compagno di alleanza), che raccoglie e accumula risorse, e che il tuo account principale saccheggia più volte per trasferirle nella città principale. Vedi anche <a href="02-risorse.html">Risorse</a>.</p>
      <p>Ogni raid è la stessa sequenza di tocchi:</p>
      <ol>
        <li>Tocca la città farm sulla mappa del mondo.</li>
        <li>Aspetta che si apra il menu.</li>
        <li>Premi <strong>Attack</strong>.</li>
        <li>Nella schermata truppe scegli le truppe e premi <strong>March</strong>.</li>
        <li>Aspetta che l'armata arrivi, combatta e torni, poi ricomincia.</li>
      </ol>
      <p>Con più armate fuori significa toccare lo schermo ogni pochi secondi, per un'ora o più. È esattamente ciò che lo script automatizza.</p>

      <h3>Cosa fa, passo per passo</h3>
      <ul>
        <li>Tocca la città bersaglio e <strong>aspetta che il menu si sia davvero aperto</strong> prima di premere Attack, così un menu lento non fa mai toccare un edificio vicino.</li>
        <li>In ogni schermata truppe <strong>deseleziona le tre carte eroe</strong> (non trasportano bottino e perdono energia se usate di continuo), controlla il risultato su uno screenshot e solo allora preme March. Se non riesce a deselezionarle, non parte e si ferma.</li>
        <li>Usa da <strong>1 a 5 armate</strong> a turno: calcola l'intervallo dal tempo di marcia che indichi e lancia una nuova marcia appena ci sono truppe libere. Allunga l'intervallo quando non ci sono truppe disponibili e lo accorcia dopo una serie di lanci riusciti.</li>
        <li><strong>Tiene tutto sveglio</strong>: invia un tasto Shift invisibile a intervalli casuali, così non partono né lo schermo del telefono né lo screensaver del gioco, e chiede a Windows di non sospendersi o bloccarsi mentre gira.</li>
        <li><strong>Varia leggermente tocchi e pause</strong> ogni volta, come farebbe una persona.</li>
        <li><strong>Si controlla da solo</strong>: prima di ogni tocco verifica che il gioco sia in primo piano e dopo ogni attacco controlla lo schermo. Se trova qualcosa di inatteso (un pop-up, un'altra pagina) torna indietro e <strong>si ferma</strong> invece di toccare alla cieca.</li>
        <li>Scrive tutto in un file di log.</li>
      </ul>

      <h3>Cosa non fa</h3>
      <ul>
        <li><strong>Non</strong> legge le risorse della città, quindi non può sapere quando la farm è vuota. Controlla ogni tanto con Scout nel gioco. Le risorse protette dal magazzino del bersaglio non possono essere saccheggiate da nessuno.</li>
        <li>Non sposta la mappa, non cura le truppe, non raccoglie risorse, non partecipa agli eventi e non gioca in nessun altro modo. Attacca solo la città che hai preparato.</li>
        <li>Non tocca file, memoria o traffico di rete del gioco: lavora solo tramite screenshot e tocchi sullo schermo.</li>
        <li>Solo PC Windows e telefono Android (niente macOS, Linux o iPhone).</li>
      </ul>

      <h3>Sicurezze integrate</h3>
      <ul>
        <li>Il <strong>primo avvio è un singolo attacco</strong> che osservi dall'inizio alla fine.</li>
        <li>Prima di partire mostra due screenshot con un <strong>cerchio rosso</strong> (dove toccherà la città) e un <strong>cerchio verde</strong> (dove toccherà Attack). Confermi ciascuno con <code>Y</code>; qualsiasi altro tasto annulla.</li>
        <li>A ogni avvio vengono mostrate le avvertenze e le regole di sicurezza.</li>
        <li>Puoi fermarlo in qualsiasi momento: premi <strong>Q</strong> nella sua finestra, crea un file chiamato <code>STOP.txt</code> accanto allo script, oppure stacca il cavo.</li>
      </ul>

      <h3>Cosa ti serve</h3>
      <div class="table-wrap"><table>
        <tr><th>Ti serve</th><th>Dettagli</th></tr>
        <tr><td><strong>PC Windows</strong></td><td>Windows 10 o 11, PowerShell 5.1 (già incluso)</td></tr>
        <tr><td><strong>Telefono Android</strong></td><td>Age of Z Origins installato e con accesso effettuato; tarato su uno schermo 1080x2340, le altre risoluzioni funzionano con una breve calibrazione guidata o piccoli offset in <code>config.txt</code></td></tr>
        <tr><td><strong>Debug USB</strong></td><td>Attivato nelle Opzioni sviluppatore del telefono</td></tr>
        <tr><td><strong>Cavo USB dati</strong></td><td>I cavi di sola ricarica non funzionano</td></tr>
        <tr><td><strong>Mappa preparata</strong></td><td>La città farm centrata sulla mappa (usa la barra delle coordinate X, Y), tempo di marcia letto nella schermata truppe</td></tr>
      </table></div>

      <h3>Avvio rapido</h3>
      <ol>
        <li>Attiva il <strong>debug USB</strong> sul telefono e collegalo.</li>
        <li>Nel gioco apri la mappa del mondo, vai alle coordinate X, Y della farm in modo che la città sia centrata, toccala, poi Attack, leggi il tempo di marcia e premi Indietro (<strong>non</strong> premere March).</li>
        <li>Fai doppio clic su <code>Start-AOO-Farm-Attack.bat</code>, premi <code>Y</code> per accettare i rischi, rispondi alle poche domande (<strong>la prima volta usa 1 attacco</strong>) e conferma i due screenshot di controllo.</li>
      </ol>

      <h3>Due telefoni, due account</h3>
      <p>Con due telefoni collegati puoi aprire due finestre insieme, una per telefono, con l'opzione <code>-Serial &lt;numero di serie del telefono&gt;</code>. È così che lo script è stato usato con account principale e farm su dispositivi separati.</p>

      <h3>Consigli</h3>
      <ul>
        <li>Attiva <strong>Non disturbare</strong> prima di una sessione lunga: una chiamata o un pop-up tra due controlli può ancora ricevere un tocco fuori posto.</li>
        <li>Non spostare, trascinare o zoomare la mappa mentre lo script gira, e non usare il telefono.</li>
        <li>Resta vicino nei primi minuti, poi controlla il telefono di tanto in tanto.</li>
      </ul>

      <h2>Restare al sicuro mentre fai farming</h2>
      <p>Lo strumento serve ad attaccare, ma conta anche l'altro lato: chi viene saccheggiato di solito lo scopre ore dopo.</p>
      <p class="sentinel-hint">Se giochi seriamente ad Age of Z Origins o ad altri strategici, <strong>Sentinel</strong> ascolta le notifiche dei tuoi giochi e fa scattare un allarme reale quando vieni attaccato, anche a telefono in silenzioso: imposta parole come <code>attack</code>. <a href="../../sentinel.html">Come impostarlo</a></p>
`,
  es: `
      <h1>Herramientas y scripts</h1>
      <div class="hazard"></div>
      <p class="lead">Recursos y utilidades que quitan el trabajo repetitivo de <strong>Age of Origins</strong> (título completo en el juego: <strong>Age of Z Origins</strong>). Con el tiempo se añadirán más aquí.</p>

      <div class="box box-err">
        <span class="box-title">Antes de usarlas</span>
        Son herramientas no oficiales de la comunidad. No están creadas, aprobadas ni respaldadas por los desarrolladores o el publisher del juego. Automatizar un juego puede infringir sus Términos de Servicio y acarrear avisos o un baneo: úsalas bajo tu propio riesgo y solo en tus propias cuentas.
      </div>

      <h2>Herramientas disponibles</h2>
      <div class="table-wrap"><table>
        <tr><th>Herramienta</th><th>Qué hace</th><th>Funciona en</th><th>Enlace</th></tr>
        <tr><td><strong><a href="#farm-attack">AOO Farm Attack</a></strong></td><td>Repite por ti los saqueos a la farm</td><td>PC con Windows + teléfono Android</td><td><a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">Descargar</a></td></tr>
      </table></div>

      <h2 id="farm-attack">AOO Farm Attack: automatiza los saqueos repetidos a la farm</h2>
      <p><strong>Descarga:</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">última versión</a> · <strong>Código y manual completo (en inglés):</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack" target="_blank" rel="noopener">github.com/br1greenhouse/aoo-farm-attack</a></p>

      <h3>Qué es</h3>
      <p>AOO Farm Attack es un script gratuito de ataque automático para <strong>Age of Origins (AOO)</strong>. Es un pequeño script de Windows que repite por ti el ciclo más aburrido del juego: enviar tus ejércitos a saquear siempre la misma ciudad. Conectas un teléfono Android a un PC con Windows por USB y el script pulsa los botones del juego mediante <code>adb</code>, la herramienta de depuración estándar de Android.</p>
      <p>No hay que instalar nada: PowerShell viene incluido en Windows 10/11 y, si falta <code>adb</code>, el script lo descarga solo desde Google. Sin Python, sin root, sin mods del juego.</p>

      <h3>El problema que resuelve</h3>
      <p>En Age of Z Origins puedes atacar las ciudades de otros jugadores y saquear los recursos que no han protegido (food, oil, iron, rare earth). Una táctica muy común es la <strong>farm</strong>: una segunda cuenta de bajo nivel, tuya (o de un amigo o compañero de alianza), que recolecta y almacena recursos, y que tu cuenta principal saquea una y otra vez para llevarlos a la ciudad principal. Ver también <a href="02-risorse.html">Recursos</a>.</p>
      <p>Cada saqueo es la misma secuencia de toques:</p>
      <ol>
        <li>Toca la ciudad farm en el mapa del mundo.</li>
        <li>Espera a que se abra su menú.</li>
        <li>Pulsa <strong>Attack</strong>.</li>
        <li>En la pantalla de tropas, elige las tropas y pulsa <strong>March</strong>.</li>
        <li>Espera a que el ejército llegue, combata y vuelva, y empieza otra vez.</li>
      </ol>
      <p>Con varios ejércitos fuera, eso significa tocar la pantalla cada pocos segundos durante una hora o más. Es exactamente lo que automatiza el script.</p>

      <h3>Qué hace, paso a paso</h3>
      <ul>
        <li>Toca la ciudad objetivo y <strong>espera a que su menú se haya abierto de verdad</strong> antes de pulsar Attack, así un menú lento nunca provoca un toque en un edificio vecino.</li>
        <li>En cada pantalla de tropas <strong>desmarca las tres cartas de héroe</strong> (no cargan botín y pierden energía si se usan una y otra vez), comprueba el resultado en una captura y solo entonces pulsa March. Si no puede desmarcarlas, no marcha y se detiene.</li>
        <li>Usa de <strong>1 a 5 ejércitos</strong> por turnos: calcula el intervalo a partir del tiempo de marcha que le indiques y lanza una nueva marcha en cuanto hay tropas libres. Alarga el intervalo cuando no hay tropas disponibles y lo acorta tras una serie de lanzamientos correctos.</li>
        <li><strong>Lo mantiene todo despierto</strong>: envía una pulsación invisible de la tecla Shift a intervalos aleatorios para que no salten ni la pantalla del teléfono ni el salvapantallas del juego, y pide a Windows que no se suspenda ni se bloquee mientras funciona.</li>
        <li><strong>Varía ligeramente los toques y las pausas</strong> cada vez, como haría una persona.</li>
        <li><strong>Se controla solo</strong>: antes de cada toque verifica que el juego esté en primer plano y después de cada ataque revisa la pantalla. Ante algo inesperado (un pop-up, otra página) vuelve atrás y <strong>se detiene</strong> en lugar de tocar a ciegas.</li>
        <li>Lo registra todo en un archivo de log.</li>
      </ul>

      <h3>Qué no hace</h3>
      <ul>
        <li><strong>No</strong> lee los recursos de la ciudad, así que no puede saber cuándo la farm está vacía. Compruébalo de vez en cuando con Scout en el juego. Los recursos protegidos por el almacén del objetivo no los puede saquear nadie.</li>
        <li>No mueve el mapa, no cura tropas, no recolecta recursos, no participa en eventos ni juega de ninguna otra forma. Solo ataca la ciudad que has preparado.</li>
        <li>No toca los archivos, la memoria ni el tráfico de red del juego: funciona solo con capturas y toques en la pantalla.</li>
        <li>Solo PC con Windows y teléfono Android (ni macOS, ni Linux, ni iPhone).</li>
      </ul>

      <h3>Seguridad integrada</h3>
      <ul>
        <li>La <strong>primera ejecución es un único ataque</strong> que observas de principio a fin.</li>
        <li>Antes de empezar muestra dos capturas con un <strong>círculo rojo</strong> (dónde tocará la ciudad) y un <strong>círculo verde</strong> (dónde tocará Attack). Confirmas cada una con <code>Y</code>; cualquier otra tecla cancela.</li>
        <li>En cada arranque se muestran el aviso legal y las reglas de seguridad.</li>
        <li>Puedes detenerlo en cualquier momento: pulsa <strong>Q</strong> en su ventana, crea un archivo llamado <code>STOP.txt</code> junto al script o desconecta el cable.</li>
      </ul>

      <h3>Qué necesitas</h3>
      <div class="table-wrap"><table>
        <tr><th>Necesitas</th><th>Detalles</th></tr>
        <tr><td><strong>PC con Windows</strong></td><td>Windows 10 u 11, PowerShell 5.1 (ya incluido)</td></tr>
        <tr><td><strong>Teléfono Android</strong></td><td>Age of Z Origins instalado y con sesión iniciada; ajustado para una pantalla 1080x2340, otros tamaños funcionan con una breve calibración guiada o pequeños desplazamientos en <code>config.txt</code></td></tr>
        <tr><td><strong>Depuración USB</strong></td><td>Activada en las Opciones de desarrollador del teléfono</td></tr>
        <tr><td><strong>Cable USB de datos</strong></td><td>Los cables de solo carga no funcionan</td></tr>
        <tr><td><strong>Mapa preparado</strong></td><td>La ciudad farm centrada en el mapa (usa la barra de coordenadas X, Y), tiempo de marcha leído en la pantalla de tropas</td></tr>
      </table></div>

      <h3>Inicio rápido</h3>
      <ol>
        <li>Activa la <strong>depuración USB</strong> en el teléfono y conéctalo.</li>
        <li>En el juego, abre el mapa del mundo, ve a las coordenadas X, Y de la farm para que la ciudad quede centrada, tócala, luego Attack, lee el tiempo de marcha y pulsa Atrás (<strong>no</strong> pulses March).</li>
        <li>Haz doble clic en <code>Start-AOO-Farm-Attack.bat</code>, pulsa <code>Y</code> para aceptar los riesgos, responde a las pocas preguntas (<strong>la primera vez usa 1 ataque</strong>) y confirma las dos capturas de control.</li>
      </ol>

      <h3>Dos teléfonos, dos cuentas</h3>
      <p>Con dos teléfonos conectados puedes abrir dos ventanas a la vez, una por teléfono, con la opción <code>-Serial &lt;número de serie del teléfono&gt;</code>. Así se ha usado el script con la cuenta principal y la farm en dispositivos separados.</p>

      <h3>Consejos</h3>
      <ul>
        <li>Activa <strong>No molestar</strong> antes de una sesión larga: una llamada o un pop-up entre dos comprobaciones todavía puede recibir un toque perdido.</li>
        <li>No muevas, arrastres ni hagas zoom en el mapa mientras funciona el script, y no uses el teléfono.</li>
        <li>Quédate cerca los primeros minutos y luego revisa el teléfono de vez en cuando.</li>
      </ul>

      <h2>Mantenerte a salvo mientras farmeas</h2>
      <p>La herramienta sirve para atacar, pero el otro lado también importa: quien sufre un saqueo suele enterarse horas después.</p>
      <p class="sentinel-hint">Si juegas en serio a Age of Z Origins u otros juegos de estrategia, <strong>Sentinel</strong> escucha las notificaciones de tus juegos y hace sonar una alarma real cuando te atacan, incluso con el teléfono en silencio: configura palabras como <code>attack</code>. <a href="../../sentinel.html">Cómo configurarlo</a></p>
`,
  fr: `
      <h1>Outils et scripts</h1>
      <div class="hazard"></div>
      <p class="lead">Des ressources et utilitaires qui suppriment les tâches répétitives dans <strong>Age of Origins</strong> (titre complet en jeu : <strong>Age of Z Origins</strong>). D'autres s'ajouteront ici avec le temps.</p>

      <div class="box box-err">
        <span class="box-title">Avant de les utiliser</span>
        Ce sont des outils non officiels de la communauté. Ils ne sont ni créés, ni approuvés, ni pris en charge par les développeurs ou l'éditeur du jeu. Automatiser un jeu peut enfreindre ses Conditions d'utilisation et entraîner des avertissements ou un bannissement : utilise-les à tes risques et uniquement sur tes propres comptes.
      </div>

      <h2>Outils disponibles</h2>
      <div class="table-wrap"><table>
        <tr><th>Outil</th><th>Ce qu'il fait</th><th>Fonctionne sur</th><th>Lien</th></tr>
        <tr><td><strong><a href="#farm-attack">AOO Farm Attack</a></strong></td><td>Répète les raids sur la farm à ta place</td><td>PC Windows + téléphone Android</td><td><a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">Télécharger</a></td></tr>
      </table></div>

      <h2 id="farm-attack">AOO Farm Attack : automatiser les raids répétés sur la farm</h2>
      <p><strong>Téléchargement:</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack/releases/latest" target="_blank" rel="noopener">dernière version</a> · <strong>Code source et manuel complet (en anglais):</strong> <a href="https://github.com/br1greenhouse/aoo-farm-attack" target="_blank" rel="noopener">github.com/br1greenhouse/aoo-farm-attack</a></p>

      <h3>Ce que c'est</h3>
      <p>AOO Farm Attack est un script d'attaque automatique gratuit pour <strong>Age of Origins (AOO)</strong>. C'est un petit script Windows qui répète à ta place la boucle la plus ennuyeuse du jeu : envoyer tes armées piller toujours la même ville. Tu branches un téléphone Android à un PC Windows en USB, et le script appuie sur les boutons du jeu via <code>adb</code>, l'outil de débogage standard d'Android.</p>
      <p>Rien à installer : PowerShell est inclus dans Windows 10/11, et le script télécharge lui-même <code>adb</code> depuis Google s'il est absent. Pas de Python, pas de root, pas de mods du jeu.</p>

      <h3>Le problème qu'il résout</h3>
      <p>Dans Age of Z Origins, tu peux attaquer les villes des autres joueurs et piller les ressources qu'ils n'ont pas protégées (food, oil, iron, rare earth). Une tactique très répandue est la <strong>farm</strong> : un second compte de bas niveau, à toi (ou à un ami ou un membre de l'alliance), qui récolte et stocke des ressources, et que ton compte principal pille encore et encore pour les transférer vers la ville principale. Voir aussi <a href="02-risorse.html">Ressources</a>.</p>
      <p>Chaque raid est la même suite d'appuis :</p>
      <ol>
        <li>Touche la ville farm sur la carte du monde.</li>
        <li>Attends que son menu s'ouvre.</li>
        <li>Appuie sur <strong>Attack</strong>.</li>
        <li>Sur l'écran des troupes, choisis les troupes et appuie sur <strong>March</strong>.</li>
        <li>Attends que l'armée arrive, combatte et revienne, puis recommence.</li>
      </ol>
      <p>Avec plusieurs armées dehors, cela veut dire toucher l'écran toutes les quelques secondes, pendant une heure ou plus. C'est exactement ce que le script automatise.</p>

      <h3>Ce qu'il fait, étape par étape</h3>
      <ul>
        <li>Il touche la ville cible et <strong>attend que son menu soit vraiment ouvert</strong> avant d'appuyer sur Attack : un menu lent ne provoque jamais un appui sur un bâtiment voisin.</li>
        <li>Sur chaque écran des troupes, il <strong>décoche les trois cartes de héros</strong> (elles ne transportent pas de butin et perdent de l'énergie à force d'être utilisées), vérifie le résultat sur une capture d'écran, puis seulement appuie sur March. S'il ne peut pas les décocher, il ne part pas et s'arrête.</li>
        <li>Il utilise <strong>1 à 5 armées</strong> à tour de rôle : il calcule l'intervalle à partir du temps de marche indiqué et lance une nouvelle marche dès que des troupes sont libres. Il allonge l'intervalle quand aucune troupe n'est disponible et le raccourcit après une série de lancements réussis.</li>
        <li><strong>Il garde tout éveillé</strong> : il envoie un appui invisible sur la touche Shift à intervalles aléatoires pour que ni l'écran du téléphone ni l'écran de veille du jeu ne se déclenchent, et demande à Windows de ne pas se mettre en veille ni se verrouiller pendant son exécution.</li>
        <li><strong>Il varie légèrement les appuis et les pauses</strong> à chaque fois, comme le ferait une personne.</li>
        <li><strong>Il se contrôle lui-même</strong> : avant chaque appui il vérifie que le jeu est au premier plan, et après chaque attaque il contrôle l'écran. Face à l'imprévu (un pop-up, une autre page), il revient en arrière et <strong>s'arrête</strong> au lieu d'appuyer à l'aveugle.</li>
        <li>Il consigne tout dans un fichier journal.</li>
      </ul>

      <h3>Ce qu'il ne fait pas</h3>
      <ul>
        <li>Il ne lit <strong>pas</strong> les ressources de la ville : il ne peut donc pas savoir quand la farm est vide. Vérifie de temps en temps avec Scout dans le jeu. Les ressources protégées par l'entrepôt de la cible ne peuvent être pillées par personne.</li>
        <li>Il ne déplace pas la carte, ne soigne pas les troupes, ne récolte pas, ne participe pas aux événements et ne joue d'aucune autre façon. Il attaque uniquement la ville que tu as préparée.</li>
        <li>Il ne touche ni aux fichiers, ni à la mémoire, ni au trafic réseau du jeu : il fonctionne uniquement avec des captures d'écran et des appuis.</li>
        <li>PC Windows et téléphone Android uniquement (pas de macOS, Linux ni iPhone).</li>
      </ul>

      <h3>Sécurités intégrées</h3>
      <ul>
        <li>La <strong>première exécution est une seule attaque</strong> que tu observes du début à la fin.</li>
        <li>Avant de commencer, il affiche deux captures avec un <strong>cercle rouge</strong> (où il touchera la ville) et un <strong>cercle vert</strong> (où il touchera Attack). Tu confirmes chacune avec <code>Y</code> ; toute autre touche annule.</li>
        <li>Un avertissement et les règles de sécurité s'affichent à chaque démarrage.</li>
        <li>Tu peux l'arrêter à tout moment : appuie sur <strong>Q</strong> dans sa fenêtre, crée un fichier nommé <code>STOP.txt</code> à côté du script, ou débranche le câble.</li>
      </ul>

      <h3>Ce qu'il te faut</h3>
      <div class="table-wrap"><table>
        <tr><th>Il te faut</th><th>Détails</th></tr>
        <tr><td><strong>PC Windows</strong></td><td>Windows 10 ou 11, PowerShell 5.1 (déjà inclus)</td></tr>
        <tr><td><strong>Téléphone Android</strong></td><td>Age of Z Origins installé et connecté ; réglé sur un écran 1080x2340, les autres tailles fonctionnent avec un court étalonnage guidé ou de petits décalages dans <code>config.txt</code></td></tr>
        <tr><td><strong>Débogage USB</strong></td><td>Activé dans les Options pour les développeurs du téléphone</td></tr>
        <tr><td><strong>Câble USB de données</strong></td><td>Les câbles de recharge seule ne fonctionnent pas</td></tr>
        <tr><td><strong>Carte préparée</strong></td><td>La ville farm centrée sur la carte (utilise la barre de coordonnées X, Y), temps de marche lu sur l'écran des troupes</td></tr>
      </table></div>

      <h3>Démarrage rapide</h3>
      <ol>
        <li>Active le <strong>débogage USB</strong> sur le téléphone et branche-le.</li>
        <li>Dans le jeu, ouvre la carte du monde, va aux coordonnées X, Y de la farm pour que la ville soit centrée, touche-la, puis Attack, lis le temps de marche et appuie sur Retour (n'appuie <strong>pas</strong> sur March).</li>
        <li>Double-clique sur <code>Start-AOO-Farm-Attack.bat</code>, appuie sur <code>Y</code> pour accepter les risques, réponds aux quelques questions (<strong>utilise 1 attaque la première fois</strong>) et confirme les deux captures de contrôle.</li>
      </ol>

      <h3>Deux téléphones, deux comptes</h3>
      <p>Avec deux téléphones branchés, tu peux ouvrir deux fenêtres en même temps, une par téléphone, avec l'option <code>-Serial &lt;numéro de série du téléphone&gt;</code>. C'est ainsi que le script a été utilisé avec un compte principal et une farm sur des appareils distincts.</p>

      <h3>Conseils</h3>
      <ul>
        <li>Active <strong>Ne pas déranger</strong> avant une longue session : un appel ou un pop-up entre deux contrôles peut encore recevoir un appui égaré.</li>
        <li>Ne déplace pas, ne fais pas glisser et ne zoome pas la carte pendant que le script tourne, et n'utilise pas le téléphone.</li>
        <li>Reste à proximité les premières minutes, puis vérifie le téléphone de temps en temps.</li>
      </ul>

      <h2>Rester en sécurité pendant le farming</h2>
      <p>L'outil sert à attaquer, mais l'autre côté compte aussi : un joueur pillé s'en aperçoit généralement des heures plus tard.</p>
      <p class="sentinel-hint">Si tu joues sérieusement à Age of Z Origins ou à d'autres jeux de stratégie, <strong>Sentinel</strong> écoute les notifications de tes jeux et déclenche une vraie alarme quand tu es attaqué, même téléphone en silencieux : configure des mots comme <code>attack</code>. <a href="../../sentinel.html">Comment le configurer</a></p>
`
};

/* Contenuto tradotto del capitolo — Last War: Survival / 03 Base & Buildings.
   L'inglese resta inline nella pagina (sorgente). Qui vivono le altre
   lingue: chiave = codice lingua, valore = HTML del corpo di <article>.
   Se manca la lingua richiesta resta visibile l'inglese. Per una nuova lingua aggiungi una voce (es. de: `...`). */
var PAGE_I18N = {
  it: `
      <h1>Base ed edifici</h1>
      <div class="hazard"></div>

      <p class="lead">La base ("Città") è costruita da edifici distinti, ciascuno vincolato al livello del Quartier Generale. Capire cosa fa ognuno evita di sprecare risorse su upgrade nel momento sbagliato.</p>

      <h2>Edifici principali</h2>
      <div class="table-wrap"><table>
        <tr><th>Edificio</th><th>Ruolo</th></tr>
        <tr><td>Quartier Generale (QG)</td><td>L'edificio centrale; quasi ogni altro sistema (livello massimo eroi, nodi di ricerca, tier delle truppe, sblocco edifici, qualità delle casse risorse) dipende dal suo livello. Alzarlo è sempre la priorità strategica numero uno.</td></tr>
        <tr><td>Caserme (una per classe di truppa)</td><td>Addestrano le truppe. Il loro livello determina il tier massimo addestrabile (es. Caserma livello 30 richiesta per il Tier 10).</td></tr>
        <tr><td>Fattoria / Terreno agricolo</td><td>Produce Cibo.</td></tr>
        <tr><td>Miniera di Ferro / Segheria</td><td>Producono risorse di tipo Ferro/Acciaio.</td></tr>
        <tr><td>Deposito Monete</td><td>Genera passivamente Oro/Monete, la risorsa economica portante usata per upgrade, addestramento truppe e progressione generale.</td></tr>
        <tr><td>Laboratorio di Ricerca / Centro Tecnologico</td><td>Sblocca l'albero della ricerca in cinque categorie: veicoli, eroi, unità, edifici, economia — bonus che vanno dalla riduzione del tempo di costruzione ai potenziamenti di attacco/difesa.</td></tr>
        <tr><td>Fabbrica di Equip</td><td>Sbloccata al livello 9 del QG; usata per craftare, potenziare e fondere l'equip degli eroi (vedi capitolo 8).</td></tr>
        <tr><td>Magazzini (Cibo/Ferro/Oro)</td><td>Proteggono una parte delle risorse immagazzinate dal saccheggio; potenziare la capacità del magazzino concede anche XP eroe.</td></tr>
        <tr><td>Radar (veicolo/edificio)</td><td>Sblocca le Missioni Radar e la mappa di esplorazione una volta disponibile.</td></tr>
        <tr><td>Terreni di addestramento / Armerie</td><td>Supportano l'addestramento truppe e la logistica dell'equipaggiamento.</td></tr>
      </table></div>

      <h2>Strategia di costruzione</h2>
      <ul>
        <li>Mantieni i livelli di risorse sotto i limiti di protezione del magazzino, specialmente prima o durante i raid nemici.</li>
        <li>Puoi ruotare i tuoi migliori sopravvissuti/eroi tra edifici diversi per applicare più volte i loro bonus di produzione — es. tieni un eroe di punta nell'Edificio di Ricerca #1 per avviare una ricerca, poi spostalo nell'Edificio di Ricerca #2 prima di avviare la ricerca successiva, catturando il bonus due volte.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consiglio Academy</span>
        Non rincorrere solo il livello del QG lasciando indietro le Caserme: un Quartier Generale alto con caserme deboli produce una città che sembra forte sulla carta ma non riesce a schierare un esercito realmente efficace.
      </div>

      <p class="sentinel-hint">Un upgrade di edificio o una ricerca che finiscono lontano dal telefono sono un momento facile da perdere: imposta <strong>Sentinel</strong> su parole come <code>construction</code> o <code>upgrade complete</code> per trasformare quella notifica in un allarme reale. <a href="../../sentinel.html">Come impostarlo</a></p>

      <h2>Consigli rapidi</h2>
      <ul>
        <li>Il Quartier Generale è sempre la priorità: quasi tutto il resto dipende dal suo livello.</li>
        <li>Ruota gli eroi tra edifici di ricerca gemelli per raddoppiare l'effetto del loro bonus.</li>
        <li>Tieni sotto controllo il limite del magazzino, soprattutto se sei un bersaglio frequente di raid.</li>
      </ul>
    `,
  es: `
      <h1>Base y edificios</h1>
      <div class="hazard"></div>

      <p class="lead">La base ("Ciudad") se construye a partir de tipos de edificios distintos, cada uno limitado por el nivel del Cuartel General. Entender qué hace cada uno evita malgastar recursos en mejoras en el momento equivocado.</p>

      <h2>Edificios clave</h2>
      <div class="table-wrap"><table>
        <tr><th>Edificio</th><th>Función</th></tr>
        <tr><td>Cuartel General (CG)</td><td>El edificio central; casi cualquier otro sistema (límite de nivel de héroe, nodos de investigación, tiers de tropa, desbloqueos de edificios, calidad de las cajas de recursos) depende de su nivel. Subirlo siempre es la prioridad estratégica número uno.</td></tr>
        <tr><td>Cuarteles (uno por clase de tropa)</td><td>Entrenan tropas. Su nivel determina el tier máximo entrenable (p. ej., nivel 30 requerido para Tier 10).</td></tr>
        <tr><td>Granja / Terreno de cultivo</td><td>Produce Comida.</td></tr>
        <tr><td>Mina de Hierro / Aserradero</td><td>Producen recursos de tipo Hierro/Acero.</td></tr>
        <tr><td>Bóveda de Monedas</td><td>Genera pasivamente Oro/Monedas, el recurso económico principal usado para mejoras, entrenamiento de tropas y progresión general.</td></tr>
        <tr><td>Laboratorio de Investigación / Centro Tecnológico</td><td>Desbloquea el árbol de investigación en cinco categorías: vehículos, héroes, unidades, edificios y economía — bonificaciones que van desde reducir el tiempo de construcción hasta mejoras de ataque/defensa.</td></tr>
        <tr><td>Fábrica de Equipo</td><td>Desbloqueada en el nivel 9 del CG; se usa para craftear, mejorar y fusionar el equipo de los héroes (ver capítulo 8).</td></tr>
        <tr><td>Almacenes (Comida/Hierro/Oro)</td><td>Protegen una parte de los recursos almacenados del saqueo; mejorar la capacidad del almacén también otorga XP de héroe.</td></tr>
        <tr><td>Radar (vehículo/edificio)</td><td>Desbloquea las Misiones de Radar y el mapa de exploración una vez disponible.</td></tr>
        <tr><td>Campos de entrenamiento / Armerías</td><td>Apoyan el entrenamiento de tropas y la logística de equipamiento.</td></tr>
      </table></div>

      <h2>Estrategia de construcción</h2>
      <ul>
        <li>Mantén los niveles de recursos por debajo de los límites de protección del almacén, especialmente antes/durante los asaltos enemigos.</li>
        <li>Puedes rotar a tus mejores supervivientes/héroes entre edificios para aplicar sus bonos de producción varias veces — p. ej., mantén a un héroe destacado en el Edificio de Investigación n.º 1 para iniciar una investigación, luego muévelo al Edificio de Investigación n.º 2 antes de iniciar la siguiente, capturando el bono dos veces.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Consejo Academy</span>
        No persigas solo el nivel del CG dejando atrás los Cuarteles: un Cuartel General alto con cuarteles débiles produce una ciudad que parece fuerte sobre el papel pero no puede desplegar un ejército realmente eficaz.
      </div>

      <p class="sentinel-hint">Una mejora de edificio o una investigación que terminan lejos de tu teléfono son un momento fácil de perder: configura <strong>Sentinel</strong> con palabras como <code>construction</code> o <code>upgrade complete</code> para convertir esa notificación en una alarma real. <a href="../../sentinel.html">Cómo configurarlo</a></p>

      <h2>Consejos rápidos</h2>
      <ul>
        <li>El Cuartel General siempre es la prioridad: casi todo lo demás depende de su nivel.</li>
        <li>Rota héroes entre edificios de investigación gemelos para duplicar el efecto de su bono.</li>
        <li>Vigila el límite de tu almacén, especialmente si eres un objetivo frecuente de saqueo.</li>
      </ul>
`,
  fr: `
      <h1>Base et bâtiments</h1>
      <div class="hazard"></div>

      <p class="lead">La base (« Ville ») est construite à partir de types de bâtiments distincts, chacun conditionné par le niveau du Quartier Général. Comprendre le rôle de chacun évite de gaspiller des ressources sur des améliorations au mauvais moment.</p>

      <h2>Bâtiments clés</h2>
      <div class="table-wrap"><table>
        <tr><th>Bâtiment</th><th>Rôle</th></tr>
        <tr><td>Quartier Général (QG)</td><td>Le bâtiment central ; presque tous les autres systèmes (plafond de niveau des héros, nœuds de recherche, tiers de troupes, déblocages de bâtiments, qualité des coffres de ressources) dépendent de son niveau. L'augmenter est toujours la priorité stratégique numéro un.</td></tr>
        <tr><td>Casernes (une par classe de troupe)</td><td>Entraînent les troupes. Leur niveau détermine le tier maximal entraînable (ex : niveau 30 requis pour le Tier 10).</td></tr>
        <tr><td>Ferme / Terres agricoles</td><td>Produit de la Nourriture.</td></tr>
        <tr><td>Mine de Fer / Scierie</td><td>Produisent des ressources de type Fer/Acier.</td></tr>
        <tr><td>Coffre-fort à Pièces</td><td>Génère passivement de l'Or/des Pièces, la ressource économique de base utilisée pour les améliorations, l'entraînement des troupes et la progression générale.</td></tr>
        <tr><td>Labo de Recherche / Centre Technologique</td><td>Débloque l'arbre de recherche en cinq catégories : véhicules, héros, unités, bâtiments et économie — des bonus allant de la réduction du temps de construction aux améliorations d'attaque/défense.</td></tr>
        <tr><td>Usine d'Équipement</td><td>Débloquée au niveau 9 du QG ; sert à fabriquer, améliorer et fusionner l'équipement des héros (voir chapitre 8).</td></tr>
        <tr><td>Entrepôts (Nourriture/Fer/Or)</td><td>Protègent une partie des ressources stockées du pillage ; améliorer la capacité de l'entrepôt accorde aussi de l'XP de héros.</td></tr>
        <tr><td>Radar (véhicule/bâtiment)</td><td>Débloque les Missions Radar et la carte d'exploration une fois disponible.</td></tr>
        <tr><td>Terrains d'entraînement / Arsenaux</td><td>Soutiennent l'entraînement des troupes et la logistique d'équipement.</td></tr>
      </table></div>

      <h2>Stratégie de construction</h2>
      <ul>
        <li>Garde les niveaux de ressources sous les limites de protection de l'entrepôt, surtout avant/pendant les raids ennemis.</li>
        <li>Tu peux faire tourner tes meilleurs survivants/héros entre bâtiments pour appliquer plusieurs fois leurs bonus de production — ex : garde un héros de pointe dans le Bâtiment de Recherche n°1 pour lancer une recherche, puis déplace-le vers le Bâtiment de Recherche n°2 avant de lancer la suivante, capturant le bonus deux fois.</li>
      </ul>

      <div class="box box-nrc">
        <span class="box-title">Conseil Academy</span>
        Ne poursuis pas uniquement le niveau du QG en laissant les Casernes à la traîne : un Quartier Général élevé avec des casernes faibles produit une ville qui paraît forte sur le papier mais incapable d'aligner une armée vraiment efficace.
      </div>

      <p class="sentinel-hint">Une amélioration de bâtiment ou une recherche qui se termine loin de ton téléphone est un moment facile à manquer : configure <strong>Sentinel</strong> sur des mots comme <code>construction</code> ou <code>upgrade complete</code> pour transformer cette notification en une vraie alarme. <a href="../../sentinel.html">Comment le configurer</a></p>

      <h2>Conseils rapides</h2>
      <ul>
        <li>Le Quartier Général est toujours la priorité : presque tout le reste dépend de son niveau.</li>
        <li>Fais tourner les héros entre bâtiments de recherche jumeaux pour doubler l'effet de leur bonus.</li>
        <li>Surveille la limite de ton entrepôt, surtout si tu es une cible fréquente de raids.</li>
      </ul>
`
};

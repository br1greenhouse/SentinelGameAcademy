/* ============================================================
   Sentinel Game Academy — Registro dei giochi
   ------------------------------------------------------------
   UNICA FONTE DEI DATI per home, hub dei giochi, menu, ricerca
   e navigazione. Header, sidebar, footer e blocchi Sentinel sono
   generati da script.js; le stringhe d'interfaccia stanno in
   data/i18n.js.

   MULTILINGUA
   - Campi del gioco (genre, tagline, sentinel...) → oggetto  i18n
     con una chiave per lingua. Le lingue mancanti ripiegano su
     en (sorgente). Per ora sono compilati  it  ed  en.
   - Capitoli: il titolo/descrizione inglesi sono i campi base;
     le traduzioni vanno in  c.<lang> = { title, desc } (es. c.it).

   PER AGGIUNGERE UN GIOCO:
   1. Crea la cartella  games/<id>/  con  index.html  e i capitoli.
   2. Aggiungi un oggetto all'array GAMES qui sotto (almeno i18n.it).
   PER AGGIUNGERE UN CAPITOLO:
   1. Copia templates/template-capitolo.html in  games/<id>/ .
   2. Aggiungi una riga all'array  chapters  del gioco.
   ============================================================ */

/* Riferimenti a Sentinel — usati ovunque nel sito (sponsor).
   Sentinel Notification Radar è l'app che dà senso alla Academy:
   controlla le notifiche dei tuoi giochi e fa scattare un allarme
   reale quando succede qualcosa di importante. */
var SENTINEL = {
  name: "Sentinel Notification Radar",
  short: "Sentinel",
  play: "https://play.google.com/store/apps/details?id=com.br1greenhouse.sentinel",
  wall: "https://br1greenhouse.github.io/sentinel-wall/",
  privacy: "https://br1greenhouse.github.io/sentinel-privacy-policy/",
  author: "Bernardo Bruno Serra"
};

var GAMES = [
  {
    id: "age-of-origins",
    name: "Age of Origins",
    publisher: "Camel Games",
    icon: "🧟",
    status: "published",           // "published" | "coming-soon"
    i18n: {
      it: {
        genre: "Strategia MMO · Zombie/War",
        tagline: "Sopravvivi agli zombie, cresci e vinci le guerre di alleanza.",
        sentinel: "Ti sveglia quando la città è sotto attacco o parte un rally, anche alle 3 di notte con il telefono in silenzioso. Metti in guardia lo scudo prima che scada e non perdere più un ospedale pieno di truppe.",
        sentinelKeywords: "attacco rally scudo bubble sotto attacco guerra sveglia notte allarme"
      },
      en: {
        genre: "Strategy MMO · Zombie/War",
        tagline: "Survive the zombies, grow, and win alliance wars.",
        sentinel: "Wakes you up when your city is under attack or a rally starts — even at 3 AM with your phone on silent. Guard your shield before it expires and never lose a hospital full of troops again.",
        sentinelKeywords: "attack rally shield bubble under attack war wake night alarm"
      }
    },
    chapters: [
      { num: "01", file: "01-primi-passi.html", title: "First steps", desc: "What Age of Origins is, goals, early-day mistakes and a daily routine.", keywords: "inizio base tutorial principiante città comandante mondo routine start beginner", it: { title: "Primi passi", desc: "Cos'è Age of Origins, obiettivi, errori dei primi giorni, routine giornaliera." } },
      { num: "02", file: "02-risorse.html", title: "Resources", desc: "Food, Oil, Steel, Minerals: gathering, protection, speed-ups and farm accounts.", keywords: "food oil steel minerals raccolta farm speedup protezione depot resources", it: { title: "Risorse", desc: "Food, Oil, Steel, Minerals: raccolta, protezione, speed-up e farm account." } },
      { num: "03", file: "03-citta-edifici.html", title: "City & buildings", desc: "Main Hall, Academy, Hospital and upgrade priorities.", keywords: "main hall academy hospital depot embassy garage factory camp workshop upgrade edifici buildings city", it: { title: "Città ed edifici", desc: "Main Hall, Academy, Hospital e priorità di upgrade." } },
      { num: "04", file: "04-ricerche.html", title: "Research", desc: "Development, Battle, Defense, Economy branches and priorities by profile.", keywords: "ricerca academy development battle defense economy tecnologia priorità research tech", it: { title: "Ricerche", desc: "Rami Development, Battle, Defense, Economy e priorità per profilo." } },
      { num: "05", file: "05-truppe.html", title: "Troops", desc: "Types, tiers, attributes and how to manage your units.", keywords: "truppe tier fighter shooter vehicle melee mid range long range addestramento promozione troops units", it: { title: "Truppe", desc: "Tipologie, tier, attributi e gestione delle unità." } },
      { num: "06", file: "06-combattimento.html", title: "Combat", desc: "How a battle works: fleets, rallies, tiles and the battle report.", keywords: "battaglia combattimento fleet rally tile attacco difesa ospedale report perdite combat battle", it: { title: "Combattimento", desc: "Come funziona una battaglia, fleet, rally, tile e battle report." } },
      { num: "07", file: "07-formazioni.html", title: "Formations", desc: "Formations for monsters, PvP, defense and the famous 1-1-98.", keywords: "formazione 1-1-98 mostri pvp difesa long range mid range composizione formation", it: { title: "Formazioni", desc: "Formazioni per mostri, PvP, difesa e la 1-1-98." } },
      { num: "08", file: "08-ufficiali.html", title: "Officers", desc: "Director, Strategy, Warfare: stars, skills and setups.", keywords: "ufficiali officer director strategy warfare stelle skill medaglie setup officers", it: { title: "Ufficiali", desc: "Director, Strategy, Warfare: stelle, skill e setup." } },
      { num: "09", file: "09-comandante.html", title: "Commander", desc: "Talents, skills, gear, medals and VIP.", keywords: "comandante talenti skill equipaggiamento medaglie vip crescita commander", it: { title: "Comandante", desc: "Talenti, skill, equipaggiamento, medaglie e VIP." } },
      { num: "10", file: "10-titani.html", title: "Titans", desc: "Unlocking, upgrading, talent tree and materials.", keywords: "titani titan sblocco potenziamento talent tree materiali titans", it: { title: "Titani", desc: "Sblocco, potenziamento, talent tree e materiali." } },
      { num: "11", file: "11-warplane.html", title: "Warplane", desc: "The plane's role, components, skills and synergies.", keywords: "warplane aereo componenti skill potenziamento sinergia plane", it: { title: "Warplane", desc: "Ruolo dell'aereo, componenti, skill e sinergie." } },
      { num: "12", file: "12-alleanza.html", title: "Alliance", desc: "Donations, helps, territory, R1-R5 roles and etiquette.", keywords: "alleanza donazioni aiuti territorio fortezza flag ruoli r4 r5 regole alliance", it: { title: "Alleanza", desc: "Donazioni, aiuti, territorio, ruoli R1-R5 e comportamento." } },
      { num: "13", file: "13-eventi.html", title: "Events", desc: "Strongest Commander, Void War, Frenzy, Doom and how to prepare.", keywords: "eventi strongest commander battle frenzy void war duel dominance elite wars zombie uprise bounty medici doom mother events", it: { title: "Eventi", desc: "Strongest Commander, Void War, Frenzy, Doom e come prepararsi." } },
      { num: "14", file: "14-strategia-f2p.html", title: "F2P strategy", desc: "Growing without spending: priorities, saving and staying safe.", keywords: "f2p free to play gratis priorità speedup risparmio bersaglio", it: { title: "Strategia F2P", desc: "Crescere senza spendere: priorità, risparmio, sicurezza." } },
      { num: "15", file: "15-strategia-spender.html", title: "Spender strategy", desc: "Light, medium and whale spenders: where spending pays off.", keywords: "spender whale pacchetti spesa soldi vip acquisti spending", it: { title: "Strategia per spender", desc: "Spender leggero, medio e whale: dove conviene spendere." } },
      { num: "16", file: "16-strategia-nrc.html", title: "NRC alliance strategy", desc: "NRC operating rules, roles, event and war management.", keywords: "nrc regole alleanza guerra eventi reclutamento protezione comunicazione", it: { title: "Strategia alleanza NRC", desc: "Regole operative, ruoli, gestione eventi e guerre della NRC." } },
      { num: "17", file: "17-glossario.html", title: "Glossary", desc: "Bubble, KE, LRA, MRA, tile, rally and every in-game term explained.", keywords: "glossario termini bubble shield ke void frenzy bp lra mra fleet tile farm rally sos reset whale f2p p2w glossary", it: { title: "Glossario", desc: "Bubble, KE, LRA, MRA, tile, rally e tutti i termini del gioco." } },
      { num: "18", file: "18-faq.html", title: "FAQ", desc: "Frequently asked questions on bases, events, troops, officers and alliance.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su basi, eventi, truppe, ufficiali e alleanza." } },
      { num: "19", file: "19-tools-script.html", title: "Tools & scripts", desc: "Utilities for Age of Origins (Age of Z Origins): AOO Farm Attack automates repeated farm raids with a Windows PC and an Android phone.", keywords: "tools script utility strumenti scarica download farm attack bot auto attacco automatico raid adb powershell android windows age of z origins", it: { title: "Tools e script", desc: "Utility per Age of Origins: AOO Farm Attack automatizza i raid ripetuti sulla farm con un PC Windows e un telefono Android." } }
    ]
  },

  {
    id: "clash-of-clans",
    name: "Clash of Clans",
    aka: "",
    publisher: "Supercell",
    icon: "⚔️",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia · Base building",
        tagline: "Municipio, clan war e leghe: costruisci, difendi e attacca dal primo giorno.",
        sentinel: "Non perdere più l'inizio della fase di attacco della Clan War: Sentinel ti sveglia quando parte la battle day, così pianifichi gli attacchi con calma invece di scoprirlo a war finita.",
        sentinelKeywords: "clan war battle day attacco lega notifica sveglia raid weekend"
      },
      en: {
        genre: "Strategy · Base building",
        tagline: "Town Hall, clan wars and leagues: build, defend and attack from day one.",
        sentinel: "Never miss the start of the Clan War attack phase again: Sentinel wakes you when battle day begins, so you plan your attacks calmly instead of finding out after the war is over.",
        sentinelKeywords: "clan war battle day attack league notification wake raid weekend"
      }
    },
    chapters: [
      { num: "01", file: "01-primi-passi.html", title: "First steps", desc: "What Clash of Clans is, the four layers of play, a daily routine and early mistakes.", keywords: "inizio base tutorial principiante villaggio municipio routine start beginner clash of clans", it: { title: "Primi passi", desc: "Cos'è Clash of Clans, i quattro livelli di gioco, routine giornaliera ed errori dei primi giorni." } },
      { num: "02", file: "02-municipio-economia.html", title: "Town Hall & economy", desc: "Town Hall progression, resource buildings, Ore and upgrade priorities by era.", keywords: "municipio town hall th economia risorse gold elixir dark elixir minerale ore laboratorio upgrade priorità economy resources", it: { title: "Municipio ed economia", desc: "Progressione del Municipio, edifici risorse, Minerale e priorità di upgrade per era." } },
      { num: "03", file: "03-difese-trappole.html", title: "Defenses & traps", desc: "Cannons, towers, merged defenses, the TH18 Guardian and traps.", keywords: "difese defense cannone arciere mortaio wizard tower inferno eagle artillery scattershot monolith guardian trappole traps th18", it: { title: "Difese e trappole", desc: "Cannoni, torri, difese fuse, il Guardian di TH18 e le trappole." } },
      { num: "04", file: "04-edifici-truppe-incantesimi.html", title: "Army buildings, troops & spells", desc: "Barracks, Laboratory, Elixir and Dark Elixir troops, Elixir and Dark spells.", keywords: "truppe troops barbarian archer giant goblin dragon pekka incantesimi spells caserma laboratorio army", it: { title: "Edifici militari, truppe e incantesimi", desc: "Caserme, laboratorio, truppe elixir e dark elixir, incantesimi elixir e dark." } },
      { num: "05", file: "05-eroi-equip-pet-assedio.html", title: "Heroes, Hero Equipment, Pets & Siege Machines", desc: "Barbarian King, Archer Queen, Grand Warden and the other heroes; equipment, pets and siege machines.", keywords: "eroi heroes barbarian king archer queen grand warden royal champion minion prince dragon duke equipaggiamento equipment ore minerale pet siege assedio", it: { title: "Eroi, equipaggiamento, pet e macchine d'assedio", desc: "Barbarian King, Archer Queen, Grand Warden e gli altri eroi; equip, pet e macchine d'assedio." } },
      { num: "06", file: "06-fondamenti-attacco.html", title: "Attack fundamentals", desc: "Scouting, funneling, troop roles, spell timing and star ratings.", keywords: "scouting funneling varco ruoli truppe incantesimi spell timing castello clan stelle stars attacco attack fundamentals", it: { title: "Fondamenti d'attacco", desc: "Scouting, funneling, ruoli delle truppe, tempismo degli incantesimi e stelle." } },
      { num: "07", file: "07-strategie-municipio.html", title: "Attack strategies by Town Hall", desc: "Recommended strategies by Town Hall tier, from TH1 to TH18.", keywords: "strategie attacco th1 th6 th7 th10 th11 th14 th15 th18 queen charge lavaloon root rider royal champion strategies", it: { title: "Strategie d'attacco per Municipio", desc: "Strategie consigliate per fascia di Municipio, da TH1 a TH18." } },
      { num: "08", file: "08-filosofia-basi.html", title: "Base building philosophy", desc: "Farming, Trophy, War and CWL bases: goals and common mistakes.", keywords: "base building farming trophy war base cwl compartimenti trappole mura layout", it: { title: "Filosofia delle basi", desc: "Base da farming, da trofei, da guerra e da CWL: obiettivi ed errori comuni." } },
      { num: "09", file: "09-guerre-clan-cwl.html", title: "Clan Wars & Clan War Leagues", desc: "Preparation Day, Battle Day, matchmaking, Clan War League and friendly wars.", keywords: "clan war cwl guerra battle day preparation day matchmaking peso guerra medaglie lega league medals", it: { title: "Guerre di clan e CWL", desc: "Preparation Day, Battle Day, matchmaking, Clan War League e guerre amichevoli." } },
      { num: "10", file: "10-gestione-clan-perk.html", title: "Clan management & perks", desc: "Clan roles, clan perks and how Clan Games work.", keywords: "ruoli clan leader co-leader elder membro perk donazioni clan games clan management", it: { title: "Gestione del clan e perk", desc: "Ruoli R1-R5, perk del clan e come funzionano i Clan Games." } },
      { num: "11", file: "11-builder-base.html", title: "Builder Base", desc: "The second village: Builder Hall, buildings, troops, Hero Machines and Versus Battles.", keywords: "builder base villaggio 2 builder hall hero machine battle machine battle copter versus battle", it: { title: "Builder Base", desc: "Il secondo villaggio: Builder Hall, edifici, truppe, Hero Machine e Versus Battle." } },
      { num: "12", file: "12-clan-capital-raid.html", title: "Clan Capital & Raid Weekends", desc: "Districts, Capital troops, Capital Gold and how to make the most of Raid Weekends.", keywords: "clan capital raid weekend capital gold distretti district medaglie raid forge", it: { title: "Clan Capital e Raid Weekend", desc: "Distretti, truppe del Capital, Capital Gold e come sfruttare i Raid Weekend." } },
      { num: "13", file: "13-ranked-leghe.html", title: "Ranked Mode & League System", desc: "Battles vs Ranked Battles, the league ladder and the three Legend League tiers.", keywords: "ranked battles trofei trophies lega league legend skeleton barbarian archer wizard valkyrie witch golem pekka titan dragon", it: { title: "Modalità Ranked e leghe", desc: "Battles vs Ranked Battles, la scala delle leghe e la Legend League a tre livelli." } },
      { num: "14", file: "14-economia-eventi.html", title: "Economy systems & recurring events", desc: "Gold Pass, the Trader and Magic Items, Star Bonus, Shields and resource/Gem management.", keywords: "gold pass trader oggetti magici magic items star bonus scudo shield guard gemme gems economia economy", it: { title: "Economia ed eventi ricorrenti", desc: "Gold Pass, Trader e Oggetti Magici, Star Bonus, Scudo e gestione di risorse e Gemme." } },
      { num: "15", file: "15-strategia-f2p.html", title: "F2P strategy", desc: "How to spend free Gems, Ore without paying, farming vs pushing as free to play.", keywords: "f2p free to play gratis gemme gems costruttori builders minerale ore farming push", it: { title: "Strategia F2P", desc: "Come spendere le Gemme gratuite, Minerale senza pagare, farming vs push da free to play." } },
      { num: "16", file: "16-glossario.html", title: "Glossary & quick reference", desc: "TH, BH, CC, CWL and every in-game term, plus quick-reference tables.", keywords: "glossario termini th bh cc cwl funneling luring farming pushing war weight ore capital gold raid medals star bonus shield glossary", it: { title: "Glossario e riferimento rapido", desc: "TH, BH, CC, CWL e tutti i termini del gioco, più le tabelle di riferimento veloce." } },
      { num: "17", file: "17-faq.html", title: "FAQ", desc: "Frequently asked questions on bases, heroes, wars, Clan Capital and Builder Base.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su basi, eroi, guerre, Clan Capital e Builder Base." } }
    ]
  },

  {
    id: "whiteout-survival",
    name: "Whiteout Survival",
    aka: "",
    publisher: "Century Games",
    icon: "❄️",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · Survival",
        tagline: "Fornace, eroi, alleanza e guerre di Stato: la guida completa per crescere nel gelo.",
        sentinel: "Ti avvisa quando la tua città viene attaccata o quando parte un evento di Stato mentre sei offline, così esci dallo scudo solo quando serve e non ti trovi rasato al risveglio.",
        sentinelKeywords: "attacco stato evento scudo shield guerra sveglia offline"
      },
      en: {
        genre: "Strategy MMO · Survival",
        tagline: "Furnace, heroes, alliance and State wars: the complete guide to growing in the frost.",
        sentinel: "Alerts you when your city is attacked or a state event starts while you're offline, so you drop your shield only when needed and don't wake up wiped out.",
        sentinelKeywords: "attack state event shield war wake offline"
      }
    },
    chapters: [
      { num: "01", file: "01-introduzione.html", title: "Introduction & game overview", desc: "What Whiteout Survival is, the four layers of play, and what to expect in the first days.", keywords: "inizio base tutorial principiante furnace fornace chief capo alleanza state stato start beginner overview", it: { title: "Introduzione al gioco", desc: "Cos'è Whiteout Survival, i quattro livelli di gioco e cosa aspettarsi dai primi giorni." } },
      { num: "02", file: "02-fornace-edifici-risorse.html", title: "Furnace, buildings & resources", desc: "Furnace levels, the Fire Crystal Age, key buildings and the four base resources.", keywords: "furnace fornace fire crystal cristallo di fuoco fc storehouse embassy command center edifici risorse meat wood coal iron buildings resources", it: { title: "Fornace, edifici e risorse", desc: "Livelli Fornace, Era dei Cristalli di Fuoco, edifici chiave e le quattro risorse base." } },
      { num: "03", file: "03-capo-vip-progressione.html", title: "Chief, VIP & progression", desc: "Chief level, the VIP system and the \"rush then consolidate\" philosophy for healthy growth.", keywords: "chief capo vip livello xp progressione rush consolida embassy command center philosophy", it: { title: "Capo, VIP e progressione", desc: "Livello Capo, sistema VIP e la filosofia \"rush poi consolida\" per crescere bene." } },
      { num: "04", file: "04-eroi-roster-acquisizione.html", title: "Heroes: roster & recruitment", desc: "Rarity, class, hero generations and every way to recruit them.", keywords: "eroi heroes rarità rare epic legendary mythic classe infantry lancer marksman hero hall reclutamento shards recruitment", it: { title: "Eroi: roster e reclutamento", desc: "Rarità, classi, generazioni di eroi e tutti i modi per reclutarli." } },
      { num: "05", file: "05-abilita-equip-squadre.html", title: "Skills, gear & squads", desc: "Exploration vs Expedition skills, Hero Gear, and how to build squads.", keywords: "exploration expedition skill esplorazione spedizione hero gear equip widget squadre rally captain formazione", it: { title: "Abilità, equip e squadre", desc: "Abilità Esplorazione vs Spedizione, Equip Eroe e come comporre le squadre." } },
      { num: "06", file: "06-truppe-combattimento.html", title: "Troops & combat", desc: "Infantry, Lancers, Marksmen, troop tiers, marches, rallies and garrison.", keywords: "infantry lancer marksman fanteria lance tiratori tier t9 t10 t11 t12 march rally garrison marcia guarnigione combat", it: { title: "Truppe e combattimento", desc: "Fanteria, Lance, Tiratori, tier delle truppe, marce, rally e guarnigione." } },
      { num: "07", file: "07-albero-ricerca.html", title: "Research tree", desc: "Research Center vs War Academy: the Growth, Economy and Battle branches.", keywords: "research center war academy centro ricerche accademia di guerra growth economy battle crescita economia battaglia research tree", it: { title: "Albero della ricerca", desc: "Centro Ricerche vs Accademia di Guerra: rami Crescita, Economia, Battaglia." } },
      { num: "08", file: "08-equip-capo-amuleti.html", title: "Chief Gear & Chief Charms", desc: "The six Chief Gear slots and 18 Charm slots: materials and priorities.", keywords: "chief gear chief charms equip capo amuleti mastery forging essence stones materiali priorità", it: { title: "Equip del Capo e Amuleti", desc: "I sei slot di equip del Capo e i 18 slot di Amuleti: materiali e priorità." } },
      { num: "09", file: "09-pet.html", title: "Pet system", desc: "How Pets are unlocked, raised and specialized for support or combat.", keywords: "pet beast cage sistema pet allevamento sviluppo combattimento advancement marks", it: { title: "Sistema dei Pet", desc: "Come si sbloccano, allevano e specializzano i Pet da supporto e da combattimento." } },
      { num: "10", file: "10-alleanza-tech.html", title: "Alliance & Alliance Tech", desc: "R0-R5 roles, Alliance Tech and territory.", keywords: "alliance alleanza r0 r1 r2 r3 r4 r5 ruoli alliance tech territorio territory fortress stronghold", it: { title: "Alleanza e Tecnologia di alleanza", desc: "Ruoli R0-R5, Tecnologia di alleanza e territorio." } },
      { num: "11", file: "11-eventi-pve-alleanza.html", title: "Alliance PvE events", desc: "Bear Hunt, Crazy Joe and Frostdragon Tyrant: the cooperative PvE events.", keywords: "bear hunt bear trap crazy joe frostdragon tyrant eventi pve alleanza essence stones", it: { title: "Eventi PvE di alleanza", desc: "Bear Hunt, Crazy Joe e Frostdragon Tyrant: gli eventi cooperativi contro l'IA." } },
      { num: "12", file: "12-eventi-competitivi-alleanza.html", title: "Alliance competitive events", desc: "Alliance Championship, Mobilization, Fortress Battles, Foundry Battle and Alliance Showdown.", keywords: "alliance championship mobilization mobilitazione fortress battles foundry battle alliance showdown wild brawl", it: { title: "Eventi competitivi di alleanza", desc: "Alliance Championship, Mobilitazione, Fortress Battles, Foundry Battle e Alliance Showdown." } },
      { num: "13", file: "13-svs-koi.html", title: "SvS & King of Icefield", desc: "The State vs State war and King of Icefield: phases, ministries and rewards.", keywords: "state vs state svs king of icefield koi sunfire castle ministry ministero frostfire mine", it: { title: "SvS e King of Icefield", desc: "La guerra tra Stati e l'evento King of Icefield: fasi, ministeri e premi." } },
      { num: "14", file: "14-economia-eventi.html", title: "Economy & events calendar", desc: "Gems, spending priorities and the recurring events calendar.", keywords: "gemme gems economia vip monthly card calendario eventi spending", it: { title: "Economia ed eventi", desc: "Gemme, priorità di spesa e il calendario ricorrente degli eventi." } },
      { num: "15", file: "15-glossario.html", title: "Glossary & quick reference", desc: "Every in-game term plus quick-reference tables.", keywords: "glossario termini fc rfc furnace chief hero gear promotion rally garrison svs vip glossary", it: { title: "Glossario e riferimento rapido", desc: "Tutti i termini del gioco e le tabelle di riferimento rapido." } },
      { num: "16", file: "16-faq.html", title: "FAQ", desc: "Frequently asked questions on Furnace, heroes, troops, alliance and SvS.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su Fornace, eroi, truppe, alleanza e SvS." } }
    ]
  },

  {
    id: "last-war-survival",
    name: "Last War: Survival",
    aka: "",
    publisher: "Fun Games For Free",
    icon: "🪖",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · War",
        tagline: "Base, eroi, truppe e guerre di alleanza: la guida completa per sopravvivere alla Legione.",
        sentinel: "Rally in arrivo, base sotto attacco, scudo in scadenza: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "rally attacco base scudo alleanza guerra allarme notte"
      },
      en: {
        genre: "Strategy MMO · War",
        tagline: "Base, heroes, troops and alliance wars: the complete guide to surviving the Legion.",
        sentinel: "Incoming rally, base under attack, shield about to expire: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "rally attack base shield alliance war alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-introduzione.html", title: "Introduction & game overview", desc: "What Last War: Survival is, the story, seasons and core gameplay pillars.", keywords: "inizio base tutorial principiante quartier generale comandante alleanza stagioni start beginner overview", it: { title: "Introduzione al gioco", desc: "Cos'è Last War: Survival, la trama, le stagioni e i pilastri del gioco." } },
      { num: "02", file: "02-primi-30-giorni.html", title: "First 30 days", desc: "A week-by-week roadmap from day 1 to day 30, with research priorities and mistakes to avoid.", keywords: "primi passi roadmap settimana 1 giorni 30 priorità ricerca errori beginner first days", it: { title: "Primi 30 giorni", desc: "Roadmap settimana per settimana dal giorno 1 al giorno 30, con priorità di ricerca ed errori da evitare." } },
      { num: "03", file: "03-base-edifici.html", title: "Base & buildings", desc: "Headquarters, Barracks, Gear Factory and every key building in your city.", keywords: "quartier generale hq caserme barracks fattoria miniera deposito monete fabbrica equip magazzini radar edifici city buildings", it: { title: "Base ed edifici", desc: "Quartier Generale, Caserme, Fabbrica di Equip e tutti gli edifici chiave della città." } },
      { num: "04", file: "04-risorse-economia.html", title: "Resources & economy", desc: "Food, Iron, Gold and Gems: how to produce, protect and spend them.", keywords: "cibo food ferro iron oro gold monete coins gemme gems diamanti magazzino protezione resources economy", it: { title: "Risorse ed economia", desc: "Cibo, Ferro, Oro e Gemme: come si producono, si proteggono e si spendono." } },
      { num: "05", file: "05-truppe.html", title: "Troops", desc: "The three counter classes, T1-T11 tiers and how to train and grow your army.", keywords: "truppe tank missile vehicle aircraft tier t9 t10 unit x t11 addestramento promozione march capacità troops", it: { title: "Truppe", desc: "Le tre classi di contro, i tier T1-T11 e come addestrare ed espandere l'esercito." } },
      { num: "06", file: "06-eroi-comandanti.html", title: "Heroes & commanders", desc: "Rarity, shards, Hero Awakening and the current top-tier hero meta.", keywords: "eroi heroes commanders rarità ur shard hero awakening risveglio kimberly murphy marshall mason williams tier list", it: { title: "Eroi e comandanti", desc: "Rarità, shard, Risveglio degli eroi e la meta degli eroi di punta." } },
      { num: "07", file: "07-formazioni-squadra.html", title: "Squad formations", desc: "Front row and back row, hero roles and the class-purity advantage.", keywords: "squadra formazione front row back row difensori attaccanti classe purezza formation squad", it: { title: "Formazioni di squadra", desc: "Prima fila e retroguardia, ruoli degli eroi e il vantaggio della purezza di classe." } },
      { num: "08", file: "08-equipaggiamento.html", title: "Gear & equipment", desc: "The Gear Factory, the four gear slots, rarity and upgrade priorities.", keywords: "equip gear factory cannone railgun chip armor radar rarità crafting materiali equipment", it: { title: "Equipaggiamento", desc: "Fabbrica di Equip, i quattro slot di gear, rarità e priorità di potenziamento." } },
      { num: "09", file: "09-albero-ricerca.html", title: "Research tree", desc: "The Tech Center's five categories and why economy comes before combat research.", keywords: "ricerca research lab tech center veicoli eroi unità edifici economia research tree", it: { title: "Albero della ricerca", desc: "Le cinque categorie del Centro Tecnologico e la priorità economia prima del combattimento." } },
      { num: "10", file: "10-vip.html", title: "VIP system", desc: "VIP Level vs VIP Status and the key milestones from VIP 3 to VIP 18.", keywords: "vip livello stato attivazione perk milestone vip level status", it: { title: "Sistema VIP", desc: "Livello VIP vs Stato VIP e i traguardi chiave dal VIP 3 al VIP 18." } },
      { num: "11", file: "11-alleanza.html", title: "Alliance", desc: "R5-R1 roles, territory, rallies, gathering spots and Season 6 Pacts.", keywords: "alleanza alliance r5 r4 ruoli territorio rally gathering spot pact patti", it: { title: "Alleanza", desc: "Ruoli R5-R1, territorio, rally, gathering spot e i Patti di Stagione 6." } },
      { num: "12", file: "12-arms-race.html", title: "Arms Race", desc: "The six daily phases, matchmaking and how to bank points without wasting resources.", keywords: "arms race fasi 4 ore matchmaking punti evento giornaliero daily event", it: { title: "Arms Race", desc: "Le sei fasi giornaliere, il matchmaking e come accumulare punti senza sprecare risorse." } },
      { num: "13", file: "13-eventi-server-alleanza.html", title: "Server & alliance events", desc: "Capitol, Rampage Boss, Doomsday, Bear Hunt, Fishing and Wanted/Big Boss.", keywords: "capitol rampage boss doomsday doom walker bear hunt fishing wanted big boss eventi events", it: { title: "Eventi di server e di alleanza", desc: "Capitol, Rampage Boss, Doomsday, Bear Hunt, Fishing e Wanted/Big Boss." } },
      { num: "14", file: "14-radar-esplorazione.html", title: "Radar missions & exploration", desc: "Daily Radar Missions, stamina and the permanent PvE campaign.", keywords: "radar missioni esplorazione stamina campagna exploration campaign pve", it: { title: "Missioni radar ed esplorazione", desc: "Missioni Radar giornaliere, stamina e la campagna PvE permanente." } },
      { num: "15", file: "15-stagioni-professioni.html", title: "Seasons & professions", desc: "How timed seasons work and the Engineer vs War Leader profession system.", keywords: "stagioni seasons profession sistema professioni engineer war leader wild west season 5", it: { title: "Stagioni e professioni", desc: "Come funzionano le stagioni a tempo e il sistema Ingegnere vs Comandante di Guerra." } },
      { num: "16", file: "16-checklist-f2p.html", title: "Daily checklist & F2P strategy", desc: "The daily task checklist and priorities for growing without spending.", keywords: "checklist giornaliera daily f2p free to play priorità risparmio dailies", it: { title: "Checklist giornaliera e strategia F2P", desc: "La lista dei compiti quotidiani e le priorità per crescere senza spendere." } },
      { num: "17", file: "17-codici.html", title: "Redeem codes", desc: "Where to find gift codes, how to redeem them and why they expire fast.", keywords: "codici redeem codes regalo gift uid mailbox riscatto", it: { title: "Codici da riscattare", desc: "Dove trovare i codici regalo, come riscattarli e perché scadono in fretta." } },
      { num: "18", file: "18-glossario.html", title: "Glossary & quick reference", desc: "HQ, VIP, tiers, R5, rally and every in-game term explained.", keywords: "glossario termini hq vip tier ur r5 r4 rally arms race doomsday capitol awakening pact glossary", it: { title: "Glossario e riferimento rapido", desc: "HQ, VIP, tier, R5, rally e tutti i termini del gioco." } },
      { num: "19", file: "19-faq.html", title: "FAQ", desc: "Frequently asked questions on base, heroes, troops, alliance and events.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su base, eroi, truppe, alleanza ed eventi." } }
    ]
  },

  {
    id: "state-of-survival",
    name: "State of Survival",
    aka: "",
    publisher: "FunPlus",
    icon: "☣️",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · Zombie/Survival",
        tagline: "Base, eroi, truppe e alleanze: la guida completa per sopravvivere all'apocalisse zombie.",
        sentinel: "Rally in arrivo, scudo Peace Flare in scadenza, ospedale pieno di feriti: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "rally attacco scudo peace flare alleanza guerra allarme notte"
      },
      en: {
        genre: "Strategy MMO · Zombie/Survival",
        tagline: "Base, heroes, troops and alliances: the complete guide to surviving the zombie apocalypse.",
        sentinel: "Incoming rally, Peace Flare about to expire, hospital full of wounded troops: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "rally attack shield peace flare alliance war alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-introduzione.html", title: "Introduction & game overview", desc: "What State of Survival is, the game's core pillars and how this guide is organized.", keywords: "inizio base tutorial principiante zombie infetti apocalisse alleanza start beginner overview", it: { title: "Introduzione al gioco", desc: "Cos'è State of Survival, i pilastri del gioco e la struttura di questa guida." } },
      { num: "02", file: "02-primi-passi.html", title: "First steps", desc: "A first-days checklist: HQ rush, the second builder queue, your starting shield and mistakes to avoid.", keywords: "primi passi roadmap giorni 1 8 ore doppia coda costruttori scudo protezione beginner first days", it: { title: "Primi passi", desc: "Checklist dei primi giorni: rush HQ, doppia coda costruttori, scudo iniziale ed errori da evitare." } },
      { num: "03", file: "03-risorse-economia.html", title: "Resources & economy", desc: "Food, Wood, Metal and Gas: how to produce, protect and spend them; Hospital and Enlistment Office.", keywords: "food wood metal gas biocaps magazzino warehouse peace flare ospedale hospital enlistment office resources economy", it: { title: "Risorse ed economia", desc: "Food, Wood, Metal e Gas: come si producono, si proteggono e si spendono; Ospedale e Ufficio Reclutamento." } },
      { num: "04", file: "04-base-edifici.html", title: "Base & buildings", desc: "Headquarters, Hero Precinct, Barricade and every key building in your settlement.", keywords: "quartier generale hq headquarters hero precinct barricade warehouse lookout tower assembly point hospital enlistment office research lab command station buildings", it: { title: "Base ed edifici", desc: "Quartier Generale, Precinct degli Eroi, Barricata e tutti gli edifici chiave dell'insediamento." } },
      { num: "05", file: "05-ricerca.html", title: "Research tree", desc: "The Research Lab's Development, Battle, Economic and Territory categories, and the recommended order.", keywords: "ricerca research lab development battle economic territory institute of plasma research tree", it: { title: "Albero della ricerca", desc: "Le categorie Development, Battle, Economic e Territory del Research Lab, e l'ordine consigliato." } },
      { num: "06", file: "06-capo-vip-equip.html", title: "Chief: VIP, Gear & Badges", desc: "Chief level, the 12-level VIP system, Chief Gear and Chief Badges.", keywords: "chief capo vip livello talenti chief gear chief badges workshop", it: { title: "Capo: VIP, Equip e Distintivi", desc: "Livello Capo, sistema VIP a 12 livelli, Equip del Capo e Distintivi del Capo." } },
      { num: "07", file: "07-eroi.html", title: "Heroes", desc: "Rarity, roles, Resonating Heroes, skills, Rank/Level and fragments.", keywords: "eroi heroes rarità rare epic legendary resonating brawler marksman scout awakening completion rank fragments", it: { title: "Eroi", desc: "Rarità, ruoli, Eroi Risonanti, skill, Rank/Level e frammenti." } },
      { num: "08", file: "08-truppe.html", title: "Troops", desc: "Infantry, Rider and Hunter: sub-types, T1-T12 tiers and how to train and upgrade them.", keywords: "truppe infantry rider hunter shields shotguns atv bikers bows snipers tier t12 training troops", it: { title: "Truppe", desc: "Infanteria, Rider e Hunter: sotto-tipi, tier T1-T12 e come addestrarli e potenziarli." } },
      { num: "09", file: "09-combattimento-marce.html", title: "Marches, rallies & combat", desc: "March slots, formations, combat mechanics and the Explorer Trail PvE mode.", keywords: "marcia march rally formazione formation combattimento combat lethality explorer trail pve", it: { title: "Marce, rally e combattimento", desc: "Slot marcia, formazioni, meccaniche di combattimento e l'Explorer Trail PvE." } },
      { num: "10", file: "10-alleanza.html", title: "Alliance", desc: "R0-R5 ranks, Alliance Tech, territory and alliance-vs-alliance competitions.", keywords: "alleanza alliance r0 r1 r2 r3 r4 r5 ranghi tech territorio fortress fight showdown throwdown reservoir raid", it: { title: "Alleanza", desc: "Ranghi R0-R5, Tecnologia di alleanza, territorio e le competizioni tra alleanze." } },
      { num: "11", file: "11-eventi.html", title: "Events", desc: "Survival of the Fittest, Capital Clash, State vs State, Kill Stage and the recurring events calendar.", keywords: "survival of the fittest capital clash state vs state svs kill stage influencer trap eventi events calendar", it: { title: "Eventi", desc: "Survival of the Fittest, Capital Clash, State vs State, Kill Stage e il calendario ricorrente." } },
      { num: "12", file: "12-pvp-territorio.html", title: "PvP & territory", desc: "Attacking, defending, Peace Flare shields, Recon Jammer, migrations and State transfers.", keywords: "pvp attacco difesa peace flare recon jammer blast shelter lookout tower state merge transfer relocator territory", it: { title: "PvP e territorio", desc: "Attacco, difesa, scudo Peace Flare, Recon Jammer, migrazioni e trasferimenti di Stato." } },
      { num: "13", file: "13-strategia-f2p.html", title: "F2P strategy", desc: "Where to spend Biocaps and where not to, and the best-value events for F2P players.", keywords: "f2p free to play biocaps vip rays place value voucher spending priorità", it: { title: "Strategia F2P", desc: "Dove spendere e dove no i Biocaps, ed eventi con il miglior ritorno per giocatori F2P." } },
      { num: "14", file: "14-checklist-errori.html", title: "Common mistakes checklist", desc: "The most widespread mistakes on economy, heroes, troops, PvP and alliance, in one list.", keywords: "errori mistakes checklist economia eroi truppe pvp alleanza", it: { title: "Checklist degli errori comuni", desc: "Gli errori più diffusi su economia, eroi, truppe, PvP e alleanza, in un'unica lista." } },
      { num: "15", file: "15-glossario.html", title: "Glossary & quick reference", desc: "State of Survival's terminology, plus clarifications on names borrowed from similar games.", keywords: "glossario termini terminology hq biocaps plasma level rank fragments glossary quick reference", it: { title: "Glossario e riferimento rapido", desc: "Termini di State of Survival e i chiarimenti sui nomi che vengono da altri giochi simili." } },
      { num: "16", file: "16-faq.html", title: "FAQ", desc: "Frequently asked questions on base, heroes, troops, alliance and events.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su base, eroi, truppe, alleanza ed eventi." } }
    ]
  },

  {
    id: "rise-of-kingdoms",
    name: "Rise of Kingdoms",
    aka: "",
    publisher: "Lilith Games",
    icon: "🏰",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · 4X/Regni",
        tagline: "Civiltà, comandanti e guerre tra Regni: la guida completa per governare Rise of Kingdoms dal primo giorno.",
        sentinel: "Rally in arrivo, forziere della Taverna pronto, scudo in scadenza durante il KvK: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "rally attacco kvk scudo taverna allarme notte"
      },
      en: {
        genre: "Strategy MMO · 4X/Kingdoms",
        tagline: "Civilizations, commanders and Kingdom wars: the complete guide to ruling Rise of Kingdoms from day one.",
        sentinel: "Incoming rally, Tavern chest ready, shield about to expire during KvK: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "rally attack kvk shield tavern alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-introduzione.html", title: "Introduction & game overview", desc: "What Rise of Kingdoms is, its single continuous map with no separate battle screen, and the systems that make it unique.", keywords: "inizio base tutorial principiante 4x civiltà comandante regno mappa continua start beginner overview", it: { title: "Introduzione al gioco", desc: "Cos'è Rise of Kingdoms, la mappa continua senza schermate separate, e i sistemi che lo rendono unico." } },
      { num: "02", file: "02-primi-passi.html", title: "First steps", desc: "The new governor's checklist: civilization, City Hall, alliance, free village tech and VIP 6.", keywords: "primi passi checklist governatore city hall alleanza villaggi vip 6 beginner first days", it: { title: "Primi passi", desc: "La checklist del nuovo governatore: civiltà, City Hall, alleanza, tech dei villaggi e VIP 6." } },
      { num: "03", file: "03-civilta.html", title: "Civilizations", desc: "All 15 civilizations, their bonuses and starting commanders, and which to pick as a beginner.", keywords: "civiltà civilization rome greece germany china arabia bonus comandante iniziale civs", it: { title: "Civiltà", desc: "Le 15 civiltà, i loro bonus e comandanti di partenza, e quale scegliere per iniziare." } },
      { num: "04", file: "04-citta-edifici.html", title: "City & buildings", desc: "City Hall, Wall, Academy and the recommended build order, plus key milestones.", keywords: "city hall wall academy hospital alliance center edifici building priorità terminologia command center", it: { title: "Città ed edifici", desc: "City Hall, Wall, Academy e l'ordine di costruzione consigliato, più i traguardi chiave." } },
      { num: "05", file: "05-risorse.html", title: "Resources", desc: "Food, Wood, Stone, Gold and Gems: production, map gathering and protecting yourself from raids.", keywords: "risorse food wood stone gold gems storehouse raccolta gathering saccheggio resources", it: { title: "Risorse", desc: "Food, Wood, Stone, Gold e Gems: produzione, raccolta sulla mappa e protezione dai saccheggi." } },
      { num: "06", file: "06-vip.html", title: "VIP system", desc: "How to earn VIP Points and the key milestones from VIP 5 to VIP 18.", keywords: "vip punti livello sblocco seconda coda milestone vip points", it: { title: "Sistema VIP", desc: "Come si guadagnano i punti VIP e i traguardi chiave da VIP 5 a VIP 18." } },
      { num: "07", file: "07-profilo-titoli.html", title: "Governor Profile & Kingdom Titles", desc: "What the Governor Profile is and how Kingdom Titles work: King, Queen, Duke and the rest.", keywords: "profilo governatore titoli regno king queen duke justice architect scientist kingdom titles", it: { title: "Profilo del Governatore e Titoli del Regno", desc: "Cos'è il Profilo Governatore e come funzionano i Titoli del Regno: King, Queen, Duke e gli altri." } },
      { num: "08", file: "08-comandanti-base.html", title: "Commanders: the basics", desc: "Roles, rarity tiers, levelling mechanics and secondary-commander pairing.", keywords: "comandanti commander rarità leggendario epico livellamento sculture pairing basics", it: { title: "Comandanti: le basi", desc: "Ruoli, rarità, livellamento e l'abbinamento di un comandante secondario." } },
      { num: "09", file: "09-talenti.html", title: "Talent trees", desc: "The three colour-coded branches, talent points and how to pick a commander for a role.", keywords: "talenti talent tree rosso giallo blu garrison conquering gathering peacekeeping skill", it: { title: "Alberi dei talenti", desc: "I tre rami colore (rosso, giallo, blu), i punti talento e come scegliere un comandante per ruolo." } },
      { num: "10", file: "10-abbinamenti-comandanti.html", title: "Top commander pairings", desc: "Recommended commander pairs for rallies, garrison, PvP and gathering.", keywords: "abbinamenti pairing rally leader guarnigione garrison pvp raccolta gathering meta", it: { title: "Migliori abbinamenti di comandanti", desc: "Le coppie di comandanti consigliate per rally, guarnigione, PvP e raccolta." } },
      { num: "11", file: "11-sculture-leggendarie.html", title: "Legendary commanders: sculptures & keys", desc: "Where sculptures come from, Tavern keys, and how to invest them without wasting resources.", keywords: "sculture sculptures tavern taverna gold key sovereign key comandanti leggendari", it: { title: "Comandanti Leggendari: sculture e chiavi", desc: "Da dove arrivano le sculture, le chiavi della Taverna e come investirle senza sprecarle." } },
      { num: "12", file: "12-truppe-tecnologia.html", title: "Troops & tech tree", desc: "The four troop types, T1-T5 tiers and the Economic/Military research tree.", keywords: "truppe troops infantry cavalry archer siege tier t5 ricerca tech tree research", it: { title: "Truppe e albero tecnologico", desc: "I quattro tipi di truppa, i tier T1-T5 e l'albero di ricerca Economico/Militare." } },
      { num: "13", file: "13-marce-rally-formazioni.html", title: "Marches, rallies & formations", desc: "How a rally works, garrison/reinforcement, and troop composition by squad role.", keywords: "marce rally formazioni garrison reinforcement composizione truppe march formations", it: { title: "Marce, rally e formazioni", desc: "Come funziona un rally, la guarnigione/rinforzo e la composizione delle marce per ruolo." } },
      { num: "14", file: "14-pve.html", title: "PvE content", desc: "Barbarians, Barbarian Forts, Barbarian Keep, the Lost Kingdom map and Ceroli Crisis.", keywords: "pve barbarians barbarian fort keep lost kingdom ceroli crisis", it: { title: "Contenuti PvE", desc: "Barbarians, Barbarian Forts, Barbarian Keep, la mappa del Lost Kingdom e la Ceroli Crisis." } },
      { num: "15", file: "15-alleanza.html", title: "Alliance", desc: "R1-R5 ranks, territory, Fortress and Flags, tech donations and how to pick an alliance.", keywords: "alleanza alliance ranghi r5 r4 territorio fortress flags tech donazioni credits", it: { title: "Alleanza", desc: "Ranghi R1-R5, territorio, Fortezza e Flag, donazioni tech e come scegliere un'alleanza." } },
      { num: "16", file: "16-kvk.html", title: "Kingdom vs Kingdom (KvK)", desc: "Timing, matchmaking, real named seasons, honor and migrating with a Passport Page.", keywords: "kvk kingdom vs kingdom lost kingdom stagioni onore honor migrazione passport page season of conquest", it: { title: "Kingdom vs Kingdom (KvK)", desc: "Tempistiche, matchmaking, stagioni con nome reale, onore e migrazione con Passport Page." } },
      { num: "17", file: "17-eventi.html", title: "Major recurring events", desc: "Mightiest Governor, Ark of Osiris, Sunset Canyon and the other core recurring events.", keywords: "eventi mightiest governor ark of osiris sunset canyon anniversary festival events", it: { title: "Eventi ricorrenti", desc: "Mightiest Governor, Ark of Osiris, Sunset Canyon e gli altri eventi principali." } },
      { num: "18", file: "18-checklist-errori.html", title: "Common mistakes checklist", desc: "The eleven most widespread new-governor mistakes, in one list.", keywords: "errori mistakes checklist governatore common beginner", it: { title: "Checklist degli errori comuni", desc: "Gli undici errori più diffusi dei nuovi governatori, in un'unica lista." } },
      { num: "19", file: "19-strategia-f2p.html", title: "F2P strategy", desc: "Gem spending priorities, free sources, best F2P commanders and a daily checklist.", keywords: "f2p free to play gemme gems priorità spesa checklist giornaliera daily", it: { title: "Strategia F2P", desc: "Priorità di spesa delle gemme, fonti gratuite, migliori comandanti F2P e checklist giornaliera." } },
      { num: "20", file: "20-glossario.html", title: "Glossary & quick reference", desc: "Every in-game term, plus clarifications on names borrowed from similar games like Kingshot and Evony.", keywords: "glossario termini terminology city hall t5 governor profile kingshot evony lords mobile glossary", it: { title: "Glossario e riferimento rapido", desc: "Tutti i termini del gioco, più i chiarimenti sui nomi che vengono da giochi simili come Kingshot ed Evony." } },
      { num: "21", file: "21-faq.html", title: "FAQ", desc: "Frequently asked questions on civilizations, commanders, troops, alliance and KvK.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su civiltà, comandanti, truppe, alleanza e KvK." } }
    ]
  },

  {
    id: "lords-mobile",
    name: "Lords Mobile",
    aka: "",
    publisher: "IGG (I Got Games)",
    icon: "👑",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · Fantasy/Regno",
        tagline: "Castello, eroi ed eserciti: la guida completa per governare il tuo Regno in Lords Mobile dal primo giorno.",
        sentinel: "Rally in arrivo, scudo in scadenza, Guild Gift da riscattare entro 24 ore: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "rally attacco scudo shield guild gift alleanza allarme notte"
      },
      en: {
        genre: "Strategy MMO · Fantasy/Kingdom",
        tagline: "Castle, heroes and armies: the complete guide to ruling your Kingdom in Lords Mobile from day one.",
        sentinel: "Incoming rally, a shield about to expire, a Guild Gift expiring in 24 hours: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "rally attack shield guild gift alliance alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-panoramica.html", title: "Game overview", desc: "What Lords Mobile is, the Continent of Athena, heroes and the core game loop.", keywords: "inizio panoramica overview athena eroi igg tutorial beginner start", it: { title: "Panoramica del gioco", desc: "Cos'è Lords Mobile, il continente di Athena, gli eroi e il loop di gioco." } },
      { num: "02", file: "02-primi-passi.html", title: "First steps", desc: "Your assigned Kingdom, the Novice Relocator, and why your queues should never sit empty.", keywords: "primi passi kingdom regno novice relocator migration scroll code queue beginner", it: { title: "Primi passi", desc: "Regno assegnato, Novice Relocator e perché le code non devono mai restare vuote." } },
      { num: "03", file: "03-citta-edifici.html", title: "City & buildings", desc: "Castle, Barrack, Academy, Embassy and every key building in your city.", keywords: "castello barrack academy embassy vault watchtower workshop trading post edifici buildings city", it: { title: "Città ed edifici", desc: "Castello, Caserma, Accademia, Ambasciata e tutti gli edifici chiave della città." } },
      { num: "04", file: "04-risorse-economia.html", title: "Resources & economy", desc: "Food, Timber, Stone, Ore and Gold: production, Vault protection and hyper-farming.", keywords: "food timber stone ore gold gemme gems vault protezione hyper farming risorse resources economy", it: { title: "Risorse ed economia", desc: "Cibo, Legname, Pietra, Minerale e Oro: produzione, protezione del Vault e hyper-farming." } },
      { num: "05", file: "05-eroi.html", title: "Heroes", desc: "Rarity, classes, skills, talents and equipment: the backbone of combat.", keywords: "eroi heroes rarità classi skill talenti equip gear hero stages colosseo", it: { title: "Eroi", desc: "Rarità, classi, skill, talenti ed equipaggiamento: la spina dorsale del combattimento." } },
      { num: "06", file: "06-truppe-combattimento.html", title: "Troops & combat", desc: "Infantry, Ranged, Cavalry and Siege: counters, tiers and battle mechanics.", keywords: "truppe infantry ranged cavalry siege tier t1 t5 luminary combattimento combat troops", it: { title: "Truppe e combattimento", desc: "Fanteria, a distanza, cavalleria e assedio: contromosse, tier e meccaniche di battaglia." } },
      { num: "07", file: "07-ricerca.html", title: "Research tree", desc: "The Academy's seven research categories and why Economy comes before Defense.", keywords: "ricerca academy research economy military defense monster hunt familiars wonder battles gear", it: { title: "Albero della ricerca", desc: "Le sette categorie dell'Accademia e perché l'Economia viene prima della Difesa." } },
      { num: "08", file: "08-gilda.html", title: "Guild", desc: "Ranks, the Guild Shop, Guild Gifts and why you should join one as early as possible.", keywords: "gilda guild alleanza rank guild shop guild gift trading post reinforcement", it: { title: "Gilda", desc: "Ranghi, Guild Shop, Guild Gift e perché conviene unirsi il prima possibile." } },
      { num: "09", file: "09-kvk.html", title: "Kingdom vs Kingdom (KvK)", desc: "Kingdom Clash: how it works, how points are scored and what happens afterward.", keywords: "kvk kingdom clash relocator wonder gem lode punti points war", it: { title: "Kingdom vs Kingdom (KvK)", desc: "Kingdom Clash: come funziona, come si guadagnano punti e cosa succede dopo." } },
      { num: "10", file: "10-guild-showdown.html", title: "Guild Showdown & Guild-vs-Guild", desc: "The weekly single-elimination tournament and the newer Guild Duel mode.", keywords: "guild showdown guild duel torneo tournament division", it: { title: "Guild Showdown e Guild-vs-Guild", desc: "Il torneo settimanale a eliminazione diretta e il nuovo Guild Duel." } },
      { num: "11", file: "11-colosseo.html", title: "Colosseum (PvP Arena)", desc: "In-Kingdom PvP arena: ranking, rewards and the best heroes to field.", keywords: "colosseo colosseum pvp arena ranking eroi heroes meta", it: { title: "Colosseo (Arena PvP)", desc: "Arena PvP interna al Regno: ranking, ricompense e i migliori eroi da schierare." } },
      { num: "12", file: "12-famigli.html", title: "Familiars", desc: "The Familiar system (formerly Beast Keeper): growth stages, Pacts and the Monsterhold.", keywords: "famigli familiars beast keeper monsterhold pact anima pets", it: { title: "Famigli", desc: "Il sistema Familiars (ex Beast Keeper): stadi di crescita, Patti e la Monsterhold." } },
      { num: "13", file: "13-mostri-darknest.html", title: "Monster hunting & Darknests", desc: "World-map monsters, Darknests and the Transmutation Lab.", keywords: "mostri monster hunting darknest dark essence transmutation lab pve", it: { title: "Caccia ai mostri e Darknest", desc: "Mostri sul mondo di gioco, Darknest e la Transmutation Lab." } },
      { num: "14", file: "14-trappole-difesa.html", title: "Traps & city defense", desc: "Walls, traps, Garrison, Reinforcement, Shield and Shelter.", keywords: "trappole traps mura wall garrison reinforcement scudo shield shelter difesa defense trap account", it: { title: "Trappole e difesa della città", desc: "Mura, trappole, Garrison, Reinforcement, Scudo e Shelter." } },
      { num: "15", file: "15-vip.html", title: "VIP system", desc: "15 automatic VIP levels and the key milestones to know.", keywords: "vip livelli levels milestone admin quest exp boost", it: { title: "Sistema VIP", desc: "15 livelli VIP automatici e i traguardi chiave da conoscere." } },
      { num: "16", file: "16-eventi.html", title: "Events calendar", desc: "Guild Fest and every other Guild, Kingdom, monster and Turf event.", keywords: "eventi events guild fest chaos arena hell event solo event calendar", it: { title: "Calendario eventi", desc: "Guild Fest e tutti gli altri eventi di Gilda, Regno, mostri e Turf." } },
      { num: "17", file: "17-strategia-f2p.html", title: "F2P strategy", desc: "Growing without spending: shields, free events and where bundles are actually worth it.", keywords: "f2p free to play gratis bundle gemme gems spesa spending", it: { title: "Strategia F2P", desc: "Crescere senza spendere: scudo, eventi gratuiti e dove i bundle valgono davvero." } },
      { num: "18", file: "18-errori-comuni.html", title: "Common mistakes to avoid", desc: "The nine most common new-Lord mistakes and how to avoid them.", keywords: "errori mistakes checklist beginner comuni", it: { title: "Errori comuni da evitare", desc: "I nove errori più diffusi dei nuovi Lord e come evitarli." } },
      { num: "19", file: "19-glossario.html", title: "Glossary & quick reference", desc: "Every in-game term, plus clarifications on names borrowed from similar games.", keywords: "glossario termini terminology kvk might rally garrison reinforcement shield trap account whale glossary", it: { title: "Glossario e riferimento rapido", desc: "Tutti i termini del gioco e i chiarimenti su nomi che vengono da altri giochi simili." } },
      { num: "20", file: "20-faq.html", title: "FAQ", desc: "Frequently asked questions on heroes, troops, guild, KvK and Familiars.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su eroi, truppe, gilda, KvK e Familiars." } }
    ]
  },

  {
    id: "evony-tkr",
    name: "Evony: The King's Return",
    aka: "Evony TKR",
    publisher: "Top Games Inc.",
    icon: "🐉",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · Città-costruzione/Regno medievale",
        tagline: "Costruisci il tuo Regno, alleva Generali leggendari e conquista il campo di battaglia: la guida completa a Evony: The King's Return, dal primo Castello al primo Server War.",
        sentinel: "Rally in arrivo, ricerca completata, scudo in scadenza, Kill Event dell'SvS alle porte: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "rally attacco scudo shield ricerca research server war svs kill event allarme notte"
      },
      en: {
        genre: "Strategy MMO · City-building/Medieval Kingdom",
        tagline: "Build your Kingdom, raise legendary Generals and conquer the battlefield: the complete guide to Evony: The King's Return, from your first Keep to your first Server War.",
        sentinel: "Incoming rally, finished research, a shield about to expire, an SvS Kill Event closing in: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "rally attack shield research server war svs kill event alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-panoramica.html", title: "Game overview", desc: "What Evony: The King's Return is, the core game loop and what to expect from a long-term account.", keywords: "inizio panoramica overview evony tkr monarca keep tutorial beginner start", it: { title: "Panoramica del gioco", desc: "Cos'è Evony: The King's Return, il loop di gioco e cosa aspettarsi da un account di lungo periodo." } },
      { num: "02", file: "02-primi-passi.html", title: "Getting started", desc: "Tutorial quests, Keep/Academy priority, joining an alliance early and why you shouldn't unbox resources.", keywords: "primi passi getting started keep academy alleanza alliance shield scudo tutorial beginner", it: { title: "Primi passi", desc: "Quest tutorial, priorità Keep/Accademia, alleanza subito e perché non aprire le risorse." } },
      { num: "03", file: "03-culture.html", title: "Cultures", desc: "The seven available Cultures, their bonuses, and how and when to change yours.", keywords: "culture culture europe china japan korea america russia arabia bonus cambio culture change", it: { title: "Culture", desc: "Le sette Culture disponibili, i loro bonus e come e quando cambiarla." } },
      { num: "04", file: "04-citta-edifici.html", title: "City & buildings", desc: "Keep, Academy, Rally Spot and every key city building, with a recommended construction order.", keywords: "citta edifici keep castle academy rally spot barracks stables workshop hospital warehouse watchtower forge buildings city construction", it: { title: "Città ed edifici", desc: "Keep, Accademia, Rally Spot e tutti gli edifici chiave della città, con l'ordine di costruzione." } },
      { num: "05", file: "05-risorse.html", title: "Resources", desc: "Food, Lumber, Stone, Ore and Gems: what each is for and how to gather them safely.", keywords: "risorse resources food lumber wood stone ore gems raccolta gathering warehouse", it: { title: "Risorse", desc: "Food, Lumber, Stone, Ore e Gemme: a cosa servono e come raccoglierle in sicurezza." } },
      { num: "06", file: "06-ricerca.html", title: "Research (Academy)", desc: "The Academy's four research branches and the recommended research order for most accounts.", keywords: "ricerca research academy advancement military defense medical aid typography research stones", it: { title: "Ricerca (Accademia)", desc: "I quattro rami dell'Accademia e l'ordine di ricerca consigliato per la maggior parte degli account." } },
      { num: "07", file: "07-truppe.html", title: "Troops", desc: "Ground, Mounted, Ranged and Siege: counters, tiers and reference troop counts by Keep level.", keywords: "truppe troops ground mounted ranged siege tier t13 t14 layering contromosse counters", it: { title: "Truppe", desc: "Fanteria, Cavalleria, Arcieri e Assedio: contromosse, tier e conteggi di riferimento per Keep." } },
      { num: "08", file: "08-generali.html", title: "Generals", desc: "Roles, rarity, specialties, skill books and ascending: how to develop your Generals.", keywords: "generali generals rarita specialita specialty skill book ascending duty officer mayor", it: { title: "Generali", desc: "Ruoli, rarità, specialità, skill book e ascensione: come sviluppare i tuoi Generali." } },
      { num: "09", file: "09-equipaggiamento.html", title: "Equipment & the Forge", desc: "Crafting, refining and gear sets for your Generals.", keywords: "equipaggiamento gear forge fucina crafting refining refinement set bonus", it: { title: "Equipaggiamento e Fucina", desc: "Crafting, raffinazione e set di equipaggiamento per i tuoi Generali." } },
      { num: "10", file: "10-draghi.html", title: "Dragons", desc: "Dragon's Pasture, Dragon Cliff, active/passive talents and the four refinement grades.", keywords: "draghi dragons dragon pasture dragon cliff dragon scales talent refine grade", it: { title: "Draghi", desc: "Dragon's Pasture, Dragon Cliff, talenti attivi/passivi e le quattro gradazioni di raffinazione." } },
      { num: "11", file: "11-citta-subordinate.html", title: "Subordinate Cities", desc: "How they work, rarity tiers, policy settings and why the Mayor role matters even with weak Generals.", keywords: "citta subordinate subordinate city mayor policy rarity buff keep 11", it: { title: "Città Subordinate", desc: "Come funzionano, rarità, policy e perché il ruolo di Mayor conta anche con Generali scarsi." } },
      { num: "12", file: "12-talenti-monarca.html", title: "Monarch Talents", desc: "The account-wide talent tree, the two build slots and a suggested F2P-friendly path.", keywords: "talenti monarch talents monarca talent tree build slot growth war", it: { title: "Talenti del Monarca", desc: "L'albero dei talenti account-wide, i due slot di build e un percorso F2P consigliato." } },
      { num: "13", file: "13-vip.html", title: "VIP System", desc: "VIP Level vs. VIP Time, VIP Points and the key milestones from VIP 5 to VIP 10.", keywords: "vip livello level tempo time punti points milestone construction research", it: { title: "Sistema VIP", desc: "Livello VIP contro Tempo VIP, punti VIP e i traguardi (milestone) più importanti da VIP 5 a VIP 10." } },
      { num: "14", file: "14-alleanze.html", title: "Alliances", desc: "Alliance Help, gifts, territory, the alliance shop and why a solo account falls behind.", keywords: "alleanze alliance help gifts science territory shop points warehouse rally war of the ring", it: { title: "Alleanze", desc: "Alliance Help, doni, territorio, negozio e perché un account senza alleanza resta indietro." } },
      { num: "15", file: "15-pvp-combattimento.html", title: "PvP & Battle Mechanics", desc: "The troop counter system, battle range, damage calculation and troop layering.", keywords: "pvp combattimento combat troop counter range damage layering battle mechanics", it: { title: "PvP e meccaniche di combattimento", desc: "Il sistema di contromosse, il range di battaglia, il calcolo del danno e il layering delle truppe." } },
      { num: "16", file: "16-difesa.html", title: "Defense: Walls, Traps & Hospital", desc: "Walls, the Trap Factory, the Hospital and the difference between reinforcing and rallying.", keywords: "difesa defense walls mura traps trappole hospital ospedale reinforce rally watchtower", it: { title: "Difesa: mura, trappole e ospedale", desc: "Mura, Fabbrica delle Trappole, Ospedale e la differenza tra rinforzo e rally." } },
      { num: "17", file: "17-eventi-svs.html", title: "Events & Server vs. Server (SvS)", desc: "Recurring and seasonal events, plus SvS's two phases: Monarch Competition and Server War.", keywords: "eventi events svs server vs server monarch competition server war throne war kill event", it: { title: "Eventi e Server vs Server (SvS)", desc: "Eventi ricorrenti e stagionali, più le due fasi dell'SvS: Monarch Competition e Server War." } },
      { num: "18", file: "18-pve-mostri.html", title: "PvE & Monster Hunting", desc: "Best troops for hunting, Monster Hunter Generals and when to rally a boss with your alliance.", keywords: "pve mostri monster hunting boss rally mounted drop rate", it: { title: "PvE e caccia ai mostri", desc: "Truppe migliori per la caccia, Generali cacciatori e quando rallyare un boss con l'alleanza." } },
      { num: "19", file: "19-strategia-f2p.html", title: "F2P strategy", desc: "Gem spending priorities, free sources and where to save your rarest speedups.", keywords: "f2p free to play gemme gems priorita spesa speedup black market", it: { title: "Strategia F2P", desc: "Priorità di spesa delle gemme, fonti gratuite e dove concentrare gli speedup più rari." } },
      { num: "20", file: "20-errori-comuni.html", title: "Common mistakes to avoid", desc: "The nine most common new-Monarch mistakes, in one checklist.", keywords: "errori mistakes checklist beginner comuni monarca", it: { title: "Errori comuni da evitare", desc: "I nove errori più diffusi dei nuovi Monarchi, in un'unica checklist." } },
      { num: "21", file: "21-glossario.html", title: "Glossary & quick reference", desc: "Every in-game term: F2P, KE, MC, SW, SvS, rally, reinforce, bubble and more.", keywords: "glossario termini terminology f2p ke mc sw svs rally reinforce bubble shield rss glossary", it: { title: "Glossario e riferimento rapido", desc: "Tutti i termini del gioco: F2P, KE, MC, SW, SvS, rally, rinforzo, bolla e altro ancora." } },
      { num: "22", file: "22-faq.html", title: "FAQ", desc: "Frequently asked questions on Cultures, Generals, troops, alliance and SvS.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su Culture, Generali, truppe, alleanza e SvS." } }
    ]
  },

  {
    id: "total-battle",
    name: "Total Battle",
    aka: "",
    publisher: "Scorewarrior Limited",
    icon: "🛡️",
    status: "published",
    i18n: {
      it: {
        genre: "Strategia MMO · Fantasy medievale",
        tagline: "Castello, Cripte e il Portale: la guida completa per dominare Total Battle dal primo Capitol al primo Clash for the Throne.",
        sentinel: "Ricerca dell'Accademia completata, scudo in scadenza, evento PvE alle porte: Sentinel trasforma la notifica del gioco in un allarme reale che non puoi ignorare, anche di notte.",
        sentinelKeywords: "ricerca accademia scudo shield of peace evento clash for the throne allarme notte"
      },
      en: {
        genre: "Strategy MMO · Medieval Fantasy",
        tagline: "Castle, Crypts and the Portal: the complete guide to dominating Total Battle, from your first Capitol to your first Clash for the Throne.",
        sentinel: "Academy research completed, a Shield of Peace about to expire, a PvE tournament closing in: Sentinel turns the game's notification into a real alarm you can't ignore, even at night.",
        sentinelKeywords: "research academy shield of peace event clash for the throne alarm night"
      }
    },
    chapters: [
      { num: "01", file: "01-panoramica.html", title: "Game overview", desc: "What Total Battle is, the core gameplay loop and what sets it apart from other castle-builders.", keywords: "inizio panoramica overview total battle scorewarrior portal senate crypts start beginner", it: { title: "Panoramica del gioco", desc: "Cos'è Total Battle, il loop di gioco e cosa lo distingue dagli altri city-builder." } },
      { num: "02", file: "02-primi-passi.html", title: "Getting started: priorities & Novice Boost", desc: "Novice Boost, starter packs and the first-weeks priorities every new player should follow.", keywords: "primi passi novice boost pacchetti iniziali priorita settimana beginner start", it: { title: "Primi passi: priorità e Novice Boost", desc: "Novice Boost, pacchetti iniziali e le priorità delle prime settimane per ogni nuovo giocatore." } },
      { num: "03", file: "03-citta-edifici.html", title: "The City: buildings & construction", desc: "Capitol, Academy, Barracks and every key building, plus Blueprints and Clan Help.", keywords: "citta edifici capitol academy barracks blueprint clan help costruzione buildings city construction", it: { title: "La Città: edifici e costruzione", desc: "Capitol, Accademia, Caserme e tutti gli edifici chiave, più Blueprint e Clan Help." } },
      { num: "04", file: "04-risorse-economia.html", title: "Resources & economy", desc: "Wood, Stone, Iron, Food, Silver and Gold, plus Tar, Valor and Conquest Points.", keywords: "risorse wood stone iron food silver gold tar valor conquest points economia resources economy", it: { title: "Risorse ed economia", desc: "Wood, Stone, Iron, Food, Silver e Gold, più Tar, Valor Point e Conquest Point." } },
      { num: "05", file: "05-truppe.html", title: "Troops: Guardsmen, Specialists & more", desc: "The five troop categories and how the counter system actually works.", keywords: "truppe guardsmen specialists engineer corps monsters mercenaries tier g9 s9 contromosse counters troops", it: { title: "Truppe: Guardsmen, Specialisti e altro", desc: "Le cinque categorie di truppa e come funziona davvero il sistema di contromosse." } },
      { num: "06", file: "06-combattimento.html", title: "Combat mechanics & troop stacking", desc: "How battles resolve, troop stacking pyramids and the asymmetric revival rules.", keywords: "combattimento battle troop stacking piramide leadership authority dominance revival combat mechanics", it: { title: "Meccaniche di combattimento e troop stacking", desc: "Come si risolvono le battaglie, le piramidi di troop stacking e le regole asimmetriche di revival." } },
      { num: "07", file: "07-eroe-capitani.html", title: "Hero & Captains", desc: "The single Hero, the swappable Captain roster and how to prioritize recruitment.", keywords: "eroe hero capitani captains carter talenti talent tree equipaggiamento equipment", it: { title: "Eroe e Capitani", desc: "L'unico Eroe, il roster di Capitani intercambiabili e come dare priorità al reclutamento." } },
      { num: "08", file: "08-equipaggiamento.html", title: "Equipment, gear & artifacts", desc: "Rarity tiers, gem sockets, set bonuses and Artifacts crafted at the Forge.", keywords: "equipaggiamento gear forge fucina artefatti artifacts set bonus rarita equipment", it: { title: "Equipaggiamento, gear e artefatti", desc: "Livelli di rarità, gemme, set bonus e Artefatti forgiati alla Forge." } },
      { num: "09", file: "09-ricerca.html", title: "The Academy: research tree", desc: "Every research branch, gate nodes and why Archeology stays a top priority all game.", keywords: "ricerca academy research tree archeology army modernization valor conquest points research", it: { title: "L'Accademia: albero di ricerca", desc: "Tutti i rami di ricerca, i nodi cancello e perché Archeology resta prioritaria per tutta la partita." } },
      { num: "10", file: "10-difesa.html", title: "City defense: walls, traps, shields & Watchtower", desc: "City Walls, Traps, the Watchtower, Reinforcements and how the Shield of Peace really works.", keywords: "difesa city walls traps shield of peace watchtower reinforcement portal defense", it: { title: "Difesa della città: mura, trappole, scudi e Watchtower", desc: "Mura, trappole, Watchtower, Reinforcement e come funziona davvero lo Shield of Peace." } },
      { num: "11", file: "11-clan.html", title: "The Clan: ranks, territory & buildings", desc: "Clan ranks, territory, Clan buildings and the benefits of joining one early.", keywords: "clan alleanza ranghi leader superior officer veteran soldier territorio clan buildings", it: { title: "Il Clan: ranghi, territorio ed edifici", desc: "Ranghi del Clan, territorio, edifici di Clan e i vantaggi di unirsi subito a uno." } },
      { num: "12", file: "12-clan-ricerca-governance.html", title: "Clan Research & community governance", desc: "The parallel Clan tech tree and the player-run Rules of Engagement that fill the diplomacy gap.", keywords: "clan research ricerca di clan governance rules of engagement roe diplomazia", it: { title: "Ricerca di Clan e governance della community", desc: "L'albero tecnologico parallelo del Clan e le Rules of Engagement create dai giocatori." } },
      { num: "13", file: "13-crypt-cittadelle.html", title: "Crypts, Citadels & the world map", desc: "Why Crypts are the account's real engine, Citadel sieges and Crypt Keys.", keywords: "crypt cripte citadels cittadelle world map crypt keys elven cursed pve", it: { title: "Cripte, Cittadelle e la mappa del mondo", desc: "Perché le Cripte sono il vero motore dell'account, gli assedi alle Cittadelle e le Crypt Key." } },
      { num: "14", file: "14-eventi-pve.html", title: "PvE tournament events", desc: "Ragnarök, Trials of Olympus and the rest of the rotating PvE tournament calendar.", keywords: "eventi pve ragnarok trials of olympus arachne great hunt dark omens events", it: { title: "Eventi PvE a torneo", desc: "Ragnarök, Trials of Olympus e il resto del calendario rotante di eventi PvE." } },
      { num: "15", file: "15-pvp.html", title: "PvP: Portals, Clash for the Throne & KvK", desc: "Open-world PvP, the Portal attack mechanic, Clash for the Throne and Kingdom vs Kingdom.", keywords: "pvp portal clash for the throne cot kvk senato senate top 100", it: { title: "PvP: Portali, Clash for the Throne e KvK", desc: "PvP a mondo aperto, il Portale, Clash for the Throne e Kingdom vs Kingdom." } },
      { num: "16", file: "16-regni-stagionali.html", title: "Seasonal Kingdoms", desc: "How the 90-day parallel server unlocks and what makes it worth playing.", keywords: "regni stagionali seasonal kingdom forest events clan altar tier v", it: { title: "Regni Stagionali", desc: "Come si sblocca il server parallelo di 90 giorni e perché conviene giocarlo." } },
      { num: "17", file: "17-vip-premium.html", title: "VIP status & Premium", desc: "The two separate systems: free VIP progression and the paid Premium subscription.", keywords: "vip status premium vip points vip time abbonamento golden pass", it: { title: "VIP Status e Premium", desc: "I due sistemi separati: la progressione VIP gratuita e l'abbonamento Premium a pagamento." } },
      { num: "18", file: "18-calendario-eventi.html", title: "Events calendar", desc: "Every recurring event and its cadence, from Clash for the Throne to Seasonal Kingdom Forest Events.", keywords: "calendario eventi events calendar reset cadenza cot ragnarok trials of olympus", it: { title: "Calendario eventi", desc: "Tutti gli eventi ricorrenti e la loro cadenza, da Clash for the Throne ai Forest Event." } },
      { num: "19", file: "19-glossario.html", title: "Glossary & quick reference", desc: "Every in-game term plus quick-reference tables for gates, unlocks and event cadence.", keywords: "glossario termini terminology capitol clan vp cp crypt citadel portal glossary", it: { title: "Glossario e riferimento rapido", desc: "Tutti i termini del gioco più le tabelle di riferimento rapido su sblocchi ed eventi." } },
      { num: "20", file: "20-faq.html", title: "FAQ", desc: "Frequently asked questions on the City, Crypts, Clan and PvP.", keywords: "faq domande risposte aiuto dubbi questions", it: { title: "FAQ", desc: "Domande frequenti su Città, Cripte, Clan e PvP." } }
    ]
  }
];

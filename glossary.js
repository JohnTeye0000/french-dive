/* Glossary for the lesson panel. g("form1, form2, ...", "meaning"): the first form is the headword, the other forms point back to it.
   Phrases (several words) are matched first. BASIC words only show when a question has few other new words. */
window.FR_GLOSS = {};
window.FR_BASIC = {};
(function (G, B) {
  const g = (forms, meaning, basic) => {
    const f = forms.split(",").map(s => s.trim()).filter(Boolean);
    f.forEach((x, i) => { G[x] = { m: meaning, h: i === 0 ? "" : f[0] }; if (basic) B[x] = 1; });
  };
  const b = (forms, meaning) => g(forms, meaning, true);

  /* ---- little words (shown last) ---- */
  b("je, j'", "I"); b("tu", "you (friend)"); b("il", "he / it"); b("elle", "she / it"); b("nous", "we"); b("vous", "you (polite or many)"); b("ils", "they (m.)"); b("elles", "they (f.)"); b("on", "one / we");
  b("le", "the (m.)"); b("la", "the (f.)"); b("les", "the (plural)"); b("l'", "the (before a vowel)"); b("un", "a / one (m.)"); b("une", "a / one (f.)");
  b("de", "of / from"); b("d'", "of / from"); b("du", "some / of the (m.)"); b("des", "some / of the (plural)"); b("de la", "some (f.)"); b("de l'", "some (before a vowel)");
  b("et", "and"); b("ou", "or"); b("mais", "but"); b("donc", "so / therefore"); b("à", "to / at / in"); b("au", "to the / at the (m.)"); b("aux", "to the (plural)"); b("en", "in / by / some of it");
  b("dans", "in / inside"); b("sur", "on"); b("sous", "under"); b("pour", "for / to"); b("avec", "with"); b("sans", "without"); b("par", "per / by"); b("chez", "at the home of");
  b("ne", "not (goes with pas)"); b("pas", "not"); b("qui", "who"); b("que", "that / what"); b("ce, cet, cette, ces", "this / these"); b("y", "there"); b("si", "if / yes (to a negative question)");
  b("ça", "that / it"); b("c'est", "it is"); b("aussi", "also"); b("très", "very"); b("plus", "more"); b("moins", "less / minus"); b("beaucoup", "a lot");

  /* ---- verbs ---- */
  g("acheter, achète, achètes, achètent, achetons, achetez, acheté, achèterai, achèterons, achètera, acheterai", "to buy");
  g("aimer, aime, aimes, aiment, aimons", "to like / love"); g("ajouter, ajoutez", "to add"); g("adorer, adore, j'adore", "to love");
  g("aller, vais, vas, va, allons, allez, vont, allé, allés, allée, irai, iras, ira, irons, irez, iront, allez-vous", "to go");
  g("appeler, appelle, appelles, appelez, appellez, s'appeler, s'appelle, s'appelles, m'appelle, t'appelle, m'appellez, appelez-vous, appelles-tu, t'appelles-tu", "to call (s'appeler = to be called)");
  g("apporter, apportes, apportez, apportent", "to bring"); g("apprendre, apprends, apprend, apprends-tu", "to learn");
  g("arriver, arrive, arrivons, arrivé, arrivée, arrivés, arrivées", "to arrive");
  g("avoir, a, ai, as, avons, avez, ont, avait, aura, aurai, auras, aurez, aurons, auront, eu, avez-vous, as-tu, a-t-elle", "to have");
  g("boire, bois, boit, boivent, bu", "to drink"); g("changer, change, changera, changerai, changeras, changerez", "to change");
  g("commencer", "to start"); g("comprendre, comprends, compris", "to understand"); g("connaître, connaît", "to know (a person or place)");
  g("construire, construira, construirai, construiras, construirez", "to build"); g("continuer, continuez, continué", "to continue");
  g("couper, coupe, coupent, coupé, coupés", "to cut"); g("croire, croyez", "to believe"); g("croiser, croisent", "to cross / meet");
  g("demander, demande", "to ask"); g("descendre, descends, descendez", "to go down"); g("désirer, désire, désirez-vous", "to want / wish");
  g("détester, déteste", "to hate"); g("devenir, deviendrai, deviendrez, deviendrons, deviendront", "to become");
  g("devoir, doit-il, devez, devons", "must / to have to"); g("dire, dis, dit, dite, dites", "to say");
  g("donner, donne-moi, donnez-moi", "to give"); g("dormir, dors", "to sleep"); g("durer", "to last");
  g("doucher, douche, douches, douchez", "to shower (se doucher) / a shower"); g("écouter, écoutent", "to listen");
  g("écrire, écrit, écrite, écrits, écrit-on", "to write"); g("entrer, entré, entrée", "to enter"); g("envoyer, envoyons", "to send");
  g("être, suis, es, est, sommes, êtes, sont, été, soyez, soyons, sois, serai, sera, serez, serons, seront, est-il, est-ce", "to be");
  g("étudier, étudie, étudiez", "to study"); g("exister, existera, existerai, existerez, existerons", "to exist");
  g("faire, fais, fait, faisons, faites, font", "to do / to make"); g("falloir, faut", "must / it is necessary (il faut)");
  g("fermer, ferme, fermes, fermez", "to close"); g("fumer, fume, fumes, fumez", "to smoke"); g("habiter, habite, habites, habitent, habitons, habitez-vous", "to live (in a place)");
  g("jeter, jette, jettent, jetez", "to throw"); g("jouer, joue, jouent, jouons", "to play"); g("laisser, laissé", "to leave (something)");
  g("laver, lave, laves, lavez", "to wash"); g("lever, lève, lèves", "to get up"); g("lire, lis", "to read"); g("loger, logent", "to stay / lodge");
  g("manger, mange, manges, mangent, mangeons, mangez, mangé, mangés", "to eat"); g("manquer, manque", "to be missing");
  g("marcher, marche, marchent, marchons", "to walk"); g("monter, monte, montent, montez", "to go up"); g("nager", "to swim");
  g("nettoyer, nettoie", "to clean"); g("obéir, obéissent, obéissez, obéissons", "to obey"); g("ouvrir, ouvre, ouvres, ouvrez", "to open");
  g("parler, parle, parlent, parlez, parlons", "to speak"); g("partir, pars, parti", "to leave"); g("passer, passé, passée, passées, passés, passe-t-on", "to pass / to spend (time)");
  g("payer", "to pay"); g("pleuvoir, pleut, plu, pleuvu", "to rain"); g("porter, porte, portent", "to wear / carry");
  g("poser, posé, posés", "to put / to ask (a question)"); g("pouvoir, peux, peut, peuvent, pouvez-vous, peut-on", "can / to be able");
  g("prendre, prends, prend, prenez, prennent, prenons, pris, prendu, prends-tu", "to take"); g("préférer, préfère", "to prefer");
  g("préparer, prépare, préparent, préparer, prépares, préparons, préparé, préparée", "to prepare"); g("produire, produit", "to produce");
  g("promener, promenés, promènent", "to take a walk (se promener)"); g("recevoir, recevons", "to receive"); g("regarder, regarde, regardes, regardez, regardons, regardé, regardés", "to look at / watch");
  g("rencontrer, rencontré", "to meet"); g("rendre, rends", "to give back (se rendre = to go)"); g("rentrer, rentré, rentrées", "to go home");
  g("répéter, répétez, répètes, répètent, répétons", "to repeat"); g("réparer, répare, réparent", "to repair"); g("réserver, réservé", "to book");
  g("respecter, respectent, respectez, respectons", "to respect"); g("retirer", "to withdraw / take out"); g("reculer, reculez", "to go back");
  g("rouler, roule", "to roll / to drive"); g("savoir, sais", "to know (a fact)"); g("servir, servez-vous", "to serve"); g("signifier, signifie", "to mean");
  g("sortir", "to go out"); g("suivre, suit", "to follow"); g("tourner, tourne, tournent, tournez, tournons", "to turn"); g("toucher, touche", "to touch");
  g("transporter, transporte", "to carry"); g("travailler, travaille, travaillent, travaillez, travaillons", "to work"); g("traverser, traversez", "to cross");
  g("tricher, triche, triches, trichez", "to cheat"); g("trouver, trouve, trouvé", "to find"); g("utiliser, utilise", "to use");
  g("vendre, vend, vendu", "to sell"); g("venir, viens, vient, viennent, viendra, viendrai, viendrez, viendront", "to come");
  g("visiter, visité", "to visit"); g("voir, vois, voit, vu", "to see"); g("voler, vole", "to fly / to steal");
  g("vouloir, veux, veulent, voulez, voulons, voulu, voudrais", "to want (je voudrais = I would like)"); g("voyager, voyage, voyagent", "to travel");
  g("lui", "him / her"); g("attends, t'attends", "to wait (j'attends = I wait)");

  /* ---- people, jobs, family ---- */
  g("ami, amis, amie", "friend"); g("enfant, enfants", "child"); g("fille", "girl / daughter"); g("fils", "son"); g("garçon", "boy"); g("homme", "man"); g("femme, femmes", "woman / wife");
  g("monsieur", "Mr / sir"); g("madame", "Mrs / madam"); g("mme", "Mrs"); g("adolescent, adolescents", "teenager"); g("citoyens", "citizens"); g("client, clients", "customer"); g("touristes", "tourists");
  g("voleurs", "thieves"); g("morts", "the dead"); g("personnes", "people");
  g("père", "father"); g("mère, maman", "mother / mum"); g("parents", "parents (or relatives)"); g("frère, frères", "brother"); g("sœur, sœurs", "sister");
  g("grand-père", "grandfather"); g("grand-mère", "grandmother"); g("petit-fils", "grandson"); g("petits-enfants", "grandchildren"); g("oncle", "uncle"); g("tante", "aunt");
  g("cousin, cousins", "cousin (m.)"); g("cousine", "cousin (f.)"); g("neveu, neveux", "nephew"); g("nièce", "niece"); g("beau-père", "father-in-law (or stepfather)");
  g("beau-frère", "brother-in-law"); g("belle-sœur", "sister-in-law"); g("mari", "husband"); g("marié", "married"); g("familiale", "of the family");
  g("professeur, professeure", "teacher / professor"); g("enseignant, enseignants", "teacher"); g("étudiant, étudiante, étudiants", "student"); g("élèves", "pupils");
  g("facteur", "postman"); g("boulanger, boulangère", "baker"); g("boucher", "butcher"); g("charcutier", "pork-butcher / deli owner"); g("épicier, épicière", "grocer");
  g("mécanicien, mécaniciens", "mechanic"); g("plombier, plombiers, plombière", "plumber"); g("pharmacien, pharmaciens, pharmacienne", "pharmacist");
  g("journaliste", "journalist"); g("écrivain, écrivains", "writer"); g("infirmière", "nurse"); g("médecin", "doctor"); g("dentiste", "dentist");
  g("coiffeur, coiffeuse", "hairdresser"); g("pilote", "pilot"); g("pompier", "firefighter"); g("avocate", "lawyer (f.)"); g("ingénieur", "engineer");
  g("profession", "job / profession"); g("femme de ménage", "cleaning lady");
  g("ghanéen, ghanéenne", "Ghanaian"); g("canadien, canadienne", "Canadian"); g("américain, américaine", "American"); g("allemand", "German"); g("anglais, anglaise", "English");
  g("japonaise", "Japanese (f.)"); g("togolaise", "Togolese (f.)"); g("espagnol, espagnole", "Spanish"); g("marocain, marocains, marocaine", "Moroccan");
  g("français, française", "French"); g("sénégalais, sénégalaise", "Senegalese"); g("ivoirien, ivoirienne", "Ivorian"); g("burkinabé", "from Burkina Faso"); g("burkinabè", "from Burkina Faso");
  g("tchadien", "Chadian"); g("vietnamienne, vietnamien", "Vietnamese"); g("tunisien", "Tunisian"); g("bissau-guinéen", "from Guinea-Bissau"); g("équato-guinéenne", "from Equatorial Guinea");
  g("nationalité", "nationality"); g("belges", "Belgians");

  /* ---- places ---- */
  g("france", "France"); g("allemagne", "Germany"); g("espagne, d'espagne", "Spain"); g("italie, d'italie", "Italy"); g("maroc", "Morocco"); g("tchad", "Chad"); g("tunisie", "Tunisia");
  g("sénégal", "Senegal"); g("côte d'ivoire", "Ivory Coast"); g("bénin", "Benin"); g("japon", "Japan"); g("états-unis", "United States"); g("grande-bretagne", "Great Britain");
  g("amérique, d'amérique", "America"); g("asie, d'asie", "Asia"); g("europe, d'europe", "Europe"); g("afrique, d'afrique", "Africa"); g("pays", "country"); g("capitale", "capital city"); g("nord", "north"); g("ouest", "west");
  g("ville", "town / city"); g("rue", "street"); g("route, routes", "road"); g("pont", "bridge"); g("autoroute", "motorway"); g("carrefour", "crossroads"); g("rond-point", "roundabout"); g("feu, feux", "traffic light / fire");
  g("passage piéton", "pedestrian crossing"); g("piéton", "pedestrian"); g("panneau", "road sign"); g("flèche, flèches", "arrow"); g("escalier, escaliers", "stairs"); g("arrêt", "stop"); g("trait", "line");
  g("hôpital, hôpitaux", "hospital"); g("clinique", "clinic"); g("gare", "train station"); g("station", "station"); g("station-service", "petrol station"); g("hôtel", "hotel"); g("parc", "park"); g("jardin", "garden"); g("piscine", "swimming pool");
  g("gymnase", "gym"); g("librairie", "bookshop"); g("bibliothèque", "library"); g("banque", "bank"); g("salon de coiffure", "hair salon"); g("poste", "post office"); g("bureau de change", "currency exchange");
  g("bureau", "office / desk"); g("bureau de tabac", "tobacconist's"); g("cantine", "canteen"); g("église", "church"); g("mosquée", "mosque"); g("prison", "prison"); g("épicerie", "grocery store"); g("marché, marchés", "market"); g("champ", "field");
  g("commissariat", "police station"); g("palais", "palace"); g("château", "castle"); g("restaurant", "restaurant"); g("cinéma", "cinema"); g("magasin", "shop"); g("zoo", "zoo"); g("laboratoire", "laboratory");
  g("aéroport", "airport"); g("cimetière", "cemetery"); g("stade", "stadium"); g("pharmacie", "pharmacy"); g("papeterie", "stationery shop"); g("boucherie", "butcher's shop"); g("boulangerie", "bakery"); g("charcuterie", "deli (pork)");
  g("pâtisserie", "cake shop"); g("bijouterie", "jewellery shop"); g("parfumerie", "perfume shop"); g("fromagerie", "cheese shop"); g("boutique", "boutique"); g("laverie", "laundrette"); g("supermarché", "supermarket"); g("discothèque", "nightclub");
  g("collège", "school (middle)"); g("lycée", "high school"); g("université", "university"); g("école", "school"); g("campus", "campus"); g("cité universitaire", "student halls"); g("résidence", "residence"); g("plateforme", "platform");
  g("mairie", "town hall"); g("plage", "beach"); g("rivière", "river"); g("côté", "side"); g("en face", "opposite"); g("face", "face"); g("loin", "far"); g("près", "near"); g("entre", "between"); g("devant", "in front of"); g("derrière", "behind");
  g("au-dessus", "above"); g("gauche", "left"); g("droite, droit", "right (or straight)"); g("tout droit", "straight ahead"); g("ici", "here"); g("là-bas", "over there"); g("là", "there"); g("lieu", "place");
  g("ciel", "sky"); g("terre", "earth / land"); g("tour", "tower"); g("accra", "Accra"); g("yamoussoukro", "Yamoussoukro (capital of Côte d'Ivoire)"); g("ouagadougou", "Ouagadougou (capital of Burkina Faso)");
  g("lomé", "Lomé (capital of Togo)");

  /* ---- house and hotel ---- */
  g("maison", "house"); g("chambre, chambres", "bedroom / hotel room"); g("cuisine", "kitchen"); g("salle de bains", "bathroom"); g("salle à manger", "dining room"); g("salon", "living room"); g("séjour", "living room");
  g("vestibule", "hall"); g("rez-de-chaussée", "ground floor"); g("étage, étages", "floor (of a building)"); g("premier, première", "first"); g("deuxième", "second"); g("troisième", "third"); g("dernier, derniers, dernière", "last");
  g("clé, clés", "key"); g("lit, lits", "bed"); g("oreillers", "pillows"); g("canapé", "sofa"); g("fauteuils", "armchairs"); g("douche", "shower"); g("lavabo", "wash basin"); g("four", "oven"); g("cuisinière", "cooker");
  g("fenêtres", "windows"); g("bagages", "luggage"); g("vue", "view"); g("libre", "free / vacant"); g("complet", "full / complete"); g("compris", "included"); g("confortable", "comfortable"); g("bruyant", "noisy");
  g("nuit", "night"); g("date", "date"); g("départ", "departure"); g("espace", "space"); g("bâtiment", "building"); g("milieu", "middle"); g("studio", "studio flat");
  g("rendez-vous", "appointment"); g("portable", "mobile phone"); g("téléphone", "phone"); g("numéro", "number"); g("adresse", "address"); g("addition", "bill (restaurant)"); g("prix", "price");

  /* ---- food ---- */
  g("pain", "bread"); g("baguette", "French stick"); g("viande", "meat"); g("poisson", "fish"); g("jambon", "ham"); g("bœuf", "beef"); g("œufs", "eggs"); g("fromage", "cheese"); g("lait", "milk"); g("beurre", "butter");
  g("confiture", "jam"); g("sucre", "sugar"); g("chocolat", "chocolate"); g("glace", "ice cream"); g("gâteau", "cake"); g("tarte", "tart"); g("biscuits", "biscuits"); g("salade", "salad"); g("potage", "soup");
  g("légumes", "vegetables"); g("fruits", "fruits"); g("fraises", "strawberries"); g("pommes", "apples"); g("pommes de terre", "potatoes"); g("carottes", "carrots"); g("choux", "cabbage"); g("haricots", "beans"); g("tomates", "tomatoes");
  g("brocoli", "broccoli"); g("champignons", "mushrooms"); g("raisins", "grapes"); g("café", "coffee / café"); g("thé", "tea"); g("vin", "wine"); g("bière", "beer"); g("eau", "water"); g("plate", "still (water) / flat");
  g("sable", "sand"); g("neige", "snow"); g("foufou, fufu", "foufou (West African dish)"); g("repas", "meal"); g("petit déjeuner, déjeuner", "breakfast / lunch"); g("dîner", "dinner"); g("entrée", "starter"); g("plat, principal", "main dish / main");
  g("dessert", "dessert"); g("faim", "hunger"); g("médicament, médicaments", "medicine"); g("dentifrice", "toothpaste"); g("crayons", "pencils"); g("papier", "paper"); g("livre, livres", "book"); g("lettre, lettres", "letter");
  g("journal", "newspaper"); g("stylo", "pen"); g("sac", "bag"); g("boîte, boîtes", "box"); g("balle", "ball"); g("table", "table"); g("chat", "cat"); g("chien", "dog"); g("animaux", "animals"); g("sauvages", "wild"); g("arbre", "tree"); g("herbes", "weeds / grass"); g("pelouse", "lawn");
  g("radio", "radio"); g("film", "film"); g("télévision", "television"); g("musique", "music"); g("sport", "sport"); g("ski", "skiing"); g("natation", "swimming"); g("jeux", "games"); g("vidéo", "video"); g("pique-nique", "picnic");
  g("chorale", "choir"); g("répétition", "rehearsal"); g("excursion", "trip"); g("vacances", "holidays"); g("congés", "leave / time off"); g("examens", "exams"); g("leçon", "lesson"); g("cours", "class / course"); g("classe", "class");
  g("diplôme", "diploma"); g("études", "studies"); g("questions, question", "question"); g("règles", "rules"); g("affaire", "business / matter"); g("commerce", "trade"); g("argent", "money / silver"); g("euros", "euros");
  g("dollars", "dollars"); g("cedis", "cedis (Ghana's money)"); g("kilo", "kilo"); g("litre, litres", "litre"); g("douzaine", "dozen"); g("paquet, paquets", "packet"); g("pot", "jar"); g("bouteille", "bottle"); g("morceau", "piece");
  g("tranche", "slice"); g("tablette, tablettes", "bar (of chocolate)"); g("plaquette", "block (of butter)"); g("tube", "tube"); g("plateau", "tray"); g("ordures", "rubbish"); g("pétrole", "oil"); g("exportateur", "exporter");
  g("gouvernement", "government"); g("possibilité", "possibility"); g("avenir", "future"); g("éducation", "education"); g("problème", "problem"); g("pluie", "rain");

  /* ---- transport and clothes ---- */
  g("voiture, voitures", "car"); g("autobus, bus", "bus"); g("train", "train"); g("avion", "plane"); g("bateau", "boat"); g("vélo, bicyclette", "bike"); g("moto", "motorbike"); g("taxi", "taxi"); g("métro", "underground"); g("cheval", "horse");
  g("pied, pieds", "foot (à pied = on foot)"); g("ambulance", "ambulance"); g("roues", "wheels"); g("pédales", "pedals"); g("moteur", "engine"); g("rails", "rails"); g("passagers", "passengers");
  g("chemise, chemises", "shirt"); g("pantalon", "trousers"); g("jupe", "skirt"); g("lunettes", "glasses"); g("barbe", "beard"); g("moustache", "moustache"); g("cheveux", "hair"); g("yeux", "eyes"); g("oreilles", "ears"); g("tête, t__te", "head");
  g("mains", "hands"); g("dents", "teeth"); g("corps", "body"); g("rouge, rouges", "red"); g("bleu, bleue, bleues, bleus", "blue"); g("vert, verte, vertes, verts", "green"); g("noire, noirs", "black"); g("blanc, blanche, blanches", "white"); g("orange", "orange"); g("brun, brune, bruns", "brown (hair)");
  g("grand, grande, grands, grandes", "big / tall"); g("petit, petite, petits", "small"); g("long, longs", "long"); g("beau, belle", "beautiful"); g("jeune", "young"); g("vieux, âgé, âgée, agé", "old / aged"); g("souriant, souriante", "smiling");
  g("fatigués", "tired"); g("malade, malades", "sick"); g("riches", "rich"); g("indépendants", "independent"); g("gratuite", "free (no cost)"); g("modernes", "modern"); g("bon, bonnes", "good"); g("excellent, excellente", "excellent"); g("facile", "easy"); g("important, importante", "important");
  g("impossible", "impossible"); g("intéressant", "interesting"); g("interdit", "forbidden"); g("autorisé", "allowed"); g("permis", "allowed"); g("nécessaire", "necessary"); g("salés", "salty"); g("mauvaises", "bad"); g("cher", "expensive / dear"); g("seul", "alone"); g("sûr", "sure");
  g("sérieux", "serious"); g("chaque", "each / every"); g("chaud", "hot"); g("tôt", "early"); g("vite", "fast"); g("bientôt", "soon"); g("enchanté", "pleased to meet you"); g("merci", "thank you"); g("bonjour", "hello"); g("pardon", "sorry / excuse me");
  g("oui", "yes"); g("non", "no"); g("d'accord", "OK"); g("revoir", "see again (au revoir = goodbye)"); g("peut-être", "maybe"); g("sûrement", "surely");

  /* ---- time ---- */
  g("jour, jours", "day"); g("semaine, semaines", "week"); g("mois", "month"); g("année", "year"); g("ans", "years (age)"); g("âge", "age"); g("heure, heures", "hour / time"); g("minutes", "minutes"); g("matin", "morning"); g("soir", "evening"); g("midi", "noon");
  g("demain", "tomorrow"); g("hier", "yesterday"); g("avant-hier", "the day before yesterday"); g("après-demain", "the day after tomorrow"); g("aujourd'hui", "today"); g("maintenant", "now"); g("prochain, prochaine", "next"); g("fois", "times"); g("pendant", "during");
  g("depuis", "since / for"); g("avant", "before"); g("après", "after"); g("toujours", "always"); g("souvent", "often"); g("normalement", "normally"); g("bien", "well / good"); g("alors", "so / then"); g("puis", "then"); g("comme", "as / like"); g("seulement", "only"); g("quart", "quarter"); g("demie", "half");
  g("lundi", "Monday"); g("mardi", "Tuesday"); g("mercredi", "Wednesday"); g("jeudi", "Thursday"); g("vendredi", "Friday"); g("samedi", "Saturday"); g("dimanche", "Sunday"); g("week-end", "weekend"); g("hiver", "winter"); g("été, d'été", "summer (also: been)");
  g("janvier", "January"); g("février", "February"); g("mars", "March"); g("avril", "April"); g("mai", "May"); g("juin", "June"); g("juillet", "July"); g("août", "August"); g("septembre", "September"); g("octobre", "October"); g("novembre", "November"); g("décembre", "December");
  g("noël", "Christmas"); g("fête, fêtes", "party / holiday"); g("nouvel", "new"); g("toussaint", "All Saints' Day"); g("saint-valentin", "Valentine's Day"); g("précède", "comes before"); g("suit", "follows");

  /* ---- numbers ---- */
  g("zéro", "0"); g("deux", "2"); g("trois", "3"); g("quatre", "4"); g("cinq", "5"); g("six", "6"); g("sept", "7"); g("huit", "8"); g("neuf", "9"); g("dix", "10"); g("onze", "11"); g("douze", "12"); g("treize", "13"); g("quinze", "15"); g("seize", "16");
  g("vingt, vingts", "20"); g("trente", "30"); g("quarante", "40"); g("cinquante", "50"); g("soixante", "60"); g("soixante-dix", "70"); g("quatre-vingt, quatre-vingts", "80"); g("quatre-vingt-dix", "90"); g("cent", "100"); g("cinquante-cinq", "55"); g("soixante-cinq", "65");
  g("soixante-treize", "73"); g("soixante-douze", "72"); g("soixante-quinze", "75"); g("vingt-deux", "22"); g("plusieurs", "several"); g("assez", "enough"); g("trop", "too much"); g("peu", "little"); g("tout, tous, toute", "all / every");

  /* ---- question words ---- */
  g("combien", "how much / how many"); g("comment", "how"); g("où", "where"); g("quand", "when"); g("pourquoi", "why"); g("parce que", "because"); g("quel, quels", "which / what (m.)"); g("quelle, quelles", "which / what (f.)"); g("quoi", "what");
  g("qu'est-ce que", "what"); g("est-ce que", "(starts a yes/no question)"); g("voici", "here is"); g("besoin", "need"); g("a besoin", "needs"); g("quelqu'un", "someone"); g("rien", "nothing"); g("autre", "other");
  g("mon, ma, mes", "my"); g("ton, ta, tes", "your (friend)"); g("son, sa, ses", "his / her"); g("notre, nos", "our"); g("votre, vos", "your (polite / plural)"); g("leur, leurs", "their"); g("me", "me / myself"); g("te", "you / yourself"); g("se", "himself / herself"); g("moi", "me");
  g("ceux", "those"); g("vrai", "true"); g("faux", "false / wrong"); g("accord", "agreement"); g("phrase", "sentence"); g("réponse", "answer"); g("situation", "situation");

  /* ---- phrases (matched before single words) ---- */
  /* ---- exam topics (accents, colours, body, senses, jobs, nationalities, forms, time) ---- */
  g("porte, portes", "door (also: he wears)"); g("bois", "wood (also: I drink)"); g("cuisinière", "female cook (also: stove)");
  g("lettre", "letter"); g("manque, manquent", "to be missing"); g("accent, accents", "accent"); g("aigu", "acute (é)"); g("grave", "grave (è)"); g("circonflexe", "circumflex (ê)");
  g("s'écrit, s'écrivent", "to be written"); g("écrit, écris", "to write"); g("choisissez", "choose"); g("correcte", "correct"); g("bonne, bon", "good / right");
  g("fromage", "cheese"); g("marché", "market"); g("lycée", "high school"); g("mammifère, mammifères", "mammal"); g("ventre", "belly / stomach"); g("baleine", "whale"); g("oiseau", "bird"); g("légume", "vegetable");
  g("fermé, fermée", "closed"); g("délicieux", "delicious"); g("chaise", "chair"); g("robe, robes", "dress"); g("achète", "to buy");
  g("blanc, blanche, blancs, blanches", "white"); g("vert, verte, verts, vertes", "green"); g("rouge, rouges", "red"); g("gris, grise, grises", "grey"); g("noir, noire, noirs, noires", "black");
  g("bleu, bleue, bleus, bleues", "blue"); g("jaune, jaunes", "yellow"); g("brun, brune", "brown (hair)"); g("marron", "brown / chestnut (never changes)"); g("orange", "orange (never changes)");
  g("rose, roses", "pink"); g("violet, violette, violets, violettes", "purple"); g("beige", "beige"); g("châtain, châtains", "chestnut brown (hair)"); g("vif, vive", "bright / vivid"); g("foncé", "dark"); g("clair, claire", "light (colour)");
  g("pâle", "pale"); g("émeraude", "emerald"); g("couleur, couleurs", "colour"); g("chaussettes", "socks"); g("chaussures", "shoes"); g("jupe", "skirt"); g("sac, sacs", "bag"); g("chemises", "shirts"); g("pomme", "apple"); g("fleur, fleurs", "flower"); g("voiture", "car"); g("yeux", "eyes");
  g("met-on", "do we put"); g("après", "after"); g("avant", "before"); g("où", "where");
  g("peau", "skin"); g("cerveau", "brain"); g("cœur", "heart"); g("muscles", "muscles"); g("reins", "kidneys"); g("nerfs", "nerves"); g("foie", "liver"); g("sang", "blood"); g("vertèbres", "vertebrae (spine bones)");
  g("estomac, l'estomac", "stomach"); g("langue", "tongue / language"); g("poumons", "lungs"); g("genou", "knee"); g("coude", "elbow"); g("côte", "rib (also: coast)"); g("fesse, fesses", "buttock"); g("orteil, l'orteil", "toe");
  g("poignet", "wrist"); g("cheville", "ankle"); g("pied", "foot (à pied = on foot)"); g("crâne", "skull"); g("mollet", "calf (of the leg)"); g("nuque", "nape of the neck"); g("dos", "back"); g("nez", "nose"); g("sourcils", "eyebrows");
  g("mal", "pain / ache (avoir mal à = to hurt)"); g("genou", "knee"); g("comment", "how"); g("dit-on", "do we say");
  g("vue, la vue", "sight"); g("ouïe, l'ouïe", "hearing"); g("odorat, l'odorat", "smell (sense)"); g("goût", "taste"); g("toucher", "touch / to touch"); g("sens", "sense"); g("organe", "organ"); g("sert", "to serve / be used for");
  g("utilise-t-on", "do we use"); g("voir, vois, voit", "to see"); g("écouter, écoute, écoutes", "to listen"); g("entendre, entends, entend", "to hear"); g("sentir", "to smell / feel"); g("goûter, goûte", "to taste"); g("caresser", "to stroke");
  g("regarder, regarde", "to look at / watch"); g("bruit", "noise"); g("nuit", "night"); g("attention", "attention / careful"); g("sourd, sourde", "deaf"); g("aveugle", "blind"); g("amer, amère", "bitter"); g("épicé, épicée", "spicy"); g("piment", "chilli pepper"); g("sucre", "sugar");
  g("amie, amies", "friend (f.)"); g("camarades", "classmates"); g("tante", "aunt"); g("directeur", "director / boss"); g("ministre", "minister"); g("inconnu", "stranger"); g("proche", "close"); g("âgée", "old / aged"); g("meilleur", "best"); g("pote", "mate / pal");
  g("mon, ma, mes", "my"); g("ton, ta, tes", "your (friend)"); g("son, sa, ses", "his / her"); g("notre, nos", "our"); g("votre, vos", "your (polite / plural)"); g("leur, leurs", "their");
  g("tomber, tombe", "to fall"); g("mourir", "to die"); g("rire", "to laugh"); g("partir, partez", "to leave"); g("voyager", "to travel"); g("manger", "to eat"); g("infinitif", "infinitive"); g("futur", "future"); g("présent", "present");
  g("passagers", "passengers"); g("étudiants", "students"); g("salle", "room / hall"); g("eau", "water");
  g("professeur", "teacher / professor"); g("intelligent", "intelligent"); g("syllabes", "syllables"); g("dernier", "last"); g("celui", "the one"); g("selon", "according to"); g("métier", "job / trade"); g("même", "same");
  g("infirmier, infirmière, infirmiers", "nurse"); g("serveur, serveuse", "waiter / waitress"); g("cuisinier", "cook / chef"); g("électricien, électricienne", "electrician"); g("boucher, bouchère", "butcher"); g("agriculteur, agricultrice", "farmer");
  g("chauffeur, chauffeuse", "driver"); g("maçon, maçonne", "mason / builder"); g("pêcheur, pêcheuse", "fisherman / fisherwoman"); g("commerçant, commerçante", "shopkeeper"); g("caissier, caissière", "cashier"); g("policier, policière", "police officer");
  g("boulanger, boulangère", "baker"); g("mécanicien, mécanicienne", "mechanic"); g("menuisier, menuisière", "carpenter"); g("avocat, avocate", "lawyer"); g("coiffeur, coiffeuse", "hairdresser / barber"); g("étudiant, étudiante", "student");
  g("tailleur", "tailor (also: a woman's suit)"); g("couturière", "seamstress / dressmaker"); g("médecin", "doctor"); g("ingénieur", "engineer"); g("journaliste", "journalist"); g("plombier", "plumber");
  g("construit", "to build"); g("murs", "walls"); g("attrape", "to catch"); g("poisson", "fish"); g("cultive", "to grow / farm"); g("terre", "earth / land"); g("vend", "to sell"); g("boutique", "shop"); g("caisse", "till / cash desk"); g("argent", "money / silver");
  g("défend", "to defend"); g("tribunal", "court"); g("arrête", "to arrest / stop"); g("voleurs", "thieves"); g("travaille", "to work"); g("gens", "people"); g("femme", "woman / wife"); g("homme", "man");
  g("nigérian, nigériane", "Nigerian"); g("nigérien, nigérienne", "from Niger"); g("chinois, chinoise", "Chinese"); g("italien, italienne", "Italian"); g("camerounais, camerounaise", "Cameroonian"); g("anglais, anglaise", "English");
  g("japonais, japonaise", "Japanese"); g("espagnol, espagnole", "Spanish"); g("sénégalais, sénégalaise", "Senegalese"); g("gambien, gambienne", "Gambian"); g("ghanéen, ghanéenne", "Ghanaian"); g("ivoirien, ivoirienne", "Ivorian");
  g("Chine", "China"); g("Cameroun", "Cameroon"); g("Gambie", "The Gambia"); g("Londres", "London"); g("Nigeria", "Nigeria"); g("Japon", "Japan"); g("Espagne", "Spain"); g("Italie", "Italy"); g("Sénégal", "Senegal"); g("là-bas", "over there");
  g("highlife", "highlife (Ghanaian music)"); g("cuisine", "kitchen / cooking"); g("génie", "engineering"); g("civil", "civil"); g("ans", "years (age)"); g("adresse", "address"); g("mail", "email"); g("nom", "last name / name"); g("prénom", "first name");
  g("nationalité", "nationality"); g("profession", "job / profession"); g("numéro", "number"); g("téléphone", "phone"); g("zéro", "0"); g("m'appelle", "to call (s'appeler = to be called)"); g("quelle, quel, quelles, quels", "which / what"); g("phrase", "sentence");
  g("formulaire", "form (to fill in)"); g("filière", "course of study"); g("loisirs", "free time / hobbies"); g("libre", "free"); g("temps", "time / weather"); g("case", "box (on a form)"); g("cours", "class / course"); g("âge", "age");
  g("demain", "tomorrow"); g("soir", "evening"); g("revoir", "see again (au revoir = goodbye)"); g("l'année", "year"); g("prochaine, prochain", "next"); g("quelques", "a few"); g("minutes", "minutes"); g("dis, dit", "to say"); g("vois", "to see");
  g("midi", "noon"); g("minuit", "midnight"); g("heure, heures", "hour / o'clock"); g("quart", "quarter"); g("demi, demie", "half"); g("onze", "11"); g("douze", "12"); g("moins", "minus / to (before the hour)");
  g("quatre-vingt-quatre", "84"); g("quatre-vingts", "80"); g("soixante-huit", "68"); g("soixante-dix", "70"); g("quarante-deux", "42"); g("dix-sept", "17"); g("dix-huit", "18"); g("dix-neuf", "19"); g("vingt-neuf", "29");
  g("lit-on", "do we read"); g("veut", "to want / mean (veut dire = means)"); g("dire", "to say");

  /* ---- examination simulation (FB UCOMS worksheet) ---- */
  g("acteur, actrice", "actor / actress"); g("architecte", "architect"); g("avocat, avocate", "lawyer"); g("dermatologue", "dermatologist"); g("informaticien, informaticienne", "IT specialist"); g("chanteur, chanteuse", "singer");
  g("docteur, docteure", "doctor"); g("fleuriste", "florist"); g("porteur, porteuse", "porter"); g("danseur, danseuse", "dancer"); g("peintre", "painter"); g("comédien, comédienne", "actor / actress"); g("député, députée", "member of parliament"); g("commerçantes", "shopkeepers");
  g("polonais, polonaise", "Polish"); g("américain, américaine", "American"); g("autrichien, autrichienne", "Austrian"); g("russe", "Russian"); g("mexicain, mexicaine", "Mexican"); g("tunisien, tunisienne", "Tunisian"); g("allemand, allemande", "German");
  g("togolais, togolaise", "Togolese"); g("indien, indienne", "Indian"); g("colombien, colombienne", "Colombian"); g("canadien, canadienne", "Canadian"); g("sud-africain, sud-africaine", "South African"); g("angolais, angolaise", "Angolan");
  g("égyptien, égyptienne", "Egyptian"); g("marocain, marocaine", "Moroccan"); g("malien, malienne", "Malian"); g("portugais, portugaise", "Portuguese"); g("gabonais, gabonaise", "Gabonese"); g("ghanéens", "Ghanaians");
  g("Togo", "Togo"); g("Gabon", "Gabon"); g("Zambie", "Zambia"); g("Brésil", "Brazil"); g("Inde", "India"); g("Nigéria", "Nigeria"); g("Burkina", "Burkina Faso"); g("Ghana", "Ghana"); g("Zanzibar", "Zanzibar");
  g("s'appellent", "to be called (they)"); g("appellent", "to call (they)"); g("pouvons, pouvez, peux, peut, peuvent", "can / to be able"); g("venons, venez, viens, vient, viennent", "to come"); g("allons, allez, vais, vas, va, vont", "to go");
  g("avons, avez, ont, ai, as", "to have"); g("sont, sommes, suis, es", "to be"); g("rester", "to stay"); g("chanter", "to sing"); g("connais, connaît", "to know (a person / place)"); g("donner, donne, donnez, donne-moi", "to give"); g("rappeler", "to call back"); g("passer", "to drop by / to spend");
  g("tenez, tiens", "here you are"); g("voilà", "here is / there you are"); g("voyons", "let's see"); g("prie", "to beg (je vous prie = please)"); g("plaît", "to please (s'il vous plaît = please)"); g("monnaie", "change (coins)"); g("billet", "banknote / ticket"); g("centimes", "cents");
  g("conserves", "tinned food"); g("poudre", "powder"); g("pois", "peas"); g("melon", "melon"); g("écrémé", "skimmed"); g("minérale", "mineral"); g("tablette", "bar (of chocolate)"); g("chose", "thing"); g("autre", "other"); g("haricots", "beans");
  g("chéquier", "chequebook"); g("compte", "account"); g("épargne", "savings"); g("déposer", "to deposit"); g("retirer, retire", "to withdraw"); g("signer", "to sign"); g("identité", "identity"); g("pièces", "pieces / documents"); g("dossier", "file"); g("populaire", "popular / people's"); g("avantageux", "advantageous"); g("choix", "choice"); g("besoin", "need");
  g("portable", "mobile phone"); g("pourquoi", "why"); g("d'accord", "OK / agreed"); g("copine", "girlfriend / friend (f.)"); g("copain", "boyfriend / friend (m.)");
  g("belle-sœur", "sister-in-law"); g("beaux-parents", "in-laws"); g("belle-mère", "mother-in-law / stepmother"); g("grand-mère", "grandmother"); g("grand-père", "grandfather"); g("grands-parents", "grandparents"); g("neveu", "nephew"); g("nièce", "niece"); g("oncle", "uncle"); g("cousin, cousine", "cousin");
  g("fiancée", "fiancée"); g("anniversaire", "birthday"); g("numéro", "number"); g("bonnet", "hat / cap"); g("casquette", "cap"); g("chaussures", "shoes"); g("affaires", "belongings / things"); g("vacances", "holidays"); g("liberté", "freedom"); g("institutrice", "primary-school teacher (f.)"); g("efforts", "effort"); g("histoire", "story / history"); g("raconte", "to tell (a story)");
  g("voyage de noces", "honeymoon"); g("mariés", "newlyweds"); g("taureau", "bull"); g("cornes", "horns"); g("chèvre", "goat"); g("recouvré", "regained"); g("adversaire", "opponent"); g("combattre", "to fight"); g("dresse", "to raise / stand up");
  g("nuages", "clouds"); g("soleil", "sun"); g("rayons", "rays"); g("glisse", "to slip / slide"); g("meubles", "furniture"); g("housses", "covers"); g("dorment", "to sleep"); g("joues", "cheeks"); g("rentrons", "to go home"); g("mer", "sea"); g("nappe", "sheet / tablecloth"); g("étale", "to spread out"); g("on dirait", "you would say");
  g("reflets", "glints / reflections"); g("lèvres", "lips"); g("lueurs", "glimmers"); g("fruits", "fruits"); g("œil", "eye"); g("uniformes", "uniforms"); g("gros", "big / thick"); g("lilas", "lilac"); g("pourpre", "crimson"); g("doré, dorée, dorés, dorées", "golden"); g("vifs, vive, vives", "bright");
  g("tasse", "cup"); g("plateau", "tray"); g("marée", "tide"); g("siècle", "century"); g("annoncée", "announced"); g("vendredi", "Friday"); g("faudrait", "ought to / would be necessary"); g("s'arrêter", "to stop"); g("station-service", "service station"); g("carré", "square"); g("figure", "figure / shape"); g("géométrique", "geometric"); g("particulière", "special");
  g("produit", "product"); g("ressemble", "to look like"); g("aucun", "no / none"); g("quartier", "neighbourhood"); g("levain", "sourdough"); g("enfin", "at last"); g("rencontré", "met"); g("endroit", "place"); g("autrefois", "in the past"); g("habitais", "lived"); g("proche", "close / near");
  g("capitale", "capital"); g("tomates", "tomatoes"); g("salle de bain", "bathroom"); g("bain", "bath");
  g("sourd", "deaf"); g("devenu", "become"); g("sauce", "sauce"); g("trop", "too (much)"); g("tarte", "pie / tart"); g("pommes", "apples"); g("mignonne", "cute"); g("enfance", "childhood"); g("depuis", "since / for"); g("années", "years"); g("sent", "to smell"); g("chat", "cat");
  g("tire", "to pull / stick out"); g("allongé", "lying down"); g("fronce", "to frown"); g("cassé", "broken"); g("serrons", "to squeeze (se serrer la main = shake hands)"); g("saluent", "to greet"); g("pince", "to pinch"); g("jambe", "leg"); g("main", "hand"); g("bras", "arm"); g("tête", "head");
  g("demain", "tomorrow"); g("photo", "photo"); g("classe", "class"); g("installez", "to set up"); g("bancs", "benches"); g("mets", "to put"); g("côté", "side"); g("habillés", "dressed"); g("coiffés", "with hair done"); g("photographe", "photographer"); g("appareil", "device / camera"); g("moque", "to make fun of"); g("coup de pied", "kick");
  g("ailleurs", "elsewhere"); g("jouer", "to play"); g("pronom, pronoms", "pronoun"); g("sujet, sujets", "subject"); g("entourez", "circle"); g("complément", "object (grammar)");
  g("allô", "hello (on the phone)"); g("semaine", "week"); g("dans", "in (+ a time)"); g("nom", "last name"); g("naissance", "birth"); g("courriel", "email"); g("formulaire", "form"); g("inscription", "registration"); g("heureuse", "happy"); g("triste", "sad"); g("jolie", "pretty"); g("bleue", "blue (f.)"); g("sportif", "sporty"); g("malade", "ill"); g("riches", "rich"); g("parents", "parents"); g("sœur", "sister"); g("frères", "brothers");
  g("modèle", "model / example"); g("donnez", "give"); g("féminin", "feminine"); g("trébucher", "to trip"); g("réveiller", "to wake up"); g("cadeau", "present"); g("arrêté", "arrested"); g("mourir", "to die"); g("tomber", "to fall"); g("taisez-vous", "be quiet"); g("doucement", "gently / easy"); g("patron", "boss");

  window.FR_PHRASES = {
    "petit déjeuner": "breakfast", "salle de bains": "bathroom", "salle à manger": "dining room", "pommes de terre": "potatoes", "femme de ménage": "cleaning lady",
    "bureau de change": "currency exchange office", "à côté de": "next to", "en face de": "opposite", "tout droit": "straight ahead", "s'il vous plaît": "please (polite)", "s'il te plaît": "please (friend)",
    "il y a": "there is / there are", "il y en a": "there are some (of them)", "il faut": "it is necessary / you must", "il ne faut pas": "you must not", "il est interdit de": "it is forbidden to",
    "avoir faim": "to be hungry", "avoir besoin de": "to need", "à pied": "on foot", "à cheval": "on horseback", "à vélo": "by bike", "en voiture": "by car", "en train": "by train", "en avion": "by plane", "en bateau": "by boat", "en autobus": "by bus",
    "fois par jour": "times a day", "hier soir": "last night", "la semaine dernière": "last week", "la semaine prochaine": "next week", "dans la vie": "for a living / in life", "c'est combien": "how much is it?", "combien ça coûte": "how much does it cost?",
    "bien sûr": "of course", "au revoir": "goodbye", "salon de coiffure": "hair salon", "cité universitaire": "student halls", "côte d'ivoire": "Ivory Coast", "grands-parents": "grandparents", "rez-de-chaussée": "ground floor",
    "dernier étage": "top floor", "premier étage": "first floor", "avant-hier": "the day before yesterday", "après-demain": "the day after tomorrow", "chambre libre": "vacant room", "date de départ": "departure date",
    "on ne peut pas savoir": "we cannot know", "est-ce que": "(starts a yes/no question)", "quel âge": "how old", "quelle heure": "what time", "à quelle heure": "at what time", "je voudrais": "I would like", "je peux avoir": "can I have", "ne ... pas": "not",
    "ce soir": "tonight", "deux fois": "twice", "mal aux dents": "toothache", "faire du ski": "to ski", "le quart": "the quarter", "moins le quart": "quarter to", "et quart": "quarter past", "et demie": "half past",
    "burkina faso": "Burkina Faso", "guinée-bissau": "Guinea-Bissau", "guinée équatoriale": "Equatorial Guinea", "états-unis": "United States", "grande-bretagne": "Great Britain",
  };
})(window.FR_GLOSS, window.FR_BASIC);

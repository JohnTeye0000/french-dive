/* French question rows, part B: verbs and grammar (present, aller, futur, passé composé, time words, partitives, quantities, obligation, question words). */
window.FR_ROWS = window.FR_ROWS || [];
(function (R) {
  const add = (t, src) => (d, s, c, w, e) => R.push([t, d, s, c, w, e || "", src]);

  // 11 present tense
  const pr = add("present", "Pasco17 / GESA21 / Addae");
  pr(1, "Nous ____ le samedi. (travailler)", "travaillons", ["travaillez", "travaillent", "travaille"], "Nous → -ons.");
  pr(1, "Tu ____ au cinéma lundi soir. (aller)", "vas", ["va", "allez", "vais"], "tu vas.");
  pr(1, "Nous parlons un peu le français. Vous ____ aussi le français. (parler)", "parlez", ["parlons", "parlent", "parle"], "vous → -ez.");
  pr(1, "Vous ____ du foufou. (manger)", "mangez", ["mangeons", "mangent", "manges"], "vous mangez.");
  pr(1, "Nous ____ cinq semaines de congés. (avoir)", "avons", ["avez", "ont", "ai"], "nous avons.");
  pr(1, "J'____ en ville. (habiter)", "habite", ["habites", "habitons", "habitent"], "j'habite.");
  pr(1, "Tu ____ du sport. (faire)", "fais", ["fait", "faisons", "faites"], "tu fais.");
  pr(1, "Elle ____ regarder la télévision. (aimer)", "aime", ["aimes", "aimons", "aiment"], "elle aime.");
  pr(2, "Je ____ trois litres d'eau chaque jour. (boire)", "bois", ["boit", "boire", "boivent"], "je bois.");
  pr(2, "Nous ____ beaucoup de fruits et de légumes chaque mois. (manger)", "mangeons", ["mangez", "mangent", "manges"], "nous mangeons (avec e).");
  pr(2, "Les femmes akan ____ très bien le foufou. (préparer)", "préparent", ["prépare", "préparons", "prépares"], "elles préparent.");
  pr(2, "Audrey et Yurlim ____ des fraises. (acheter)", "achètent", ["achetons", "achetez", "achète"], "ils / elles achètent.");
  pr(2, "Qu'est-ce que vous ____ dans la vie ?", "faites", ["dites", "prenez", "croyez"], "vous faites (faire).");
  pr(2, "Anita ____ faim. Elle va manger du fufu.", "a", ["est", "fait", "va"], "avoir faim.");
  pr(2, "Les parents de Sylvie ____ en Côte d'Ivoire.", "vont", ["vais", "va", "allez"], "ils vont.");
  pr(2, "Nous ____ à l'université à sept heures du matin. (aller)", "allons", ["allez", "vont", "va"], "nous allons.");
  pr(2, "Il ____ du ski en hiver. (faire)", "fait", ["fais", "faisons", "font"], "il fait.");
  pr(3, "Ils ____ des étudiants. (être)", "sont", ["sommes", "êtes", "est"], "ils sont.");
  pr(3, "Vous ____ tous en deuxième année. (être)", "êtes", ["sommes", "sont", "es"], "vous êtes.");
  pr(2, "Mon père ____ professeur de français. (être)", "est", ["es", "suis", "sont"], "il est.");

  // 12 aller / futur proche
  const al = add("aller", "FC182 / Ike");
  al(1, "Demain, mes amis ____ étudier pour les examens.", "vont", ["allez", "allons", "vas"], "ils vont + infinitif = futur proche.");
  al(1, "Pendant les vacances, je ____ aller au Burkina Faso.", "vais", ["vas", "vont", "suis"], "je vais + infinitif.");
  al(2, "Vous allez manger à quelle heure ? — À onze heures, nous ____ manger.", "allons", ["allez", "vont", "vais"], "nous allons + infinitif.");
  al(2, "Aujourd'hui, Alice, Marie et Lucien ____ voyager à l'étranger.", "vont", ["allons", "allez", "va"], "elles / ils vont.");
  al(1, "Où ____-vous pendant les vacances ?", "allez", ["allons", "vont", "vas"], "vous allez.");
  al(1, "Où est-ce que les enfants ____ manger aujourd'hui ? — Ils vont dîner au restaurant.", "vont", ["allez", "vais", "va"], "ils vont.");
  al(2, "Les examens ____ commencer bientôt.", "vont", ["allez", "vais", "vas"], "Les examens → ils vont.");
  al(2, "Qu'est-ce que tu vas faire après le cours ?", "Après le cours, je vais aller au cinéma.", ["Après le cours, je suis manger.", "Après le cours, tu manges.", "Après le cours, nous allons."], "Réponse cohérente à la première personne.", "Ike");
  al(2, "Qu'est-ce que tu veux devenir dans l'avenir ?", "Je veux devenir enseignant.", ["Nous voulons devenir enseignants.", "Ils veulent être enseignants.", "Vous voulez être enseignants."], "On répond avec je.", "Ike");

  // 13 futur simple
  const fu = add("futur", "Addae A / Ike B");
  fu(2, "D'ici sept ans, mon pays ____ un grand exportateur de pétrole. (être)", "sera", ["serai", "seront", "serons"], "Futur de être : il sera.");
  fu(2, "Le gouvernement ____ de bonnes routes. (construire)", "construira", ["construirai", "construiras", "construirez"], "Futur de construire : il construira.");
  fu(2, "Nous ____ des hôpitaux modernes. (avoir)", "aurons", ["aurez", "auront", "aurai"], "Futur de avoir : nous aurons.");
  fu(3, "Peut-être que nous ____ beaucoup plus riches. (devenir)", "deviendrons", ["deviendrez", "deviendrai", "deviendront"], "Futur de devenir : nous deviendrons.");
  fu(2, "Dans l'avenir, l'éducation ____ gratuite. (être)", "sera", ["serai", "serez", "seront"], "Elle sera.");
  fu(2, "J'____ à l'université sans rien payer. (aller)", "irai", ["irons", "iras", "irez"], "Futur de aller : j'irai.");
  fu(3, "Il ____ la possibilité de faire le commerce sans problème. (exister)", "existera", ["existerai", "existerons", "existerez"], "Il existera.");
  fu(2, "Les citoyens ____ plus indépendants sur le plan économique. (être)", "seront", ["serons", "serez", "sera"], "Ils seront.");
  fu(3, "Je ne ____ pas ma nationalité. (changer)", "changerai", ["changera", "changerez", "changeras"], "Je changerai.");
  fu(2, "Demain, nous ____ au marché. (aller)", "irons", ["allons", "ira", "irez"], "Futur de aller : nous irons.");
  fu(2, "L'année prochaine, tu ____ ton diplôme. (avoir)", "auras", ["aura", "aurai", "aurez"], "Tu auras.");
  fu(3, "Vous ____ riches un jour. (être)", "serez", ["serons", "seront", "sera"], "Vous serez.");
  fu(3, "Elle ____ à Paris l'été prochain. (venir)", "viendra", ["viendrai", "viendront", "viendrez"], "Elle viendra.");
  fu(4, "Quand j'aurai de l'argent, je ____ une maison. (acheter)", "achèterai", ["acheterai", "achèterons", "achètera"], "Futur de acheter : j'achèterai (avec è).");

  // 14 passé composé
  const pc = add("passe", "sample2020 / Addae H / Ike");
  pc(2, "Nous ____ les vacances en Grande-Bretagne.", "avons passé", ["sommes passé", "avons passées", "avons passés"], "Passer prend avoir ; pas d'accord avec vacances (COD après le verbe).");
  pc(1, "Haruna ____ de la viande. (vendre)", "a vendu", ["ont vendu", "avez vendre", "as vend"], "Il a vendu.");
  pc(1, "Ta maman ____ une tarte excellente. (préparer)", "a préparé", ["as préparé", "est préparée", "es préparée"], "Elle a préparé.");
  pc(2, "Votre fille n'a pas ____ bonjour. (dire)", "dit", ["dite", "dis", "dire"], "Dire prend avoir ; participe passé : dit.");
  pc(2, "Les enfants ____ complètement fatigués.", "sont arrivés", ["ont arrivé", "ont arrivés", "sommes arrivées"], "Arriver prend être : accord avec le sujet.");
  pc(1, "Pour venir, les étudiants ont pris le métro, puis ils ____ continué à pied.", "ont", ["as", "avons", "ai"], "Auxiliaire avoir, ils ont.");
  pc(1, "Les étudiants ____ plusieurs questions au professeur. (poser)", "ont posé", ["a posé", "sommes posés", "sont posés"], "Ils ont posé.");
  pc(2, "Hier soir, ils n'____ pas voulu sortir à cause de la pluie.", "ont", ["ai", "as", "a"], "Ils ont.");
  pc(1, "Nous ____ découvert un petit restaurant. (découvrir)", "avons", ["allons", "avez", "sommes"], "Découvrir prend avoir.");
  pc(2, "Mes frères ____ les mauvaises herbes. (couper)", "ont coupé", ["a coupé", "sont coupés", "coupent"], "Ils ont coupé.");
  pc(2, "Les touristes ____ dans le jardin public. (se promener)", "se sont promenés", ["sont promenés", "ont promenés", "se promènent"], "Verbe pronominal : être.");
  pc(1, "La jeune fille ____ le lait. (boire)", "a bu", ["a bois", "est bu", "as bu"], "Participe passé de boire : bu.");
  pc(1, "Vous ____ le film après le repas. (regarder)", "avez regardé", ["avez regardés", "êtes regardés", "regardez"], "Vous avez regardé.");
  pc(2, "Kofi, tu ____ pour la répétition de chorale ? (partir)", "es parti", ["as parti", "est parti", "a parti"], "Partir prend être ; tu es.");
  pc(2, "Est-ce que vous ____ le petit déjeuner ? (prendre)", "avez pris", ["avez prendu", "êtes prendu", "êtes pris"], "Participe de prendre : pris.");
  pc(2, "Il ____ hier soir. (pleuvoir)", "a plu", ["est plu", "a pleuvu", "pleut"], "Participe de pleuvoir : plu.");
  pc(2, "Samedi passé, nous ____ au marché. (aller)", "sommes allés", ["avons allés", "avez allés", "est allé"], "Aller prend être.");
  pc(2, "Avant-hier, vous ____ des tomates. (vendre)", "avez vendu", ["avons vendu", "as vendu", "ai vendu"], "Vous avez vendu.");
  pc(1, "Chez le charcutier, j'____ du jambon. (acheter)", "ai acheté", ["a acheté", "ont acheté", "suis acheté"], "J'ai acheté.");
  pc(2, "Bernard et Alexandre ____ un pique-nique. (manger)", "ont mangé", ["êtes mangé", "avez mangé", "sont mangés"], "Ils ont mangé.");
  pc(2, "Lucie ____ son amie. (téléphoner)", "a téléphoné", ["est téléphoné", "s'est téléphonée", "téléphone"], "Téléphoner prend avoir.");
  pc(3, "Abigaël (une fille) ____ au lycée le mois dernier. (entrer)", "est entrée", ["a entrée", "est entré", "avait entrée"], "Entrer prend être : accord au féminin.");
  pc(3, "Elles ____ à la maison. (rentrer)", "sont rentrées", ["ont rentré", "sont rentré", "est rentrées"], "Rentrer prend être : accord.");
  pc(4, "La lettre que j'ai ____ est importante. (écrire)", "écrite", ["écrit", "écrits", "écrire"], "Accord avec le COD placé avant : lettre (f.).");

  // 15 time expressions
  const tx = add("timex", "sample2020 / Ike");
  tx(1, "Le train de Pierre arrive ____ à 22 h 10.", "demain soir", ["hier", "la semaine dernière", "ce matin"], "Le présent annonce le futur.");
  tx(1, "____, ils vont acheter des raisins au marché !", "Demain", ["Hier", "Mercredi dernier", "Le mois dernier"], "Aller + infinitif : futur.");
  tx(1, "Je vais avoir 20 ans ____.", "demain", ["hier", "la semaine passée", "il y a un an"], "Futur proche.");
  tx(1, "____, j'ai regardé la télévision toute la nuit.", "Samedi dernier", ["Samedi prochain", "Dans deux jours", "Demain"], "Passé composé : dernier.");
  tx(1, "____ j'ai rencontré Jules au café.", "Hier soir", ["Demain", "Jeudi prochain", "Dans trois jours"], "Passé composé : hier.");
  tx(1, "____, je suis allé chez mes parents.", "La semaine dernière", ["La semaine prochaine", "Demain", "La prochaine fois"], "Passé.");
  tx(2, "Avant-hier signifie…", "il y a deux jours", ["dans deux jours", "hier", "la semaine dernière"], "Deux jours avant aujourd'hui.");
  tx(2, "Après-demain signifie…", "dans deux jours", ["il y a deux jours", "hier", "ce matin"], "Deux jours après aujourd'hui.");
  tx(2, "Nous allons en excursion ____.", "la semaine prochaine", ["la semaine dernière", "avant-hier", "le mois passé"], "Aller + infinitif : futur.");

  // 16 partitive articles
  const pa = add("partitif", "FC182 / sample2020 / Addae E / Ike");
  pa(1, "Les Belges mangent ____ pommes de terre.", "des", ["du", "de la", "de l'"], "Pommes de terre est pluriel : des.");
  pa(2, "Michel n'a pas ____ pain. Il faut lui en donner.", "de", ["du", "de la", "des"], "Après une négation : de.");
  pa(1, "Les Tremblay boivent ____ vin rouge.", "du", ["de la", "de l'", "des"], "Vin est masculin : du.");
  pa(2, "Daniel n'aime pas beaucoup ____ glace.", "la", ["de", "du", "de la"], "Après aimer, on emploie l'article défini.");
  pa(1, "Les adolescents aiment prendre ____ bière.", "de la", ["du", "des", "de l'"], "Bière est féminin : de la.");
  pa(1, "On achète ____ pain ici.", "du", ["de la", "de", "des"], "Pain est masculin : du.");
  pa(1, "Nous mangeons toujours ____ viande au restaurant Mardot.", "de la", ["de", "des", "du"], "Viande est féminin : de la.");
  pa(1, "Comme entrée, je veux ____ salade.", "de la", ["des", "de", "du"], "Salade est féminin : de la.");
  pa(2, "La fille n'a pas trouvé ____ espace dans la chambre.", "d'", ["de la", "du", "des"], "Négation + voyelle : d'.");
  pa(2, "Je voudrais un kilo ____ bœuf.", "de", ["du", "des", "de la"], "Après un mot de quantité : de.");
  pa(2, "Il n'y a pas ____ sucre dans le thé.", "de", ["du", "de la", "des"], "Négation : de.");
  pa(1, "Il y a ____ eau plate.", "de l'", ["de la", "du", "des"], "Devant une voyelle : de l'.");
  pa(1, "____ eau, s'il vous plaît.", "De l'", ["Du", "De la", "Des"], "Eau commence par une voyelle : de l'.");
  pa(2, "Kofi : Où est le fromage ? Ama : C'est dans le frigo. J'ai acheté assez ____ fromage hier.", "de", ["du", "de la", "le"], "Assez de + nom.");
  pa(1, "Vous voulez ____ lait dans votre café ?", "du", ["de la", "de l'", "des"], "Lait est masculin : du.");
  pa(2, "Ajoutez ____ haricots verts et ____ brocoli au potage.", "des / du", ["du / des", "de la / du", "de / de la"], "Haricots pluriel, brocoli masculin.");
  pa(2, "Cet hiver, il n'y a pas eu ____ neige.", "de", ["de la", "du", "des"], "Négation : de.");
  pa(2, "Jude vient de manger deux tablettes ____ chocolat.", "de", ["du", "des", "de la"], "Quantité + de.");
  pa(2, "Je ne peux pas bien marcher : j'ai ____ sable dans ma chaussure.", "du", ["de la", "des", "de"], "Sable est masculin.");
  pa(2, "Je ne bois pas ____ café.", "de", ["du", "de la", "des"], "Négation : de.");
  pa(1, "Tu veux ____ glace ?", "de la", ["du", "des", "de"], "Glace est féminin.");
  pa(1, "Alex boit ____ eau.", "de l'", ["du", "de la", "des"], "Eau → de l'.");
  pa(1, "Le matin, je mange ____ pain avec ____ confiture.", "du / de la", ["de la / du", "des / de", "de / des"], "Pain m., confiture f.");
  pa(2, "Michel et Anne n'ont pas ____ voiture.", "de", ["une", "de la", "la"], "Négation : pas de.");
  pa(2, "Les Français mangent ____ fromage et boivent ____ vin.", "du / du", ["de la / de la", "des / des", "de / de"], "Fromage m., vin m.");
  pa(1, "Mon frère n'aime pas ____ poisson.", "le", ["du", "de", "un"], "Après aimer : article défini.");
  pa(2, "En France, on produit ____ fromage, ____ vin et ____ pommes.", "du / du / des", ["de la / de la / de", "des / du / de", "du / de / de l'"], "Fromage m., vin m., pommes pl.");
  pa(2, "Nous avons besoin ____ eau.", "d'", ["de la", "du", "des"], "Avoir besoin de + eau.");

  // 17 quantities
  const qt = add("quant", "FC182 / sample2020 / Ike");
  qt(1, "Voici ____ biscuits.", "un paquet de", ["une tube de", "un litre de", "un pot de"], "Paquet de biscuits.");
  qt(1, "Avez-vous ____ confiture ?", "un pot de", ["une bouteille de", "une tablette de", "un litre de"], "Pot de confiture.");
  qt(1, "Donne-moi ____ vin rouge.", "une bouteille de", ["un morceau de", "une boîte de", "une plaquette de"], "Bouteille de vin.");
  qt(1, "J'achète ____ gâteau.", "un morceau de", ["une boîte de", "une plaquette de", "un litre de"], "Morceau de gâteau.");
  qt(1, "Nous voulons ____ œufs.", "une douzaine d'", ["une plaquette d'", "un pot d'", "une tablette d'"], "Douzaine d'œufs (12).");
  qt(1, "Je voudrais ____ lait.", "un litre de", ["une tablette de", "un tube de", "une tranche de"], "Litre de lait.");
  qt(1, "Je voudrais ____ chocolat.", "une tablette de", ["un litre de", "un pot de", "une douzaine de"], "Tablette de chocolat.");
  qt(1, "Je voudrais ____ beurre.", "une plaquette de", ["un litre de", "une douzaine de", "un tube de"], "Plaquette de beurre.");
  qt(1, "Je voudrais ____ jambon.", "une tranche de", ["un litre de", "une bouteille de", "un tube de"], "Tranche de jambon.");
  qt(1, "Il me faut ____ dentifrice.", "un tube de", ["un pot de", "une tranche de", "une douzaine de"], "Tube de dentifrice.");
  qt(2, "J'achète ____ pommes. (1 kg)", "un kilo de", ["une douzaine de", "un litre de", "un tube de"], "Un kilo de pommes.");

  // 18 food / shopping
  const fd = add("food", "Addae K / Ike / sample2020");
  fd(2, "Un client demande l'addition. Il dit :", "Je peux avoir l'addition ?", ["Je peux avoir la clé ?", "Je peux avoir la salle de bains ?", "Je peux avoir le petit déjeuner ?"], "Dans un restaurant, on paie l'addition.");
  fd(2, "En France, après avoir mangé le plat principal, nous prenons ____.", "le dessert", ["l'entrée", "les champignons", "le petit déjeuner"], "Entrée → plat → dessert.");
  fd(2, "Est-ce que vous mangez de la viande chez vous ? — Oui, nous ____ mangeons.", "en", ["la", "les", "le"], "En remplace de la viande.");
  fd(1, "Pour acheter du pain, on va à la ____.", "boulangerie", ["boucherie", "pharmacie", "librairie"], "Boulangerie → pain.");
  fd(1, "Pour acheter de la viande, on va à la ____.", "boucherie", ["pâtisserie", "bijouterie", "papeterie"], "Boucherie → viande.");
  fd(1, "Pour acheter des médicaments, on va à la ____.", "pharmacie", ["boucherie", "charcuterie", "librairie"], "Pharmacie.");
  fd(2, "Le matin, maman achète du pain à la ____.", "boulangerie", ["parfumerie", "fromagerie", "bijouterie"], "Du pain → boulangerie.");
  fd(1, "Le matin, on prend ____.", "le petit déjeuner", ["le dîner", "l'addition", "la clé"], "Le premier repas de la journée.");
  fd(2, "J'ai faim. Qu'est-ce que je fais ?", "Je mange.", ["Je dors.", "Je cours.", "Je lis."], "Faim → manger.");

  // 24 obligation / imperative
  const ob = add("obligation", "Addae I / Ike");
  ob(2, "Michael, il faut te ____ avant de dormir.", "doucher", ["douche", "douchez", "douches"], "Il faut + infinitif.");
  ob(2, "Il ne faut pas ____ les ordures dans la pelouse.", "jeter", ["jette", "jettent", "jetez"], "Il ne faut pas + infinitif.");
  ob(2, "Nous devons ____ aux règles du pays.", "obéir", ["obéissons", "obéissez", "obéissent"], "Devoir + infinitif.");
  ob(2, "Il est interdit de ____ pendant les examens.", "tricher", ["triche", "trichez", "triches"], "Interdit de + infinitif.");
  ob(2, "S'il vous plaît, Madame, est-ce que je peux ____ les fenêtres ?", "fermer", ["ferme", "fermez", "fermes"], "Pouvoir + infinitif.");
  ob(2, "James, il faut ____ les mains avant de manger.", "laver", ["lavez", "lave", "laves"], "Il faut + infinitif.");
  ob(2, "Il ne faut pas ____ sur la pelouse.", "marcher", ["marche", "marchons", "marchent"], "Il ne faut pas + infinitif.");
  ob(2, "Nous ____ les règles du campus. (respecter)", "respectons", ["respectez", "respectent", "respecter"], "Nous → -ons.");
  ob(2, "Il est interdit de ____ au campus.", "fumer", ["fume", "fumez", "fumes"], "Interdit de + infinitif.");
  ob(2, "S'il vous plaît, Monsieur, est-ce que je peux ____ les fenêtres ?", "ouvrir", ["ouvre", "ouvrez", "ouvres"], "Pouvoir + infinitif.");
  ob(3, "Eunice, ne ____ pas les aliments trop salés !", "mange", ["manges", "mangent", "manger"], "Impératif tu des verbes en -er : sans s.");
  ob(3, "Mes amis, ____ vos études au sérieux !", "prenez", ["prends", "prendre", "prennent"], "Impératif vous.");
  ob(2, "Madame Alice, ____ la question, s'il vous plaît !", "répétez", ["répétons", "répètes", "répètent"], "Impératif vous.");
  ob(3, "Kuuku, ne ____ pas trop aux jeux vidéo !", "joue", ["jouer", "jouons", "jouent"], "Impératif négatif tu : ne joue pas.");
  ob(2, "Nous avons un rendez-vous. ____ à l'heure !", "Soyez", ["Être", "Soyons", "Sois"], "Impératif vous de être : soyez.");
  ob(3, "Il ne faut pas toucher la radio. → ____", "Ne la touche pas !", ["Ne les touche pas !", "Ne le touche pas !", "Ne touche pas !"], "Radio est féminin : la.");
  ob(3, "Vous ne devez pas me regarder. → ____", "Ne me regardez pas !", ["Ne me regarde pas !", "Ne me regardons pas !", "Ne me regardes pas !"], "Impératif négatif vous.");
  ob(2, "Il est nécessaire de ____ avant de prendre ce médicament.", "manger", ["mangez", "manges", "mange"], "Nécessaire de + infinitif.");
  ob(2, "Il est permis d'____ son portable.", "apporter", ["apportez", "apportes", "apportent"], "Permis de + infinitif.");

  // 26 question words
  const qw = add("qwords", "FC182 / Pasco17");
  qw(1, "____ coûtent ces pommes ?", "Combien", ["Comment", "Qui", "Quelles"], "Prix → combien.");
  qw(1, "____ habitez-vous ?", "Où", ["Quand", "Qui", "Combien"], "Lieu → où.");
  qw(1, "____ vous appelez-vous ?", "Comment", ["Où", "Quand", "Combien"], "Nom → comment.");
  qw(1, "____ âge as-tu ?", "Quel", ["Quelle", "Quels", "Quoi"], "Âge est masculin.");
  qw(1, "____ heure est-il ?", "Quelle", ["Quel", "Quand", "Quoi"], "Heure est féminin.");
  qw(2, "____ est ton professeur de français ? — C'est Monsieur Mensah.", "Qui", ["Quand", "Combien", "Où"], "Personne → qui.");
  qw(2, "Pourquoi apprends-tu le français ?", "Parce que j'aime les nouvelles langues.", ["Depuis six mois.", "Oui, j'étudie le français.", "Non, je viens d'Italie."], "Pourquoi → parce que.", );
  qw(2, "Tu viens d'Espagne ? — Non, ____.", "je viens d'Italie", ["j'adore apprendre", "je suis de Kumasi hier", "il vient de Paris"], "Réponse cohérente.");
  qw(2, "Est-ce que tu apprends le français ? — Oui, ____.", "j'étudie le français depuis six mois", ["je viens d'Italie", "je m'appelle Nana", "il est professeur"], "Réponse cohérente.");
  qw(2, "Le matin, tu te lèves à quelle heure ?", "Je me lève à six heures.", ["Je vais au cinéma.", "Je m'appelle Kofi.", "J'habite à Accra."], "Heure → à six heures.");
  qw(2, "Après le petit déjeuner, où vas-tu ?", "Je vais à l'université.", ["Je mange du pain.", "Je me lève à six heures.", "Je m'appelle Kofi."], "Où → un lieu.");
  qw(2, "Où désirez-vous aller pendant les vacances ?", "Je désire aller au Burkina Faso.", ["Je désire un kilo de tomates.", "Je désire me lever tôt.", "Je désire une chambre."], "Où → un lieu.");
})(window.FR_ROWS);

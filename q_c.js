/* French question rows, part C: the town, directions, prepositions, transport, hotel, geography, writing tasks. Text rewrites of the picture questions. */
window.FR_ROWS = window.FR_ROWS || [];
(function (R) {
  const add = (t, src) => (d, s, c, w, e) => R.push([t, d, s, c, w, e || "", src]);

  // 19 places in town
  const tw = add("town", "FC182 / Addae F, K / Ike M");
  tw(1, "Pour se faire soigner, les malades vont ____.", "à l'hôpital", ["au parc", "au collège", "à la discothèque"], "Hôpital → soigner.");
  tw(1, "Pour prendre le train, on va ____.", "à la gare", ["au jardin public", "à la station-service", "au stade"], "Gare → train.");
  tw(1, "Pour réserver une chambre, on va ____.", "à l'hôtel", ["au garage", "au restaurant", "à la pâtisserie"], "Hôtel → chambre.");
  tw(1, "On peut se promener, se reposer, voir un peu de nature ____.", "au parc", ["à la piscine", "au gymnase", "à l'hôtel"], "Parc → nature.");
  tw(1, "Pour nager, il faut aller ____.", "à la piscine", ["au parc", "au gymnase", "à l'hôtel"], "Piscine → nager.");
  tw(1, "Pour acheter des livres, je vais ____.", "à la librairie", ["au restaurant", "à la bibliothèque", "au garage"], "Librairie = on achète ; bibliothèque = on emprunte.");
  tw(1, "Pour retirer de l'argent, on va ____.", "à la banque", ["au cinéma", "à la mairie", "au café"], "Banque.");
  tw(1, "Pour aller se faire couper les cheveux, on va ____.", "au salon de coiffure", ["au salon", "à la boutique", "au bureau de change"], "Salon de coiffure.");
  tw(1, "Nous envoyons des lettres et nous recevons aussi des paquets ____.", "à la poste", ["à la banque", "au bureau de tabac", "au marché"], "La poste.");
  tw(1, "Pour changer vos dollars, on va ____.", "au bureau de change", ["à la poste", "au marché", "au bureau de tabac"], "Bureau de change.");
  tw(1, "Pendant les examens, les étudiants vont souvent ____ pour lire des livres.", "à la bibliothèque", ["à la cantine", "à l'église", "à la librairie"], "Bibliothèque.");
  tw(1, "Les voleurs sont mis ____.", "en prison", ["à la gare", "à l'église", "au cimetière"], "En prison.");
  tw(1, "Il fait une course pour acheter du lait : il va ____.", "à l'épicerie", ["au champ", "au restaurant", "à l'église"], "Épicerie.");
  tw(1, "Pour faire des achats, je vais souvent ____.", "au marché", ["à l'hôpital", "au champ", "à l'église"], "Marché.");
  tw(1, "Ils ont réservé deux chambres avec vue sur la plage dans ____.", "un hôtel", ["un commissariat", "un palais", "un château"], "Hôtel.");
  tw(1, "Il faut aller ____ quand on est malade.", "à la clinique", ["à la maison", "à la mosquée", "au bureau"], "Clinique.");
  tw(1, "Le week-end, les Kodua prennent leur dîner ____.", "au restaurant", ["au cinéma", "à la banque", "au magasin"], "Restaurant.");
  tw(1, "Les étudiants sont allés faire une excursion ____ pour voir des animaux sauvages.", "au zoo", ["aux marchés", "au parc", "au laboratoire"], "Zoo.");
  tw(1, "Richard voyage au Canada. Où doit-il aller ?", "à l'aéroport", ["au bureau", "à la librairie", "à la bibliothèque"], "On prend l'avion à l'aéroport.");
  tw(1, "Les morts sont enterrés ____.", "au cimetière", ["en prison", "à la gare", "à l'église"], "Cimetière.");
  tw(1, "Nous allons ____ pour faire du sport.", "au stade", ["au commissariat", "à la plateforme", "au collège"], "Stade.");
  tw(1, "Nous allons ____ pour acheter des médicaments.", "à la pharmacie", ["à la boucherie", "à la charcuterie", "à l'hôpital"], "Pharmacie.");
  tw(1, "Les élèves peuvent acheter des crayons et du papier ____.", "à la papeterie", ["à la charcuterie", "au magasin de sport", "au salon"], "Papeterie.");
  tw(1, "Moi, je préfère prendre le train : je vais ____.", "à la gare", ["à la station", "à l'arrêt de bus", "à la rue"], "Gare.");
  tw(1, "Ce week-end, je vais ____ avec mes amis pour nager.", "à la piscine", ["au stade", "à la laverie", "au parc"], "Piscine.");
  tw(1, "Ma mère travaille ____ : elle change les dollars de ses clients.", "au bureau de change", ["à la poste", "au marché", "au bureau de tabac"], "Bureau de change.");
  tw(1, "La plupart des étudiants de première année à KNUST se logent ____.", "à la cité universitaire", ["à l'hôpital", "à la maison", "à l'hôtel"], "Résidence universitaire.");
  tw(2, "Pour acheter de la viande, il faut aller ____.", "à la boucherie", ["à la parfumerie", "à la bijouterie", "à la papeterie"], "Boucherie.");
  tw(2, "Pour acheter de la baguette et du pain, il faut visiter ____.", "la boulangerie", ["la boucherie", "la charcuterie", "la pharmacie"], "Boulangerie.");

  // 20 directions and signs
  const dr = add("directions", "FC182 / Addae D, J / Ike");
  dr(1, "Panneau : une flèche vers le haut. On dit :", "Allez tout droit !", ["Tournez à gauche !", "Tournez à droite !", "Allez en arrière !"], "Tout droit.");
  dr(1, "Panneau : une flèche qui tourne à droite. On dit :", "Tournez à droite !", ["Tournez à gauche !", "Allez tout droit !", "Faites demi-tour !"], "À droite.");
  dr(1, "Panneau : une flèche qui tourne à gauche. On dit :", "Tournez à gauche !", ["Tournez à droite !", "Continuez tout droit !", "Reculez !"], "À gauche.");
  dr(1, "On ne peut pas passer : « Accès interdit ». Le panneau dit :", "Accès interdit", ["Arrêt d'autobus", "Traversez la rue", "Stationnement autorisé"], "No entry = accès interdit.");
  dr(1, "Un grand P bleu avec un trait barré. Le panneau dit :", "Stationnement interdit", ["Il y a un parking ici", "Permission de stationner", "Il faut stationner ici"], "Interdit = forbidden.");
  dr(2, "Un panneau rond avec trois flèches en cercle. C'est :", "un rond-point", ["un carrefour", "un feu rouge", "un passage piéton"], "Rond-point = roundabout.");
  dr(2, "Un lieu où deux routes se croisent. C'est :", "un carrefour", ["un rond-point", "un pont", "une école"], "Carrefour = crossroads.");
  dr(1, "Des bandes blanches sur la route pour les piétons. C'est :", "un passage piéton", ["une école", "l'autoroute", "des feux"], "Passage piéton = zebra crossing.");
  dr(1, "Rouge, orange, vert : ce sont :", "des feux", ["des escaliers", "des rues", "des ponts"], "Les feux de signalisation.");
  dr(1, "On dit « Tournez à droite » à quelqu'un. Pour dire « on tourne à droite » avec nous :", "Tournons à droite !", ["Tournez à droite !", "Tourne à droite !", "Tournent à droite !"], "Impératif nous.");
  dr(2, "Pour aller à la gare : « Continuez tout droit, puis tournez à ____ au carrefour. »", "droite", ["la droite de", "gauche de", "droit"], "Tournez à droite (sans article).");
  dr(2, "Je t'attends ____. (un carrefour circulaire où les voitures tournent en rond)", "au rond-point", ["au pont", "aux feux", "au carrefour"], "Rond-point.");
  dr(2, "Pour aller au cinéma, prenez la troisième rue ____.", "à droite", ["droite de", "au droit", "du droit"], "La troisième rue à droite.");
  dr(2, "Au lieu de monter, je descends. Les escaliers : « ____ les escaliers ! »", "Descendez", ["Montez", "Traversez", "Tournez"], "Descendre = to go down.");
  dr(2, "Panneau : un piéton sur un escalier qui monte. On dit :", "Montez les escaliers !", ["Descendez les escaliers !", "Traversez au rond-point !", "Tournez à gauche !"], "Monter = to go up.");
  dr(2, "Pour aller à la bibliothèque française, par où passe-t-on ? « Pour aller ____ bibliothèque... »", "à la", ["au", "aux", "à l'"], "Bibliothèque est féminin : à la.");
  dr(2, "Est-ce que la boucherie est loin d'ici ? — ____", "Non, c'est à cinq minutes à pied.", ["Non, c'est très intéressant.", "Non, c'est impossible.", "Non, c'est interdit."], "Réponse cohérente.");
  dr(2, "Pour aller au cinéma, prenez la troisième ____ à droite.", "rue", ["rivière", "pont", "maison"], "Une rue.");

  // 21 prepositions of place
  const pp = add("prep", "FC182 / sample2020 / Addae N");
  pp(2, "L'hôpital est ____ du supermarché. (de l'autre côté de la rue)", "en face", ["sous", "dans", "au-dessus"], "En face de = opposite.");
  pp(1, "Le chat est sous la table, donc il est ____ la table.", "sous", ["sur", "devant", "dans"], "Sous = under.");
  pp(1, "Le livre est posé sur la table. Il est ____ la table.", "sur", ["sous", "dans", "derrière"], "Sur = on.");
  pp(1, "Le stylo est dans le sac. Il est ____ le sac.", "dans", ["sur", "devant", "à côté de"], "Dans = in.");
  pp(1, "Le garçon est devant la boîte. Il est ____ la boîte.", "devant", ["derrière", "dans", "sous"], "Devant = in front of.");
  pp(1, "La balle est cachée derrière la boîte. Elle est ____ la boîte.", "derrière", ["devant", "sur", "à côté de"], "Derrière = behind.");
  pp(1, "L'arbre est à ma gauche. Je suis ____ l'arbre.", "à droite de", ["à gauche de", "devant", "dans"], "Si l'arbre est à ma gauche, je suis à sa droite.");
  pp(1, "Le café est à droite de la banque. La banque est donc ____ du café.", "à gauche", ["à droite", "derrière", "devant"], "Inverse.");
  pp(2, "Le parc est entre la poste et l'école. Il est ____ la poste et l'école.", "entre", ["devant", "sous", "chez"], "Entre = between.");
  pp(2, "L'école est à côté de l'église. L'école est ____ l'église.", "près de", ["sous", "dans", "loin de"], "À côté de ≈ près de.");
  pp(2, "La banque est loin de l'hôpital, donc elle n'est pas ____ l'hôpital.", "près de", ["loin de", "devant", "entre"], "Loin ≠ près.");

  // 22 transport
  const ts = add("transport", "sample2020 / Addae C, M");
  ts(1, "Je me rends au bureau ____ voiture.", "en", ["de", "sur", "à"], "En voiture.");
  ts(1, "Michel n'a pas de bicyclette, alors il va à l'école ____ pied.", "à", ["en", "par", "sur"], "À pied.");
  ts(1, "Pour aller au supermarché très vite, il faut y aller ____ autobus.", "en", ["à", "sur", "de"], "En autobus.");
  ts(1, "Il est possible de voyager de Londres à Paris ____ train.", "en", ["par", "dans", "à"], "En train.");
  ts(1, "Ceux qui habitent au bord de la rivière voyagent normalement ____ bateau.", "en", ["sur", "au", "à"], "En bateau.");
  ts(1, "Pour aller en France, il faut partir ____ avion.", "en", ["à", "dans", "au"], "En avion.");
  ts(2, "Au nord du Ghana, les rois montent ____ cheval pendant les fêtes.", "à", ["en", "sur", "par"], "À cheval.");
  ts(1, "Théophile n'a pas de moto, il va ____ vélo.", "à", ["en", "par", "sur"], "À vélo.");
  ts(2, "Je suis allée à la bibliothèque en ____.", "taxi", ["cheval", "vélo", "pieds"], "On dit en taxi, à cheval, à vélo, à pied.");
  ts(1, "Il a deux roues et un moteur. C'est :", "une moto", ["un vélo", "une voiture", "un bateau"], "Moto = motorbike.");
  ts(1, "Il vole dans le ciel. C'est :", "un avion", ["un train", "un bus", "un bateau"], "Avion.");
  ts(1, "Il roule sur des rails. C'est :", "un train", ["un avion", "un vélo", "un bateau"], "Train.");
  ts(1, "Il transporte les malades à l'hôpital. C'est :", "une ambulance", ["un bateau", "un train", "une moto"], "Ambulance.");
  ts(1, "Il a deux roues et des pédales. C'est :", "un vélo", ["une moto", "une voiture", "un bus"], "Vélo.");
  ts(1, "Il transporte beaucoup de passagers en ville. C'est :", "un autobus", ["un avion", "une moto", "un vélo"], "Autobus.");

  // 23 hotel
  const ht = add("hotel", "sample2020 / Ike C / Addae J");
  ht(1, "Ma ____ est le 25 novembre. (le jour où je pars)", "date de départ", ["chambre", "salle de bains", "clé"], "Date de départ.");
  ht(1, "Donnez-moi la ____ de la chambre n° 542.", "clé", ["date de départ", "salle de bains", "petit déjeuner"], "Clé = key.");
  ht(1, "Le ____ complet coûte 30 cedis.", "petit déjeuner", ["clé", "chambre", "date de départ"], "Petit déjeuner.");
  ht(1, "Je voudrais une chambre avec ____.", "salle de bains", ["date de départ", "avoir", "petit déjeuner"], "Salle de bains.");
  ht(2, "Je peux ____ l'addition ?", "avoir", ["date de départ", "salle de bains", "clé"], "Je peux avoir…");
  ht(2, "Il y a combien de chambres au premier étage ?", "Au premier étage, il y en a quatre.", ["Au premier étage, on voit les chambres.", "Au premier étage, nous avons un grand restaurant.", "Arrivée au premier étage, il y a un marché."], "En remplace de chambres.");
  ht(2, "J'ai besoin d'une chambre pour deux personnes. Est-ce qu'il y en a ?", "Oui, une chambre ? Il y en a.", ["Non, je veux dormir.", "Oui, une chambre, il y a beaucoup.", "Si, une chambre, il y a."], "Il y en a = there are some.");
  ht(1, "Comment est la chambre ?", "C'est très confortable.", ["C'est une petite affaire.", "Ce n'est pas facile.", "Ce n'est rien."], "Description de la chambre.");
  ht(2, "Combien coûte une chambre par nuit ?", "Ça coûte cent cedis.", ["Ça coûte très cher.", "Ça va durer.", "Ça, c'est bon."], "Réponse avec un prix.");
  ht(2, "Dans le salon, il y a…", "un canapé et des fauteuils", ["un lit et des oreillers", "un four et une cuisinière", "une douche et un lavabo"], "Salon = living room.");
  ht(2, "Comment peut-on arriver au troisième étage ?", "On utilise les escaliers.", ["On utilise la voiture.", "On utilise les clés.", "On utilise la télévision."], "Escaliers ou ascenseur.");
  ht(2, "Voici votre clé. La chambre est ____.", "au troisième étage", ["en premier étage", "à la deuxième étage", "des derniers étages"], "Au + ordinal masculin.");
  ht(2, "Est-ce que le petit déjeuner est compris dans le prix de ____ ?", "la chambre", ["le garage", "le vestibule", "le rez-de-chaussée"], "La chambre.");
  ht(1, "Kofi prépare son repas dans ____.", "la cuisine", ["la voiture", "la chambre", "la salle de bains"], "Cuisine.");
  ht(1, "Chaque jour, je prends ma douche dans ____.", "la salle de bains", ["les chambres", "le salon", "la cuisine"], "Salle de bains.");
  ht(1, "Nous mangeons dans ____.", "la salle à manger", ["la salle de bains", "le garage", "la chambre"], "Salle à manger.");
  ht(2, "Dans un bâtiment où l'on trouve des étudiants, c'est :", "une résidence", ["un hôpital", "un studio", "un hôtel"], "Résidence universitaire.");
  ht(2, "Dans ma maison, la salle de séjour se trouve ____ milieu du bâtiment.", "au", ["du", "de le", "en"], "À + le = au.");

  // 25 geography
  const ge = add("geo", "FC182 / Addae");
  ge(1, "Quel pays se trouve au nord du Ghana ?", "Le Burkina Faso", ["Le Togo", "La Côte d'Ivoire", "Le Nigeria"], "Burkina Faso au nord.");
  ge(1, "Le Ghana est à l'ouest du ____.", "Togo", ["Burkina Faso", "Nigeria", "Mali"], "À l'est du Ghana : le Togo.");
  ge(1, "À l'est du Ghana, c'est ____.", "le Togo", ["la Côte d'Ivoire", "le Bénin", "le Sénégal"], "Le Togo.");
  ge(1, "À l'ouest du Ghana, c'est ____.", "la Côte d'Ivoire", ["le Bénin", "le Mali", "le Sénégal"], "Côte d'Ivoire.");
  ge(2, "Entre le Bénin et le Ghana, il y a ____.", "le Togo", ["le Burkina", "la Côte d'Ivoire", "le Nigeria"], "Le Togo est entre le Ghana et le Bénin.");
  ge(2, "Le Nigeria est à l'est du ____.", "Bénin", ["Ghana", "Togo", "Burkina Faso"], "Le Bénin borde le Nigeria à l'ouest.");
  ge(1, "La capitale du Ghana est ____.", "Accra", ["Kumasi", "Lomé", "Abidjan"], "Accra.");
  ge(1, "La capitale du Togo est ____.", "Lomé", ["Accra", "Cotonou", "Ouagadougou"], "Lomé.");
  ge(1, "La capitale de la Côte d'Ivoire (administrative) est ____.", "Yamoussoukro", ["Accra", "Dakar", "Bamako"], "Yamoussoukro (Abidjan est la plus grande ville).");
  ge(1, "La capitale du Burkina Faso est ____.", "Ouagadougou", ["Bamako", "Dakar", "Niamey"], "Ouagadougou.");
  ge(2, "Pendant les vacances, je vais au Burkina Faso. Le Burkina est un pays ____.", "d'Afrique de l'Ouest", ["d'Europe", "d'Amérique", "d'Asie"], "Afrique de l'Ouest.");

  // 27 writing / dialogue
  const wr = add("writing", "GESA21 / Pasco17");
  wr(1, "L'homme : Bonjour Madame, comment vous ____ ?", "appelez-vous", ["appelles-tu", "vous appelle", "m'appelle"], "Vouvoiement : vous appelez-vous.");
  wr(1, "La femme : Je suis Helena Brefo. Et vous ? — L'homme : Je m'appelle Francis. Quel âge a votre fils ? — La femme : ____.", "Il a douze ans.", ["Il est douze.", "J'ai douze ans.", "Il a un frère."], "L'âge avec avoir.");
  wr(1, "L'homme : Où habitez-vous ? — La femme : ____.", "J'habite à Accra.", ["Je m'appelle Accra.", "J'ai Accra.", "Il habite Accra."], "Réponse à la 1re personne.");
  wr(2, "L'homme : Quel est votre numéro de téléphone ? — La femme : ____.", "Mon numéro de téléphone est le 020 14 16 47.", ["J'ai quarante ans.", "Je suis téléphone.", "Elle habite au numéro 5."], "Réponse avec le numéro.");
  wr(2, "Vous vous appelez comment ?", "Je m'appelle Kofi.", ["Je suis dix ans.", "Il s'appelle Kofi.", "Tu t'appelles Kofi."], "1re personne.");
  wr(2, "Vous êtes de quelle nationalité ?", "Je suis ghanéen.", ["J'ai ghanéen.", "Il est ghanéen.", "Je vais ghanéen."], "Je suis + nationalité.");
  wr(2, "Quelle est votre situation familiale ?", "Je suis marié.", ["Je suis étudiant.", "J'habite à Accra.", "Je m'appelle Kofi."], "Situation familiale = marié / célibataire.");
  wr(1, "Quelle est votre profession ?", "Je suis enseignant.", ["J'ai vingt ans.", "J'habite à Accra.", "Je suis ghanéen."], "Profession.");
  wr(1, "Je m'appelle Kofi. — ____ !", "Enchanté", ["Merci", "Au revoir", "Pardon"], "Enchanté = nice to meet you.");
  wr(2, "Monsieur, la poste, s'il ____ plaît ? (où est la poste)", "vous", ["te", "nous", "ils"], "S'il vous plaît.");
  wr(2, "Je suis né ____ 1957.", "en", ["à", "dans", "de"], "En + année.");
  wr(2, "Bonjour, je veux ____ un kilo de tomates, s'il vous plaît.", "acheter", ["achète", "achetez", "achetons"], "Vouloir + infinitif.");
  wr(2, "Donne-moi ton stylo, s'il ____ plaît.", "te", ["vous", "nous", "se"], "S'il te plaît (tutoiement).");
  wr(1, "Je vais chez le boulanger pour acheter du ____.", "pain", ["café", "fromage", "lait"], "Boulanger → pain.");
  wr(1, "Tu ne comprends pas la leçon, Jacques ? — ____, je ne comprends pas.", "Non", ["Oui", "Si", "Peut-être"], "Réponse négative.");
})(window.FR_ROWS);

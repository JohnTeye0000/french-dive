/* French question rows, part A: identity, nationality, jobs, description, reading, translation, spelling, family, numbers, months.
   Row = [topic, difficulty 1-5, stem, correct option, [wrong options], explanation, source]. Correct is listed first; the game shuffles. */
window.FR_ROWS = window.FR_ROWS || [];
(function (R) {
  const P = "J'ai 15 ans et je voudrais correspondre avec un garçon ou une fille de mon âge. Je m'appelle Guadalupe Castillo. J'habite à Paris en France mais je viens du Mexique. J'ai deux grands frères et une petite sœur. Nous habitons dans une jolie maison avec mes grands-parents. Mon père est professeur de français et ma mère travaille dans un grand hôtel. J'apprends le français au collège et aussi à la maison avec mon père. J'aime le sport, la musique anglaise et mexicaine. J'ai visité l'Europe à Noël, avec mes parents. Je connais un peu Londres et Madrid.";
  const VF = ["Vrai", "Faux", "On ne peut pas savoir"];
  const vf = (d, s, ans, why) => { const w = VF.filter(x => x !== ans); R.push(["reading", d, P + "\n\n" + s, ans, w, why, "FC181 / Pasco17"]); };
  vf(1, "Elle est française.", "Faux", "Elle habite à Paris mais elle vient du Mexique.");
  vf(1, "Son père ne travaille pas.", "Faux", "Son père est professeur de français.");
  vf(2, "Elle habite une petite maison.", "On ne peut pas savoir", "Le texte dit « une jolie maison », pas sa taille.");
  vf(1, "Elle a deux grands frères.", "Vrai", "« J'ai deux grands frères et une petite sœur. »");
  vf(2, "Elle n'aime pas le sport.", "Faux", "« J'aime le sport. »");
  vf(2, "Sa mère travaille dans un hôtel.", "Vrai", "« Ma mère travaille dans un grand hôtel. »");
  vf(2, "Elle connaît un peu Londres et Madrid.", "Vrai", "« Je connais un peu Londres et Madrid. »");
  vf(3, "Elle a visité l'Europe en été.", "Faux", "Elle a visité l'Europe à Noël.");
  vf(3, "Elle apprend le français seulement à la maison.", "Faux", "Elle l'apprend au collège et à la maison.");
  vf(3, "Elle a un chien.", "On ne peut pas savoir", "Le texte ne parle pas d'animaux.");

  const PR = "Maame Abena vend des légumes au marché. Les carottes coûtent 5 cedis le paquet, 500 g de choux coûtent 7 cedis, un kilo de haricots verts coûte 10 cedis, le petit plateau de tomates coûte 20 cedis et le brocoli coûte 5 cedis. Adiza va acheter deux paquets de carottes.";
  const pr = (d, s, ans, w, why) => R.push(["reading", d, PR + "\n\n" + s, ans, w, why, "Addae G"]);
  pr(1, "Combien coûtent les haricots verts (1 kg) ?", "Dix cedis", ["Cinq cedis", "Sept cedis", "Trois cedis"], "Un kilo de haricots verts coûte 10 cedis.");
  pr(2, "Quel est le prix de deux paquets de carottes ?", "10 cedis", ["5 cedis", "15 cedis", "7 cedis"], "2 × 5 = 10 cedis.");
  pr(1, "Quel est le prix d'un petit plateau de tomates ?", "Vingt cedis", ["Quinze cedis", "Dix cedis", "Cinq cedis"], "Le petit plateau coûte 20 cedis.");
  pr(3, "Le brocoli, 500 g de choux et un paquet de carottes font…", "17 cedis", ["12 cedis", "15 cedis", "16 cedis"], "5 + 7 + 5 = 17 cedis.");
  pr(1, "Combien coûtent 500 g de choux ?", "Sept cedis", ["Six cedis", "Huit cedis", "Dix cedis"], "500 g de choux coûtent 7 cedis.");
  pr(1, "Adiza va acheter combien de paquets de carottes ?", "Deux", ["Un", "Trois", "Quatre"], "« deux paquets de carottes ».");
  R.push(["qwords", 1, "Comment demander le prix ?", "Combien ça coûte ?", ["Comment tu t'appelles ?", "Quand ?", "Pourquoi ?"], "Combien + coûter pour demander un prix.", "Addae G"]);
  R.push(["qwords", 1, "Quelle question demande le prix ?", "C'est combien ?", ["Quelle est ta nationalité ?", "Combien de sœurs avez-vous ?", "Vous en voulez combien ?"], "« C'est combien ? » demande le prix.", "Addae G"]);

  // 1 identity
  const id = (d, s, c, w, e, src) => R.push(["ident", d, s, c, w, e, src || "FC181"]);
  id(1, "Bonjour. Je ____ Raji.", "suis", ["es", "sommes", "vais"], "je + suis (être).");
  id(1, "Je ____ Mateo, et vous ?", "suis", ["es", "vais", "sommes"], "je + suis (être).");
  id(1, "Je ____ Yaw. (s'appeler)", "m'appelle", ["m'appellez", "t'appelle", "s'appelle"], "je m'appelle.");
  id(1, "Oh là là ! Comment ____ votre professeur ?", "s'appelle", ["m'appelle", "t'appelle", "s'appelles"], "Il / elle s'appelle (3e personne).");
  id(2, "Enchanté. Vous ____ étudiant ici ?", "êtes", ["étez", "été", "es"], "vous êtes.");
  id(2, "Et vos amis, ils ____ ici aussi ?", "sont", ["suis", "sommes", "ont"], "ils sont (être).");
  id(2, "Oui, ____ sommes des étudiants à KNUST.", "nous", ["vous", "ils", "tu"], "sommes va avec nous.");
  id(2, "Oui, ____ sommes tous en deuxième année.", "nous", ["vous", "ils", "elle"], "sommes → nous.");
  id(1, "Oui, mes amis et moi ____ à Paris.", "sommes", ["sont", "est", "êtes"], "nous / mes amis et moi → sommes.");
  id(1, "Comment t'appelles-tu ? Je ____ Kofi.", "m'appelle", ["t'appelle", "s'appelle", "appelle"], "Réponse à la première personne.");
  id(2, "____ s'appelle Monsieur Bovary.", "Il", ["Je", "Nous", "Tu"], "Troisième personne du singulier.");
  id(2, "Qu'est-ce que vous faites dans la vie ? Je suis ____.", "étudiant", ["enchanté", "français", "grand"], "On répond par une profession.");
  id(1, "Je suis ____ de faire votre connaissance.", "enchanté", ["étudiant", "français", "grand"], "Formule de politesse.");
  id(2, "Je ____ toujours en classe à l'heure. (aller)", "vais", ["vas", "aller", "prends"], "je vais (aller).");
  id(2, "Quel est ton numéro de téléphone ? Réponse :", "Mon numéro de téléphone est le 020 14 16 47.", ["Mon nom est Kofi.", "J'habite à Accra.", "J'ai vingt ans."], "Quel est ton numéro → réponse avec le numéro.", "GESA21");
  id(1, "Vous vous appelez comment ?", "Je m'appelle Helena.", ["J'ai dix ans.", "Je suis de Kumasi.", "Je suis étudiante."], "On donne son nom.", "GESA21");
  id(2, "Tu as vu mes ____ ? Je ne vois pas bien sans elles.", "lunettes", ["journal", "clé", "adresse"], "On les porte pour mieux voir.", "GESA21");
  id(2, "Ton ____, c'est bien le 04 75 12 12 ?", "numéro de téléphone", ["nom", "adresse", "âge"], "Une suite de chiffres.", "FC181");
  id(2, "Voici mon ____. Elle habite à Cannes.", "amie", ["grand-père", "grand-mère", "cousin"], "Elle → féminin.", "GESA21");
  id(2, "Quelle est ta ____ ? (nationalité : question)", "nationalité", ["profession", "adresse", "heure"], "On demande d'où on vient.", "GESA21");

  // 2 nationalities
  const na = (d, s, c, w, e) => R.push(["nation", d, s, c, w, e || "Accord de la nationalité avec le genre et le nombre.", "FC181"]);
  na(1, "Je suis une femme et je viens du Japon. Je suis ____.", "japonaise", ["japonie", "japonois", "japanese"], "Féminin : japonaise.");
  na(1, "Je viens des États-Unis. Je suis (femme) ____.", "américaine", ["américan", "america", "américain"], "Américaine au féminin.");
  na(1, "Je viens de l'Allemagne. Je suis (homme) ____.", "allemand", ["allemagne", "alemand", "allemane"], "Allemand / allemande.");
  na(1, "Budu vient du Ghana. Il est donc ____.", "ghanéen", ["ghanéenne", "ghanaien", "ghanaeen"], "Masculin : ghanéen.");
  na(1, "Ama vient du Canada. Elle est ____.", "canadienne", ["canadien", "canadeinne", "canaadienne"], "Féminin : canadienne.");
  na(1, "Solomon est né à Londres. Il est ____.", "anglais", ["anglaise", "anglophonie", "anglias"], "Masculin : anglais.");
  na(1, "Je suis née au Togo. Je suis donc ____.", "togolaise", ["togoanne", "togolese", "togolais"], "Féminin : togolaise.");
  na(1, "Vous êtes né en Espagne. Vous êtes ____.", "espagnol", ["espagna", "espagnique", "epagnole"], "Masculin : espagnol.");
  na(2, "Mohammed et Razac viennent du Maroc. Ils sont ____.", "marocains", ["marocain", "marocaines", "maroqains"], "Pluriel masculin : marocains.");
  na(2, "Ce fromage est de France. Ce fromage est ____.", "français", ["française", "françoise", "french"], "Fromage est masculin : français.");
  na(2, "Le Sénégal : un homme de là-bas est ____.", "sénégalais", ["sénégalien", "sénégalien", "sénégalaise"], "Sénégalais / sénégalaise.", "GESA21");
  na(2, "La Côte d'Ivoire : une femme de là-bas est ____.", "ivoirienne", ["ivoirien", "ivoirais", "ivoirane"], "Ivoirien / ivoirienne.");
  na(2, "Le Burkina Faso : un homme de là-bas est ____.", "burkinabé", ["burkinien", "burkinais", "burkinan"], "Burkinabé est invariable (même mot pour un homme et une femme).");
  na(2, "Le Maroc : une femme de là-bas est ____.", "marocaine", ["marocain", "marocane", "marocan"], "Marocain / marocaine.");
  na(2, "Le Tchad : un homme de là-bas est ____.", "tchadien", ["tchadais", "tchadan", "tchadois"], "Tchadien / tchadienne.");
  na(2, "Le Vietnam : une femme de là-bas est ____.", "vietnamienne", ["vietnamien", "vietnamaise", "vietnamane"], "Vietnamien / vietnamienne.");
  na(2, "La Tunisie : un homme de là-bas est ____.", "tunisien", ["tunisais", "tunisan", "tunisois"], "Tunisien / tunisienne.");
  na(2, "L'Espagne : une femme de là-bas est ____.", "espagnole", ["espagnol", "espagnale", "espagnoise"], "Espagnol / espagnole.");
  na(3, "La Guinée-Bissau : un homme de là-bas est ____.", "bissau-guinéen", ["guinéen-bissau", "bissauais", "guinéais"], "Bissau-guinéen / bissau-guinéenne.");
  na(3, "La Guinée équatoriale : une femme de là-bas est ____.", "équato-guinéenne", ["équatorienne", "guinéenne-équatoriale", "équatoguinéen"], "Équato-guinéen / équato-guinéenne.");

  // 3 jobs
  const jb = (d, s, c, w, e, src) => R.push(["jobs", d, s, c, w, e, src || "FC181 / Pasco17"]);
  jb(1, "Le ____ est passé. Il y a une lettre pour vous.", "facteur", ["professeur", "coiffeur", "boucher"], "Le facteur distribue le courrier.");
  jb(1, "Mon ____ fait un pain excellent.", "boulanger", ["boucher", "plombier", "épicier"], "Le boulanger fait le pain.");
  jb(1, "J'ai laissé ma voiture dans le garage Asafo. Le ____ va la réparer.", "mécanicien", ["plombier", "pharmacien", "écrivain"], "Le mécanicien répare les voitures.");
  jb(1, "Mon frère est ____. Il écrit pour un journal.", "journaliste", ["pilote", "écrivain", "pompier"], "Il écrit dans un journal → journaliste.");
  jb(2, "Elle répare les tuyaux d'eau. Elle est ____.", "plombière", ["pompier", "coiffeuse", "infirmière"], "Plombier / plombière.");
  jb(1, "Ma sœur travaille dans un hôpital. Elle est ____.", "infirmière", ["professeure", "boulangère", "pharmacienne"], "À l'hôpital → infirmière.", "GESA21");
  jb(1, "Mme Green travaille à l'université. Elle a beaucoup d'étudiants. Elle est ____.", "professeure", ["médecin", "avocate", "pilote"], "Elle enseigne.", "GESA21");
  jb(1, "Vous étudiez le français. Vous êtes ____.", "étudiant", ["professeur", "médecin", "ingénieur"], "Celui qui étudie → étudiant.", "GESA21");
  jb(2, "Bob et Joe réparent les voitures. Ils sont ____.", "mécaniciens", ["plombiers", "pharmaciens", "écrivains"], "Pluriel : mécaniciens.", "GESA21");
  jb(1, "Madame Dupont travaille dans une pharmacie. Elle est ____.", "pharmacienne", ["pharmacien", "coiffeuse", "épicière"], "Féminin de pharmacien.", "GESA21");
  jb(1, "Marie a mal aux dents. Elle va chez le ____.", "dentiste", ["coiffeur", "boucher", "facteur"], "Le dentiste soigne les dents.", "GESA21");
  jb(2, "Qui fait les coupes de cheveux ?", "Le coiffeur", ["Le boucher", "Le facteur", "Le plombier"], "Coiffeur / coiffeuse.");
  jb(2, "Une ____ de ménage nettoie la maison.", "femme", ["homme", "monsieur", "fille"], "femme de ménage est l'expression correcte.", "FC181");
  jb(2, "Le médecin travaille à ____.", "l'hôpital", ["la boulangerie", "la gare", "la poste"], "Le médecin soigne les malades.", "FC181");

  // 4 description
  const ds = (d, s, c, w, e) => R.push(["descr", d, s, c, w, e, "FC181 / GESA21"]);
  ds(1, "Choisissez la phrase correcte.", "Elle est brune.", ["Elle est brun.", "Il est brune.", "Elle est bruns."], "Elle → brune (féminin).");
  ds(1, "Choisissez la phrase correcte.", "Elle porte des lunettes.", ["Elle portent des lunettes.", "Il portent les lunettes.", "Elle porte la lunettes."], "Elle porte ; lunettes est pluriel → des.");
  ds(2, "Choisissez la phrase correcte.", "Ses cheveux sont longs.", ["Ses cheveux sont longe.", "Ses cheveux est longe.", "Ses cheveux est longs."], "Pluriel : sont longs.");
  ds(2, "Choisissez la phrase correcte.", "Elle a de grands yeux.", ["Elle a des grands yeux.", "Elle a de grand yeux.", "Elle a de grandes yeux."], "Devant un adjectif pluriel : de grands yeux.");
  ds(2, "Choisissez la phrase correcte.", "Il a une barbe et une moustache.", ["Il a un barbe et un moustache.", "Il a une barbe et un moustache.", "Il a de barbe et de moustache."], "Barbe et moustache sont féminins.");
  ds(2, "Choisissez la phrase correcte.", "Il porte une chemise blanche.", ["Il porte une chemise blanc.", "Il porte un chemise blanc.", "Il porte une blanche chemise."], "Chemise est féminin → blanche, après le nom.");
  ds(2, "Choisissez la phrase correcte.", "Ses oreilles sont bleues.", ["Ses oreilles sont bleu.", "Ses oreilles sont bleus.", "Ses oreilles sont bleue."], "Féminin pluriel : bleues.");
  ds(2, "Choisissez la phrase correcte.", "Elle est âgée.", ["Elles est âgée.", "Elle est âgé.", "Elle est agé."], "Féminin : âgée.");
  ds(2, "Choisissez la phrase correcte.", "Elle porte une jupe noire.", ["Elle porte une jupe noirs.", "Elles portent une jupe noirs.", "Elle portent une jupe noire."], "Jupe est féminin singulier → noire.");
  ds(2, "Choisissez la phrase correcte.", "Une fille souriante", ["Une fille souriant", "Une souriante fille", "Une souriant fille"], "L'adjectif s'accorde et se place après le nom.");
  ds(2, "Laura porte une jupe ____. (rouge)", "rouge", ["rouges", "rougue", "rougée"], "Rouge est invariable au féminin.", );
  ds(3, "William et Thierry portent des chemises ____. (bleu)", "bleues", ["bleu", "bleue", "bleus"], "Chemises est féminin pluriel.");
  ds(3, "Roger porte un pantalon ____. (vert)", "vert", ["verte", "verts", "vertes"], "Pantalon est masculin singulier.");

  // 6 translation
  const tr = (d, s, c, w, e, src) => R.push(["transl", d, s, c, w, e || "", src || "FC181"]);
  tr(1, "Comment allez-vous ?", "How are you?", ["Do you speak French?", "I don't know.", "Leave me alone."], "Formule de politesse.");
  tr(1, "Très bien, merci.", "Very well, thanks.", ["Excuse me.", "How are you?", "Leave me alone."], "");
  tr(1, "Nous aimons les jeux vidéo.", "We like video games.", ["You like video games.", "They love video games.", "You like videos."], "Nous = we.");
  tr(2, "Les enfants écoutent de la musique deux fois par jour.", "The children listen to music twice a day.", ["The children count music two times a day.", "Children have two music lessons a day.", "The children love two kinds of music."], "Deux fois par jour = twice a day.");
  tr(2, "Moi, je déteste la natation.", "As for me, I don't like swimming.", ["As for me, I like swimming.", "Me, I detest the nation.", "As for me, I dislike nutrition."], "Détester = to hate; natation = swimming.");
  tr(2, "Avez-vous une chambre libre pour cette nuit avec petit déjeuner ?", "Do you have a free room for tonight with breakfast?", ["Do you have a free breakfast with a room this night?", "Will you free the room tonight?", "Do you want a room with free breakfast?"], "Une chambre libre = a vacant room.", "FC182");
  tr(2, "120 euros pour une chambre à deux lits.", "120 euros for a room with two single beds.", ["120 euros for two single rooms.", "120 euros for a single room with a bed.", "120 euros for two bedrooms."], "Chambre à deux lits = twin room.", "FC182");
  tr(2, "À quelle heure servez-vous le petit déjeuner ?", "What time do you serve breakfast?", ["Within which period do you serve breakfast?", "Do you want to serve breakfast?", "When did you serve breakfast?"], "À quelle heure = at what time.", "FC182");
  tr(2, "Bien sûr, Madame, au dernier étage, avec vue sur la tour Eiffel.", "Of course, Madam, on the top floor with a view of the Eiffel Tower.", ["Sure Madam, last floor with view over the Eiffel Tower.", "On course, top floor, Eiffel Tower included.", "Of course Madam, the first floor facing the Eiffel Tower."], "Dernier étage = top floor.", "FC182");
  tr(1, "D'accord, pouvez-vous monter mes bagages ?", "OK, can you take my luggage up?", ["OK, is my luggage going up?", "I agree that you take my luggage.", "I agree, my luggage is going up."], "Pouvez-vous = can you.", "FC182");
  tr(1, "C'est vrai, c'est trop bruyant.", "It is true, it is too noisy.", ["It is true, it is too beautiful.", "It is true, it is too brilliant.", "It is true, it is too dark."], "Bruyant = noisy.", "FC182");
  tr(2, "Je voudrais une chambre pour une nuit.", "I would like a room for one night.", ["I want to sleep in the room all day.", "I'm looking for the night.", "I want a free breakfast."], "", "FC182");
  tr(2, "Nous arrivons à sept heures.", "We are arriving at seven o'clock.", ["We are leaving at seven.", "We start at seven.", "We are coming in seven hours."], "Arriver = to arrive.", "FC182");

  // 7 spelling
  const sp = (d, w, c, wr) => R.push(["spell", d, "Quelle lettre manque ? " + w, c, wr, "Orthographe du mot complet.", "FC181"]);
  sp(1, "Pr__senter", "é", ["e", "è", "a"]);
  sp(2, "Fran__ais", "ç", ["c", "s", "ss"]);
  sp(2, "T__te (la partie du corps)", "ê", ["e", "é", "a"]);
  sp(2, "Co__sin", "u", ["o", "e", "a"]);
  sp(2, "Secr__taire", "é", ["e", "è", "a"]);
  sp(1, "__tre (to be)", "ê", ["é", "e", "a"]);

  // 8 family
  const fm = (d, s, c, w, e, src) => R.push(["family", d, s, c, w, e || "", src || "GESA21"]);
  fm(1, "Le fils de ma sœur est mon ____.", "neveu", ["oncle", "cousin", "frère"], "Neveu = nephew.");
  fm(1, "La femme de mon frère est ma ____.", "belle-sœur", ["tante", "cousine", "grand-mère"], "Belle-sœur = sister-in-law.");
  fm(2, "Le fils de mon fils est mon ____.", "petit-fils", ["neveu", "cousin", "beau-frère"], "Petit-fils = grandson.");
  fm(2, "Le père de mon mari est mon ____.", "beau-père", ["grand-père", "oncle", "beau-frère"], "Beau-père = father-in-law.");
  fm(2, "Les enfants de mon fils sont mes ____.", "petits-enfants", ["neveux", "cousins", "frères"], "Petits-enfants = grandchildren.");
  fm(1, "La mère de mon père est ma ____.", "grand-mère", ["tante", "belle-sœur", "cousine"], "Grand-mère.");
  fm(1, "Le mari de ma sœur est mon ____.", "beau-frère", ["oncle", "grand-père", "neveu"], "Beau-frère = brother-in-law.");
  fm(1, "Le mari de ma tante est mon ____.", "oncle", ["neveu", "cousin", "beau-frère"], "Oncle = uncle.");
  fm(1, "La sœur de mon père est ma ____.", "tante", ["cousine", "nièce", "belle-sœur"], "Tante = aunt.");
  fm(1, "Le père de ma femme est mon ____.", "beau-père", ["oncle", "neveu", "grand-père"], "Beau-père = father-in-law.");
  fm(2, "____ chien est dans la boîte. (her)", "Son", ["Sa", "Ses", "Leur"], "Son se place devant un nom masculin singulier, même si le possesseur est une femme.");
  fm(2, "Tu es seul ! Mais où sont ____ enfants ? (your)", "tes", ["ton", "ta", "vos"], "Tes = pluriel pour « tu ».");
  fm(2, "Bonjour Marie, où est ____ sac ? (your)", "ton", ["ta", "tes", "son"], "Sac est masculin singulier.");
  fm(2, "Je ne sais pas, mais ____ boîtes sont dans ma chambre. (their)", "leurs", ["leur", "ses", "son"], "Leurs + nom pluriel.");
  fm(2, "Alice dit : « J'ai deux frères et une sœur ». Elle a donc ____ frères et sœurs.", "trois", ["deux", "quatre", "cinq"], "2 + 1 = 3.");
  fm(2, "Comment s'appelle ton père ? — Mon père ____ Joseph.", "s'appelle", ["m'appelle", "t'appelle", "appelle"], "Troisième personne : s'appelle.");

  // 9 numbers and time
  const nb = (d, s, c, w, e, src) => R.push(["numbers", d, s, c, w, e || "", src || "GESA21"]);
  nb(1, "6 × 10 =", "soixante", ["seize", "soixante-dix", "quarante"], "6 × 10 = 60.");
  nb(1, "70 − 20 =", "cinquante", ["quarante", "soixante", "trente"], "50.");
  nb(1, "45 + 20 =", "soixante-cinq", ["soixante-quinze", "cinquante-cinq", "soixante"], "65.");
  nb(1, "Comment écrit-on 16 ?", "seize", ["six", "treize", "seize-dix"], "Seize.");
  nb(1, "Comment écrit-on 13 ?", "treize", ["trente", "trois", "treize-dix"], "Treize.");
  nb(2, "Comment écrit-on 73 ?", "soixante-treize", ["soixante-trente", "soixante-trois", "soixante-douze"], "60 + 13.");
  nb(2, "Comment écrit-on 80 ?", "quatre-vingts", ["quatre-vingt", "quatre-vingt-dix", "huit-dix"], "4 × 20.");
  nb(2, "Comment écrit-on 90 ?", "quatre-vingt-dix", ["nonante-dix", "quatre-vingt", "soixante-dix"], "80 + 10.");
  nb(2, "Comment écrit-on 30 ?", "trente", ["treize", "trois", "tente"], "Trente.");
  nb(2, "Comment écrit-on 20 ?", "vingt", ["vint", "vingts", "deux-dix"], "Vingt.");
  nb(2, "Quel âge a-t-elle ? Elle ____ seize ans.", "a", ["est", "fait", "va"], "On utilise avoir pour l'âge.", "GESA21");
  nb(2, "Il est 12 h 45. On dit :", "Il est treize heures moins le quart.", ["Il est midi et quart.", "Il est une heure et quart.", "Il est douze heures et demie."], "12 h 45 = une heure moins le quart.", "Pasco17");
  nb(2, "Il est 9 h 30. On dit :", "Il est neuf heures et demie.", ["Il est neuf heures moins le quart.", "Il est dix heures et quart.", "Il est neuf heures trente-cinq."], "Et demie = :30.", "Pasco17");
  nb(2, "Il est 7 h 15. On dit :", "Il est sept heures et quart.", ["Il est sept heures et demie.", "Il est sept heures moins le quart.", "Il est huit heures et quart."], "Et quart = :15.", "Pasco17");
  nb(3, "Il est 4 h 45. On dit :", "Il est cinq heures moins le quart.", ["Il est quatre heures et quart.", "Il est quatre heures et demie.", "Il est cinq heures et quart."], "Moins le quart = :45.", "Pasco17");
  nb(2, "Il est 22 h 10. On dit :", "Il est vingt-deux heures dix.", ["Il est dix heures moins dix.", "Il est vingt heures et dix.", "Il est vingt-deux heures et quart."], "Heure officielle (24 h).", "Pasco17");

  // 10 months
  const mo = (d, s, c, w) => R.push(["months", d, s, c, w, "", "GESA21"]);
  mo(1, "On fête le Nouvel An en ____.", "janvier", ["février", "décembre", "mars"]);
  mo(1, "On fête la Saint-Valentin en ____.", "février", ["janvier", "mars", "juin"]);
  mo(1, "On fête Noël au mois de ____.", "décembre", ["novembre", "janvier", "octobre"]);
  mo(1, "On fête la Toussaint en ____.", "novembre", ["octobre", "décembre", "septembre"]);
  mo(1, "Le mois qui précède mai est ____.", "avril", ["juin", "mars", "février"]);
  mo(2, "Le mois qui suit juillet est ____.", "août", ["septembre", "juin", "mai"]);
  mo(2, "Le premier jour de la semaine en France est ____.", "lundi", ["dimanche", "mardi", "samedi"]);
  mo(2, "Les mois d'été en France sont ____.", "juin, juillet, août", ["mars, avril, mai", "septembre, octobre, novembre", "décembre, janvier, février"]);
})(window.FR_ROWS);

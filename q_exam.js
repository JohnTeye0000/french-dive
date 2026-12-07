/* EXAMINATION SIMULATION: every exercise of the "Au restaurant (FB UCOMS)" worksheet, one blank at a time, as multiple choice.
   Questions are played in worksheet order. Each row also carries its lesson note [translation, why, trick]. */
window.FR_ROWS = window.FR_ROWS || [];
window.FR_NOTE_BY_KEY = window.FR_NOTE_BY_KEY || {};
(function (R, NB) {
  const TIP = {
    "1.1": "Pick the verb by the subject: je m'appelle / tu t'appelles / il s'appelle · je peux / nous pouvons · je suis · nous allons / ils vont.",
    "1.2": "Find the subject next to the blank (je, tu, elle, ils) and match it: j'ai / tu as / elle a · je suis / elle est · je m'appelle / ils s'appellent.",
    "1.3": "avoir: j'ai · tu as · il/elle a · nous avons · vous avez · ils/elles ont. Look at the subject right before the blank.",
    "1.4": "Near future = aller + infinitive. tu → vas, vous → allez. Look at tu or vous, and at the verb after it.",
    "2.1": "Masculine → le / un · feminine → la / une · plural → les / des · vowel → l'. Watch the exceptions: mammifère, marché, endroit.",
    "2.2": "Check gender and number of the noun first, then pick definite (le/la/les) or indefinite (un/une/des).",
    "3.1": "A colour agrees with its noun (add -e, -s). But two words for one colour (vert émeraude, rouge vif, jaune clair) never change.",
    "3.2": "A colour agrees with its noun, except when it is a noun (orange, marron) or has a second word (bleu clair, gros bleu, rose lilas).",
    "4.1": "Personal pronouns: je, tu, il, elle, on, nous, vous, ils, elles (subjects) and me, te, se, moi, toi, lui... (objects and reflexives).",
    "4.2": "A subject pronoun comes BEFORE its verb and answers 'who does it?'. me / l' / lui are not subjects.",
    "5.1": "sourd → l'ouïe · aveugle → la vue · épicé / amer → le goût · sentir bon → l'odorat · caresser → le toucher.",
    "5.2": "Use the article before the blank: aux / les = plural · la / une = feminine · le = masculine. Then think of the usual phrase.",
    "6.1": "Read the whole sentence for the bank context: open a compte, show an identity paper, sign, put (déposer) or take out (retirer) money.",
    "6.2": "In the model: question → « Pourquoi ? » → proposal → « D'accord. ». Decide if the sentence is the question or the proposal.",
    "7.1": "Shop dialogue order: greeting → « Qu'est-ce que vous voulez ? » → items → « Et avec ça ? » → « Ça fait combien ? » → payment → goodbye.",
    "8.1": "mon/ton/son + masculine · ma/ta/sa + feminine · mes/tes/ses + plural. Feminine noun starting with a vowel → mon / ton / son.",
    "8.2": "Possessives agree with the thing owned, not with the owner: nos/notre, vos/votre, leur/leurs for many owners.",
    "9.1": "Draw a mini family tree. Uncle's daughter = cousine, parents of your wife = beaux-parents, your brother's son = neveu.",
    "10.1": "Family and friends → tu (Comment vas-tu ?). Titles, strangers, respect → vous (Comment allez-vous ?).",
    "11.1": "Patterns: -ier → -ière · -eur → -euse · -teur → -trice · -ien → -ienne · -ant → -ante · -iste, -logue, -tre often stay the same.",
    "11.2": "Add -e for a woman. -ien → -ienne, -ain → -aine, -ais → -aise, -an → -ane. Words ending in -e (russe) do not change.",
    "11.3": "il est + job for a man, elle est + job for a woman. Check who the sentence is about.",
    "11.4": "Answer about nationality with: Elle est ... / Elle n'est pas ... / Nous sommes + nationality.",
    "12.1": "aller: au (masc.), en (fem. or vowel). venir: du (masc.), de la (fem.), d' (vowel). Know whether the country is le or la.",
    "12.2": "y replaces à + place (aller). en replaces de + place (venir). Put it before the verb: j'y vais, j'en viens.",
    "12.3": "à + le = au · à + la = à la · à + l' (vowel) = à l' · à + les = aux.",
    "13.1": "On the phone: je peux passer ? · à quelle heure ? · et demie = :30 · à ce soir · dans une semaine = in a week.",
    "13.2": "On a form: Nom = last name, Prénom = first name, Date de naissance, Nationalité, Adresse, Courriel = email."
  };
  const DIFF = { "1.1": 2, "1.2": 2, "1.3": 1, "1.4": 2, "2.1": 2, "2.2": 2, "3.1": 3, "3.2": 3, "4.1": 1, "4.2": 3, "5.1": 2, "5.2": 2, "6.1": 2, "6.2": 2, "7.1": 3, "8.1": 2, "8.2": 3, "9.1": 2, "10.1": 1, "11.1": 3, "11.2": 3, "11.3": 2, "11.4": 3, "12.1": 3, "12.2": 4, "12.3": 2, "13.1": 3, "13.2": 2 };
  const X = (ex, n, stem, c, w, tr, why) => {
    const full = "Ex. " + ex + "-" + n + " · " + stem;
    R.push(["examsim", DIFF[ex] || 2, full, c, w, why, "FB UCOMS worksheet"]);
    NB[full + "|" + c] = [tr, why, TIP[ex]];
  };

  /* ---- 1. Les verbes ---- */
  X("1.1", 1, "Comment t'appelles-tu ? Je ____ Charles.", "m'appelle", ["suis", "t'appelles", "s'appelle"], "What is your name? My name is Charles.", "With 'je' the verb s'appeler is m'appelle.");
  X("1.1", 2, "Vous pouvez rester ici ? Oui, nous ____ rester.", "pouvons", ["pouvez", "peux", "peuvent"], "Can you stay here? Yes, we can stay.", "The question has 'vous', the answer has 'nous', so pouvoir becomes pouvons.");
  X("1.1", 3, "Tu peux chanter la Marseillaise ? Non, je ne ____ pas.", "peux", ["peut", "pouvons", "peuvent"], "Can you sing the Marseillaise? No, I can't.", "With 'je' the verb pouvoir is peux.");
  X("1.1", 4, "Vous allez à Akim Oda ? Non, nous n'____ pas là-bas.", "allons", ["allez", "vont", "vais"], "Are you going to Akim Oda? No, we are not going there.", "With 'nous' the verb aller is allons.");
  X("1.1", 5, "Tu es malade ? Non, je ne ____ pas malade.", "suis", ["es", "est", "sommes"], "Are you ill? No, I am not ill.", "With 'je' the verb être is suis.");
  X("1.1", 6, "Quel est le nom du directeur ? Il ____ M. Banson.", "s'appelle", ["m'appelle", "t'appelles", "s'appellent"], "What is the director's name? His name is Mr Banson.", "With 'il' the verb s'appeler is s'appelle.");
  X("1.1", 7, "Où vont les commerçantes ? Elles ____ au marché.", "vont", ["va", "allons", "allez"], "Where are the shopkeepers going? They are going to the market.", "With 'elles' the verb aller is vont.");
  X("1.1", 8, "Je suis Melvin Nartey, et toi ? Moi, je ____ François.", "m'appelle", ["t'appelle", "s'appelle", "m'appelles"], "I am Melvin Nartey, and you? My name is François.", "The exercise uses s'appeler: with 'je' it is m'appelle.");

  X("1.2", 1, "Je ____ Kofi Mensah.", "m'appelle", ["suis", "m'appelles", "s'appelle"], "My name is Kofi Mensah.", "With 'je', s'appeler becomes m'appelle.");
  X("1.2", 2, "J'____ dix-neuf ans et je suis étudiant de l'université.", "ai", ["as", "a", "suis"], "I am nineteen and I am a university student.", "In French you HAVE an age: j'ai dix-neuf ans.");
  X("1.2", 3, "J'ai dix-neuf ans et je ____ étudiant de l'université.", "suis", ["ai", "es", "est"], "I am nineteen and I am a university student.", "A job or status uses être: je suis étudiant.");
  X("1.2", 4, "J'____ des parents très riches qui s'appellent M. et Mme Mensah.", "ai", ["as", "a", "suis"], "I have very rich parents whose names are Mr and Mrs Mensah.", "You 'have' parents: j'ai des parents.");
  X("1.2", 5, "J'ai des parents très riches qui ____ M. et Mme Mensah.", "s'appellent", ["s'appelle", "m'appelle", "appellent"], "...parents who are called Mr and Mrs Mensah.", "'Parents' is plural, so s'appeler becomes s'appellent.");
  X("1.2", 6, "J'____ une sœur et elle s'appelle Araba Mensah.", "ai", ["as", "a", "suis"], "I have a sister and her name is Araba Mensah.", "You have a sister: j'ai une sœur.");
  X("1.2", 7, "J'ai une sœur et elle ____ Araba Mensah.", "s'appelle", ["s'appellent", "m'appelle", "appelle"], "...and she is called Araba Mensah.", "With 'elle' (one person) it is s'appelle.");
  X("1.2", 8, "Toi, tu ____ combien de frères ?", "as", ["ai", "a", "es"], "And you, how many brothers do you have?", "With 'tu', avoir is as.");
  X("1.2", 9, "Comment s'____ tes frères ?", "appellent", ["appelle", "appelles", "appelons"], "What are your brothers called?", "'Tes frères' is plural, so it is s'appellent.");
  X("1.2", 10, "Quoi ? Si, j'____ une copine.", "ai", ["as", "a", "suis"], "What? Yes, I do have a girlfriend.", "With 'je' avoir becomes j'ai.");
  X("1.2", 11, "Elle ____ très jolie et elle a une voiture bleue.", "est", ["es", "suis", "a"], "She is very pretty and she has a blue car.", "'Jolie' describes her, so use être: elle est.");
  X("1.2", 12, "Elle est très jolie et elle ____ une voiture bleue.", "a", ["est", "as", "ai"], "She is very pretty and she has a blue car.", "She owns a car, so avoir: elle a.");

  X("1.3", 1, "Tu ____ quel âge ?", "as", ["ai", "a", "avez"], "How old are you?", "With 'tu' avoir is as.");
  X("1.3", 2, "J'____ dix-neuf ans.", "ai", ["as", "a", "ont"], "I am nineteen.", "With 'je' avoir is ai.");
  X("1.3", 3, "Vous ____ du temps libre ? Oui, nous avons deux matins libres.", "avez", ["avons", "ont", "a"], "Do you have free time? Yes, we have two free mornings.", "With 'vous' avoir is avez.");
  X("1.3", 4, "Vous avez du temps libre ? Oui, nous ____ deux matins libres.", "avons", ["avez", "ont", "a"], "Do you have free time? Yes, we have two free mornings.", "With 'nous' avoir is avons.");
  X("1.3", 5, "Tu ____ des amis à l'université ? Oui, j'ai deux amis.", "as", ["ai", "a", "avez"], "Do you have friends at the university? Yes, I have two friends.", "With 'tu' avoir is as.");
  X("1.3", 6, "Tu as des amis à l'université ? Oui, j'____ deux amis.", "ai", ["as", "a", "ont"], "Do you have friends at the university? Yes, I have two friends.", "With 'je' avoir is ai.");
  X("1.3", 7, "Frimpong ____ vingt ans comme toi ? Non, il a seize ans.", "a", ["as", "ai", "ont"], "Is Frimpong twenty like you? No, he is sixteen.", "With 'Frimpong' (il) avoir is a.");
  X("1.3", 8, "Frimpong a vingt ans comme toi ? Non, il ____ seize ans.", "a", ["ai", "as", "ont"], "Is Frimpong twenty like you? No, he is sixteen.", "With 'il' avoir is a.");

  X("1.4", 1, "Attention monsieur, ____ mourir !", "vous allez", ["tu vas", "vous vas", "tu allez"], "Careful, sir, you are going to die!", "'Monsieur' is polite, so vous allez + infinitive.");
  X("1.4", 2, "Regarde, Amalia, ____ tomber.", "tu vas", ["vous allez", "tu va", "tu allez"], "Look, Amalia, you are going to fall.", "'Regarde' and a first name mean tu, so tu vas + infinitive.");
  X("1.4", 3, "Doucement patron, ____ trébucher.", "vous allez", ["tu vas", "vous vas", "tu allez"], "Easy, boss, you are going to trip.", "A boss gets 'vous': vous allez + infinitive.");
  X("1.4", 4, "Taisez-vous ! ____ le réveiller.", "Vous allez", ["Tu vas", "Vous vas", "Tu allez"], "Be quiet! You are going to wake him up.", "'Taisez-vous' is the vous form, so vous allez.");
  X("1.4", 5, "Ferme les yeux, ____ recevoir un cadeau.", "tu vas", ["vous allez", "tu va", "tu allez"], "Close your eyes, you are going to get a present.", "'Ferme' is the tu command, so tu vas + infinitive.");
  X("1.4", 6, "Faites attention ! ____ être arrêté.", "Vous allez", ["Tu vas", "Vous vas", "Tu allez"], "Be careful! You are going to be arrested.", "'Faites' is the vous form, so vous allez.");

  /* ---- 2. Les articles ---- */
  X("2.1", 1, "Donne-moi ____ tasse qui est sur le plateau.", "la", ["le", "un", "les"], "Give me the cup that is on the tray.", "Tasse is feminine and we know which cup (the one on the tray), so la.");
  X("2.1", 2, "La baleine est ____ mammifère.", "un", ["une", "des", "l'"], "The whale is a mammal.", "Mammifère is masculine even though it ends in -e: un mammifère.");
  X("2.1", 3, "____ marée du siècle est annoncée pour vendredi.", "La", ["Le", "Les", "L'"], "The tide of the century is announced for Friday.", "Marée (tide) is feminine: la marée.");
  X("2.1", 4, "Il faudrait s'arrêter dans ____ station-service.", "une", ["un", "le", "des"], "We should stop at a service station.", "Station-service is feminine, any one of them: une station-service.");
  X("2.1", 5, "Un carré est ____ figure géométrique particulière.", "une", ["un", "des", "le"], "A square is a special geometric figure.", "Figure is feminine, and it is a general description: une figure.");
  X("2.1", 6, "Voici ____ produit qui ne ressemble à aucun autre.", "un", ["une", "des", "la"], "Here is a product that looks like no other.", "Produit is masculine: un produit.");
  X("2.1", 7, "____ boulanger du quartier fait du pain au levain.", "Le", ["La", "Les", "L'"], "The neighbourhood baker makes sourdough bread.", "Boulanger is masculine and the baker is known: le boulanger.");
  X("2.1", 8, "Allons à ____ station-service la plus proche !", "la", ["le", "un", "les"], "Let's go to the nearest service station!", "'La plus proche' points to one specific feminine place: la station-service.");
  X("2.1", 9, "Il a enfin rencontré ____ femme de sa vie.", "la", ["le", "les", "l'"], "He finally met the woman of his life.", "'De sa vie' makes it specific, and femme is feminine: la femme.");
  X("2.1", 10, "C'est ____ endroit que j'habitais autrefois.", "l'", ["le", "la", "les"], "It is the place where I used to live.", "Endroit starts with a vowel, so le becomes l'.");

  X("2.2", 1, "Tu connais ____ parents de Julien ?", "les", ["le", "la", "une"], "Do you know Julien's parents?", "Parents is plural and specific: les parents.");
  X("2.2", 2, "Vous avez ____ enfants ?", "des", ["un", "une", "le"], "Do you have children?", "Asking about having children (plural, not specific): des enfants.");
  X("2.2", 3, "C'est ____ très jolie fille.", "une", ["un", "des", "le"], "She is a very pretty girl.", "Fille is feminine singular: une fille.");
  X("2.2", 4, "C'est ____ fille de Madame Lemoine.", "la", ["le", "les", "des"], "She is Mrs Lemoine's daughter.", "Fille is feminine, and it is specific (Mme Lemoine's): la fille.");
  X("2.2", 5, "____ capitale du Brésil, c'est Rio.", "La", ["Le", "Les", "Un"], "The capital of Brazil is Rio.", "Capitale is feminine: la capitale. (In real life the capital of Brazil is Brasília.)");
  X("2.2", 6, "Tu peux acheter ____ tomates.", "des", ["un", "une", "le"], "You can buy some tomatoes.", "Tomates is plural and 'some': des tomates.");
  X("2.2", 7, "C'est où, ____ salle de bain ?", "la", ["le", "les", "des"], "Where is the bathroom?", "Salle is feminine: la salle de bain.");
  X("2.2", 8, "Pierre, c'est ____ ami.", "un", ["une", "la", "des"], "Pierre is a friend.", "Ami is masculine: un ami.");
  X("2.2", 9, "J'aime beaucoup ____ fleurs.", "les", ["un", "une", "la"], "I really like flowers.", "After aimer we use the definite article. Fleurs is plural: les fleurs.");

  /* ---- 3. Les adjectifs de couleur ---- */
  X("3.1", "1a", "Entre les nuages (m) noir____, le soleil glisse ses rayons (m) jaune clair.", "noirs", ["noir", "noire", "noires"], "Between the black clouds, the sun slips its pale yellow rays.", "Nuages is masculine plural, so noir takes -s: noirs.");
  X("3.1", "1b", "Entre les nuages noirs, le soleil glisse ses rayons (m) jaune____ clair.", "jaune", ["jaunes", "jaunée", "jaunées"], "...its pale yellow rays.", "Jaune clair is one colour made of two words, so jaune never changes.");
  X("3.1", "1c", "Entre les nuages noirs, le soleil glisse ses rayons (m) jaune clair____.", "clair", ["clairs", "claire", "claires"], "...its pale yellow rays.", "Clair qualifies the colour, so it is invariable.");
  X("3.1", 2, "Ces meubles dorment sous leurs housses (f) blanc____.", "blanches", ["blanc", "blancs", "blanche"], "These pieces of furniture sleep under their white covers.", "Housses is feminine plural: blanc becomes blanches.");
  X("3.1", "3a", "L'animal avait les yeux rouge____ vif.", "rouge", ["rouges", "rougée", "rougées"], "The animal had bright red eyes.", "Rouge vif is a compound colour, so rouge stays rouge.");
  X("3.1", "3b", "L'animal avait les yeux rouge vif____.", "vif", ["vifs", "vive", "vives"], "The animal had bright red eyes.", "Vif qualifies the colour, so it never changes.");
  X("3.1", 4, "Après avoir fait du ski, nous rentrons les joues pourpre____.", "pourpres", ["pourpre", "pourprée", "pourprés"], "After skiing, we come home with crimson cheeks.", "Joues is feminine plural. Pourpre ends in -e already, so we only add -s: pourpres.");
  X("3.1", "5a", "La mer étale sa nappe vert____ ; on dirait même d'un vert émeraude.", "verte", ["vert", "verts", "vertes"], "The sea spreads its green sheet; you would even say an emerald green.", "Nappe is feminine singular: verte.");
  X("3.1", "5b", "La mer étale sa nappe verte ; on dirait même d'un vert____ émeraude.", "vert", ["verte", "verts", "vertes"], "...an emerald green.", "Vert émeraude is a compound colour, so vert never changes.");

  X("3.2", 1, "Son œil avait des reflets (m) bleu____.", "bleus", ["bleu", "bleue", "bleues"], "His eye had blue glints.", "Reflets is masculine plural: bleus.");
  X("3.2", "2a", "Il y a beaucoup d'uniformes (m) gros____ bleu.", "gros", ["grosse", "grosses", "grôs"], "There are many dark blue uniforms.", "Gros bleu is a compound colour, so it never changes.");
  X("3.2", "2b", "Il y a beaucoup d'uniformes (m) gros bleu____.", "bleu", ["bleus", "bleue", "bleues"], "There are many dark blue uniforms.", "Gros bleu is invariable, so bleu stays bleu.");
  X("3.2", "3a", "Ses lèvres étaient rose____.", "roses", ["rose", "rosée", "rosées"], "Her lips were pink.", "Rose is the exception: it takes -s in the plural. Lèvres is plural: roses.");
  X("3.2", "3b", "Elles étaient rose____ lilas.", "rose", ["roses", "rosée", "rosées"], "They were lilac pink.", "Rose lilas is a compound colour, so rose does not change.");
  X("3.2", "3c", "Elles étaient rose lilas____.", "lilas", ["lilases", "lilasses", "lilat"], "They were lilac pink.", "Lilas is invariable.");
  X("3.2", "4a", "Le chien a des yeux marron____ avec des lueurs (f) dorées.", "marron", ["marrons", "marronne", "marronnes"], "The dog has brown eyes with golden glints.", "Marron is a noun (chestnut), so it never changes.");
  X("3.2", "4b", "Le chien a des yeux marron avec des lueurs (f) doré____.", "dorées", ["dorée", "dorés", "doré"], "...with golden glints.", "Lueurs is feminine plural, so doré becomes dorées.");
  X("3.2", "5a", "Je mange une pomme vert____ et des fruits orange.", "verte", ["vert", "vertes", "verts"], "I eat a green apple and some orange fruits.", "Pomme is feminine singular: verte.");
  X("3.2", "5b", "Je mange une pomme verte et des fruits orange____.", "orange", ["oranges", "orangés", "orangées"], "...and some orange fruits.", "Orange is a noun (the fruit), so it never changes.");

  /* ---- 4. Les pronoms personnels ---- */
  X("4.1", 1, "Entourez le pronom personnel : « Demain, nous aurons la photo de classe. »", "nous", ["demain", "photo", "classe"], "Tomorrow, we will have the class photo.", "'Nous' is the personal pronoun (we).");
  X("4.1", 2, "Entourez le pronom personnel : « Vous installez les bancs. »", "vous", ["installez", "les", "bancs"], "You set up the benches.", "'Vous' is the personal pronoun (you). 'Les' is an article here.");
  X("4.1", 3, "Entourez les pronoms personnels : « Tu te mets à côté de moi ? »", "tu, te, moi", ["tu, moi", "te, côté", "tu, mets"], "Are you sitting next to me?", "Tu (subject), te (reflexive: yourself) and moi (me) are all personal pronouns.");
  X("4.1", 4, "Entourez les pronoms personnels : « Ils se sont bien habillés et coiffés. »", "ils, se", ["ils, sont", "se, bien", "sont, bien"], "They dressed and did their hair well.", "Ils (subject) and se (reflexive: themselves) are the pronouns. 'Sont' is the verb être.");
  X("4.1", 5, "Entourez le pronom personnel : « Le photographe arrive et il prend son appareil photo. »", "il", ["le", "son", "photographe"], "The photographer arrives and he takes his camera.", "'Il' replaces the photographer. 'Le' is an article and 'son' a possessive.");
  X("4.2", 1, "« Il se moque de Léa. Elle ne l'écoute pas. Mais moi, je veux lui donner un coup de pied. Alors, elle me prend la main et dit : “Viens ! Nous allons jouer ailleurs.” » Quels sont les pronoms personnels SUJETS, dans l'ordre ?", "Il, elle, je, elle, nous", ["Il, elle, l', me, nous", "Il, se, elle, je, lui", "Elle, moi, je, me, nous"], "He makes fun of Léa. She does not listen to him. But I want to kick him. Then she takes my hand and says: 'Come! We are going to play elsewhere.'", "Subjects: Il (moque), Elle (écoute), je (veux), elle (prend), Nous (allons). Se, l', moi, lui and me are not subjects.");
  X("4.2", 2, "Dans « Elle ne l'écoute pas », quel est le pronom sujet ?", "elle", ["l'", "ne", "pas"], "In 'She does not listen to him', which is the subject pronoun?", "Elle does the action (écoute). L' is the object (him).");
  X("4.2", 3, "Dans « Elle me prend la main », le pronom « me » est…", "un pronom complément (objet)", ["un pronom sujet", "un article", "un adjectif"], "In 'She takes my hand', 'me' is…", "Me receives the action ('takes the hand of me'), so it is an object pronoun, not a subject.");

  /* ---- 5. Le corps humain et les sens ---- */
  X("5.1", 1, "Avec les années, Maurice est devenu sourd. Quel sens ?", "l'ouïe", ["la vue", "le goût", "l'odorat"], "Over the years, Maurice has become deaf. Which sense?", "Sourd = deaf, so the sense is l'ouïe (hearing).");
  X("5.1", 2, "Viens goûter à cette sauce ! Elle est trop épicée ! Quel sens ?", "le goût", ["le toucher", "l'ouïe", "la vue"], "Come and taste this sauce! It is too spicy! Which sense?", "Goûter and épicé = taste, le goût.");
  X("5.1", 3, "Vous pouvez caresser mon chat. Quel sens ?", "le toucher", ["l'odorat", "la vue", "l'ouïe"], "You can stroke my cat. Which sense?", "Caresser = to stroke, so le toucher (touch).");
  X("5.1", 4, "Cet homme est aveugle depuis son enfance. Quel sens ?", "la vue", ["l'ouïe", "le goût", "le toucher"], "This man has been blind since childhood. Which sense?", "Aveugle = blind, so la vue (sight).");
  X("5.1", 5, "La tarte aux pommes sent bon ! Quel sens ?", "l'odorat", ["le goût", "la vue", "l'ouïe"], "The apple pie smells good! Which sense?", "Sentir bon = smells good, so l'odorat (smell).");
  X("5.1", 6, "Mon Dieu ! Cette fille est mignonne ! Quel sens ?", "la vue", ["l'ouïe", "le toucher", "l'odorat"], "My God! This girl is cute! Which sense?", "You see that someone is cute, so la vue.");
  X("5.1", 7, "Comme c'est amer ! Quel sens ?", "le goût", ["l'odorat", "la vue", "le toucher"], "How bitter it is! Which sense?", "Amer = bitter is a taste, so le goût.");

  X("5.2", 1, "Il tire la ____.", "langue", ["tête", "main", "jambe"], "He sticks out his tongue.", "Tirer la langue = to stick out one's tongue.");
  X("5.2", 2, "Tu es allongé sur le ____.", "dos", ["nez", "bras", "sourcils"], "You are lying on your back.", "Allongé sur le dos = lying on one's back (masculine, le).");
  X("5.2", 3, "Elle a mal aux ____.", "reins", ["tête", "main", "jambe"], "She has back pain (her kidneys / lower back hurt).", "'Aux' is plural, so the plural word is reins.");
  X("5.2", 4, "Je fronce les ____.", "sourcils", ["nez", "main", "tête"], "I frown (I knit my eyebrows).", "Froncer les sourcils = to frown.");
  X("5.2", 5, "Elle s'est cassé une ____.", "jambe", ["langue", "tête", "dos"], "She broke a leg.", "'Une' is feminine, and a leg can break: une jambe.");
  X("5.2", 6, "Nous nous serrons la ____.", "main", ["tête", "jambe", "langue"], "We shake hands.", "Se serrer la main = to shake hands.");
  X("5.2", 7, "Ils saluent de la ____.", "tête", ["langue", "jambe", "reins"], "They greet each other with a nod.", "Saluer de la tête = to nod hello.");
  X("5.2", 8, "Il se pince le ____.", "nez", ["dos", "reins", "sourcils"], "He pinches his nose.", "Se pincer le nez = to hold one's nose.");

  /* ---- 6. À la banque ---- */
  X("6.1", 1, "Vanna Sok va à la ____ populaire.", "Caisse", ["photo", "épargne", "compte"], "Vanna Sok goes to the people's savings bank (Caisse populaire).", "La Caisse populaire is a bank.");
  X("6.1", 2, "Vanna ouvre un ____ d'épargne et de chèques.", "compte", ["photo", "Caisse", "chèques"], "Vanna opens a savings and chequing account.", "You open un compte (an account) at a bank.");
  X("6.1", 3, "La caissière demande deux pièces d'____ à Vanna.", "identité", ["épargne", "photo", "compte"], "The cashier asks Vanna for two ID documents.", "Pièces d'identité = ID documents.");
  X("6.1", 4, "La caissière demande de ____ un formulaire.", "signer", ["déposer", "retirer", "photo"], "The cashier asks her to sign a form.", "You sign a form: signer un formulaire.");
  X("6.1", 5, "Elle a besoin d'une ____ pour mettre dans mon dossier.", "photo", ["épargne", "signer", "chèques"], "She needs a photo to put in my file.", "A file (dossier) needs une photo.");
  X("6.1", 6, "Le compte d'épargne et de ____ est avantageux.", "chèques", ["identité", "photo", "retirer"], "The savings and chequing account is advantageous.", "'Compte d'épargne et de chèques' is the usual pair.");
  X("6.1", 7, "Je peux ____ de l'argent (put money in).", "déposer", ["retirer", "signer", "épargne"], "I can deposit money.", "Déposer = to put money in.");
  X("6.1", 8, "Je peux ____ de l'argent (take money out).", "retirer", ["déposer", "signer", "compte"], "I can withdraw money.", "Retirer = to take money out.");
  X("6.1", 9, "Le compte d'____ et de chèques est un bon choix.", "épargne", ["identité", "photo", "Caisse"], "The savings and chequing account is a good choice.", "Épargne = savings.");
  X("6.2", 1, "Modèle : « Tu as ton portable ? – Pourquoi ? – On téléphone à Koranteng ? – D'accord. » Continuez : « Vous avez votre chéquier ? » ____", "Pourquoi ?", ["D'accord.", "Merci.", "Au revoir."], "Do you have your chequebook? – Why?", "After a first question, the model answers with « Pourquoi ? ».");
  X("6.2", 2, "Modèle : « Tu as ton portable ? – Pourquoi ? – On téléphone à Koranteng ? – D'accord. » Continuez : « On retire un peu d'argent. » ____", "D'accord.", ["Pourquoi ?", "Bonjour.", "Pardon ?"], "Shall we withdraw a little money? – OK.", "After the proposal, the model answers « D'accord. ».");

  /* ---- 7. Faire les courses ---- */
  const D7 = "Mme Dufour et l'épicier. ";
  X("7.1", 1, D7 + "– Bonjour Madame Dufour, (1) ____ ?", "comment allez-vous", ["comment vas-tu", "ça fait combien", "qu'est-ce que vous voulez"], "Hello Mrs Dufour, how are you?", "A greeting to a customer is polite: comment allez-vous ?");
  X("7.1", 2, D7 + "– Très bien, (2) ____ !", "merci", ["au revoir", "voilà", "tenez"], "Very well, thank you!", "'Très bien, merci' answers 'how are you?'.");
  X("7.1", 3, D7 + "– (3) ____ aujourd'hui ?", "Qu'est-ce que vous voulez", ["Comment allez-vous", "C'est tout", "Tenez"], "What would you like today?", "The shopkeeper asks what the customer wants.");
  X("7.1", 4, D7 + "– Je (4) ____ 1 kg de tomates, 500 g de haricots verts et un melon, s'il vous plaît.", "voudrais", ["voulez", "voudrait", "voudrions"], "I would like 1 kg of tomatoes...", "'Je voudrais' is the polite way to order.");
  X("7.1", 5, D7 + "– Je voudrais 1 kg de tomates, 500 g de (5) ____ verts et un melon, s'il vous plaît.", "haricots", ["melon", "sucre", "conserves"], "...500 g of green beans...", "Green beans = haricots verts.");
  X("7.1", 6, D7 + "– Je voudrais 1 kg de tomates, 500 g de haricots verts et un (6) ____, s'il vous plaît.", "melon", ["haricots", "tablette", "sucre en poudre"], "...and a melon, please.", "'Un' + masculine fruit: un melon.");
  X("7.1", 7, D7 + "– Voilà ! (7) ____ ?", "Autre chose", ["Ça fait combien", "Tenez", "Bonne journée"], "Here you go! Anything else?", "After serving, the shopkeeper asks « Autre chose ? ».");
  X("7.1", 8, D7 + "– Oui, donnez-moi un paquet de (8) ____, 2 boîtes de conserves de petits pois et une tablette de chocolat au lait.", "sucre en poudre", ["haricots", "melon", "tablette"], "Yes, give me a packet of caster sugar...", "You buy sugar by the packet: un paquet de sucre en poudre.");
  X("7.1", 9, D7 + "– ...2 (9) ____ de petits pois et une tablette de chocolat au lait, je vous prie.", "boîtes de conserves", ["sucre en poudre", "litres", "tablette"], "...2 tins of peas...", "Peas come in tins: des boîtes de conserves.");
  X("7.1", 10, D7 + "– ...et une (10) ____ de chocolat au lait, je vous prie.", "tablette", ["boîte", "melon", "litres"], "...and a bar of milk chocolate, please.", "Chocolate is sold in a tablette (bar).");
  X("7.1", 11, D7 + "– Tenez ! (11) ____ ?", "Et avec ça", ["Ça fait combien", "Bonne journée", "Je voudrais"], "Here you are! Anything with that?", "« Et avec ça ? » = 'and with that?', the shop's way to ask for more.");
  X("7.1", 12, D7 + "– Voyons voir… Ah oui ! (12) ____ litres de lait écrémé et une bouteille d'eau minérale.", "Trois", ["Beaucoup", "Tenez", "Autre"], "Let me see... Ah yes! Three litres of skimmed milk...", "A quantity of litres needs a number: trois.");
  X("7.1", 13, D7 + "– ...trois litres de lait (13) ____ et une bouteille d'eau minérale.", "écrémé", ["minérale", "sucre", "tablette"], "...three litres of skimmed milk...", "Lait écrémé = skimmed milk.");
  X("7.1", 14, D7 + "– ...et une bouteille d'eau (14) ____.", "minérale", ["écrémé", "verte", "en poudre"], "...and a bottle of mineral water.", "Eau minérale = mineral water.");
  X("7.1", 15, D7 + "– Voilà ! (15) ____ ?", "C'est tout", ["Bonjour", "Je voudrais", "Ça fait combien"], "Here you go! Is that all?", "The shopkeeper checks: « C'est tout ? ».");
  X("7.1", 16, D7 + "– Oui. (16) ____, s'il vous plaît ?", "Ça fait combien", ["Et avec ça", "C'est tout", "Qu'est-ce que vous voulez"], "Yes. How much is that, please?", "The customer asks for the price: « Ça fait combien ? ».");
  X("7.1", 17, D7 + "– 30 euros (17) ____, s'il vous plaît.", "et 40 centimes", ["et bonne journée", "vous avez de la monnaie", "Tenez"], "30 euros and 40 cents, please.", "A price: euros + centimes.");
  X("7.1", 18, D7 + "– Oh ! Je n'ai qu'un billet de 50 euros, (18) ____ ?", "vous avez de la monnaie", ["et bonne journée", "et 40 centimes", "comment allez-vous"], "Oh! I only have a 50-euro note, do you have change?", "With a big note, you ask: vous avez de la monnaie ?");
  X("7.1", 19, D7 + "– Mais oui Madame, il n'y a pas de problème ! (19) ____ !", "Tenez", ["Et avec ça", "Ça fait combien", "Autre chose"], "Of course, madam, no problem! Here you are!", "Giving the change: « Tenez ! »");
  X("7.1", 20, D7 + "– Merci à vous (20) ____ !", "et bonne journée", ["et 40 centimes", "vous avez de la monnaie", "Tenez"], "Thank you too, and have a nice day!", "A polite goodbye wish: « et bonne journée ».");

  /* ---- 8. Les adjectifs possessifs ---- */
  X("8.1", 1, "Voilà Julie, c'est ____ belle-sœur.", "ma", ["mon", "mes", "ses"], "There is Julie, she is my sister-in-law.", "Belle-sœur is feminine singular: ma.");
  X("8.1", 2, "____ mère ? Elle est professeur.", "Ta", ["Ton", "Tes", "Mes"], "Your mother? She is a teacher.", "Mère is feminine singular, speaking to 'tu': ta.");
  X("8.1", 3, "Qu'est-ce qu'il fait, ____ père ?", "ton", ["ta", "tes", "ses"], "What does your father do?", "Père is masculine: ton.");
  X("8.1", 4, "Tiens, voilà ____ numéro de téléphone.", "mon", ["ma", "mes", "sa"], "Here, this is my phone number.", "Numéro is masculine: mon.");
  X("8.1", "5a", "C'est ____ frère ? Non, c'est mon oncle.", "ton", ["ta", "tes", "ma"], "Is he your brother? No, he is my uncle.", "Frère is masculine: ton.");
  X("8.1", "5b", "C'est ton frère ? Non, c'est ____ oncle.", "mon", ["ma", "mes", "ta"], "No, he is my uncle.", "Oncle is masculine: mon.");
  X("8.1", 6, "C'est ____ anniversaire, j'ai 18 ans.", "mon", ["ma", "mes", "ta"], "It is my birthday, I am 18.", "Anniversaire is masculine: mon.");
  X("8.1", 7, "____ tante est professeur ?", "Ta", ["Ton", "Tes", "Mes"], "Is your aunt a teacher?", "Tante is feminine singular: ta.");
  X("8.1", "8a", "Tu connais ____ adresse ? Non, donne-moi ton adresse.", "mon", ["ma", "mes", "ta"], "Do you know my address? No, give me your address.", "Adresse is feminine but starts with a vowel: mon adresse.");
  X("8.1", "8b", "Tu connais mon adresse ? Non, donne-moi ____ adresse.", "ton", ["ta", "tes", "ma"], "No, give me your address.", "Adresse is feminine but starts with a vowel: ton adresse.");
  X("8.1", 9, "Elle est jolie, ____ fiancée.", "ta", ["ton", "tes", "mes"], "She is pretty, your fiancée.", "Fiancée is feminine singular: ta.");

  X("8.2", 1, "En tant que parents, nous devons faire attention à ____ enfants.", "nos", ["notre", "mes", "leurs"], "As parents, we must pay attention to our children.", "'Nous' + plural noun: nos enfants.");
  X("8.2", 2, "Maman, je n'ai pas trouvé ____ bonnet, je mets ma casquette.", "mon", ["ma", "mes", "son"], "Mum, I did not find my hat, I am wearing my cap.", "Bonnet is masculine singular, 'je': mon bonnet.");
  X("8.2", 3, "Les deux jeunes mariés passent ____ voyage de noces en Tunisie.", "leur", ["leurs", "son", "sa"], "The two newlyweds spend their honeymoon in Tunisia.", "Two owners, one honeymoon: leur voyage.");
  X("8.2", 4, "Le taureau dresse ____ cornes pour combattre son adversaire.", "ses", ["son", "sa", "leurs"], "The bull raises its horns to fight its opponent.", "One bull, many horns: ses cornes.");
  X("8.2", 5, "Ne marche pas pieds nus. Mets ____ chaussures !", "tes", ["ta", "ton", "ses"], "Don't walk barefoot. Put on your shoes!", "'Mets' is the tu command and chaussures is plural: tes.");
  X("8.2", 6, "La chèvre de Monsieur Seguin est heureuse d'avoir recouvré ____ liberté.", "sa", ["son", "ses", "leur"], "Mr Seguin's goat is happy to have regained her freedom.", "One goat, liberté is feminine: sa liberté.");
  X("8.2", 7, "____ institutrice m'a demandé de faire des efforts.", "Mon", ["Ma", "Mes", "Son"], "My teacher asked me to make an effort.", "Institutrice is feminine but starts with a vowel: mon institutrice.");
  X("8.2", "8a", "Cet homme me raconte ____ vie ; son histoire est triste.", "sa", ["son", "ses", "leurs"], "This man tells me his life; his story is sad.", "Vie is feminine singular: sa vie.");
  X("8.2", "8b", "Cet homme me raconte sa vie ; ____ histoire est triste.", "son", ["sa", "ses", "leur"], "His story is sad.", "Histoire is feminine but starts with a vowel: son histoire.");
  X("8.2", 9, "Où vont-ils passer ____ vacances ?", "leurs", ["leur", "ses", "son"], "Where are they going to spend their holidays?", "Vacances is plural and the owners are 'ils': leurs.");
  X("8.2", 10, "Rangez ____ affaires et venez me rejoindre !", "vos", ["votre", "tes", "vous"], "Put your things away and come and join me!", "'Rangez' is the vous command, affaires is plural: vos.");

  /* ---- 9. La famille ---- */
  X("9.1", 1, "Elle est la fille de mon oncle. Elle est ma ____.", "cousine", ["nièce", "sœur", "tante"], "She is my uncle's daughter. She is my cousin.", "Your uncle's daughter is your cousin: cousine.");
  X("9.1", 2, "Il est le père de mon cousin. Il est mon ____.", "oncle", ["neveu", "frère", "grand-père"], "He is my cousin's father. He is my uncle.", "The father of your cousin is your uncle: oncle.");
  X("9.1", 3, "Les parents de ma femme sont mes ____.", "beaux-parents", ["grands-parents", "cousins", "parents"], "My wife's parents are my in-laws.", "The parents of your spouse are your beaux-parents.");
  X("9.1", 4, "La mère de mon père est ma ____.", "grand-mère", ["tante", "belle-mère", "mère"], "My father's mother is my grandmother.", "Mother of your father = grand-mère.");
  X("9.1", 5, "Le fils de mon frère est mon ____.", "neveu", ["cousin", "oncle", "petit-fils"], "My brother's son is my nephew.", "Son of your brother or sister = neveu.");
  X("9.1", 6, "La mère de mes enfants est ma ____.", "femme", ["sœur", "cousine", "belle-sœur"], "The mother of my children is my wife.", "The mother of your children is your femme (wife).");

  /* ---- 10. Tutoiement ou vouvoiement ---- */
  const Q10 = ["Comment vas-tu ?", "Comment allez-vous ?"];
  [["Tonton Robert", 0, "Uncle Robert is family."], ["M. le planton", 1, "A guard (Mr) deserves respect."], ["Céline", 0, "A first-name friend gets tu."], ["Cousin Germain", 0, "A cousin is family."], ["Tantie Clara", 0, "An aunt is family."], ["M. l'apprenti", 1, "'M.' (Monsieur) means vous."], ["Mme Leblanc", 1, "'Mme' (Madame) means vous."]].forEach((r, i) => {
    const t = Q10[r[1]], o = Q10[1 - r[1]];
    X("10.1", i + 1, r[0] + " : ____", t, [o, "Comment va-t-il ?", "Comment vais-je ?"], r[0] + ": " + (r[1] ? "How are you? (polite)" : "How are you? (friendly)"), r[2]);
  });

  /* ---- 11. Professions et nationalités ---- */
  [["infirmier", "infirmière", ["infirmier", "infirmienne", "infirmeuse"], "nurse"], ["boulanger", "boulangère", ["boulangeuse", "boulangienne", "boulangerre"], "baker"], ["acteur", "actrice", ["acteuse", "actrisse", "acteure"], "actor"], ["avocat", "avocate", ["avocatte", "avocatrice", "avocatière"], "lawyer"], ["dermatologue", "dermatologue", ["dermatologuesse", "dermatologuine", "dermatologuère"], "dermatologist"],
    ["informaticien", "informaticienne", ["informaticière", "informaticeuse", "informaticien"], "IT specialist"], ["chanteur", "chanteuse", ["chanteure", "chantrice", "chantière"], "singer"], ["maçon", "maçonne", ["maçone", "maçonière", "maçonse"], "mason"], ["docteur", "docteure", ["docteuse", "doctrice", "docteurre"], "doctor (médecin is also used for a woman)"], ["fleuriste", "fleuriste", ["fleuristte", "fleuristienne", "fleuristeuse"], "florist"],
    ["professeur", "professeure", ["professeuse", "professrice", "professière"], "teacher (many people also say professeur for a woman)"], ["serveur", "serveuse", ["serveure", "serveuze", "servière"], "waiter"], ["porteur", "porteuse", ["porteure", "portrice", "portière"], "porter"], ["danseur", "danseuse", ["danseure", "dansrice", "dansière"], "dancer"], ["coiffeur", "coiffeuse", ["coiffeure", "coiffière", "coiffrice"], "hairdresser"],
    ["commerçant", "commerçante", ["commerçant", "commerçane", "commerçente"], "shopkeeper"], ["peintre", "peintre", ["peintresse", "peintrice", "peinteuse"], "painter"], ["tailleur", "tailleuse", ["tailleure", "tailleuxe", "tailleuze"], "tailor (couturière is also accepted)"], ["étudiant", "étudiante", ["étudiane", "étudiantte", "étudiant"], "student"]
  ].forEach((p, i) => X("11.1", i + 1, "Donnez le féminin de la profession : « " + p[0] + " » → ____", p[1], p[2],
    p[0] + " (" + p[3] + ") → " + p[1] + ".", p[1] === p[0] ? p[0] + " has the same form for a man and a woman (only the article changes)." : "The feminine of " + p[0] + " is " + p[1] + "."));
  [["polonais", "polonaise", ["polonais", "polonaisse", "polonienne"], "Polish"], ["américain", "américaine", ["américain", "américanne", "américienne"], "American"], ["autrichien", "autrichienne", ["autrichiene", "autrichiane", "autrichien"], "Austrian"], ["russe", "russe", ["russee", "russesse", "russienne"], "Russian"], ["mexicain", "mexicaine", ["mexicanne", "mexicienne", "mexicain"], "Mexican"],
    ["tunisien", "tunisienne", ["tunisiene", "tunisiane", "tunisien"], "Tunisian"], ["espagnol", "espagnole", ["espagnolle", "espagnaise", "espagnolienne"], "Spanish"], ["allemand", "allemande", ["allemand", "allemandde", "allemane"], "German"], ["togolais", "togolaise", ["togolais", "togolaisse", "togolienne"], "Togolese"], ["indien", "indienne", ["indiene", "indiane", "indien"], "Indian"],
    ["japonais", "japonaise", ["japonais", "japonaisse", "japonienne"], "Japanese"], ["colombien", "colombienne", ["colombiene", "colombienee", "colombien"], "Colombian"], ["canadien", "canadienne", ["canadiene", "canadien", "canadiane"], "Canadian"], ["camerounais", "camerounaise", ["camerounais", "camerounaisse", "camerounienne"], "Cameroonian"], ["sud-africain", "sud-africaine", ["sud-africain", "sud-africanne", "sud-africienne"], "South African"],
    ["angolais", "angolaise", ["angolais", "angolaisse", "angolienne"], "Angolan"], ["anglais", "anglaise", ["anglais", "anglaisse", "angloise"], "English"], ["égyptien", "égyptienne", ["égyptiene", "égyptien", "égyptiane"], "Egyptian"], ["marocain", "marocaine", ["marocain", "marocanne", "marocienne"], "Moroccan"], ["malien", "malienne", ["maliene", "malien", "maliane"], "Malian"],
    ["nigérian", "nigériane", ["nigérian", "nigérianne", "nigérienne"], "Nigerian"], ["ivoirien", "ivoirienne", ["ivoiriene", "ivoirien", "ivoiriane"], "Ivorian"], ["portugais", "portugaise", ["portugais", "portugaisse", "portugienne"], "Portuguese"]
  ].forEach((p, i) => X("11.2", i + 1, "Donnez le féminin de la nationalité : « " + p[0] + " » → ____", p[1], p[2],
    p[0] + " (" + p[3] + ") → " + p[1] + ".", p[1] === p[0] ? p[0] + " ends in -e, so it does not change." : "The feminine of " + p[0] + " is " + p[1] + "."));
  const ES = ["Il est", "Elle est"];
  [["Sophie ? ____ serveuse au Zanzibar.", 1, "Sophie? She is a waitress in Zanzibar.", "Sophie is a woman, so elle est."], ["Voici M. Nartey, ____ architecte en Inde.", 0, "Here is Mr Nartey, he is an architect in India.", "M. Nartey is a man, so il est."], ["Juliette est médecin, ____ dermatologue.", 1, "Juliette is a doctor, she is a dermatologist.", "Juliette is a woman, so elle est."], ["Claude, ____ infirmier, il travaille ici.", 0, "Claude, he is a nurse, he works here.", "Claude is a man (infirmier, il travaille), so il est."], ["Quant à Elsa Gomez, ____ députée.", 1, "As for Elsa Gomez, she is an MP.", "Elsa is a woman (députée), so elle est."], ["Tu connais Dominique ? ____ comédien.", 0, "Do you know Dominique? He is an actor.", "Comédien is masculine, so il est."], ["La femme de Dominique, ____ comédienne.", 1, "Dominique's wife, she is an actress.", "Comédienne is feminine, so elle est."]]
    .forEach((r, i) => X("11.3", i + 1, r[0], ES[r[1]], [ES[1 - r[1]], "Ils sont", "Elles sont"], r[2], r[3]));
  X("11.4", 1, "(Photo : une chanteuse) Cette chanteuse est anglaise ? Togolaise ?", "Elle n'est pas togolaise, elle est anglaise.", ["Elle est togolaise, elle n'est pas anglaise.", "Il n'est pas togolais, il est anglais.", "Elle n'est pas anglaise, elle est togolaise."], "Is this singer English? Togolese? – She is not Togolese, she is English.", "Following the answer key: negative for togolaise, positive for anglaise. A woman → feminine forms.");
  X("11.4", 2, "Nous sommes Gabonais ? Ivoiriens ? Togolais ?", "Non, nous sommes Ghanéens.", ["Non, nous sommes ghanéen.", "Non, nous est Ghanéens.", "Non, vous sommes Ghanéens."], "Are we Gabonese? Ivorian? Togolese? – No, we are Ghanaians.", "Free answer in the worksheet (example: Non, nous sommes Ghanéens). 'Nous sommes' + plural nationality.");

  /* ---- 12. Les pays et la ville ---- */
  X("12.1", 1, "Je vais ____ Togo.", "au", ["en", "du", "de la"], "I am going to Togo.", "Le Togo is masculine: aller + au.");
  X("12.1", 2, "Je vais ____ Gambie.", "en", ["au", "du", "de la"], "I am going to The Gambia.", "La Gambie is feminine: aller + en.");
  X("12.1", 3, "Je viens ____ Gabon.", "du", ["de la", "au", "en"], "I come from Gabon.", "Le Gabon is masculine: venir + du.");
  X("12.1", 4, "Je viens ____ Zambie.", "de la", ["du", "au", "en"], "I come from Zambia.", "La Zambie is feminine: venir + de la.");
  X("12.2", 1, "Modèle : « Tu vas au Nigéria ? – Oui, j'y vais. » Vous allez en Zambie ? Oui, ____.", "nous y allons", ["nous en venons", "nous y allez", "nous en allons"], "Are you going to Zambia? Yes, we are going there.", "Y replaces 'en Zambie' (a place you go to). 'Vous' in the question, 'nous' in the answer.");
  X("12.2", 2, "Modèle : « Tu viens du Tchad ? – Oui, j'en viens. » Vous venez du Ghana ? Oui, ____.", "nous en venons", ["nous y venons", "nous en allons", "nous en venez"], "Do you come from Ghana? Yes, we come from there.", "En replaces 'du Ghana' (a place you come from).");
  X("12.2", 3, "Elle va au Burkina ? Oui, ____.", "elle y va", ["elle en va", "elle y vont", "elle en vient"], "Is she going to Burkina? Yes, she is going there.", "Y replaces 'au Burkina' (place you go to). Elle + va.");
  X("12.3", 1, "Ce soir, je t'invite, on va ____ lycée.", "au", ["à la", "à l'", "aux"], "Tonight, my treat, we are going to the high school.", "Lycée is masculine: au lycée.");
  X("12.3", 2, "Rendez-vous à huit heures ____ aéroport.", "à l'", ["au", "à la", "aux"], "Meet at eight o'clock at the airport.", "Aéroport starts with a vowel: à l'aéroport.");
  X("12.3", 3, "Je suis sportif, je vais ____ piscine.", "à la", ["au", "à l'", "aux"], "I am sporty, I am going to the swimming pool.", "Piscine is feminine: à la piscine.");
  X("12.3", 4, "Je suis malade, je vais ____ hôpital.", "à l'", ["au", "à la", "aux"], "I am ill, I am going to the hospital.", "Hôpital starts with a (silent h) vowel sound: à l'hôpital.");
  X("12.3", 5, "Marc est médecin ____ clinique.", "à la", ["au", "à l'", "aux"], "Marc is a doctor at the clinic.", "Clinique is feminine: à la clinique.");
  X("12.3", 6, "Léa ? Elle est ____ cinéma.", "au", ["à la", "à l'", "aux"], "Léa? She is at the cinema.", "Cinéma is masculine: au cinéma.");
  X("12.3", 7, "Moi aussi, je travaille ____ café chez Eugène.", "au", ["à la", "à l'", "aux"], "I also work in the café at Eugène's.", "Café is masculine: au café.");
  X("12.3", 8, "Madame Legay, elle est ____ marché.", "au", ["à la", "à l'", "aux"], "Mrs Legay is at the market.", "Marché is masculine (even with -é): au marché.");
  X("12.3", 9, "Ruth Otchere travaille ____ boulangerie.", "à la", ["au", "à l'", "aux"], "Ruth Otchere works at the bakery.", "Boulangerie is feminine: à la boulangerie.");

  /* ---- 13. L'heure et le formulaire ---- */
  X("13.1", 1, "Allô Michel, je ____ passer ce soir ?", "peux", ["peut", "dans", "quelle"], "Hello Michel, can I drop by tonight?", "'Je' + pouvoir = peux.");
  X("13.1", 2, "Oui, à ____ heure ?", "quelle", ["quel", "quelles", "demie"], "Yes, at what time?", "Heure is feminine, so quelle: à quelle heure ?");
  X("13.1", 3, "Oh, à huit heures et ____.", "demie", ["demi", "quart", "dans"], "Oh, at half past eight.", "Heures is feminine, so 'et demie' (30 minutes).");
  X("13.1", 4, "OK, ____ ce soir alors.", "à", ["dans", "de", "en"], "OK, see you tonight then.", "À ce soir = see you tonight.");
  X("13.1", 5, "Je peux vous rappeler ____ une semaine ?", "dans", ["à", "de", "sur"], "Can I call you back in a week?", "Dans + a period of time = in (a week from now).");
  const F = "Kofi Mensah, ghanéen, né le 12 mars 2006, habite à KNUST, Kumasi. Courriel : kofi.mensah@gmail.com. Formulaire d'inscription — ";
  X("13.2", 1, F + "Nom : ____", "Mensah", ["Kofi", "ghanéen", "12 mars 2006"], "Last name: Mensah.", "Nom = family name.");
  X("13.2", 2, F + "Prénom : ____", "Kofi", ["Mensah", "ghanéen", "Kumasi"], "First name: Kofi.", "Prénom = given name.");
  X("13.2", 3, F + "Date de naissance : ____", "12 mars 2006", ["Mensah", "Kumasi", "ghanéen"], "Date of birth: 12 March 2006.", "Date de naissance = the day you were born.");
  X("13.2", 4, F + "Nationalité : ____", "ghanéen", ["Ghana", "ghanéenne", "KNUST"], "Nationality: Ghanaian.", "Kofi is a man, so the masculine ghanéen. (The worksheet says: fill in your own details.)");
  X("13.2", 5, F + "Adresse : ____", "KNUST, Kumasi", ["Kofi Mensah", "kofi.mensah@gmail.com", "ghanéen"], "Address: KNUST, Kumasi.", "Adresse = where you live.");
  X("13.2", 6, F + "Courriel : ____", "kofi.mensah@gmail.com", ["Kofi Mensah", "12 mars 2006", "Kumasi"], "Email: kofi.mensah@gmail.com.", "Courriel = email (Canadian French for 'e-mail').");
})(window.FR_ROWS, window.FR_NOTE_BY_KEY);

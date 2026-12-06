/* Lesson notes, part A. N(id, translation, simple-English explanation, trick). Vocabulary comes from glossary.js. */
window.FR_NOTES = window.FR_NOTES || {};
window.FR_PASSAGES = [
  ["J'ai 15 ans et je voudrais", "I am 15 and I would like to write to a boy or a girl my age. My name is Guadalupe Castillo. I live in Paris in France but I come from Mexico. I have two older brothers and one little sister. We live in a pretty house with my grandparents. My father is a French teacher and my mother works in a big hotel. I learn French at school and also at home with my father. I like sport and English and Mexican music. I visited Europe at Christmas with my parents. I know London and Madrid a little."],
  ["Maame Abena vend", "Maame Abena sells vegetables at the market. Carrots cost 5 cedis a pack, 500 g of cabbage costs 7 cedis, a kilo of green beans costs 10 cedis, the small tray of tomatoes costs 20 cedis and broccoli costs 5 cedis. Adiza is going to buy two packs of carrots."],
];
(function (N) {
  const n = (id, tr, why, tip) => { N[id] = [tr, why, tip]; };
  const TF = "Find the exact line in the text. Same meaning = Vrai. Opposite = Faux. Not mentioned at all = On ne peut pas savoir.";
  const PR = "Underline the price of each item in the text, then do the sum slowly. Do not trust the first number you see.";
  const BE = "Pick the verb être by the subject: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.";
  const NAT = "Nationalities: say the country, then ask 'man or woman, one or many?' Add -e for a woman and -s for many.";
  const JOB = "Link the job to the place or the action in the sentence. The clue is always in the sentence.";
  const ADJ = "Match the adjective to the noun: feminine adds -e, plural adds -s. Colours that are also fruits or flowers can be tricky.";

  n("F0001", "She is French.  → False.", "She lives in Paris, but she says she comes from Mexico, so she is Mexican, not French.", TF);
  n("F0002", "Her father does not work.  → False.", "The text says her father is a French teacher, so he does work.", TF);
  n("F0003", "She lives in a small house.  → Cannot know.", "The text says 'a pretty house', but never says if it is big or small.", "Watch for a detail the text skips (size, colour, age). If the text never says it, pick 'On ne peut pas savoir'.");
  n("F0004", "She has two older brothers.  → True.", "The text says 'J'ai deux grands frères', which is exactly this sentence.", TF);
  n("F0005", "She does not like sport.  → False.", "She says 'J'aime le sport', so she does like sport. ne...pas makes the sentence negative.", "Spot ne...pas (or n'...pas): it flips the meaning. Then compare to the text.");
  n("F0006", "Her mother works in a hotel.  → True.", "The text says her mother works in a big hotel.", TF);
  n("F0007", "She knows London and Madrid a little.  → True.", "'Je connais un peu Londres et Madrid' means the same thing.", TF);
  n("F0008", "She visited Europe in summer.  → False.", "She visited Europe at Christmas (à Noël), which is winter, not summer (été).", "Look for time words: Noël, été, hiver, janvier. Wrong time word = Faux.");
  n("F0009", "She learns French only at home.  → False.", "She learns French at school (au collège) and also at home. 'Seulement' (only) makes the sentence wrong.", "Words like seulement, toujours, jamais (only, always, never) are strong. They are often the trap.");
  n("F0010", "She has a dog.  → Cannot know.", "The text never mentions any animal, so we cannot say yes or no.", "No mention of the thing at all means 'On ne peut pas savoir'. Do not guess.");

  n("F0011", "How much are the green beans (1 kg)?  → Ten cedis.", "The text says one kilo of green beans costs 10 cedis (dix).", PR);
  n("F0012", "What is the price of two packs of carrots?  → 10 cedis.", "One pack costs 5 cedis, so two packs cost 5 + 5 = 10 cedis.", PR);
  n("F0013", "What is the price of a small tray of tomatoes?  → Twenty cedis.", "The text says the small tray of tomatoes costs 20 cedis (vingt).", PR);
  n("F0014", "Broccoli, 500 g of cabbage and a pack of carrots make...  → 17 cedis.", "Broccoli 5 + cabbage 7 + carrots 5 = 17 cedis.", PR);
  n("F0015", "How much is 500 g of cabbage?  → Seven cedis.", "The text says 500 g of cabbage costs 7 cedis (sept).", "Do not mix sept (7) and six (6) or huit (8). Check the number word.");
  n("F0016", "How many packs of carrots is Adiza going to buy?  → Two.", "The last sentence says she is going to buy 'deux paquets de carottes'.", "'Combien de' asks for a number. Find the number word next to the thing.");
  n("F0017", "How do you ask the price?  → Combien ça coûte?", "'Combien' means 'how much' and 'coûter' means 'to cost'. Together they ask the price.", "Price question = combien. Name question = comment. Time = quand. Reason = pourquoi.");
  n("F0018", "Which question asks the price?  → C'est combien?", "'C'est combien ?' is the short, everyday way to ask 'How much is it?'.", "Look for the word combien WITHOUT 'de'. 'Combien de' asks about quantity, not price.");

  n("F0019", "Hello. I am Raji.", "With 'je' (I) the verb être (to be) becomes 'suis'.", BE);
  n("F0020", "I am Mateo, and you?", "'Je' always goes with 'suis' when it means I am.", BE);
  n("F0021", "I am called Yaw. (to be called)", "Je m'appelle = my name is. With je you use 'm'appelle'.", "The little word before the verb copies the subject: je → me/m', tu → te/t', il → se/s'.");
  n("F0022", "Oh my! What is your teacher called?", "Your teacher is 'he/she', so the verb is 's'appelle' (se → s').", "Third person (il/elle/a name) → s'appelle. Do not use m'appelle for someone else.");
  n("F0023", "Nice to meet you. Are you a student here?", "'Vous' goes with 'êtes' (vous êtes).", BE);
  n("F0024", "And your friends, are they here too?", "'Ils' (they) goes with 'sont'.", BE);
  n("F0025", "Yes, we are students at KNUST.", "'Sommes' only goes with 'nous' (we).", "Look at the verb first. sommes = nous, êtes = vous, sont = ils/elles.");
  n("F0026", "Yes, we are all in second year.", "'Sommes' is the 'we' form of être, so the subject is 'nous'.", "Look at the verb first. sommes = nous, êtes = vous, sont = ils/elles.");
  n("F0027", "Yes, my friends and I are in Paris.", "'Mes amis et moi' means 'we', so the verb is 'sommes'.", "'X et moi' = we = nous. So use the nous form.");
  n("F0028", "What is your name? My name is Kofi.", "The question uses 'tu', but you answer about yourself, so use 'je m'appelle'.", "Question uses tu or vous. Your ANSWER uses je.");
  n("F0029", "He is called Mr Bovary.", "'S'appelle' is the he/she form, so the subject is 'il'.", "se/s' before the verb points to il, elle or a name.");
  n("F0030", "What do you do for a living? I am a student.", "'Que faites-vous dans la vie ?' asks your job. You answer with a job word: étudiant.", "'Dans la vie' = what is your job. The answer must be a job, not a feeling or nationality.");
  n("F0031", "I am delighted to meet you.", "'Enchanté' is the polite phrase you say when you meet someone.", "Learn the set phrase: enchanté(e) de faire votre connaissance = pleased to meet you.");
  n("F0032", "I always go to class on time. (to go)", "With 'je' the verb aller becomes 'vais'.", "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont.");
  n("F0033", "What is your phone number? Answer:", "A question about a number needs an answer with a number.", "Match the question word to the answer type: numéro → numbers, nom → name, âge → years.");
  n("F0034", "What is your name? My name is Helena.", "'Vous vous appelez comment ?' means 'What is your name?', so you give your name.", "'Comment' + s'appeler = ask for a name. Answer: je m'appelle...");
  n("F0035", "Have you seen my glasses? I can't see well without them.", "'Elles' means the missing things are plural and feminine. Glasses (lunettes) are what help you see.", "Use the clue after the question mark: what helps you see? Glasses.");
  n("F0036", "Is your phone number really 04 75 12 12?", "A string of digits is a phone number (numéro de téléphone).", "Look at what follows: digits = numéro.");
  n("F0037", "Here is my friend. She lives in Cannes.", "'Elle' (she) tells you the friend is a woman, so use the feminine word 'amie'.", "Subject elle → pick the feminine noun.");
  n("F0038", "What is your nationality?", "The line asks where you are from, which is your nationality.", "'D'où' (where from) goes with nationalité.");

  n("F0039", "I am a woman and I come from Japan. I am Japanese.", "A woman needs the feminine form: japonaise (-aise).", NAT);
  n("F0040", "I come from the United States. I am (a woman) American.", "Feminine of américain is américaine.", NAT);
  n("F0041", "I come from Germany. I am (a man) German.", "Allemagne is the country, allemand is the man.", "Country and nationality are different words: Allemagne vs allemand.");
  n("F0042", "Budu comes from Ghana. So he is Ghanaian.", "He is a man, so we use the masculine ghanéen.", NAT);
  n("F0043", "Ama comes from Canada. She is Canadian.", "She is a woman, so add -ne: canadienne.", NAT);
  n("F0044", "Solomon was born in London. He is English.", "A man from England is anglais.", NAT);
  n("F0045", "I was born in Togo. So I am Togolese.", "'Née' (with e) shows a woman is talking, so use togolaise.", "Born: né = man, née = woman. That tells you the gender.");
  n("F0046", "You were born in Spain. You are Spanish.", "'Né' without e means a man, so use espagnol.", "né (no e) = man. Use the masculine word.");
  n("F0047", "Mohammed and Razac come from Morocco. They are Moroccan.", "Two men means masculine plural: marocains (add -s).", NAT);
  n("F0048", "This cheese is from France. This cheese is French.", "'Fromage' is masculine, so use français (not française).", "Match the NOUN (fromage = masculine), not the country.");
  n("F0049", "Senegal: a man from there is Senegalese.", "The standard word is sénégalais (masculine).", NAT);
  n("F0050", "Côte d'Ivoire: a woman from there is Ivorian.", "Feminine of ivoirien is ivoirienne.", NAT);
  n("F0051", "Burkina Faso: a man from there is Burkinabé.", "Burkinabé does not change for men or women.", "Some nationalities never change (burkinabé, suisse, belge).");
  n("F0052", "Morocco: a woman from there is Moroccan.", "Add -e for a woman: marocaine.", NAT);
  n("F0053", "Chad: a man from there is Chadian.", "The standard masculine word is tchadien.", NAT);
  n("F0054", "Vietnam: a woman from there is Vietnamese.", "The feminine form is vietnamienne.", NAT);
  n("F0055", "Tunisia: a man from there is Tunisian.", "The masculine form is tunisien.", NAT);
  n("F0056", "Spain: a woman from there is Spanish.", "Feminine of espagnol is espagnole.", NAT);
  n("F0057", "Guinea-Bissau: a man from there is Bissau-Guinean.", "The man's form is bissau-guinéen.", NAT);
  n("F0058", "Equatorial Guinea: a woman from there is Equatoguinean.", "The woman's form is équato-guinéenne.", NAT);

  n("F0059", "The postman came by. There is a letter for you.", "The facteur brings the mail, so he is the one who delivers letters.", JOB);
  n("F0060", "My baker makes excellent bread.", "The boulanger bakes bread (pain).", "Bread = boulanger, meat = boucher, hair = coiffeur, pipes = plombier.");
  n("F0061", "I left my car in the Asafo garage. The mechanic will repair it.", "A mécanicien repairs cars.", JOB);
  n("F0062", "My brother is a journalist. He writes for a newspaper.", "Someone who writes in a newspaper is a journaliste.", JOB);
  n("F0063", "She repairs water pipes. She is a plumber.", "She is a woman, so plombière is the feminine of plombier.", JOB);
  n("F0064", "My sister works in a hospital. She is a nurse.", "'Elle' tells you she is a woman, so use infirmière (feminine).", JOB);
  n("F0065", "Mrs Green works at the university. She has many students. She is a professor.", "Someone with many students at a university is a professeure.", JOB);
  n("F0066", "You study French. You are a student.", "'Étudier' (to study) → étudiant is the person who studies.", "The job word often comes from the verb in the sentence.");
  n("F0067", "Bob and Joe repair cars. They are mechanics.", "Add -s for two people: mécaniciens.", JOB);
  n("F0068", "Mrs Dupont works in a pharmacy. She is a pharmacist.", "She is a woman, so pharmacienne.", JOB);
  n("F0069", "Marie has a toothache. She goes to the dentist.", "'Mal aux dents' (toothache) → the dentiste.", "'Avoir mal à...' tells you the body part, then the doctor type.");
  n("F0070", "Who cuts hair?  → The hairdresser.", "A coiffeur does haircuts (coupes de cheveux).", JOB);
  n("F0071", "A cleaning lady cleans the house.", "'Femme de ménage' is the fixed phrase for a cleaning lady.", "Learn fixed phrases whole: femme de ménage, homme d'affaires.");
  n("F0072", "The doctor works at the hospital.", "A médecin treats sick people at the hôpital.", JOB);

  n("F0073", "Choose the correct sentence.  → She has brown hair.", "'Elle' is feminine, so the adjective needs -e: brune.", ADJ);
  n("F0074", "She wears glasses.", "'Elle' takes 'porte' (no -nt). 'Lunettes' is plural, so 'des lunettes'.", "Check the verb ending against the subject first. One person = no -nt.");
  n("F0075", "Her hair is long.", "'Cheveux' is plural (hairs), so 'sont' and 'longs' with an -s.", ADJ);
  n("F0076", "She has big eyes.", "Before a plural adjective, 'des' becomes 'de': de grands yeux.", "des + adjective + noun → de + adjective + noun.");
  n("F0077", "He has a beard and a moustache.", "Barbe and moustache are both feminine, so 'une'.", "Learn the gender with the noun: une barbe, une moustache.");
  n("F0078", "He wears a white shirt.", "Chemise is feminine → blanche. Colour adjectives go after the noun.", ADJ);
  n("F0079", "Her ears are blue.", "Oreilles is feminine plural, so bleues (e + s).", ADJ);
  n("F0080", "She is old(er).", "Feminine of âgé is âgée, with the accent.", ADJ);
  n("F0081", "She wears a black skirt.", "Jupe is feminine singular, so noire (not noirs).", ADJ);
  n("F0082", "A smiling girl.", "The adjective goes after the noun and agrees: une fille souriante.", ADJ);
  n("F0083", "Laura wears a red skirt. (red)", "Rouge already ends in -e, so it stays rouge for a feminine singular noun.", "If the masculine already ends in -e, do not add another one.");
  n("F0084", "William and Thierry wear blue shirts. (blue)", "Chemises is feminine plural, so bleues.", ADJ);
  n("F0085", "Roger wears green trousers. (green)", "Pantalon is masculine singular, so vert (no change).", ADJ);

  n("F0086", "How are you?", "'Comment allez-vous ?' is the polite way to ask how someone is.", "Learn the set greetings as a whole. Do not translate word by word.");
  n("F0087", "Very well, thanks.", "'Très bien' = very well, 'merci' = thanks.", "Eliminate options with words you know are wrong (excuse me, leave me alone).");
  n("F0088", "We like video games.", "'Nous' = we, 'aimons' = like.", "Find the subject first: nous = we, vous = you, ils = they.");
  n("F0089", "The children listen to music twice a day.", "'Deux fois par jour' means twice a day. 'Écouter' means listen.", "Count and match the small words: fois = times, par jour = per day.");
  n("F0090", "Me, I hate swimming.", "'Détester' means to hate, and 'natation' means swimming (not nation).", "Beware false friends: natation looks like nation but means swimming.");
  n("F0091", "Do you have a free room for tonight with breakfast?", "'Chambre libre' is a vacant room. 'Avec petit déjeuner' means breakfast is included.", "Learn hotel phrases: chambre libre, petit déjeuner, nuit.");
  n("F0092", "120 euros for a room with two beds.", "'À deux lits' means with two beds (twin room).", "Break it up: chambre (room) + à deux lits (with two beds).");
  n("F0093", "What time do you serve breakfast?", "'À quelle heure' means at what time.", "Question words: quelle heure = what time, quand = when.");
  n("F0094", "Of course, madam, on the top floor, with a view of the Eiffel Tower.", "'Dernier étage' is the last (top) floor, 'vue sur' means view of.", "Dernier = last. Premier = first.");
  n("F0095", "OK, can you take my luggage up?", "'Pouvez-vous' means can you, and 'monter' means to take up.", "Vous + pouvez = a polite request. Look for 'can you'.");
  n("F0096", "It's true, it's too noisy.", "'Bruyant' means noisy (bruit = noise).", "Link new words to ones you know: bruit → bruyant.");
  n("F0097", "I would like a room for one night.", "'Je voudrais' means I would like. 'Une nuit' means one night.", "Je voudrais = I would like (polite). Not 'I want to sleep'.");
  n("F0098", "We arrive at seven o'clock.", "'Arriver' means to arrive, so 'nous arrivons' is we arrive.", "Check the verb: arriver = come, partir = leave.");

  n("F0099", "Présenter (to introduce).", "The e in 'présenter' has an acute accent (é).", "Listen to the sound: é sounds like 'ay'. If the word is in your head, picture it with the accent.");
  n("F0100", "Français (French).", "Before the letter a, the c needs a cedilla (ç) to sound like s.", "ç only appears before a, o, u. It tells you to say s.");
  n("F0101", "Tête (head).", "'Tête' is spelled with a circumflex (ê).", "A circumflex often replaces an old s: tête ← teste.");
  n("F0102", "Cousin (the same word as in English).", "Cousin is spelled c-o-u-s-i-n.", "Say the word slowly and write the sounds.");
  n("F0103", "Secrétaire (secretary).", "The second e is é, like 'secret'.", "Compare with an English word: secretary → secrétaire.");
  n("F0104", "Être (to be).", "'Être' has a circumflex on the first e.", "Être, fenêtre, forêt: circumflex on e is common.");

  n("F0105", "The son of my sister is my nephew.", "Neveu is the word for the son of your brother or sister.", "Draw the family tree. Son of sibling = neveu, daughter = nièce.");
  n("F0106", "My brother's wife is my sister-in-law.", "Belle-sœur is the wife of your brother (or sister of your spouse).", "belle- / beau- = 'in-law'. Wife of brother → belle-sœur.");
  n("F0107", "The son of my son is my grandson.", "Petit-fils is grandson.", "petit- = grand(child). Son of my son → petit-fils.");
  n("F0108", "My husband's father is my father-in-law.", "Beau-père is father-in-law.", "beau- = in-law (for men), belle- = in-law (for women).");
  n("F0109", "My son's children are my grandchildren.", "Petits-enfants means grandchildren.", "petits-enfants = grand + children.");
  n("F0110", "My father's mother is my grandmother.", "Grand-mère is grandmother.", "grand-père / grand-mère. Easy pair.");
  n("F0111", "My sister's husband is my brother-in-law.", "Beau-frère is brother-in-law.", "beau- = in-law (male).");
  n("F0112", "My aunt's husband is my uncle.", "Oncle is uncle.", "Husband of aunt = uncle.");
  n("F0113", "My father's sister is my aunt.", "Tante is aunt.", "Sister of a parent = tante.");
  n("F0114", "My wife's father is my father-in-law.", "Beau-père is father-in-law.", "Beau-père also means step-father. The sentence tells you which.");
  n("F0115", "Her dog is in the box.", "Chien is masculine singular, so 'son' is used, even when the owner is a woman.", "Possessives agree with the THING owned, not the owner.");
  n("F0116", "You are alone! But where are your children?", "Enfants is plural and you use 'tu', so 'tes'.", "tu → ton/ta/tes. vous → votre/vos.");
  n("F0117", "Hello Marie, where is your bag?", "Sac is masculine, singular, and you talk to Marie (tu), so 'ton'.", "Masculine → ton/son. Feminine → ta/sa. Plural → tes/ses.");
  n("F0118", "I don't know, but their boxes are in my room.", "Boîtes is plural and the owners are many, so 'leurs'.", "Many owners + many things → leurs.");
  n("F0119", "Alice: 'I have two brothers and one sister.' So she has three siblings.", "2 brothers + 1 sister = 3.", "Add the numbers. Watch out for 'frères et sœurs' (siblings).");
  n("F0120", "What is your father called? My father is called Joseph.", "'Mon père' is third person, so 's'appelle'.", "Someone else's name → s'appelle.");

  n("F0121", "6 × 10 =", "6 tens is 60: soixante.", "Learn the tens: 20 vingt, 30 trente, 40 quarante, 50 cinquante, 60 soixante.");
  n("F0122", "70 − 20 =", "70 minus 20 is 50: cinquante.", "Do the math in digits, then match the word.");
  n("F0123", "45 + 20 =", "45 + 20 is 65: soixante-cinq.", "Do the math in digits first. Then say it: 60 + 5.");
  n("F0124", "How do you write 16?  → seize.", "16 is seize. Do not mix with six (6).", "Learn 11–16: onze, douze, treize, quatorze, quinze, seize.");
  n("F0125", "How do you write 13?  → treize.", "13 is treize.", "Learn 11–16 as a group.");
  n("F0126", "How do you write 73?  → soixante-treize.", "French counts 60 + 13 for 73.", "70–79 = soixante + (10 to 19). 73 = 60 + 13.");
  n("F0127", "How do you write 80?  → quatre-vingts.", "80 = 4 × 20, and it takes an s when nothing follows it.", "quatre-vingts (80) but quatre-vingt-un (81). Standard French, not Belgian or Swiss.");
  n("F0128", "How do you write 90?  → quatre-vingt-dix.", "90 = 4 × 20 + 10.", "80–99 use quatre-vingt + number.");
  n("F0129", "How do you write 30?  → trente.", "30 is trente. Do not mix with treize (13).", "-ze = teens (11–16), -te = tens (30, 40...).");
  n("F0130", "How do you write 20?  → vingt.", "20 is vingt (the g and t are silent).", "Silent letters: vingt is pronounced 'van'.");
  n("F0131", "How old is she? She is sixteen.", "In French you HAVE an age (avoir), you are not it.", "Age = avoir. Elle a seize ans.");
  n("F0132", "It is 12:45.  → one o'clock less a quarter.", "12:45 is 15 minutes before one o'clock: treize heures moins le quart (24h clock).", "'Moins le quart' = 15 minutes to. 'Et quart' = 15 past.");
  n("F0133", "It is 9:30.  → nine thirty.", "'Et demie' means half past.", "et demie = :30. et quart = :15. moins le quart = :45.");
  n("F0134", "It is 7:15.  → quarter past seven.", "'Et quart' means 15 minutes past.", "et quart = :15.");
  n("F0135", "It is 4:45.  → quarter to five.", "'Cinq heures moins le quart' is 15 minutes before five.", "moins le quart = quarter to the NEXT hour.");
  n("F0136", "It is 22:10.  → twenty-two ten.", "In the official 24h time you just say the hours and minutes.", "24h time: just say hour + minutes. No quart or demie.");

  n("F0137", "We celebrate New Year in January.", "Janvier is January.", "Learn the months in order: janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.");
  n("F0138", "We celebrate Saint Valentine's Day in February.", "Valentine's Day is on 14 February: février.", "Link each month to a holiday or event you know.");
  n("F0139", "We celebrate Christmas in December.", "Noël is on 25 December.", "Noël = Christmas = décembre.");
  n("F0140", "We celebrate All Saints' Day in November.", "La Toussaint is on 1 November.", "Toussaint = novembre.");
})(window.FR_NOTES);

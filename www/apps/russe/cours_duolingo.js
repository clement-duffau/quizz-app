/* Cours de russe — phrases clés de Duolingo (section 1, unités 3 à 9 ; section 2, unités 1 à 30).
   Même notation que cours.js : « + » après la voyelle accentuée, ph = prononciation (syllabe accentuée en MAJUSCULES).
   Ces leçons n'ont que des phrases : [russe, français, prononciation].
   Le fichier complète window.RU_COURSE ; il est chargé juste après cours.js. */
(function(){
const L = (n, t, em, phrases, tip) => ({ id:'duo' + n.replace(/\D+/g, '-'), t, em, s:'Duolingo · ' + n, tip, words:[], phrases });
window.RU_COURSE = (window.RU_COURSE || []).concat([
 { u:'Duolingo · Section 1', c:'#58A700', lessons:[
  L('section 1, unité 3', 'Manger et boire', '🍞', [
   ['Я ем хлеб.','Je mange du pain.','ya iem khliép'],
   ['Э+то молоко+.','C\'est du lait.','É-ta ma-la-KO'],
   ['Мя+со здесь.','La viande est ici.','MIA-sa zdies’'],
   ['Я не ем мя+со.','Je ne mange pas de viande.','ya ni iem MIA-sa'],
   ['Я не хочу+ сок.','Je ne veux pas de jus.','ya ni kha-TCHOU sok'],
   ['Я пью молоко+.','Je bois du lait.','ya pyou ma-la-KO']
  ], "« Я ем » (je mange) et « я пью » (je bois) : pas besoin d'article, « хлеб » veut dire à la fois « le pain » et « du pain »."),
  L('section 1, unité 4', 'Phrases simples', '🧀', [
   ['Я же+нщина.','Je suis une femme.','ya JÉN-chi-na'],
   ['Же+нщина здесь?','La femme est ici ?','JÉN-chi-na zdies’'],
   ['Кто ест сыр?','Qui mange du fromage ?','kto iest syr'],
   ['Де+вочка ест сыр.','La fillette mange du fromage.','DIÉ-vatch-ka iest syr'],
   ['Да, ко+шка здесь.','Oui, le chat est ici.','da, KOCH-ka zdies’'],
   ['Да, э+то мой дом.','Oui, c\'est ma maison.','da, É-ta moï dom']
  ], "Une question se fait juste avec l'intonation : « Же+нщина здесь? » monte sur le dernier mot."),
  L('section 1, unité 5', 'Saluer', '🌅', [
   ['До+брое у+тро, па+па.','Bonjour (le matin), papa.','DO-bra-ié OU-tra, PA-pa'],
   ['Приве+т, как дела+?','Salut, ça va ?','pri-VIÉT, kak di-LA'],
   ['До+брый день, Бори+с.','Bonjour, Boris.','DO-bryï dien’, ba-RIS']
  ], "Le matin « до+брое у+тро », la journée « до+брый день », le soir « до+брый ве+чер »."),
  L('section 1, unité 6', 'Les objets', '🚲', [
   ['У меня+ есть велосипе+д.','J\'ai un vélo.','ou mi-NIA iest’ vi-la-si-PIET'],
   ['Где мой телефо+н?','Où est mon téléphone ?','gdié moï ti-li-FON'],
   ['У тебя+ есть вода+?','Tu as de l\'eau ?','ou ti-BIA iest’ va-DA'],
   ['У меня+ вода+ и я+блоки.','J\'ai de l\'eau et des pommes.','ou mi-NIA va-DA i YA-bla-ki'],
   ['Э+то не наш стол.','Ce n\'est pas notre table.','É-ta ni nach stol'],
   ['У меня+ есть таре+лка.','J\'ai une assiette.','ou mi-NIA iest’ ta-RIEL-ka']
  ], "« J'ai » se dit « у меня+ есть » : mot à mot « chez moi il y a »."),
  L('section 1, unité 7', 'Le pluriel', '👯', [
   ['Викто+рия и Марк — актёры.','Victoria et Marc sont acteurs.','vik-TO-ri-ya i mark — ak-TIO-ry'],
   ['У меня+ уже+ есть пла+ны.','J\'ai déjà des projets.','ou mi-NIA ou-JÉ iest’ PLA-ny'],
   ['Что едя+т де+вочки?','Que mangent les filles ?','chto i-DIAT DIÉ-vatch-ki'],
   ['Де+вочки едя+т я+блоки.','Les filles mangent des pommes.','DIÉ-vatch-ki i-DIAT YA-bla-ki'],
   ['Где мои+ тетра+ди?','Où sont mes cahiers ?','gdié ma-I ti-TRA-di'],
   ['Вы сёстры?','Vous êtes sœurs ?','vy SIOS-try']
  ], "Le pluriel finit souvent par -ы ou -и : актёр → актёры, де+вочка → де+вочки."),
  L('section 1, unité 8', 'Où es-tu ?', '📍', [
   ['Я в па+рке.','Je suis au parc.','ya f PAR-kié'],
   ['Мы в кафе+.','Nous sommes au café.','my f ka-FÉ'],
   ['Ты до+ма?','Tu es à la maison ?','ty DO-ma'],
   ['Нет, я не до+ма.','Non, je ne suis pas à la maison.','niét, ya ni DO-ma'],
   ['Ма+ма уже+ на рабо+те.','Maman est déjà au travail.','MA-ma ou-JÉ na ra-BO-tié'],
   ['Я уже+ в Росси+и.','Je suis déjà en Russie.','ya ou-JÉ v ra-SI-i']
  ], "Après « в » ou « на » pour dire où l'on est, le mot prend souvent un -е : парк → в па+рке."),
  L('section 1, unité 9', 'En voyage', '🛂', [
   ['Где твой па+спорт?','Où est ton passeport ?','gdié tvoï PAS-part'],
   ['Моя+ ви+за на столе+.','Mon visa est sur la table.','ma-YA VI-za na sta-LIÉ'],
   ['Э+то не на+ши биле+ты!','Ce ne sont pas nos billets !','É-ta ni NA-chi bi-LIÉ-ty'],
   ['Мой бага+ж в такси+.','Mes bagages sont dans le taxi.','moï ba-GACH f tak-SI'],
   ['Да, аэропо+рт далеко+.','Oui, l\'aéroport est loin.','da, a-é-ra-PORT da-li-KO'],
   ['Где оте+ль?','Où est l\'hôtel ?','gdié a-TEL’']
  ])
 ]},
 { u:'Duolingo · Section 2 (1 à 10)', c:'#1CB0F6', lessons:[
  L('section 2, unité 1', 'Les animaux', '🦁', [
   ['Э+то лев.','C\'est un lion.','É-ta lief'],
   ['Медве+дь ест.','L\'ours mange.','mid-VIET’ iest'],
   ['Мышь ест хлеб.','La souris mange du pain.','mych iest khliép'],
   ['Моя+ пти+ца ест я+блоки.','Mon oiseau mange des pommes.','ma-YA PTI-tsa iest YA-bla-ki'],
   ['У меня+ есть у+тка.','J\'ai un canard.','ou mi-NIA iest’ OUT-ka'],
   ['Сова+ живёт в па+рке.','La chouette vit dans le parc.','sa-VA ji-VIOT f PAR-kié']
  ]),
  L('section 2, unité 2', 'Remercier', '🙏', [
   ['Ещё раз спаси+бо.','Encore merci.','i-CHIO ras spa-SI-ba'],
   ['Молоде+ц, Арту+р!','Bravo, Artour !','ma-la-DIETS, ar-TOUR'],
   ['Большо+е спаси+бо, Та+ня!','Merci beaucoup, Tania !','bal’-CHO-ié spa-SI-ba, TA-nia'],
   ['Хорошо+, молоде+ц!','D\'accord, bravo !','kha-ra-CHO, ma-la-DIETS'],
   ['Большо+е спаси+бо, ма+ма!','Merci beaucoup, maman !','bal’-CHO-ié spa-SI-ba, MA-ma']
  ], "« Молоде+ц » (bravo) se dit à un homme comme à une femme."),
  L('section 2, unité 3', 'D\'où viens-tu ?', '🌍', [
   ['Отку+да вы?','D\'où venez-vous ?','at-KOU-da vy'],
   ['Я из Герма+нии.','Je viens d\'Allemagne.','ya iz guir-MA-ni-i'],
   ['Наш учи+тель из Герма+нии.','Notre professeur vient d\'Allemagne.','nach ou-TCHI-til’ iz guir-MA-ni-i'],
   ['Она+ из Росси+и?','Elle vient de Russie ?','a-NA iz ra-SI-i'],
   ['Да, Викто+рия из Росси+и.','Oui, Victoria vient de Russie.','da, vik-TO-ri-ya iz ra-SI-i'],
   ['Вы из Босто+на?','Vous venez de Boston ?','vy iz bas-TO-na']
  ], "« Из » (de, venant de) change la fin du mot : Росси+я → из Росси+и, Босто+н → из Босто+на."),
  L('section 2, unité 4', 'Ce que les gens ont', '🐈', [
   ['У ма+мы есть сестра+.','Maman a une sœur.','ou MA-my iest’ sis-TRA'],
   ['У меня+ нет воды+.','Je n\'ai pas d\'eau.','ou mi-NIA niét va-DY'],
   ['У э+того ма+льчика нет молока+.','Ce garçon n\'a pas de lait.','ou É-ta-va MAL’-tchi-ka niét ma-la-KA'],
   ['У мужчи+ны есть ко+шки и соба+ки.','L\'homme a des chats et des chiens.','ou mou-CHI-ny iest’ KOCH-ki i sa-BA-ki'],
   ['Где сестра+ де+вочки?','Où est la sœur de la fillette ?','gdié sis-TRA DIÉ-vatch-ki'],
   ['У него+ ничего+ нет.','Il n\'a rien.','ou ni-VO ni-tchi-VO niét']
  ], "« Нет » + un nom = « il n'y a pas de » : вода+ → нет воды+, молоко+ → нет молока+. Dans него+ et ничего+, le « г » se dit « v »."),
  L('section 2, unité 5', 'À qui est-ce ?', '📚', [
   ['Где моя+ кни+га?','Où est mon livre ?','gdié ma-YA KNI-ga'],
   ['Ва+ша кни+га на столе+.','Votre livre est sur la table.','VA-cha KNI-ga na sta-LIÉ'],
   ['Э+то их таре+лка?','C\'est leur assiette ?','É-ta ikh ta-RIEL-ka'],
   ['Нет, э+то не её сок.','Non, ce n\'est pas son jus (à elle).','niét, É-ta ni i-YO sok'],
   ['Вот твоё меню+, а вот моё.','Voici ton menu, et voici le mien.','vot tva-YO mi-NIOU, a vot ma-YO'],
   ['Где ва+ши тетра+ди?','Où sont vos cahiers ?','gdié VA-chi ti-TRA-di']
  ]),
  L('section 2, unité 6', 'Demander', '🍎', [
   ['Ты хо+чешь молоко+?','Tu veux du lait ?','ty KHO-tchich ma-la-KO'],
   ['Нет, я хочу+ сок.','Non, je veux du jus.','niét, ya kha-TCHOU sok'],
   ['Я хочу+ ко+шку.','Je veux un chat.','ya kha-TCHOU KOCH-kou'],
   ['Да+йте мне я+блоко, пожа+луйста.','Donnez-moi une pomme, s\'il vous plaît.','DAÏ-tié mnié YA-bla-ka, pa-JA-lous-ta'],
   ['Ты хо+чешь ку+рицу?','Tu veux du poulet ?','ty KHO-tchich KOU-ri-tsou'],
   ['Я хочу+ рис и у+тку.','Je veux du riz et du canard.','ya kha-TCHOU ris i OUT-kou']
  ], "Après « хочу+ » (je veux), un mot féminin en -а passe en -у : ко+шка → ко+шку, у+тка → у+тку."),
  L('section 2, unité 7', 'Compter', '🔢', [
   ['У меня+ два ребёнка.','J\'ai deux enfants.','ou mi-NIA dva ri-BION-ka'],
   ['У неё оди+н тигр.','Elle a un tigre.','ou ni-YO a-DIN tigr'],
   ['Две ко+шки пьют молоко+.','Deux chats boivent du lait.','dvié KOCH-ki pyout ma-la-KO'],
   ['Я ем три ра+за в день.','Je mange trois fois par jour.','ya iem tri RA-za v dien’'],
   ['У ма+мы четы+ре соба+ки.','Maman a quatre chiens.','ou MA-my tchi-TY-rié sa-BA-ki'],
   ['У меня+ одна+ сестра+ и два бра+та.','J\'ai une sœur et deux frères.','ou mi-NIA ad-NA sis-TRA i dva BRA-ta']
  ], "Après 2, 3 et 4, le nom change de forme : два бра+та, три ра+за, четы+ре соба+ки."),
  L('section 2, unité 8', 'Ce que tu fais', '📖', [
   ['Я гото+влю суп.','Je prépare de la soupe.','ya ga-TOV-liou soup'],
   ['Где ты рабо+таешь?','Où travailles-tu ?','gdié ty ra-BO-ta-ich'],
   ['Я рабо+таю на ста+нции.','Je travaille à la gare.','ya ra-BO-ta-you na STAN-tsy-i'],
   ['Ты смо+тришь фильм.','Tu regardes un film.','ty SMO-trich fil’m']
  ], "« Что » se prononce « chto »."),
  L('section 2, unité 9', 'Commander', '🍵', [
   ['Дай мне таре+лку су+па.','Donne-moi une assiette de soupe.','daï mnié ta-RIEL-kou SOU-pa'],
   ['Стака+н со+ка и+ли стака+н воды+?','Un verre de jus ou un verre d\'eau ?','sta-KAN SO-ka I-li sta-KAN va-DY'],
   ['Стака+н воды+, пожа+луйста.','Un verre d\'eau, s\'il vous plaît.','sta-KAN va-DY, pa-JA-lous-ta'],
   ['Ча+шку ча+я, пожа+луйста.','Une tasse de thé, s\'il vous plaît.','TCHACH-kou TCHA-ya, pa-JA-lous-ta'],
   ['Здесь нет ча+я.','Il n\'y a pas de thé ici.','zdies’ niét TCHA-ya'],
   ['Дай мне ещё ма+сла, пожа+луйста.','Donne-moi encore du beurre, s\'il te plaît.','daï mnié i-CHIO MAS-la, pa-JA-lous-ta']
  ]),
  L('section 2, unité 10', 'Activités', '🚶', [
   ['Ты идёшь и+ли нет?','Tu viens ou pas ?','ty i-DIOCH I-li niét'],
   ['Да, я уже+ иду+.','Oui, j\'arrive.','da, ya ou-JÉ i-DOU'],
   ['Вы уже+ гото+вите у+жин?','Vous préparez déjà le dîner ?','vy ou-JÉ ga-TO-vi-tié OU-jin'],
   ['Нет, мы не гото+вим у+жин.','Non, nous ne préparons pas le dîner.','niét, my ni ga-TO-vim OU-jin'],
   ['Ма+льчик идёт в шко+лу.','Le garçon va à l\'école.','MAL’-tchik i-DIOT f CHKO-lou'],
   ['Мы идём домо+й.','Nous rentrons à la maison.','my i-DIOM da-MOÏ']
  ])
 ]},
 { u:'Duolingo · Section 2 (11 à 20)', c:'#CE82FF', lessons:[
  L('section 2, unité 11', 'Ce que j\'aime', '☕', [
   ['Я люблю+ ко+фе.','J\'aime le café.','ya liou-BLIOU KO-fié'],
   ['Он о+чень лю+бит чита+ть.','Il aime beaucoup lire.','on O-tchin’ LIOU-bit tchi-TAT’'],
   ['Де+ти лю+бят пры+гать.','Les enfants aiment sauter.','DIÉ-ti LIOU-biat PRY-gat’'],
   ['Ты лю+бишь рабо+тать до+ма?','Tu aimes travailler à la maison ?','ty LIOU-bich ra-BO-tat’ DO-ma'],
   ['Нет, я не люблю+ рабо+тать до+ма.','Non, je n\'aime pas travailler à la maison.','niét, ya ni liou-BLIOU ra-BO-tat’ DO-ma'],
   ['Моя+ ма+ма лю+бит гото+вить.','Ma mère aime cuisiner.','ma-YA MA-ma LIOU-bit ga-TO-vit’']
  ], "« Люби+ть » : я люблю+, ты лю+бишь, он лю+бит, они+ лю+бят. Le « л » s'ajoute seulement à « je »."),
  L('section 2, unité 12', 'Parler cuisine', '🍲', [
   ['У меня+ нет десе+рта.','Je n\'ai pas de dessert.','ou mi-NIA niét di-SIER-ta'],
   ['Купи+ моро+женое на десе+рт.','Achète de la glace pour le dessert.','kou-PI ma-RO-ji-na-ié na di-SIERT'],
   ['Мне на+до наре+зать карто+шку для су+па.','Je dois couper des pommes de terre pour la soupe.','mnié NA-da na-RIÉ-zat’ kar-TOCH-kou dlia SOU-pa'],
   ['Я хочу+ пригото+вить суп на обе+д.','Je veux préparer une soupe pour le déjeuner.','ya kha-TCHOU pri-ga-TO-vit’ soup na a-BIET'],
   ['Что э+то за хлеб?','C\'est quoi comme pain ?','chto É-ta za khliép'],
   ['Я не ем ры+бу.','Je ne mange pas de poisson.','ya ni iem RY-bou']
  ]),
  L('section 2, unité 13', 'La musique', '🎵', [
   ['Твоя+ му+зыка така+я гро+мкая!','Ta musique est tellement forte !','tva-YA MOU-zy-ka ta-KA-ya GROM-ka-ya'],
   ['Нет, му+зыка не гро+мкая.','Non, la musique n\'est pas forte.','niét, MOU-zy-ka ni GROM-ka-ya'],
   ['Кака+я му+зыка у вас есть?','Quelle musique avez-vous ?','ka-KA-ya MOU-zy-ka ou vas iest’'],
   ['Она+ изве+стный компози+тор.','C\'est une compositrice célèbre.','a-NA iz-VIES-nyï kam-pa-ZI-tar'],
   ['Э+то твоя+ му+зыка?','C\'est ta musique ?','É-ta tva-YA MOU-zy-ka']
  ], "Dans изве+стный, le « т » ne se prononce pas : « iz-VIES-nyï »."),
  L('section 2, unité 14', 'Les couleurs', '🎨', [
   ['Э+тот флаг бе+лый.','Ce drapeau est blanc.','É-tat flak BIÉ-lyï'],
   ['Я хочу+ жёлтый бана+н.','Je veux une banane jaune.','ya kha-TCHOU JOL-tyï ba-NAN'],
   ['Я не люблю+ кра+сный.','Je n\'aime pas le rouge.','ya ni liou-BLIOU KRAS-nyï'],
   ['У него+ си+няя маши+на.','Il a une voiture bleue.','ou ni-VO SI-ni-ya ma-CHI-na'],
   ['Где чёрная соба+ка?','Où est le chien noir ?','gdié TCHOR-na-ya sa-BA-ka'],
   ['У тебя+ есть зелёная гита+ра.','Tu as une guitare verte.','ou ti-BIA iest’ zi-LIO-na-ya gi-TA-ra']
  ]),
  L('section 2, unité 15', 'Où sont les choses', '📦', [
   ['Что в коро+бке?','Qu\'y a-t-il dans la boîte ?','chto f ka-ROP-kié'],
   ['В коро+бке пода+рки.','Il y a des cadeaux dans la boîte.','f ka-ROP-kié pa-DAR-ki'],
   ['В су+мке проду+кты.','Il y a des courses dans le sac.','f SOUM-kié pra-DOUK-ty'],
   ['На крова+ти лежи+т ма+льчик.','Un garçon est allongé sur le lit.','na kra-VA-ti li-JIT MAL’-tchik'],
   ['Очки+ лежа+т на сту+ле.','Les lunettes sont sur la chaise.','atch-KI li-JAT na STOU-lié']
  ], "Les objets « sont couchés » en russe : « очки+ лежа+т на сту+ле », mot à mot « les lunettes sont couchées sur la chaise »."),
  L('section 2, unité 16', 'Poser des questions', '❓', [
   ['Чей э+то стул?','À qui est cette chaise ?','tchieï É-ta stoul'],
   ['Почему+ они+ не в шко+ле?','Pourquoi ne sont-ils pas à l\'école ?','pa-tchi-MOU a-NI ni f CHKO-lié'],
   ['Куда+ они+ иду+т?','Où vont-ils ?','kou-DA a-NI i-DOUT'],
   ['В чём де+ло?','Qu\'est-ce qui se passe ?','f tchiom DIÉ-la'],
   ['Кого+ ты здесь зна+ешь?','Qui connais-tu ici ?','ka-VO ty zdies’ ZNA-ich'],
   ['Когда+ ты гото+вишь за+втрак?','Quand prépares-tu le petit-déjeuner ?','kag-DA ty ga-TO-vich ZAF-trak']
  ], "« Где » demande où l'on est, « куда+ » où l'on va."),
  L('section 2, unité 17', 'Les métiers', '👷', [
   ['Я строи+тель, а мой па+па — писа+тель.','Je travaille dans le bâtiment, et mon père est écrivain.','ya stra-I-til’, a moï PA-pa — pi-SA-til’'],
   ['Рабо+чий рабо+тает на заво+де.','L\'ouvrier travaille à l\'usine.','ra-BO-tchiï ra-BO-ta-it na za-VO-dié'],
   ['Мой колле+га — поэ+т.','Mon collègue est poète.','moï ka-LIÉ-ga — pa-ÈT'],
   ['Вы худо+жник?','Vous êtes peintre ?','vy khou-DOJ-nik'],
   ['Нет, я здесь администра+тор.','Non, je suis l\'administrateur ici.','niét, ya zdies’ ad-mi-nis-TRA-tar'],
   ['Он мой секрета+рь.','C\'est mon secrétaire.','on moï si-kri-TAR’']
  ], "Le tiret « — » remplace le verbe « être » entre deux noms : « Мой колле+га — поэ+т »."),
  L('section 2, unité 18', 'Les lieux', '🌉', [
   ['Их магази+н впереди+.','Leur magasin est devant.','ikh ma-ga-ZIN fpi-ri-DI'],
   ['В го+роде два моста+.','Il y a deux ponts dans la ville.','v GO-ra-dié dva mas-TA'],
   ['Зоопа+рк — во+зле реки+.','Le zoo est près de la rivière.','za-a-PARK — VOZ-lié ri-KI'],
   ['Где вы зака+зываете биле+ты на конце+рты?','Où réservez-vous les billets de concert ?','gdié vy za-KA-zy-va-i-tié bi-LIÉ-ty na kan-TSER-ty'],
   ['Купи+ биле+ты в кио+ске.','Achète les billets au kiosque.','kou-PI bi-LIÉ-ty f ki-OS-kié'],
   ['Спра+ва от гости+ницы есть хоро+ший рестора+н.','À droite de l\'hôtel, il y a un bon restaurant.','SPRA-va at gas-TI-ni-tsy iest’ kha-RO-chiï ris-ta-RAN']
  ]),
  L('section 2, unité 19', 'Destinations', '✈️', [
   ['Моя+ сестра+ е+дет в Евро+пу.','Ma sœur part en Europe.','ma-YA sis-TRA YÉ-dit v iv-RO-pou'],
   ['В каку+ю страну+ она+ е+дет?','Dans quel pays va-t-elle ?','f ka-KOU-you stra-NOU a-NA YÉ-dit'],
   ['Э+та река+ нахо+дится в Брази+лии.','Cette rivière se trouve au Brésil.','É-ta ri-KA na-KHO-dit-sa v bra-ZI-li-i'],
   ['Да, я е+ду в Герма+нию.','Oui, je vais en Allemagne.','da, ya YÉ-dou v guir-MA-ni-you'],
   ['Па+па е+дет в го+род.','Papa va en ville.','PA-pa YÉ-dit v GO-rat']
  ], "Pour aller quelque part, « в » change la fin du mot autrement que pour y être : в Герма+нию (j'y vais), в Герма+нии (j'y suis)."),
  L('section 2, unité 20', 'Les loisirs', '🎸', [
   ['Ве+ра танцу+ет и поёт.','Vera danse et chante.','VIÉ-ra tan-TSOU-it i pa-YOT'],
   ['На чём ты уме+ешь игра+ть?','De quoi sais-tu jouer ?','na tchiom ty ou-MIÉ-ich i-GRAT’'],
   ['Я игра+ю на гита+ре.','Je joue de la guitare.','ya i-GRA-you na gi-TA-rié'],
   ['Он лю+бит игра+ть в баскетбо+л.','Il aime jouer au basket.','on LIOU-bit i-GRAT’ v bas-kid-BOL'],
   ['Его+ де+вушка хорошо+ игра+ет на пиани+но.','Sa copine joue bien du piano.','i-VO DIÉ-vouch-ka kha-ra-CHO i-GRA-it na pi-a-NI-na'],
   ['Мы игра+ем в те+ннис.','Nous jouons au tennis.','my i-GRA-im f TÉ-nis']
  ], "On joue « на » d'un instrument (на гита+ре) et « в » à un sport (в те+ннис).")
 ]},
 { u:'Duolingo · Section 2 (21 à 30)', c:'#FF9600', lessons:[
  L('section 2, unité 21', 'Ce que tu as fait', '🍌', [
   ['Он ел бана+н.','Il mangeait une banane.','on iel ba-NAN'],
   ['Па+па гото+вил мя+со.','Papa cuisinait de la viande.','PA-pa ga-TO-vil MIA-sa'],
   ['Он весь день рабо+тал.','Il a travaillé toute la journée.','on vies’ dien’ ra-BO-tal'],
   ['Она+ ничего+ не ви+дела.','Elle n\'a rien vu.','a-NA ni-tchi-VO ni VI-di-la'],
   ['Ты гото+вила морко+вь?','Tu cuisinais des carottes ?','ty ga-TO-vi-la mar-KOF’'],
   ['Де+вочка гото+вила грибы+.','La fillette cuisinait des champignons.','DIÉ-vatch-ka ga-TO-vi-la gri-BY']
  ], "Le passé finit par -л pour un homme (гото+вил) et -ла pour une femme (гото+вила)."),
  L('section 2, unité 22', 'Ton âge', '🎂', [
   ['Ско+лько ей лет?','Quel âge a-t-elle ?','SKOL’-ka ieï liet'],
   ['Ей три го+да.','Elle a trois ans.','ieï tri GO-da'],
   ['Ско+лько тебе+ лет?','Quel âge as-tu ?','SKOL’-ka ti-BIÉ liet'],
   ['Мне два+дцать де+вять лет.','J\'ai vingt-neuf ans.','mnié DVA-tsat’ DIÉ-vit’ liet'],
   ['Ей во+семь лет, а мне уже+ оди+ннадцать.','Elle a huit ans, et moi déjà onze.','ieï VO-sim’ liet, a mnié ou-JÉ a-DI-na-tsat’'],
   ['Ему+ три+дцать два го+да.','Il a trente-deux ans.','i-MOU TRI-tsat’ dva GO-da']
  ], "L'âge se dit « à moi, 29 ans » : мне два+дцать де+вять лет. Après 2, 3, 4 on dit го+да, à partir de 5 лет."),
  L('section 2, unité 23', 'La famille', '👨‍👩‍👧', [
   ['Их роди+тели живу+т в Аме+рике.','Leurs parents vivent en Amérique.','ikh ra-DI-ti-li ji-VOUT v a-MIÉ-ri-kié'],
   ['Моя+ дочь лю+бит языки+.','Ma fille aime les langues.','ma-YA dotch LIOU-bit ya-zy-KI'],
   ['Ва+ша дочь зна+ет неме+цкий язы+к?','Votre fille parle allemand ?','VA-cha dotch ZNA-it ni-MIÉTS-kiï ya-ZYK'],
   ['Мой де+душка лю+бит меня+.','Mon grand-père m\'aime.','moï DIÉ-douch-ka LIOU-bit mi-NIA'],
   ['Я люблю+ свои+х дя+дю и тётю.','J\'aime mon oncle et ma tante.','ya liou-BLIOU sva-IKH DIA-diou i TIO-tiou'],
   ['Муж и жена+ о+чень лю+бят друг дру+га.','Le mari et la femme s\'aiment beaucoup.','mouch i ji-NA O-tchin’ LIOU-biat drouk DROU-ga']
  ]),
  L('section 2, unité 24', 'Le travail', '💼', [
   ['Мои+ сосе+ди — писа+тели.','Mes voisins sont écrivains.','ma-I sa-SIÉ-di — pi-SA-ti-li'],
   ['У на+шего врача+ мно+го рабо+ты.','Notre médecin a beaucoup de travail.','ou NA-chi-va vra-TCHA MNO-ga ra-BO-ty'],
   ['Бизнесме+нам нра+вится э+тот го+род.','Les hommes d\'affaires aiment cette ville.','biz-nis-MIÉ-nam NRA-vit-sa É-tat GO-rat'],
   ['У вас большо+й о+пыт рабо+ты?','Vous avez beaucoup d\'expérience professionnelle ?','ou vas bal’-CHOÏ O-pyt ra-BO-ty'],
   ['У меня+ мно+го о+пыта.','J\'ai beaucoup d\'expérience.','ou mi-NIA MNO-ga O-py-ta'],
   ['Я не понима+ю на+шего нача+льника, но рабо+та мне нра+вится.','Je ne comprends pas notre chef, mais le travail me plaît.','ya ni pa-ni-MA-you NA-chi-va na-TCHAL’-ni-ka, no ra-BO-ta mnié NRA-vit-sa']
  ], "« Мне нра+вится » = « ça me plaît » : la chose aimée est le sujet de la phrase."),
  L('section 2, unité 25', 'Le temps qu\'il fait', '🌫️', [
   ['Идёт дождь.','Il pleut.','i-DIOT dochtch'],
   ['Температу+ра — плюс шесть.','La température est de plus six degrés.','tim-pi-ra-TOU-ra — plious chest’'],
   ['На у+лице тума+н.','Il y a du brouillard dehors.','na OU-li-tsé tou-MAN'],
   ['В па+рке тепло+.','Il fait bon dans le parc.','f PAR-kié tip-LO'],
   ['На не+бе ту+чи.','Il y a des nuages de pluie dans le ciel.','na NIÉ-bié TOU-tchi'],
   ['На у+лице хо+лодно и идёт снег.','Il fait froid dehors et il neige.','na OU-li-tsé KHO-lad-na i i-DIOT sniék']
  ]),
  L('section 2, unité 26', 'Le sport', '⚽', [
   ['Он футболи+ст?','Il est footballeur ?','on fout-ba-LIST'],
   ['Мой брат игра+ет в футбо+льной кома+нде.','Mon frère joue dans une équipe de foot.','moï brat i-GRA-it f fout-BOL’-naï ka-MAN-dié'],
   ['Мы игра+ем в хокке+й.','Nous jouons au hockey.','my i-GRA-im f kha-KIEÏ'],
   ['Мы трениру+емся на стадио+не.','Nous nous entraînons au stade.','my tri-ni-ROU-im-sia na sta-di-O-nié'],
   ['Кто вы+играл, а кто проигра+л?','Qui a gagné et qui a perdu ?','kto VY-i-gral, a kto pra-i-GRAL'],
   ['На+ша кома+нда вы+играла матч.','Notre équipe a gagné le match.','NA-cha ka-MAN-da VY-i-gra-la match']
  ], "Le préfixe вы- prend toujours l'accent : вы+играл (il a gagné)."),
  L('section 2, unité 27', 'Les mois', '📅', [
   ['Сейча+с янва+рь, а не дека+брь.','C\'est janvier maintenant, pas décembre.','si-TCHAS yan-VAR’, a ni di-KABR’'],
   ['Ве+ра бу+дет в Москве+ в конце+ апре+ля.','Vera sera à Moscou fin avril.','VIÉ-ra BOU-dit v mas-KVIÉ f kan-TSÉ a-PRIÉ-lia'],
   ['Мой о+тпуск — в конце+ ию+ля.','Mes vacances sont fin juillet.','moï OT-pousk — f kan-TSÉ i-YOU-lia'],
   ['Ей бу+дет два+дцать в а+вгусте.','Elle aura vingt ans en août.','ieï BOU-dit DVA-tsat’ v AV-gous-tié'],
   ['Я люблю+ ноя+брь.','J\'aime novembre.','ya liou-BLIOU na-YABR’'],
   ['В феврале+ бы+ло мно+го сне+га.','Il y avait beaucoup de neige en février.','f fiv-ra-LIÉ BY-la MNO-ga SNIÉ-ga']
  ], "Les mois ne prennent pas de majuscule en russe : янва+рь, апре+ль, ноя+брь."),
  L('section 2, unité 28', 'Décrire les gens', '🧒', [
   ['Он мой ста+рший брат.','C\'est mon grand frère.','on moï STAR-chiï brat'],
   ['У тебя+ есть мла+дший брат?','Tu as un petit frère ?','ou ti-BIA iest’ MLAT-chiï brat'],
   ['У меня+ есть мла+дшая сестра+ и мла+дший брат.','J\'ai une petite sœur et un petit frère.','ou mi-NIA iest’ MLAT-cha-ya sis-TRA i MLAT-chiï brat'],
   ['Како+й у+мный ребёнок!','Quel enfant intelligent !','ka-KOÏ OUM-nyï ri-BIO-nak'],
   ['Я плохо+й компози+тор, зато+ хоро+ший учи+тель.','Je suis un mauvais compositeur, mais un bon professeur.','ya pla-KHOÏ kam-pa-ZI-tar, za-TO kha-RO-chiï ou-TCHI-til’'],
   ['Я ду+маю, они+ хоро+шие роди+тели.','Je pense que ce sont de bons parents.','ya DOU-ma-you, a-NI kha-RO-chi-ié ra-DI-ti-li']
  ]),
  L('section 2, unité 29', 'Le passé', '🛏️', [
   ['Я лежа+л на крова+ти.','J\'étais allongé sur le lit.','ya li-JAL na kra-VA-ti'],
   ['У двери+ стоя+ла же+нщина.','Une femme se tenait à la porte.','ou dvi-RI sta-YA-la JÉN-chi-na'],
   ['Мы говори+ли о фи+льме.','Nous parlions du film.','my ga-va-RI-li a FIL’-mié'],
   ['Он про+бовал рабо+тать, хотя+ и хоте+л спать.','Il essayait de travailler, même s\'il avait sommeil.','on PRO-ba-val ra-BO-tat’, kha-TIA i kha-TIEL spat’'],
   ['В пять лет я не уме+ла чита+ть.','À cinq ans, je ne savais pas lire.','f piat’ liet ya ni ou-MIÉ-la tchi-TAT’'],
   ['Моя+ жена+ жила+ в Москве+.','Ma femme habitait à Moscou.','ma-YA ji-NA ji-LA v mas-KVIÉ']
  ], "Au passé, « мы », « вы » et « они+ » prennent -ли : мы говори+ли."),
  L('section 2, unité 30', 'Les vêtements', '🧥', [
   ['Мой брат хо+чет купи+ть оде+жду.','Mon frère veut acheter des vêtements.','moï brat KHO-tchit kou-PIT’ a-DIÉJ-dou'],
   ['Мне нужна+ хоро+шая ку+ртка.','J\'ai besoin d\'une bonne veste.','mnié nouj-NA kha-RO-cha-ya KOURT-ka'],
   ['Ско+лько сто+ят вон те брю+ки?','Combien coûte ce pantalon là-bas ?','SKOL’-ka STO-yat von tié BRIOU-ki'],
   ['Да+йте, пожа+луйста, вон то пальто+.','Donnez-moi ce manteau là-bas, s\'il vous plaît.','DAÏ-tié, pa-JA-lous-ta, von to pal’-TO'],
   ['У вас есть руба+шка поме+ньше?','Vous avez une chemise plus petite ?','ou vas iest’ rou-BACH-ka pa-MIÉN’-ché'],
   ['Како+й вам ну+жен разме+р?','Quelle taille vous faut-il ?','ka-KOÏ vam NOU-jin raz-MIÉR']
  ], "« Брю+ки » (le pantalon) est toujours au pluriel en russe, d'où « сто+ят » (ils coûtent).")
 ]}
]);
})();

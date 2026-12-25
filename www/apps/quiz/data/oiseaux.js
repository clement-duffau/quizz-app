/* Oiseaux — reconnaître l'oiseau en photo (i = img/oiseaux/<i>.jpg) */
(function(){
const J = '🏡', S = '🌳', E = '🦢', R = '🦉';
const b = (k, e, i, r, w, f) => ({k, e, i, iq:1, q:"Quel est cet oiseau ?", r, w, f});
const items = [
 // Au jardin
 b('Jardin',J,'rouge-gorge','Le rouge-gorge',["Le rougequeue noir","Le pinson des arbres","La mésange bleue"],"Très territorial, il chante même l'hiver, parfois la nuit près des lampadaires."),
 b('Jardin',J,'mesange-charbonniere','La mésange charbonnière',["La mésange bleue","La sittelle torchepot","Le verdier"],"Reconnaissable à sa « cravate » noire sur le ventre jaune."),
 b('Jardin',J,'mesange-bleue','La mésange bleue',["La mésange charbonnière","Le rouge-gorge","Le pinson des arbres"],"Une habituée des mangeoires et des nichoirs."),
 b('Jardin',J,'merle-noir','Le merle noir',["L'étourneau","La corneille","Le choucas"],"Le mâle est noir à bec jaune ; la femelle, elle, est brune."),
 b('Jardin',J,'moineau-domestique','Le moineau domestique',["Le pinson des arbres","Le bruant jaune","L'accenteur mouchet"],"Il vit près des humains depuis des millénaires, mais devient plus rare en ville."),
 b('Jardin',J,'pinson-des-arbres','Le pinson des arbres',["Le moineau domestique","Le bouvreuil","Le rouge-gorge"],"Son chant joyeux annonce le printemps."),
 b('Jardin',J,'chardonneret-elegant','Le chardonneret élégant',["Le bouvreuil","Le verdier","Le serin cini"],"Masque rouge et ailes barrées de jaune ; il raffole des graines de chardon."),
 b('Jardin',J,'hirondelle-rustique','L\'hirondelle rustique',["Le martinet noir","L'hirondelle de fenêtre","Le guêpier d'Europe"],"Gorge rouge et longue queue fourchue ; elle passe l'hiver en Afrique."),
 b('Jardin',J,'troglodyte-mignon','Le troglodyte mignon',["Le roitelet","Le moineau domestique","Le rouge-gorge"],"Minuscule, la queue dressée, mais avec un chant très puissant pour sa taille."),
 // Forêts et campagnes
 b('Campagne',S,'martin-pecheur','Le martin-pêcheur',["Le guêpier d'Europe","Le rollier","La mésange bleue"],"Il plonge comme une flèche pour attraper de petits poissons."),
 b('Campagne',S,'huppe-fasciee','La huppe fasciée',["Le geai des chênes","Le pic vert","Le coucou gris"],"Sa crête s'ouvre en éventail ; son nom latin, Upupa, imite son cri « oup-oup-oup »."),
 b('Campagne',S,'coucou-gris','Le coucou gris',["L'épervier","La tourterelle","Le faucon crécerelle"],"Il pond dans le nid d'autres oiseaux, qui élèvent son petit à sa place."),
 b('Campagne',S,'geai-des-chenes','Le geai des chênes',["La pie bavarde","La huppe fasciée","Le rollier"],"Il cache des glands pour l'hiver… et en oublie beaucoup, ce qui plante des chênes."),
 b('Campagne',S,'pic-epeiche','Le pic épeiche',["Le pic vert","La sittelle torchepot","La huppe fasciée"],"Il tambourine sur les troncs pour marquer son territoire."),
 b('Campagne',S,'faisan-de-colchide','Le faisan de Colchide',["La perdrix grise","Le grand tétras","Le paon"],"Venu d'Asie, il a été introduit en Europe pour la chasse."),
 b('Campagne',S,'guepier-d-europe','Le guêpier d\'Europe',["Le martin-pêcheur","Le rollier","La huppe fasciée"],"Il attrape guêpes et abeilles en vol, puis frotte leur dard contre une branche."),
 // Eaux et rivages
 b('Eau',E,'heron-cendre','Le héron cendré',["La cigogne blanche","La grue cendrée","L'aigrette garzette"],"Il vole le cou replié, contrairement à la cigogne qui le tend."),
 b('Eau',E,'cigogne-blanche','La cigogne blanche',["Le héron cendré","La grue cendrée","La spatule blanche"],"Elle niche sur les toits et les clochers ; c'est un emblème de l'Alsace."),
 b('Eau',E,'cygne-tubercule','Le cygne tuberculé',["Le cygne chanteur","L'oie cendrée","Le pélican"],"Son bec orange porte une bosse noire, le « tubercule »."),
 b('Eau',E,'canard-colvert','Le canard colvert',["La sarcelle d'hiver","Le canard souchet","Le tadorne de Belon"],"Le mâle a la tête verte ; c'est l'ancêtre de la plupart des canards domestiques."),
 b('Eau',E,'flamant-rose','Le flamant rose',["La spatule blanche","La cigogne blanche","L'ibis sacré"],"Sa couleur vient des petits crustacés qu'il filtre ; on le voit en Camargue."),
 b('Eau',E,'macareux-moine','Le macareux moine',["Le pingouin torda","Le guillemot de Troïl","Le manchot"],"Son bec devient très coloré en été ; il niche aux Sept-Îles, en Bretagne."),
 // Rapaces
 b('Rapaces',R,'chouette-effraie','La chouette effraie',["La chouette hulotte","Le hibou moyen-duc","Le grand-duc d'Europe"],"Son visage blanc en forme de cœur lui vaut le surnom de « dame blanche »."),
 b('Rapaces',R,'chouette-hulotte','La chouette hulotte',["La chouette effraie","Le grand-duc d'Europe","La chevêche d'Athéna"],"C'est elle qui pousse le « hou-hou-hou » des films la nuit."),
 b('Rapaces',R,'grand-duc-d-europe','Le grand-duc d\'Europe',["Le hibou moyen-duc","La chouette hulotte","La chouette effraie"],"Le plus grand rapace nocturne d'Europe, avec ses aigrettes en forme d'oreilles."),
 b('Rapaces',R,'buse-variable','La buse variable',["Le milan royal","L'aigle royal","Le faucon crécerelle"],"Le rapace le plus courant de France ; on la voit souvent perchée au bord des routes."),
 b('Rapaces',R,'milan-royal','Le milan royal',["La buse variable","Le busard des roseaux","L'aigle botté"],"Reconnaissable en vol à sa longue queue rousse et fourchue."),
 // Questions sans photo ajoutées pour varier les parties
 {k:"Jardin",e:J,q:"Quel est le plus petit oiseau d'Europe ?",r:"Le roitelet huppé",w:["Le troglodyte mignon","La mésange bleue","Le pouillot véloce"],f:"Il pèse 5 à 6 grammes, moins qu'une pièce de 2 €."},
 {k:"Jardin",e:J,q:"Quel oiseau construit son nid en boulettes de boue sous les toits ?",r:"L'hirondelle de fenêtre",w:["Le moineau domestique","Le martinet noir","Le rouge-gorge"],f:"Il lui faut plus d'un millier de boulettes de boue pour bâtir son nid."},
 {k:"Jardin",e:J,q:"Quel oiseau peut rester jusqu'à dix mois en vol sans se poser ?",r:"Le martinet noir",w:["L'hirondelle rustique","Le pigeon ramier","L'étourneau sansonnet"],f:"Il mange, boit et dort en volant ; il ne se pose que pour nicher."},
 {k:"Jardin",e:J,q:"Quel oiseau noir et blanc a la réputation de voler les objets brillants ?",r:"La pie bavarde",w:["Le choucas des tours","La corneille noire","Le geai des chênes"],f:"Une réputation surtout due à la légende : des études ont montré qu'elle se méfie plutôt des objets brillants."},
 {k:"Jardin",e:J,q:"Quel oiseau imite les autres oiseaux, et même les sonneries de téléphone ?",r:"L'étourneau sansonnet",w:["Le merle noir","Le moineau domestique","La mésange charbonnière"],f:"Ses imitations sont si bonnes qu'il trompe parfois les ornithologues."},
 {k:"Jardin",e:J,q:"Quel oiseau suit souvent le jardinier qui bêche, à l'affût des vers ?",r:"Le rouge-gorge",w:["Le pinson des arbres","La mésange bleue","Le chardonneret élégant"],f:"Il guette les vers et les insectes que la bêche fait remonter à la surface."},
 {k:"Jardin",e:J,q:"Quel petit oiseau brun à la queue dressée chante très fort pour sa taille ?",r:"Le troglodyte mignon",w:["Le roitelet huppé","L'accenteur mouchet","Le rouge-gorge"],f:"Il ne pèse qu'une dizaine de grammes, mais son chant porte à des centaines de mètres."},
 {k:"Campagne",e:S,q:"Quel oiseau pond ses œufs dans le nid d'autres oiseaux ?",r:"Le coucou gris",w:["Le geai des chênes","La pie bavarde","Le pic épeiche"],f:"Le jeune coucou pousse hors du nid les œufs de ses parents adoptifs, qui l'élèvent quand même."},
 {k:"Campagne",e:S,q:"Pourquoi le pic tambourine-t-il sur les troncs ?",r:"Pour marquer son territoire et creuser son nid",w:["Pour aiguiser son bec","Pour faire fuir les serpents","Pour attirer la pluie"],f:"Il peut donner une vingtaine de coups par seconde sans se faire mal à la tête."},
 {k:"Campagne",e:S,q:"Quel oiseau plante des chênes sans le vouloir en cachant des glands ?",r:"Le geai des chênes",w:["La pie bavarde","Le pic vert","La sittelle torchepot"],f:"Il enterre des milliers de glands pour l'hiver et en oublie une partie, qui germent."},
 {k:"Campagne",e:S,q:"Quel oiseau européen descend les troncs la tête en bas ?",r:"La sittelle torchepot",w:["Le pic épeiche","Le grimpereau des jardins","La mésange bleue"],f:"Elle rétrécit l'entrée de son nid avec de la boue, d'où son nom de « torchepot »."},
 {k:"Campagne",e:S,q:"Quel grand oiseau gris migre en V en criant, avec une grande halte au lac du Der ?",r:"La grue cendrée",w:["L'oie cendrée","Le héron cendré","La cigogne noire"],f:"Des dizaines de milliers de grues s'arrêtent chaque automne au lac du Der, en Champagne."},
 {k:"Campagne",e:S,q:"Quel oiseau des champs chante en s'élevant très haut dans le ciel ?",r:"L'alouette des champs",w:["Le bruant jaune","La perdrix grise","Le pinson des arbres"],f:"Elle peut chanter plusieurs minutes d'affilée, à plus de 50 m de haut."},
 {k:"Eau",e:E,q:"Pourquoi les flamants roses sont-ils roses ?",r:"À cause des pigments des crustacés et des algues qu'ils mangent",w:["Parce qu'ils naissent roses","À cause du soleil","Parce qu'ils se roulent dans la vase"],f:"Les poussins naissent gris ; sans ces pigments, l'adulte pâlit."},
 {k:"Eau",e:E,q:"Quel oiseau fait chaque année la plus longue migration ?",r:"La sterne arctique",w:["L'albatros hurleur","La cigogne blanche","L'hirondelle rustique"],f:"Elle va de l'Arctique à l'Antarctique et revient : jusqu'à 70 000 km par an."},
 {k:"Eau",e:E,q:"Quel oiseau de mer a la plus grande envergure ?",r:"L'albatros hurleur",w:["Le pélican blanc","Le fou de Bassan","Le goéland marin"],f:"Ses ailes peuvent dépasser 3,5 m d'un bout à l'autre."},
 {k:"Eau",e:E,q:"En français, quelle différence y a-t-il entre un pingouin et un manchot ?",r:"Le pingouin vole, le manchot non",w:["Le manchot vole, le pingouin non","Aucune, c'est le même oiseau","Le pingouin vit au pôle Sud"],f:"Le petit pingouin vit dans l'Atlantique Nord ; les manchots vivent dans l'hémisphère Sud."},
 {k:"Eau",e:E,q:"Le bec du martin-pêcheur a inspiré l'avant de quel train ?",r:"Le Shinkansen japonais",w:["Le TGV français","L'Eurostar","Le Transsibérien"],f:"Il réduit le bruit des trains à l'entrée des tunnels, comme le bec qui entre dans l'eau sans éclabousser."},
 {k:"Eau",e:E,q:"Quel oiseau marin plonge en piqué comme une flèche, à près de 100 km/h ?",r:"Le fou de Bassan",w:["Le macareux moine","Le goéland argenté","La mouette rieuse"],f:"Des poches d'air sous la peau amortissent le choc. Sa grande colonie française est aux Sept-Îles, en Bretagne."},
 {k:"Eau",e:E,q:"Pourquoi voit-on souvent les cormorans les ailes étalées au soleil ?",r:"Pour sécher leurs plumes",w:["Pour effrayer les poissons","Pour se réchauffer les pattes","Pour séduire une femelle"],f:"Leur plumage n'est pas totalement imperméable, ce qui les aide à plonger profond."},
 {k:"Rapaces",e:R,q:"Quel oiseau est le plus rapide du monde en piqué ?",r:"Le faucon pèlerin",w:["L'aigle royal","Le martinet noir","L'épervier d'Europe"],f:"Il dépasse 300 km/h quand il fond sur ses proies."},
 {k:"Rapaces",e:R,q:"Comment distinguer un hibou d'une chouette ?",r:"Le hibou a des aigrettes, des plumes en forme d'oreilles",w:["La chouette est toujours plus grande","Le hibou ne sort que le jour","La chouette a des aigrettes"],f:"Le grand-duc et le moyen-duc ont des aigrettes ; la hulotte et l'effraie n'en ont pas."},
 {k:"Rapaces",e:R,q:"De combien une chouette peut-elle tourner la tête ?",r:"Environ 270°",w:["90°","180°","360°"],f:"Ses yeux ne bougent pas dans leurs orbites : elle compense en tournant la tête."},
 {k:"Rapaces",e:R,q:"Quel vautour lâche des os sur les rochers pour les casser et en manger la moelle ?",r:"Le gypaète barbu",w:["Le vautour fauve","Le percnoptère d'Égypte","Le vautour moine"],f:"Présent dans les Pyrénées et réintroduit dans les Alpes, il approche 3 m d'envergure."},
 {k:"Rapaces",e:R,q:"Quel rapace pêche en plongeant pattes en avant ?",r:"Le balbuzard pêcheur",w:["Le milan noir","La buse variable","L'aigle botté"],f:"Ses serres rugueuses et un doigt qui pivote l'aident à tenir les poissons glissants."},
 {k:"Rapaces",e:R,q:"Quelle chouette blanche de l'Arctique est la chouette de Harry Potter ?",r:"Le harfang des neiges",w:["La chouette effraie","La chevêche d'Athéna","Le hibou moyen-duc"],f:"Dans les livres, Hedwige est une femelle ; les mâles sont presque entièrement blancs."},
 {k:"Rapaces",e:R,q:"Quel oiseau est l'emblème national des États-Unis ?",r:"Le pygargue à tête blanche",w:["L'aigle royal","Le condor de Californie","Le faucon pèlerin"],f:"Benjamin Franklin aurait préféré le dindon sauvage."},
 {k:"Rapaces",e:R,q:"Quel petit rapace fait du surplace au-dessus des champs pour repérer les campagnols ?",r:"Le faucon crécerelle",w:["L'épervier d'Europe","La buse variable","Le milan royal"],f:"Ce vol immobile s'appelle le « vol en Saint-Esprit »."}
];
window.QUIZ = {
  title: 'Oiseaux', emoji: '🐦', color: '#15803D', color2: '#F59E0B',
  sub: 'Reconnais les oiseaux de France en photo.',
  modes: [
    { id: 'Jardin', label: 'Au jardin', emoji: J },
    { id: 'Campagne', label: 'Forêts et campagnes', emoji: S },
    { id: 'Eau', label: 'Eaux et rivages', emoji: E },
    { id: 'Rapaces', label: 'Rapaces', emoji: R }
  ],
  items
};
})();

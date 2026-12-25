/* Chiens & chats — reconnaître la race en photo (i = img/animaux/<i>.jpg) */
(function(){
const D = '🐕', C = '🐈';
const dog = (i, r, w, f) => ({k:'Chiens', e:D, i, iq:1, q:"Quelle est cette race de chien ?", r, w, f});
const cat = (i, r, w, f) => ({k:'Chats', e:C, i, iq:1, q:"Quelle est cette race de chat ?", r, w, f});
const items = [
 dog('labrador','Labrador',["Golden retriever","Terre-neuve","Rottweiler"],"Originaire de Terre-Neuve, au Canada ; c'est l'un des chiens guides d'aveugles les plus utilisés."),
 dog('berger-allemand','Berger allemand',["Malinois","Husky de Sibérie","Dobermann"],"Le chien de police et de recherche par excellence."),
 dog('golden-retriever','Golden retriever',["Labrador","Setter irlandais","Cocker anglais"],"Créé en Écosse au XIXe siècle pour rapporter le gibier tombé à l'eau."),
 dog('bouledogue-francais','Bouledogue français',["Carlin","Boston terrier","Boxer"],"Ses oreilles « en chauve-souris » le distinguent du bouledogue anglais. Il nage très mal."),
 dog('beagle','Beagle',["Basset hound","Jack russell terrier","Foxhound"],"Un chien de meute anglais au flair redoutable ; Snoopy en est un."),
 dog('caniche','Caniche',["Bichon frisé","Chien d'eau portugais","Lagotto"],"Très intelligent, il existe en quatre tailles, du toy au grand caniche."),
 dog('rottweiler','Rottweiler',["Dobermann","Bouvier bernois","Labrador"],"Il gardait autrefois les troupeaux des bouchers de Rottweil, en Allemagne."),
 dog('teckel','Teckel',["Basset hound","Corgi","Beagle"],"Ses pattes courtes lui permettaient d'entrer dans les terriers de blaireau (Dachs en allemand, d'où son nom anglais, dachshund)."),
 dog('husky-de-siberie','Husky de Sibérie',["Malamute de l'Alaska","Berger allemand","Shiba inu"],"Un chien de traîneau, souvent aux yeux bleus ou vairons (un de chaque couleur)."),
 dog('border-collie','Border collie',["Berger australien","Colley","Berger allemand"],"Un chien de berger réputé le plus intelligent de tous."),
 dog('chihuahua','Chihuahua',["Yorkshire terrier","Carlin","Pinscher nain"],"Le plus petit chien du monde, du nom d'un État du nord du Mexique."),
 dog('dalmatien','Dalmatien',["Braque","Dogue allemand","Pointer"],"Les chiots naissent tout blancs : les taches apparaissent au bout de quelques semaines."),
 dog('carlin','Carlin',["Bouledogue français","Shih tzu","Chihuahua"],"Originaire de Chine ; son museau très court le fait ronfler."),
 dog('bouvier-bernois','Bouvier bernois',["Saint-bernard","Montagne des Pyrénées","Rottweiler"],"Un chien suisse tricolore qui tirait autrefois les charrettes de lait."),
 dog('saint-bernard','Saint-bernard',["Bouvier bernois","Terre-neuve","Dogue allemand"],"Le sauveteur du col du Grand-Saint-Bernard ; le tonnelet d'alcool au cou est une légende."),
 dog('yorkshire-terrier','Yorkshire terrier',["Chihuahua","Shih tzu","Bichon maltais"],"Il chassait les rats dans les filatures du nord de l'Angleterre."),
 dog('dogue-allemand','Dogue allemand',["Dobermann","Dalmatien","Saint-bernard"],"L'un des plus grands chiens du monde : Scooby-Doo en est un."),
 dog('dobermann','Dobermann',["Rottweiler","Berger allemand","Pinscher nain"],"Créé par un percepteur allemand, Louis Dobermann, qui voulait un chien pour le protéger."),
 dog('basset-hound','Basset hound',["Beagle","Teckel","Saint-hubert"],"Ses très longues oreilles aideraient à rabattre les odeurs vers sa truffe."),
 dog('jack-russell-terrier','Jack russell terrier',["Beagle","Fox-terrier","Yorkshire terrier"],"Nommé d'après un pasteur anglais passionné de chasse au renard ; un concentré d'énergie."),
 dog('chow-chow','Chow-chow',["Akita","Spitz","Shiba inu"],"Il a la particularité d'avoir la langue bleu-noir."),
 dog('shiba-inu','Shiba inu',["Akita","Husky de Sibérie","Chow-chow"],"Un petit chien japonais à l'allure de renard, devenu une star d'Internet."),
 dog('levrier-greyhound','Lévrier greyhound',["Whippet","Dobermann","Dalmatien"],"Le chien le plus rapide : environ 70 km/h en pointe."),
 dog('montagne-des-pyrenees','Montagne des Pyrénées',["Bouvier bernois","Saint-bernard","Samoyède"],"Le « patou », gros chien blanc qui protège les troupeaux contre les loups et les ours."),
 dog('bichon-frise','Bichon frisé',["Caniche","Bichon maltais","Samoyède"],"Un petit chien blanc et bouclé qui ne perd presque pas ses poils."),
 cat('maine-coon','Maine coon',["Norvégien","Sibérien","Persan"],"L'un des plus grands chats domestiques ; il vient des États-Unis."),
 cat('siamois','Siamois',["Sacré de Birmanie","Ragdoll","Bengal"],"Originaire de Thaïlande (l'ancien Siam) : corps clair, extrémités foncées et yeux bleus."),
 cat('persan','Persan',["Maine coon","British shorthair","Ragdoll"],"Poil très long et face plate : il demande un brossage quotidien."),
 cat('sphynx','Sphynx',["Devon rex","Siamois","Abyssin"],"Le chat sans poils, apparu au Canada en 1966."),
 cat('bengal','Bengal',["Abyssin","Ocicat","Siamois"],"Issu d'un croisement avec le chat-léopard d'Asie, d'où sa robe tachetée."),
 cat('scottish-fold','Scottish fold',["British shorthair","Chartreux","Persan"],"Ses oreilles sont repliées vers l'avant, à cause d'une mutation génétique."),
 cat('ragdoll','Ragdoll',["Sacré de Birmanie","Siamois","Maine coon"],"Son nom veut dire « poupée de chiffon » : il se laisse aller tout mou quand on le porte."),
 cat('british-shorthair','British shorthair',["Chartreux","Scottish fold","Bleu russe"],"Un chat rond et calme, souvent à la robe gris-bleu."),
 cat('chartreux','Chartreux',["British shorthair","Bleu russe","Korat"],"Une race française au pelage gris-bleu et aux yeux orange cuivré."),
 cat('sacre-de-birmanie','Sacré de Birmanie',["Ragdoll","Siamois","Persan"],"Reconnaissable à ses « gants » blancs aux quatre pattes et à ses yeux bleus."),
 // Questions sans photo ajoutées pour varier les parties
 {k:"Chiens",e:D,q:"Quelle race était à l'origine utilisée pour chasser les blaireaux dans leurs terriers ?",r:"Teckel",w:["Beagle","Basset hound","Jack russell terrier"],f:"En allemand, « Dachshund » veut dire « chien à blaireau »."},
 {k:"Chiens",e:D,q:"Quelle est la plus petite race de chien du monde ?",r:"Chihuahua",w:["Yorkshire terrier","Bichon frisé","Carlin"],f:"Elle porte le nom d'un État du Mexique."},
 {k:"Chiens",e:D,q:"De quelle race était Zeus, le plus grand chien jamais mesuré par le Guinness des records ?",r:"Dogue allemand",w:["Saint-bernard","Mastiff","Terre-neuve"],f:"Il mesurait 1,12 m au garrot."},
 {k:"Chiens",e:D,q:"Quel chien est célèbre pour ses sauvetages dans les Alpes ?",r:"Saint-bernard",w:["Bouvier bernois","Montagne des Pyrénées","Terre-neuve"],f:"Le tonnelet au cou est surtout une légende ; le plus célèbre, Barry, aurait sauvé une quarantaine de personnes."},
 {k:"Chiens",e:D,q:"Quelle race arrive en tête du classement de l'intelligence canine de Stanley Coren ?",r:"Border collie",w:["Caniche","Berger allemand","Golden retriever"],f:"Le caniche arrive deuxième et le berger allemand troisième."},
 {k:"Chiens",e:D,q:"Quelle est la race de chien la plus rapide ?",r:"Lévrier greyhound",w:["Dalmatien","Husky de Sibérie","Dobermann"],f:"Il peut atteindre environ 70 km/h."},
 {k:"Chiens",e:D,q:"Quel chien a la langue bleu-noir ?",r:"Chow-chow",w:["Shiba inu","Carlin","Akita inu"],f:"Le shar-pei, autre race chinoise, a lui aussi la langue foncée."},
 {k:"Chiens",e:D,q:"De quelle couleur naissent les chiots dalmatiens ?",r:"Tout blancs",w:["Déjà tachetés","Tout noirs","Gris"],f:"Leurs taches apparaissent au bout d'une ou deux semaines."},
 {k:"Chiens",e:D,q:"Quelle race était Balto, le chien de traîneau qui apporta un sérum à Nome (Alaska) en 1925 ?",r:"Husky de Sibérie",w:["Samoyède","Akita inu","Border collie"],f:"Il a même sa statue à Central Park, à New York."},
 {k:"Chiens",e:D,q:"De quelle race était Hachikō, qui attendit son maître à la gare de Shibuya pendant près de dix ans ?",r:"Akita inu",w:["Shiba inu","Chow-chow","Husky de Sibérie"],f:"Sa statue devant la gare est un des points de rendez-vous les plus connus de Tokyo."},
 {k:"Chiens",e:D,q:"Quelle race a des oreilles dites « en chauve-souris » ?",r:"Bouledogue français",w:["Carlin","Chihuahua","Bichon frisé"],f:"Il descend en partie de petits bouledogues anglais amenés en France au XIXe siècle."},
 {k:"Chiens",e:D,q:"Combien de dents a un chien adulte ?",r:"42",w:["32","28","36"],f:"Un chiot a 28 dents de lait."},
 {k:"Chiens",e:D,q:"Quel grand chien blanc, surnommé « patou », protège les troupeaux contre l'ours et le loup ?",r:"Montagne des Pyrénées",w:["Bouvier bernois","Saint-bernard","Dogue allemand"],f:"Il vit avec les moutons dès son plus jeune âge pour les considérer comme sa famille."},
 {k:"Chats",e:C,q:"Quelle race de chat domestique est la plus grande ?",r:"Maine coon",w:["Persan","Ragdoll","Bengal"],f:"Les mâles peuvent dépasser 1 m du nez au bout de la queue."},
 {k:"Chats",e:C,q:"Quel chat presque sans poils n'est pourtant pas forcément sans allergie ?",r:"Sphynx",w:["Siamois","Chartreux","Sacré de Birmanie"],f:"Les allergies viennent surtout d'une protéine présente dans la salive et la peau."},
 {k:"Chats",e:C,q:"Quelle race de chat au pelage gris-bleu est d'origine française ?",r:"Chartreux",w:["British shorthair","Bleu russe","Korat"],f:"Ses yeux sont cuivrés ou orangés."},
 {k:"Chats",e:C,q:"Quelle race de chat a les oreilles repliées vers l'avant ?",r:"Scottish fold",w:["Sphynx","Persan","Maine coon"],f:"Cette particularité vient d'une anomalie du cartilage, ce qui fait débat chez les éleveurs."},
 {k:"Chats",e:C,q:"Quel chat devient tout mou quand on le porte, d'où son nom ?",r:"Ragdoll",w:["Persan","Siamois","Bengal"],f:"« Ragdoll » veut dire « poupée de chiffon » en anglais."},
 {k:"Chats",e:C,q:"Combien d'heures dort un chat adulte par jour, en moyenne ?",r:"Environ 15 heures",w:["Environ 8 heures","Environ 5 heures","Environ 22 heures"],f:"Il dort surtout par petites siestes."},
 {k:"Chats",e:C,q:"Combien de griffes a habituellement un chat ?",r:"18",w:["16","20","22"],f:"Cinq à chaque patte avant et quatre à chaque patte arrière."},
 {k:"Chats",e:C,q:"Quel peuple antique vénérait les chats au point de les momifier ?",r:"Les Égyptiens",w:["Les Grecs","Les Romains","Les Celtes"],f:"Tuer un chat pouvait y être puni de mort."},
 {k:"Chats",e:C,q:"Quelle race de chat a une robe tachetée comme un petit léopard ?",r:"Bengal",w:["Siamois","Abyssin","Sacré de Birmanie"],f:"Elle vient d'un croisement avec le chat-léopard d'Asie."},
 {k:"Chats",e:C,q:"Les chats tricolores (noir, roux et blanc) sont presque toujours…",r:"Des femelles",w:["Des mâles","Des persans","Des chatons de moins d'un an"],f:"Le gène de la couleur rousse est porté par le chromosome X : il en faut deux pour cette robe."}
];
window.QUIZ = {
  title: 'Chiens & chats', emoji: '🐶', color: '#9A3412', color2: '#FBBF24',
  sub: 'Reconnais les races en photo.',
  modes: [
    { id: 'Chiens', label: 'Races de chiens', emoji: D },
    { id: 'Chats', label: 'Races de chats', emoji: C }
  ],
  items
};
})();

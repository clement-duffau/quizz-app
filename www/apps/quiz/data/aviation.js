/* Aviation & espace */
(function(){
const P = '🛩️', A = '✈️', S = '🚀';
const items = [
 // Pionniers
 {k:'Pionniers',e:P,i:'wright-flyer',q:"Qui a réussi le premier vol motorisé et contrôlé, en 1903 ?",r:"Les frères Wright",w:["Clément Ader","Louis Blériot","Alberto Santos-Dumont"],f:"12 secondes et 37 mètres, à Kitty Hawk, en Caroline du Nord."},
 {k:'Pionniers',e:P,i:'bleriot-xi',q:"Qui a traversé la Manche en avion le premier, en 1909 ?",r:"Louis Blériot",w:["Roland Garros","Henri Farman","Jean Mermoz"],f:"De Calais à Douvres en 37 minutes, sur son Blériot XI."},
 {k:'Pionniers',e:P,q:"Qui a traversé le premier la Méditerranée en avion, en 1913 ?",r:"Roland Garros",w:["Louis Blériot","Jean Mermoz","Georges Guynemer"],f:"De Fréjus à Bizerte (Tunisie) ; le stade de tennis porte son nom."},
 {k:'Pionniers',e:P,i:'charles-lindbergh',q:"Qui a traversé le premier l'Atlantique en solitaire et sans escale, en 1927 ?",r:"Charles Lindbergh",w:["Amelia Earhart","Jean Mermoz","Antoine de Saint-Exupéry"],f:"De New York au Bourget en 33 heures et demie."},
 {k:'Pionniers',e:P,i:'spirit-of-st-louis',q:"Comment s'appelait l'avion de Charles Lindbergh ?",r:"Spirit of St. Louis",w:["Enola Gay","Flyer","Memphis Belle"],f:"Il n'avait pas de pare-brise avant : le réservoir bouchait la vue, Lindbergh utilisait un périscope."},
 {k:'Pionniers',e:P,i:'amelia-earhart',q:"Quelle aviatrice a été la première femme à traverser l'Atlantique en solitaire, en 1932 ?",r:"Amelia Earhart",w:["Hélène Boucher","Adrienne Bolland","Bessie Coleman"],f:"Elle a disparu en 1937 au-dessus du Pacifique, pendant un tour du monde."},
 {k:'Pionniers',e:P,q:"Quel pilote de l'Aéropostale, surnommé « l'Archange », a disparu en 1936 au-dessus de l'Atlantique Sud ?",r:"Jean Mermoz",w:["Antoine de Saint-Exupéry","Henri Guillaumet","Roland Garros"],f:"Il avait réalisé en 1930 la première traversée postale de l'Atlantique Sud en hydravion."},
 {k:'Pionniers',e:P,i:'montgolfier-brothers',q:"Qui a fait voler la première montgolfière, en 1783 ?",r:"Les frères Montgolfier",w:["Les frères Wright","Les frères Lumière","Les frères Goncourt"],f:"Les premiers passagers : un mouton, un canard et un coq, devant Louis XVI."},
 {k:'Pionniers',e:P,i:'bell-x-1',q:"Qui a été le premier à franchir le mur du son, en 1947 ?",r:"Chuck Yeager",w:["Neil Armstrong","Youri Gagarine","John Glenn"],f:"À bord du Bell X-1, un avion-fusée largué depuis un bombardier."},
 {k:'Pionniers',e:P,q:"Qui a inventé le mot « avion » ?",r:"Clément Ader",w:["Louis Blériot","Les frères Wright","Jules Verne"],f:"Du latin avis, « oiseau » ; son Éole a fait un bond en 1890."},
 {k:'Pionniers',e:P,i:'manfred-von-richthofen',q:"Quel as allemand de 1914-1918 était surnommé le « Baron rouge » ?",r:"Manfred von Richthofen",w:["Ernst Udet","Hermann Göring","Max Immelmann"],f:"80 victoires aériennes, à bord de son triplan Fokker peint en rouge."},
 // Avions
 {k:'Avions',e:A,i:'concorde',q:"Quel avion de ligne supersonique était franco-britannique ?",r:"Le Concorde",w:["Le Tupolev Tu-144","La Caravelle","L'Airbus A380"],f:"Le Tu-144 soviétique a volé le premier, mais a été retiré bien plus tôt."},
 {k:'Avions',e:A,q:"À quelle vitesse volait le Concorde en croisière ?",r:"Environ Mach 2",w:["Environ Mach 1","Environ Mach 3","Environ Mach 1,5"],f:"Paris-New York en 3 h 30 environ, contre 8 h pour un avion classique."},
 {k:'Avions',e:A,q:"En quelle année le Concorde a-t-il été retiré du service ?",r:"2003",w:["1995","2000","2010"],f:"Trois ans après l'accident de Gonesse, en juillet 2000."},
 {k:'Avions',e:A,i:'airbus-a380',q:"Quel est le plus gros avion de ligne de passagers jamais construit en série ?",r:"L'Airbus A380",w:["Le Boeing 747","Le Boeing 777X","L'Airbus A350"],f:"Deux ponts sur toute la longueur, plus de 850 places au maximum."},
 {k:'Avions',e:A,q:"Dans quelle ville se trouvent les principales chaînes d'assemblage d'Airbus en France ?",r:"Toulouse",w:["Bordeaux","Marseille","Nantes"],f:"Notamment à Blagnac, à côté de l'aéroport."},
 {k:'Avions',e:A,i:'boeing-747',q:"Quel avion est surnommé le « Jumbo Jet » ?",r:"Le Boeing 747",w:["Le Boeing 787","L'Airbus A380","Le Lockheed C-5"],f:"Sa bosse caractéristique abrite le poste de pilotage et un pont supérieur."},
 {k:'Avions',e:A,i:'boeing-787-dreamliner',q:"Quel est le surnom du Boeing 787 ?",r:"Dreamliner",w:["Jumbo Jet","Stratocruiser","Triple Seven"],f:"Son fuselage est en grande partie en matériaux composites."},
 {k:'Avions',e:A,i:'cessna-172',q:"Quel avion a été produit au plus grand nombre d'exemplaires ?",r:"Le Cessna 172",w:["Le Boeing 737","Le Douglas DC-3","Le Spitfire"],f:"Plus de 45 000 exemplaires de ce petit avion de tourisme."},
 {k:'Avions',e:A,i:'antonov-an-225-mriya',q:"Quel géant de l'aviation cargo, avion unique au monde, a été détruit en 2022 ?",r:"L'Antonov An-225 Mriya",w:["L'Airbus Beluga XL","Le Boeing 747 Dreamlifter","Le Lockheed C-5 Galaxy"],f:"Le plus gros avion jamais construit, détruit près de Kiev au début de l'invasion russe."},
 {k:'Avions',e:A,i:'flight-recorder',q:"De quelle couleur sont réellement les « boîtes noires » des avions ?",r:"Orange",w:["Noire","Rouge","Jaune"],f:"Une couleur vive pour les retrouver plus facilement dans les débris."},
 {k:'Avions',e:A,q:"Quel mot lance un appel de détresse à la radio ?",r:"Mayday",w:["Pan-pan","Roger","SOS"],f:"De l'anglicisation de « m'aider ». « Pan-pan » signale une urgence moins grave ; SOS est un signal en morse."},
 {k:'Avions',e:A,q:"Dans l'alphabet radio international, quel mot correspond à la lettre B ?",r:"Bravo",w:["Beta","Baker","Boston"],f:"A Alfa, B Bravo, C Charlie, D Delta…"},
 {k:'Avions',e:A,q:"De quelle couleur est le feu de position sur l'aile gauche d'un avion ?",r:"Rouge",w:["Vert","Blanc","Bleu"],f:"Vert à droite, comme pour les bateaux (bâbord rouge, tribord vert)."},
 {k:'Avions',e:A,q:"Mach 1, la vitesse du son au niveau de la mer, vaut environ…",r:"1 225 km/h",w:["980 km/h","1 500 km/h","2 000 km/h"],f:"Elle diminue avec l'altitude, car l'air y est plus froid."},
 // Espace
 {k:'Espace',e:S,i:'vostok-1',q:"Comment s'appelait le vaisseau de Youri Gagarine, premier homme dans l'espace ?",r:"Vostok 1",w:["Soyouz 1","Spoutnik 2","Mercury 7"],f:"108 minutes de vol, un seul tour de la Terre, le 12 avril 1961."},
 {k:'Espace',e:S,i:'sputnik-1',q:"Quel a été le premier satellite artificiel, en 1957 ?",r:"Spoutnik 1",w:["Explorer 1","Vostok 1","Telstar"],f:"Une sphère de 58 cm qui émettait un simple « bip-bip »."},
 {k:'Espace',e:S,i:'laika',q:"Quelle chienne a été le premier être vivant mis en orbite, en 1957 ?",r:"Laïka",w:["Belka","Strelka","Zvezdotchka"],f:"Elle n'a pas survécu ; Belka et Strelka sont revenues vivantes en 1960."},
 {k:'Espace',e:S,i:'valentina-tereshkova',q:"Qui a été la première femme dans l'espace, en 1963 ?",r:"Valentina Terechkova",w:["Sally Ride","Claudie Haigneré","Svetlana Savitskaïa"],f:"Près de 3 jours en orbite, seule à bord de Vostok 6."},
 {k:'Espace',e:S,q:"Qui a été le premier Français dans l'espace, en 1982 ?",r:"Jean-Loup Chrétien",w:["Thomas Pesquet","Patrick Baudry","Jean-François Clervoy"],f:"À bord de la station soviétique Saliout 7."},
 {k:'Espace',e:S,q:"Qui a été la première Française dans l'espace, en 1996 ?",r:"Claudie Haigneré",w:["Hélène Boucher","Jacqueline Auriol","Adrienne Bolland"],f:"Médecin, elle est ensuite devenue ministre de la Recherche."},
 {k:'Espace',e:S,q:"Combien de missions Thomas Pesquet a-t-il faites à bord de l'ISS ?",r:"2",w:["1","3","4"],f:"Proxima (2016-2017) et Alpha (2021), dont il a été le commandant."},
 {k:'Espace',e:S,i:'apollo-11',q:"Quelle mission a posé les premiers hommes sur la Lune ?",r:"Apollo 11",w:["Apollo 13","Apollo 8","Gemini 4"],f:"Le 21 juillet 1969 (heure de Paris), Neil Armstrong et Buzz Aldrin."},
 {k:'Espace',e:S,i:'apollo-13',q:"Quelle mission lunaire a frôlé la catastrophe en 1970 ?",r:"Apollo 13",w:["Apollo 11","Apollo 1","Apollo 17"],f:"« Houston, on a eu un problème » : l'équipage est rentré sain et sauf."},
 {k:'Espace',e:S,q:"Quelle a été la dernière mission à faire marcher des hommes sur la Lune ?",r:"Apollo 17",w:["Apollo 14","Apollo 15","Apollo 11"],f:"En décembre 1972. Douze hommes au total ont marché sur la Lune."},
 {k:'Espace',e:S,q:"Comment s'appelle le programme américain de retour sur la Lune ?",r:"Artemis",w:["Gemini","Mercury","Skylab"],f:"Artémis est la sœur jumelle d'Apollon dans la mythologie grecque."},
 {k:'Espace',e:S,q:"D'où décollent les fusées Ariane ?",r:"De Kourou, en Guyane",w:["De Cap Canaveral","De Baïkonour","De Toulouse"],f:"Près de l'équateur, où la rotation de la Terre donne un élan supplémentaire."},
 {k:'Espace',e:S,q:"Quelle fusée européenne a fait son premier vol en 2024 ?",r:"Ariane 6",w:["Falcon 9","Soyouz","Atlas V"],f:"Elle succède à Ariane 5, retirée en 2023."},
 {k:'Espace',e:S,q:"À quelle altitude place-t-on conventionnellement la limite de l'espace (ligne de Kármán) ?",r:"100 km",w:["10 km","1 000 km","36 000 km"],f:"36 000 km, c'est l'orbite géostationnaire des satellites de télécommunication."},
 {k:'Espace',e:S,q:"Quel rover de la NASA s'est posé sur Mars en 2021 ?",r:"Perseverance",w:["Curiosity","Spirit","Opportunity"],f:"Il emportait le petit hélicoptère Ingenuity, premier engin à voler sur une autre planète."},
 {k:'Espace',e:S,q:"Quel télescope spatial a été lancé fin 2021 ?",r:"Le James Webb",w:["Hubble","Kepler","Gaia"],f:"Lancé par une Ariane 5 depuis Kourou ; il observe surtout dans l'infrarouge."},
 {k:'Espace',e:S,q:"Quelle entreprise a fondé Elon Musk pour lancer des fusées ?",r:"SpaceX",w:["Blue Origin","Virgin Galactic","Rocket Lab"],f:"Ses fusées Falcon 9 reviennent se poser à la verticale pour être réutilisées."},
 {k:'Espace',e:S,q:"Quelle vitesse faut-il atteindre pour échapper à l'attraction terrestre ?",r:"Environ 11,2 km/s",w:["Environ 7,9 km/s","Environ 3 km/s","Environ 30 km/s"],f:"7,9 km/s suffisent pour rester en orbite basse ; 30 km/s, c'est la vitesse de la Terre autour du Soleil."},
 // Questions sans photo ajoutées pour varier les parties
 {k:"Pionniers",e:P,q:"Quelle Française a été la première femme au monde à obtenir son brevet de pilote, en 1910 ?",r:"Raymonde de Laroche",w:["Hélène Boucher","Adrienne Bolland","Maryse Bastié"],f:"De son vrai nom Élise Deroche."},
 {k:"Pionniers",e:P,q:"Quel pilote de l'Aéropostale a écrit « Vol de nuit » et « Terre des hommes » ?",r:"Antoine de Saint-Exupéry",w:["Jean Mermoz","Henri Guillaumet","Joseph Kessel"],f:"Il a disparu en mer en 1944, lors d'une mission de reconnaissance."},
 {k:"Pionniers",e:P,q:"Quel pilote a marché cinq jours dans les Andes enneigées après un accident en 1930 ?",r:"Henri Guillaumet",w:["Jean Mermoz","Antoine de Saint-Exupéry","Didier Daurat"],f:"« Ce que j'ai fait, je te le jure, jamais aucune bête ne l'aurait fait », dit-il à Saint-Exupéry."},
 {k:"Avions",e:A,q:"Quel avion de chasse français est construit par Dassault depuis les années 2000 ?",r:"Le Rafale",w:["Le Mirage 2000","L'Eurofighter Typhoon","Le Gripen"],f:"Il équipe à la fois l'armée de l'Air et la Marine nationale."},
 {k:"Avions",e:A,q:"À quoi servent les winglets, ces petites ailettes relevées au bout des ailes ?",r:"À réduire la traînée et la consommation",w:["À freiner à l'atterrissage","À éclairer la nuit","À guider le ravitaillement"],f:"Elles limitent les tourbillons qui se forment au bout des ailes."},
 {k:"Avions",e:A,q:"Combien de réacteurs a un Airbus A380 ?",r:"4",w:["2","3","6"],f:"Il peut transporter plus de 500 passagers."},
 {k:"Avions",e:A,q:"Quel est l'aéroport le plus fréquenté de France ?",r:"Paris-Charles-de-Gaulle",w:["Paris-Orly","Nice-Côte d'Azur","Lyon-Saint-Exupéry"],f:"Il accueille environ 70 millions de passagers par an."},
 {k:"Avions",e:A,q:"Quelle famille d'avions Airbus concurrence directement le Boeing 737 ?",r:"L'A320",w:["L'A350","L'A330","L'A380"],f:"La famille A320 a dépassé le 737 en nombre de commandes."},
 {k:"Avions",e:A,q:"Que signale un pilote en affichant le code transpondeur 7700 ?",r:"Une urgence",w:["Un détournement","Une panne radio","Un vol militaire"],f:"7500 signale un détournement et 7600 une panne radio."},
 {k:"Avions",e:A,q:"Comment s'appelle la patrouille acrobatique de l'armée de l'Air française ?",r:"La Patrouille de France",w:["Les Red Arrows","Les Frecce Tricolori","Les Blue Angels"],f:"Elle vole sur Alphajet et dessine un drapeau tricolore dans le ciel."},
 {k:"Espace",e:S,q:"Comment s'appelait la première station spatiale, lancée par l'URSS en 1971 ?",r:"Saliout 1",w:["Mir","Skylab","Tiangong 1"],f:"Mir n'a été assemblée qu'à partir de 1986."},
 {k:"Espace",e:S,q:"Quelle navette spatiale soviétique n'a volé qu'une fois, sans équipage ?",r:"Bourane",w:["Soyouz","Energia","Vostok"],f:"Son unique vol, entièrement automatique, a eu lieu en 1988."},
 {k:"Espace",e:S,q:"Combien de navettes spatiales américaines ont été détruites en vol ?",r:"2",w:["1","3","0"],f:"Challenger en 1986 et Columbia en 2003."},
 {k:"Espace",e:S,q:"Quelle sonde européenne a déposé le robot Philae sur une comète ?",r:"Rosetta",w:["Giotto","Huygens","Mars Express"],f:"Philae s'est posé sur la comète Tchouri en novembre 2014."},
 {k:"Espace",e:S,q:"Quel pays a été le troisième à envoyer un humain dans l'espace par ses propres moyens ?",r:"La Chine",w:["L'Inde","Le Japon","La France"],f:"Yang Liwei a volé en 2003 à bord de Shenzhou 5."}
];
window.QUIZ = {
  title: 'Aviation & espace', emoji: '✈️', color: '#334155', color2: '#F97316',
  sub: 'Pionniers, avions et conquête spatiale.',
  modes: [
    { id: 'Pionniers', label: 'Pionniers', emoji: P },
    { id: 'Avions', label: 'Avions et radio', emoji: A },
    { id: 'Espace', label: 'Conquête spatiale', emoji: S }
  ],
  items
};
})();

/* La France en photos (i = img/france/<i>.jpg, photo dans la question) */
(function(){
const C = '🏰', N = '🏞️', V = '🏙️';
const items = [
 // Châteaux et monuments
 {k:'Monuments',e:C,i:'chateau-de-chambord',iq:1,q:"Quel est ce château de la Loire ?",r:"Chambord",w:["Chenonceau","Amboise","Blois"],f:"Commencé en 1519 pour François Ier ; son escalier à double révolution est souvent attribué à Léonard de Vinci."},
 {k:'Monuments',e:C,i:'chateau-de-versailles',iq:1,q:"Comment s'appelle la célèbre galerie de ce château ?",r:"La galerie des Glaces",w:["La galerie d'Apollon","La Grande Galerie","La galerie François Ier"],f:"357 miroirs ; le traité de Versailles y a été signé en 1919."},
 {k:'Monuments',e:C,i:'chateau-de-chenonceau',iq:1,q:"Comment surnomme-t-on ce château qui enjambe le Cher ?",r:"Le château des Dames",w:["Le château du Roi-Soleil","Le château des Templiers","Le château des Brumes"],f:"Diane de Poitiers puis Catherine de Médicis l'ont façonné."},
 {k:'Monuments',e:C,i:'cite-de-carcassonne',iq:1,q:"Dans quelle région se trouve cette cité médiévale fortifiée ?",r:"L'Occitanie",w:["La Provence-Alpes-Côte d'Azur","La Nouvelle-Aquitaine","La Bretagne"],f:"Dans l'Aude ; l'architecte Viollet-le-Duc l'a restaurée au XIXe siècle."},
 {k:'Monuments',e:C,i:'pont-du-gard',iq:1,q:"À quoi servait cet ouvrage romain ?",r:"À transporter de l'eau",w:["À faire passer une route","À défendre une ville","À accueillir des spectacles"],f:"Un aqueduc du Ier siècle, qui amenait l'eau à Nîmes sur environ 50 km."},
 {k:'Monuments',e:C,i:'sacre-cur',iq:1,q:"Sur quelle butte parisienne se dresse cette basilique ?",r:"Montmartre",w:["Montparnasse","La Butte-aux-Cailles","Belleville"],f:"Sa pierre blanchit à la pluie : elle reste blanche malgré la pollution."},
 {k:'Monuments',e:C,i:'notre-dame-de-paris',iq:1,q:"En quelle année un incendie a-t-il fait tomber la flèche de cette cathédrale ?",r:"2019",w:["2015","2017","2021"],f:"Restaurée en cinq ans, elle a rouvert ses portes en décembre 2024."},
 {k:'Monuments',e:C,i:'arenes-de-nimes',iq:1,q:"Dans quelle ville se trouve cet amphithéâtre romain ?",r:"Nîmes",w:["Orange","Lyon","Fréjus"],f:"L'un des amphithéâtres romains les mieux conservés au monde ; on y donne encore des spectacles."},
 {k:'Monuments',e:C,i:'palais-des-papes',iq:1,q:"Dans quelle ville se trouve ce palais, résidence des papes au XIVe siècle ?",r:"Avignon",w:["Arles","Aix-en-Provence","Lyon"],f:"Sept papes se sont succédé à Avignon ; c'est l'un des plus grands palais gothiques du monde."},
 {k:'Monuments',e:C,i:'pont-d-avignon',iq:1,q:"Ce pont célèbre grâce à une chanson est inachevé. Combien lui reste-t-il d'arches ?",r:"4",w:["1","12","22"],f:"Il en comptait 22 ; les crues du Rhône ont emporté les autres."},
 {k:'Monuments',e:C,i:'lascaux',iq:1,q:"De quand datent ces peintures de la grotte de Lascaux ?",r:"De la Préhistoire",w:["De l'Antiquité romaine","Du Moyen Âge","De la Renaissance"],f:"Environ 17 000 ans ; découvertes en 1940 par des adolescents. On visite aujourd'hui des copies."},
 {k:'Monuments',e:C,i:'chateau-de-fontainebleau',iq:1,q:"Quel empereur a fait ses adieux à sa garde dans la cour de ce château, en 1814 ?",r:"Napoléon Ier",w:["Napoléon III","Charles Quint","Louis-Philippe"],f:"Le château a été habité par les souverains pendant huit siècles."},
 {k:'Monuments',e:C,i:'cathedrale-de-chartres',iq:1,q:"Pour quoi cette cathédrale est-elle surtout célèbre ?",r:"Ses vitraux et leur « bleu de Chartres »",w:["Sa tour penchée","Ses gargouilles géantes","Son toit doré"],f:"Plus de 170 vitraux, en grande partie du XIIIe siècle."},
 {k:'Monuments',e:C,i:'cathedrale-de-strasbourg',iq:1,q:"Pendant plus de deux siècles, cette cathédrale a été…",r:"Le plus haut édifice du monde",w:["La plus ancienne d'Europe","Entièrement en marbre blanc","Construite en un an"],f:"142 m de haut, de 1647 à 1874 ; en grès rose des Vosges."},
 {k:'Monuments',e:C,i:'haut-knigsbourg',iq:1,q:"Dans quelle région se dresse ce château fort ?",r:"L'Alsace",w:["La Lorraine","La Bourgogne","Le Jura"],f:"Reconstruit au début du XXe siècle par l'empereur allemand Guillaume II."},
 {k:'Monuments',e:C,i:'hospices-de-beaune',iq:1,q:"Dans quelle région se trouvent ces toits de tuiles vernissées colorées ?",r:"La Bourgogne",w:["L'Alsace","La Provence","La Bretagne"],f:"Un hôpital fondé en 1443 ; ses vins sont vendus aux enchères chaque novembre."},
 // Paysages
 {k:'Nature',e:N,i:'dune-du-pilat',iq:1,q:"Près de quel bassin se trouve cette dune, la plus haute d'Europe ?",r:"Le bassin d'Arcachon",w:["La baie de Somme","Le golfe du Morbihan","L'étang de Berre"],f:"Environ 100 m de haut ; elle avance chaque année vers la forêt."},
 {k:'Nature',e:N,i:'etretat',iq:1,q:"Dans quelle région se trouvent ces falaises et leur arche ?",r:"La Normandie",w:["La Bretagne","Les Hauts-de-France","Les Pays de la Loire"],f:"Sur la côte d'Albâtre ; l'« Aiguille creuse » cache le trésor d'Arsène Lupin."},
 {k:'Nature',e:N,i:'gorges-du-verdon',iq:1,q:"La rivière de ces gorges doit son nom à sa couleur. Laquelle ?",r:"Le vert",w:["Le bleu","Le blanc","Le noir"],f:"Des gorges profondes jusqu'à environ 700 m, en Provence."},
 {k:'Nature',e:N,i:'cirque-de-gavarnie',iq:1,q:"Dans quel massif se trouve ce cirque ?",r:"Les Pyrénées",w:["Les Alpes","Le Massif central","Le Jura"],f:"Sa grande cascade, 422 m, est la plus haute de France métropolitaine."},
 {k:'Nature',e:N,i:'aiguille-du-midi',iq:1,q:"À quelle altitude environ culmine ce piton, desservi par un téléphérique ?",r:"3 842 m",w:["2 500 m","4 810 m","3 000 m"],f:"Face au mont Blanc ; le téléphérique part de Chamonix."},
 {k:'Nature',e:N,i:'calanques',iq:1,q:"Entre quelles villes s'étendent ces criques ?",r:"Marseille et Cassis",w:["Nice et Menton","Toulon et Hyères","Montpellier et Sète"],f:"Un parc national depuis 2012, le premier à la fois terrestre, marin et périurbain d'Europe."},
 {k:'Nature',e:N,i:'pointe-du-raz',iq:1,q:"Dans quel département breton se trouve cette pointe ?",r:"Le Finistère",w:["Le Morbihan","Les Côtes-d'Armor","L'Ille-et-Vilaine"],f:"Face à l'île de Sein, l'un des passages les plus dangereux pour les marins."},
 {k:'Nature',e:N,i:'rocamadour',iq:1,q:"Dans quel département se trouve ce village accroché à la falaise ?",r:"Le Lot",w:["La Dordogne","L'Aveyron","Le Cantal"],f:"Un grand lieu de pèlerinage depuis le Moyen Âge."},
 // Villes
 {k:'Villes',e:V,i:'place-stanislas',iq:1,q:"Dans quelle ville se trouve cette place aux grilles dorées ?",r:"Nancy",w:["Metz","Dijon","Bordeaux"],f:"Aménagée au XVIIIe siècle pour Stanislas, ancien roi de Pologne devenu duc de Lorraine."},
 {k:'Villes',e:V,i:'vieux-port-de-marseille',iq:1,q:"Dans quelle ville se trouve ce port ?",r:"Marseille",w:["Toulon","Nice","Sète"],f:"Les Grecs de Phocée y ont fondé la ville vers 600 avant notre ère."},
 {k:'Villes',e:V,i:'fourviere',iq:1,q:"Quelle ville domine cette basilique, sur sa colline ?",r:"Lyon",w:["Marseille","Lourdes","Grenoble"],f:"On surnomme Fourvière « la colline qui prie », face à la Croix-Rousse, « la colline qui travaille »."},
 {k:'Villes',e:V,i:'saint-malo',iq:1,q:"Comment surnomme-t-on cette ville entourée de remparts ?",r:"La cité corsaire",w:["La ville rose","La cité des papes","La ville lumière"],f:"Ses corsaires, comme Surcouf, attaquaient les navires ennemis avec l'accord du roi."},
 // Questions sans photo ajoutées pour varier les parties
 {k:"Monuments",e:C,q:"Dans quelle ville se trouve la Cité de l'espace ?",r:"Toulouse",w:["Bordeaux","Montpellier","Marseille"],f:"On peut y visiter une station Mir grandeur nature et une fusée Ariane 5."},
 {k:"Monuments",e:C,q:"Dans quel département se trouve le viaduc de Millau ?",r:"L'Aveyron",w:["Le Tarn","La Lozère","L'Hérault"],f:"Le sommet d'un de ses pylônes culmine à 343 m, plus haut que la tour Eiffel."},
 {k:"Monuments",e:C,q:"Quel architecte a conçu la pyramide du Louvre ?",r:"Ieoh Ming Pei",w:["Jean Nouvel","Renzo Piano","Le Corbusier"],f:"Inaugurée en 1989, elle a d'abord fait scandale avant de devenir un symbole de Paris."},
 {k:"Monuments",e:C,q:"Quelle chapelle de Le Corbusier se dresse à Ronchamp ?",r:"Notre-Dame-du-Haut",w:["La Sainte-Chapelle","Notre-Dame-de-la-Garde","La chapelle du Rosaire"],f:"Achevée en 1955 en Haute-Saône, son toit rappelle une coque de navire."},
 {k:"Monuments",e:C,q:"Qui repose au Panthéon de Paris ?",r:"Des personnalités honorées par la Nation",w:["Les rois de France","Les papes d'Avignon","Les maréchaux d'Empire"],f:"Victor Hugo, Marie Curie, Simone Veil ou Joséphine Baker y sont honorés."},
 {k:"Monuments",e:C,q:"Dans quelle basilique reposent la plupart des rois de France ?",r:"La basilique de Saint-Denis",w:["Notre-Dame de Paris","La cathédrale de Reims","La basilique de Vézelay"],f:"Une quarantaine de rois y ont été inhumés, de Dagobert à Louis XVIII."},
 {k:"Monuments",e:C,q:"Dans quelle ville étaient sacrés les rois de France ?",r:"Reims",w:["Paris","Orléans","Chartres"],f:"Selon la tradition, Clovis y fut baptisé ; Charles X y fut le dernier roi sacré, en 1825."},
 {k:"Monuments",e:C,q:"Dans quel manoir d'Amboise Léonard de Vinci a-t-il fini sa vie ?",r:"Le Clos Lucé",w:["Chambord","Chenonceau","Le château de Blois"],f:"Invité par François Ier, il y a vécu ses trois dernières années et y est mort en 1519."},
 {k:"Nature",e:N,q:"Quel est le plus grand lac naturel entièrement en France ?",r:"Le lac du Bourget",w:["Le lac d'Annecy","Le lac Léman","Le lac de Serre-Ponçon"],f:"Le Léman est plus grand mais partagé avec la Suisse ; Serre-Ponçon est un lac artificiel."},
 {k:"Nature",e:N,q:"Quelle est la plus grande forêt de France métropolitaine ?",r:"La forêt des Landes",w:["La forêt de Fontainebleau","La forêt d'Orléans","La forêt de Brocéliande"],f:"Près d'un million d'hectares de pins maritimes, plantés au XIXe siècle pour assainir les marais."},
 {k:"Nature",e:N,q:"Quelle île est surnommée « l'île de Beauté » ?",r:"La Corse",w:["La Réunion","Belle-Île-en-Mer","L'île de Ré"],f:"Son point culminant, le Monte Cinto, atteint 2 706 m."},
 {k:"Nature",e:N,q:"Quel volcan de La Réunion est l'un des plus actifs du monde ?",r:"Le piton de la Fournaise",w:["Le piton des Neiges","La montagne Pelée","Le puy de Dôme"],f:"Il entre en éruption presque chaque année ; le piton des Neiges, son voisin endormi, est le point culminant de l'île."},
 {k:"Nature",e:N,q:"Comment s'appelle l'alignement de volcans endormis d'Auvergne ?",r:"La chaîne des Puys",w:["Le Vercors","Le massif des Vosges","Le Morvan"],f:"Elle compte environ 80 volcans, dont le puy de Dôme (1 465 m)."},
 {k:"Nature",e:N,q:"Où peut-on observer la plus grande colonie de phoques veaux-marins de France ?",r:"En baie de Somme",w:["Dans le golfe du Morbihan","Dans le bassin d'Arcachon","En Camargue"],f:"Des centaines de phoques s'y reposent sur les bancs de sable à marée basse."},
 {k:"Nature",e:N,q:"Quelle zone humide du delta du Rhône est célèbre pour ses chevaux blancs ?",r:"La Camargue",w:["La Brière","Le Marais poitevin","La Dombes"],f:"Ses chevaux naissent bruns ou noirs et blanchissent en grandissant."},
 {k:"Nature",e:N,q:"Quel marais est surnommé « la Venise verte » ?",r:"Le Marais poitevin",w:["La Camargue","La Brière","La Sologne"],f:"On s'y promène en barque à fond plat, sur des canaux bordés de frênes."},
 {k:"Villes",e:V,q:"Quelle ville est surnommée « la Ville rose » ?",r:"Toulouse",w:["Albi","Montpellier","Perpignan"],f:"À cause de la couleur de ses briques en terre cuite."},
 {k:"Villes",e:V,q:"Quelle ville a pour surnom « la capitale des Gaules » ?",r:"Lyon",w:["Autun","Reims","Vienne"],f:"Lugdunum était la capitale des Trois Gaules à l'époque romaine."},
 {k:"Villes",e:V,q:"Dans quelle ville siège le Parlement européen ?",r:"Strasbourg",w:["Lille","Metz","Lyon"],f:"Les grandes sessions s'y tiennent, mais une partie du travail se fait à Bruxelles."},
 {k:"Villes",e:V,q:"Quelle ville célèbre sa Fête des lumières chaque 8 décembre ?",r:"Lyon",w:["Strasbourg","Annecy","Grenoble"],f:"Les habitants posent des lumignons à leurs fenêtres, une tradition née en 1852."},
 {k:"Villes",e:V,q:"Dans quelle ville peut-on visiter un sous-marin nucléaire à la Cité de la mer ?",r:"Cherbourg",w:["Brest","Toulon","Lorient"],f:"On y visite Le Redoutable, premier sous-marin nucléaire lanceur d'engins français."},
 {k:"Villes",e:V,q:"Quelle ville du Nord organise chaque septembre la plus grande brocante d'Europe ?",r:"Lille",w:["Roubaix","Dunkerque","Arras"],f:"Pendant la Braderie, on mange traditionnellement des moules-frites."},
 {k:"Villes",e:V,q:"Quelle ville est surnommée « la Venise des Alpes » ?",r:"Annecy",w:["Chambéry","Grenoble","Évian-les-Bains"],f:"À cause de ses canaux et du Thiou, la rivière qui sort du lac."},
 {k:"Villes",e:V,q:"Près de quelle ville se trouve le parc du Futuroscope ?",r:"Poitiers",w:["Tours","Nantes","Limoges"],f:"Ouvert en 1987, il est consacré à l'image et aux nouvelles technologies."}
];
window.QUIZ = {
  title: 'La France en photos', emoji: '🇫🇷', color: '#1D4ED8', color2: '#EF4444',
  sub: 'Monuments, paysages et villes de France.',
  modes: [
    { id: 'Monuments', label: 'Châteaux et monuments', emoji: C },
    { id: 'Nature', label: 'Paysages', emoji: N },
    { id: 'Villes', label: 'Villes', emoji: V }
  ],
  items
};
})();

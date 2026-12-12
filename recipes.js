const groups={'Féculents':['Spaghetti — 500 g','Penne — 500 g','Riz — 500 g','Semoule — 500 g','Nouilles asiatiques — 250 g','Farine','Chapelure','Pommes de terre — 1 kg'],'Épicerie':['Tomates concassées — 3 boîtes','Coulis de tomate — 2 briques','Concentré de tomate','Bouillon de bœuf','Bouillon de volaille','Huile d’olive','Huile neutre','Sel','Poivre','Herbes de Provence','Thym et laurier','Basilic','Sauce soja','Vin rouge','Vin blanc','Ketchup'],'Légumes':['Ail','Oignons','Échalotes','Carottes — 500 g','Courgettes — 2','Poireaux — 2','Persil','Coriandre','Citron'],'Frigo':['Beurre demi-sel','Crème fraîche','Œufs — 6','Jambon blanc','Lardons','Viande hachée','Filets de poulet','Gnocchis ou raviolis','Pâte brisée','Lait entier'],'Congélateur':['Steaks hachés','Poisson pané','Nems au porc','Portions maison'],'Pain et collations':['Baguette','Pain de mie','Brioche','Confiture','Miel','Nutella','Chocolat au lait','Raisins secs','Bananes','Fruits de saison','Compotes','Mousse au chocolat ou crème brûlée']};
const data=`Pâtes à l’ail et huile d’olive|15|1
Pâtes au beurre demi-sel|10
Pâtes carbonara sans fromage|15|1
Pâtes crème et lardons|15|1
Pâtes tomate basilic|15|1
Raviolis à la viande|10
Gnocchis tomate|10
Steak haché et œuf|10
Omelette aux lardons|10
Œufs coque et mouillettes|10
Œufs brouillés et jambon|10
Galette jambon œuf|10
Sandwich jambon-beurre|5|1
Croque-monsieur sans fromage|10
Nems au porc|15|1
Nuggets|15
Riz au jus de viande|15
Spaghetti bolognaise|25|1
Pâtes ail et viande hachée|20|1
Pâtes champignons crème|20
Boulettes de bœuf tomate|30|1
Riz cantonais|20
Riz sauté poulet|25
Nouilles sautées poulet|20
Bœuf aux oignons chinois|25
Steak frites|25
Poisson pané purée|25
Saucisse purée|25
Escalope milanaise|25|1
Poulet citron|25
Poulet crème|25
Magret de canard|25
Hamburger sans fromage|20
Œufs cocotte|20
Keftas semoule|25
Brochettes|25
Raviolis chinois|20
Boulettes suédoises|30
Bœuf Stroganoff|30
Moules frites|30
Filet mignon crème|40
Rôti de porc|60
Poulet rôti|60
Confit de canard pommes de terre|35
Tomates farcies|50
Courgettes farcies|50
Quiche lorraine sans fromage|45|1
Hachis parmentier sans fromage|45|1
Parmentier de canard|45|1
Lasagnes sans fromage|60
Pizza sans fromage|45
Couscous sans pois chiches|90|1
Choucroute|60|1
Blanquette de veau|100
Bœuf bourguignon|180|1
Pot-au-feu|180|1
Daube de bœuf|180|1
Bœuf aux carottes|120|1
Coq au vin|120
Lapin en sauce|90
Osso buco|120
Tajine de poulet|60
Tajine agneau pruneaux|90
Phở au bœuf|120|1
Ramen au porc|60
Escalope veau échalote|20
Steak sauce poivre riz|20
Poulet herbes de Provence|30
Pâtes boulettes de porc|30
Saucisses tomate|30
Émincé porc crème|25
Pommes de terre jambon œufs|25
Saint-Jacques beurre citron riz|25
Feuilleté saucisse|25
Pâtes au jus de rôti|15`.split('\n').map(x=>x.split('|'));
const recipeLines=["150 g spaghetti;2 gousses ail;2 càs huile d’olive|Cuire les pâtes. Faire blondir doucement l’ail émincé dans l’huile. Mélanger avec un peu d’eau de cuisson.","150 g pâtes;25 g beurre demi-sel|Cuire les pâtes, égoutter et mélanger au beurre.","150 g spaghetti;100 g lardons;100 ml crème fraîche;1 œuf|Cuire les pâtes. Dorer les lardons, ajouter la crème et les pâtes. Incorporer l’œuf battu à feu doux en remuant jusqu’à 71 °C.","150 g pâtes;100 g lardons;100 ml crème fraîche|Cuire les pâtes. Dorer les lardons, ajouter la crème puis mélanger.","150 g pâtes;200 g coulis de tomate;1 gousse ail;5 feuilles basilic|Cuire les pâtes. Faire revenir l’ail, mijoter le coulis 10 min, ajouter le basilic.","250 g raviolis à la viande;20 g beurre demi-sel|Cuire selon le paquet, égoutter et beurrer.","250 g gnocchis;150 g coulis de tomate|Cuire les gnocchis selon le paquet et mélanger au coulis chaud.","150 g steak haché;1 œuf;15 g beurre demi-sel|Cuire le steak à cœur puis l’œuf au plat.","3 œufs;80 g lardons|Dorer les lardons, verser les œufs battus et cuire à feu doux.","2 œufs;100 g baguette;20 g beurre demi-sel|Cuire les œufs 3 min dans l’eau bouillante. Préparer les mouillettes beurrées.","3 œufs;80 g jambon blanc;15 g beurre demi-sel|Brouiller les œufs à feu doux dans le beurre, ajouter le jambon.","1 galette de sarrasin;1 œuf;80 g jambon blanc|Chauffer la galette à la poêle, ajouter l’œuf et le jambon, replier quand le blanc est pris.","150 g baguette;100 g jambon blanc;25 g beurre demi-sel|Ouvrir le pain, beurrer et garnir.","2 tranches pain de mie;80 g jambon blanc;20 g beurre demi-sel|Garnir les tranches de jambon, beurrer l’extérieur et dorer à la poêle.","4 pièces nems au porc|Cuire à l’air fryer selon le paquet, retourner à mi-cuisson.","200 g nuggets|Cuire à l’air fryer selon le paquet.","100 g riz;100 ml jus de viande|Cuire le riz et mélanger au jus réchauffé.","150 g spaghetti;150 g viande hachée;200 g tomates concassées;1 oignon|Dorer l’oignon et la viande à cœur, ajouter les tomates et mijoter 15 min. Servir sur les pâtes.","150 g pâtes;150 g viande hachée;2 gousses ail;2 càs huile d’olive|Cuire les pâtes. Dorer la viande à cœur avec l’ail et l’huile. Mélanger avec un peu d’eau de cuisson.","150 g pâtes;150 g champignons;100 ml crème fraîche|Dorer les champignons, ajouter la crème. Mélanger aux pâtes cuites.","180 g viande hachée;200 g tomates concassées;30 g chapelure;1 œuf|Former les boulettes avec viande, œuf et chapelure. Dorer puis mijoter 20 min dans la tomate jusqu’à cuisson à cœur.","100 g riz;2 œufs;80 g jambon blanc;1 càs sauce soja|Cuire le riz. Brouiller les œufs, ajouter jambon, riz et soja, faire sauter.","100 g riz;150 g filets de poulet;1 carotte;1 càs sauce soja|Cuire le riz. Faire sauter le poulet en dés et la carotte jusqu’à cuisson à cœur, ajouter riz et soja.","120 g nouilles asiatiques;150 g filets de poulet;1 carotte;1 càs sauce soja|Cuire les nouilles. Sauter poulet et carotte, ajouter nouilles et soja.","180 g steak;1 oignon;1 càs sauce soja;100 g riz|Cuire le riz. Saisir le bœuf émincé, faire fondre l’oignon puis mélanger au soja.","180 g steak;300 g pommes de terre;1 càs huile neutre|Couper les pommes de terre en frites, cuire à l’air fryer à 190 °C environ 20 min. Saisir le steak.","200 g poisson pané;300 g pommes de terre;25 g beurre demi-sel|Cuire les pommes de terre à l’eau puis écraser au beurre. Cuire le poisson selon le paquet.","2 saucisses;300 g pommes de terre;25 g beurre demi-sel|Cuire les pommes de terre et écraser au beurre. Cuire les saucisses à cœur.","180 g escalope de veau;1 œuf;50 g chapelure;30 g farine|Passer l’escalope dans farine, œuf puis chapelure. Dorer à la poêle et cuire à cœur.","180 g filets de poulet;1 citron;100 g riz;20 g beurre demi-sel|Cuire le riz. Dorer le poulet, ajouter citron et beurre, poursuivre jusqu’à cuisson à cœur.","180 g filets de poulet;100 ml crème fraîche;1 échalote;100 g riz|Cuire le riz. Dorer poulet et échalote, ajouter crème et cuire à cœur.","200 g magret de canard;300 g pommes de terre|Quadriller la peau, cuire côté peau à feu moyen puis retourner. Servir avec pommes de terre sautées.","1 pain burger;150 g steak haché;1 càs ketchup|Cuire le steak à cœur, toaster le pain et garnir.","2 œufs;60 ml crème fraîche;20 g beurre demi-sel|Beurrer un ramequin, ajouter crème et œufs. Cuire au bain-marie à 180 °C jusqu’à prise des blancs.","180 g viande hachée;100 g semoule;1 gousse ail;10 g persil|Former des boulettes avec ail et persil, cuire à cœur. Préparer la semoule selon le paquet.","200 g porc;1 courgette;1 càs huile d’olive|Couper en cubes, monter les brochettes et griller jusqu’à cuisson à cœur.","250 g raviolis chinois;1 càs sauce soja|Cuire à la vapeur ou selon le paquet, servir avec soja.","180 g viande hachée;100 ml crème fraîche;30 g chapelure;1 œuf|Former les boulettes, dorer et cuire à cœur. Ajouter la crème et réduire.","180 g steak;150 g champignons;100 ml crème fraîche;1 oignon|Saisir le bœuf émincé, faire revenir oignon et champignons, ajouter crème puis viande.","700 g moules;1 échalote;100 ml vin blanc;300 g pommes de terre|Cuire les frites. Nettoyer les moules, cuire à couvert avec échalote et vin jusqu’à ouverture; jeter celles restées fermées.","200 g filet mignon de porc;100 ml crème fraîche;1 échalote|Dorer le porc en médaillons, ajouter échalote et crème, cuire à cœur.","250 g rôti de porc;300 g pommes de terre;1 oignon|Mettre dans un plat avec oignon et pommes de terre, cuire à 180 °C jusqu’à cuisson à cœur.","1 pièce cuisse de poulet;300 g pommes de terre;1 càs huile d’olive|Assaisonner, rôtir à 190 °C avec les pommes de terre jusqu’à 74 °C à cœur.","1 pièce cuisse de canard confite;300 g pommes de terre|Réchauffer le confit au four, faire sauter les pommes de terre dans un peu de graisse de canard.","2 tomates;180 g viande hachée;1 gousse ail;30 g chapelure|Évider les tomates, mélanger chair, viande, ail et chapelure. Farcir, cuire à 180 °C environ 35 min à cœur.","1 courgette;180 g viande hachée;150 g coulis de tomate|Évider la courgette, garnir de viande et tomate, cuire à 180 °C environ 35 min à cœur.","150 g pâte brisée;100 g lardons;2 œufs;100 ml crème fraîche|Foncer un petit moule, dorer les lardons. Verser œufs et crème battus, cuire à 180 °C 30 min.","180 g viande hachée;350 g pommes de terre;25 g beurre demi-sel;1 oignon|Faire une purée. Dorer viande et oignon, couvrir de purée et gratiner à 200 °C 15 min.","1 pièce cuisse de canard confite;350 g pommes de terre;25 g beurre demi-sel|Effilocher le canard réchauffé, couvrir de purée au beurre, gratiner à 200 °C.","100 g feuilles de lasagnes;180 g viande hachée;250 g coulis de tomate;100 ml crème fraîche|Cuire la viande dans le coulis. Alterner feuilles, sauce et crème. Cuire à 180 °C 35 min.","200 g pâte à pizza;120 g coulis de tomate;80 g jambon blanc;1 càs huile d’olive|Étaler la pâte, garnir de tomate et jambon. Cuire à 220 °C 12 à 18 min.","100 g semoule;180 g poulet;1 carotte;1 courgette;200 ml bouillon de volaille|Dorer le poulet, ajouter légumes et bouillon, mijoter jusqu’à cuisson à cœur. Servir avec semoule.","250 g choucroute cuite;2 saucisses;150 g pommes de terre|Réchauffer la choucroute avec les saucisses jusqu’à cuisson à cœur. Servir avec pommes de terre vapeur.","220 g veau à mijoter;1 carotte;100 ml crème fraîche;250 ml bouillon de volaille;100 g riz|Mijoter veau et carotte dans le bouillon 75 min. Ajouter crème, servir avec riz.","250 g bœuf à mijoter;150 ml vin rouge;1 carotte;1 oignon;50 g lardons|Dorer viande et lardons, ajouter légumes et vin, couvrir et mijoter 2 à 3 h.","250 g bœuf à mijoter;2 carottes;1 poireau;200 g pommes de terre;500 ml bouillon de bœuf|Mijoter le bœuf dans le bouillon 2 h, ajouter légumes et pommes de terre pour les 40 dernières minutes.","250 g bœuf à mijoter;150 ml vin rouge;1 carotte;1 oignon;100 g tomates concassées|Dorer le bœuf, ajouter légumes, tomate et vin. Mijoter à couvert 2 à 3 h.","250 g bœuf à mijoter;250 g carottes;1 oignon;250 ml bouillon de bœuf|Dorer viande et oignon, ajouter carottes et bouillon, mijoter 2 h.","1 pièce cuisse de poulet;150 ml vin rouge;50 g lardons;100 g champignons|Dorer poulet et lardons, ajouter vin et champignons, mijoter 75 min à cœur.","250 g lapin;100 ml vin blanc;1 échalote;100 ml crème fraîche|Dorer le lapin, ajouter échalote et vin, mijoter 60 min puis ajouter crème.","250 g jarret de veau;150 g tomates concassées;1 carotte;100 ml vin blanc|Dorer le jarret, ajouter carotte, tomate et vin, mijoter 90 min.","1 pièce cuisse de poulet;1 carotte;1 citron;100 g semoule;200 ml bouillon de volaille|Dorer le poulet, ajouter carotte, citron et bouillon. Mijoter 45 min et servir avec semoule.","250 g agneau à mijoter;60 g pruneaux;1 oignon;100 g semoule|Dorer agneau et oignon, couvrir d’eau et mijoter 75 min. Ajouter pruneaux 20 min avant la fin.","150 g bœuf;120 g nouilles de riz;500 ml bouillon de bœuf;10 g coriandre;1 citron|Mijoter le bouillon avec gingembre et anis si disponibles. Cuire les nouilles et le bœuf émincé dans le bouillon, garnir de coriandre.","150 g porc;120 g nouilles asiatiques;500 ml bouillon de volaille;1 œuf;1 càs sauce soja|Mijoter le porc dans le bouillon jusqu’à cuisson à cœur. Ajouter soja, nouilles cuites et œuf cuit.","180 g escalope de veau;1 échalote;20 g beurre demi-sel;100 ml vin blanc|Saisir le veau, réserver. Faire fondre échalote, déglacer au vin, remettre la viande.","180 g steak;100 g riz;100 ml crème fraîche;1 càc poivre|Cuire le riz, saisir le steak, déglacer la poêle avec crème et poivre.","180 g filets de poulet;1 càc herbes de Provence;1 càs huile d’olive;250 g pommes de terre|Assaisonner et cuire le poulet à cœur, servir avec pommes de terre sautées.","150 g pâtes;180 g porc haché;200 g coulis de tomate;30 g chapelure|Former les boulettes, dorer puis mijoter dans le coulis jusqu’à cuisson à cœur. Servir avec pâtes.","2 saucisses;200 g tomates concassées;1 oignon;100 g riz|Dorer saucisses et oignon, ajouter tomates et mijoter jusqu’à cuisson à cœur. Servir avec riz.","180 g porc;100 ml crème fraîche;1 échalote;100 g riz|Dorer le porc émincé et l’échalote, ajouter crème, cuire à cœur. Servir avec riz.","300 g pommes de terre;100 g jambon blanc;2 œufs|Faire sauter les pommes de terre précuites, ajouter jambon et œufs, cuire jusqu’à prise.","180 g coquilles Saint-Jacques;100 g riz;25 g beurre demi-sel;1 citron|Cuire le riz. Saisir les noix épongées dans le beurre, ajouter citron et cuire jusqu’à chair opaque.","150 g pâte feuilletée;2 saucisses|Enrouler les saucisses dans la pâte, cuire à 200 °C environ 20 min jusqu’à cuisson à cœur.","150 g pâtes;100 ml jus de viande;15 g beurre demi-sel|Cuire les pâtes, réchauffer le jus et mélanger avec le beurre."];

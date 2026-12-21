// Catalogue GOST 31 : source unique des trois maquettes.
// Textes et prix repris du site actuel (dépôt association-gost/GOST-31).
// Un rayon peut appartenir à un groupe (champ « groupe ») : un seul onglet pour le groupe,
// une page d'accueil qui présente ses sous-parties, puis chaque rayon comme d'habitude.
// Les rayons restent séparés pour les promos et l'admin.
window.GROUPES = {
  textile: { titre: 'Textile', court: 'Textile', intro: 'Cinq rayons à découvrir : t-shirts, pulls à capuche, doudoune sans manches, enfant et bébé.' }
};

// Stock (facultatif) : quantité restante par taille. Le site n'affiche que les tailles
// encore disponibles (quantité > 0), jamais les quantités ; « Épuisé » si tout est à 0 ;
// « dernière pièce » s'il en reste 1. « arrivage: true » : produit en cours de livraison, réservable. Produit sans taille : « stock » = un nombre (rien d'affiché au-delà de 1). Sans quantités connues : « tailles » = liste des tailles disponibles. « plusDe » = tailles épuisées à signaler (ex. ['M']).
window.CATALOGUE = [
  {
    id: 'tshirts', groupe: 'textile', titre: 'T-shirts', court: 'T-shirts',
    produits: [
      { id: 'tshirt-10ans', nom: 'T-shirt 10 ans RAID Toulouse · Série limitée', desc: 'Noir, logo anniversaire « 10 ans RAID Toulouse » doré et tricolore sur la poitrine. Série limitée pour célébrer les 10 ans.', prix: 5, unite: 'pièce', img: 'tshirt-10ans.jpg', w: 900, h: 1200, tailles: ['M'] },
      { id: 'tshirt-breacher', nom: 'T-shirt Breacher', desc: 'Green Ranger, logo Breacher sur la poitrine et grand marquage vertical dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-breacher.jpg', w: 900, h: 600 },
      { id: 'tshirt-omega', nom: 'T-shirt Omega', desc: 'Green Ranger, logo Omega sur la poitrine et grand marquage vertical dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-omega.jpg', w: 900, h: 600 },
      { id: 'tshirt-breacher-noir', nom: 'T-shirt Breacher noir', desc: 'Noir, logo Breacher gris sur la poitrine et grand marquage vertical gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-breacher-noir.jpg', w: 900, h: 600 },
      { id: 'tshirt-omega-noir', nom: 'T-shirt Omega noir', desc: 'Noir, logo Omega gris sur la poitrine et grand marquage vertical gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-omega-noir.jpg', w: 900, h: 600 },
      { id: 'tshirt-noir', nom: 'T-shirt noir camouflage', desc: 'Logo RAID camouflage gris sur la poitrine, grand sceau Police Nationale dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-noir.jpg', w: 900, h: 600, plusDe: ['M'] },
      { id: 'tshirt-sable', nom: 'T-shirt Green Ranger', desc: 'Green Ranger, écusson sur la poitrine, drapeau sur la manche, grand RAID noir dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-sable.jpg', w: 900, h: 600, plusDe: ['XL'] },
      { id: 'tshirt-since-rose', nom: 'T-shirt Since 1985 rose', desc: 'Rose, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » bordeaux dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-since-rose.jpg', w: 900, h: 600, tailles: ['10/12 ans', 'XS', 'S', 'M', 'L', 'XL'] },
      { id: 'tshirt-since-vert', nom: 'T-shirt Since 1985 Green Ranger', desc: 'Green Ranger, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » sable dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-since-vert.jpg', w: 900, h: 600, tailles: ['10/12 ans', 'XS', 'S', 'M', 'L', 'XL'] },
      { id: 'tshirt-since-anthracite', nom: 'T-shirt Since 1985 anthracite', desc: 'Gris anthracite, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » blanc dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-since-anthracite.jpg', w: 900, h: 600, tailles: ['10/12 ans', 'XS', 'S', 'M', 'L', 'XL'] },
      { id: 'tshirt-since-noir', nom: 'T-shirt Since 1985 noir', desc: 'Noir, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-since-noir.jpg', w: 900, h: 600, tailles: ['10/12 ans', 'XS', 'S', 'M', 'L', 'XL'] },
      { id: 'tshirt-since-blanc', nom: 'T-shirt Since 1985 blanc', desc: 'Blanc, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-since-blanc.jpg', w: 900, h: 600, tailles: ['10/12 ans', 'XS', 'S', 'M', 'L', 'XL'] }
    ]
  },
  {
    id: 'pulls', groupe: 'textile', titre: 'Pulls à capuche', court: 'Pulls',
    produits: [
      { id: 'pull-noir', nom: 'Pull à capuche noir', desc: 'Noir, grand écusson « Since 1985 » brodé ton sur ton sur la poitrine, poche kangourou.', prix: 50, unite: 'pièce', img: 'pull-noir.jpg', w: 900, h: 985, stock: { XS: 0, S: 4, M: 3, L: 0, XL: 1 } },
      { id: 'pull-kaki', nom: 'Pull à capuche kaki', desc: 'Kaki, grand écusson « Since 1985 » brodé en noir sur la poitrine, poche kangourou.', prix: 50, unite: 'pièce', img: 'pull-kaki.jpg', w: 900, h: 985, stock: { XS: 0, S: 4, M: 1, L: 1, XL: 0 } },
      { id: 'pull-marine-orange', nom: 'Pull à capuche marine et orange', desc: 'Bleu marine, grand écusson « Since 1985 » brodé en relief orange sur la poitrine, poche kangourou, petit drapeau en bas.', prix: 50, unite: 'pièce', img: 'pull-marine-orange.jpg', w: 900, h: 985, stock: { XS: 0, S: 3, M: 5, L: 2, XL: 2 } },
      { id: 'pull-rose', nom: 'Pull à capuche rose', desc: 'Vieux rose, grand écusson « Since 1985 » embossé ton sur ton sur la poitrine, poche kangourou, petit drapeau en bas.', prix: 50, unite: 'pièce', img: 'pull-rose.jpg', w: 900, h: 985, stock: { XS: 1, S: 0, M: 0, L: 3, XL: 0 } }
    ]
  },
  {
    id: 'doudoune', groupe: 'textile', titre: 'Doudoune sans manches', court: 'Doudoune',
    produits: [
      { id: 'doudoune', nom: 'Doudoune sans manches', desc: 'Noire, col montant, zip central et poches zippées. Panthère brodée sur la poitrine.', prix: 50, unite: 'pièce', img: 'doudoune.jpg', w: 822, h: 900, plusDe: ['L'] }
    ]
  },
  {
    id: 'enfant', groupe: 'textile', titre: 'Enfant', court: 'Enfant',
    produits: [
      { id: 'tshirt-enfant-noir', nom: 'T-shirt enfant noir RAID', desc: 'Noir, écusson RAID Police Nationale sur la poitrine, drapeau tricolore sur la manche, grand RAID gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-enfant-noir.jpg', w: 900, h: 600, tailles: ['10/12 ans'] },
      { id: 'tshirt-enfant-since-blanc', nom: 'T-shirt enfant Since 1985 blanc', desc: 'Blanc, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-enfant-since-blanc.jpg', w: 900, h: 600, tailles: ['10/12 ans'] },
      { id: 'tshirt-enfant-since-vert', nom: 'T-shirt enfant Since 1985 Green Ranger', desc: 'Green Ranger, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » sable dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-enfant-since-vert.jpg', w: 900, h: 600, tailles: ['10/12 ans'] },
      { id: 'tshirt-enfant-since-anthracite', nom: 'T-shirt enfant Since 1985 anthracite', desc: 'Gris anthracite, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » blanc dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-enfant-since-anthracite.jpg', w: 900, h: 600, tailles: ['10/12 ans'] },
      { id: 'tshirt-enfant-since-noir', nom: 'T-shirt enfant Since 1985 noir', desc: 'Noir, petit logo croix occitane tricolore sur la poitrine, grand sceau RAID « Since 1985 » gris dans le dos.', prix: 15, unite: 'pièce', img: 'tshirt-enfant-since-noir.jpg', w: 900, h: 600, tailles: ['10/12 ans'] }
    ]
  },
  {
    id: 'bodies', groupe: 'textile', titre: 'Bébé', court: 'Bébé',
    produits: [
      { id: 'body-blanc', nom: 'Body bébé blanc', desc: 'Blanc, manches longues, pressions à l’entrejambe. Imprimé panthère couchée sur le logo RAID à la croix occitane, bande tricolore.', prix: 15, unite: 'pièce', img: 'body-blanc.jpg', w: 900, h: 985, tailles: ['6 mois', '9 mois', '12 mois', '18 mois'] },
      { id: 'body-noir', nom: 'Body bébé noir', desc: 'Noir, manches longues, pressions à l’entrejambe. Imprimé panthère couchée sur le logo RAID à la croix occitane, bande tricolore, lettres blanches.', prix: 15, unite: 'pièce', img: 'body-noir.jpg', w: 900, h: 985, tailles: ['6 mois', '9 mois', '12 mois', '18 mois'] },
      { id: 'body-rose', nom: 'Body bébé rose', desc: 'Rose, manches longues, pressions à l’entrejambe. Imprimé panthère couchée sur le logo RAID à la croix occitane, bande tricolore.', prix: 15, unite: 'pièce', img: 'body-rose.jpg', w: 900, h: 985, tailles: ['6 mois', '9 mois', '12 mois', '18 mois'] },
      { id: 'body-bleu', nom: 'Body bébé bleu ciel', desc: 'Bleu ciel, manches longues, pressions à l’entrejambe. Imprimé panthère couchée sur le logo RAID à la croix occitane, bande tricolore, lettres noires.', prix: 15, unite: 'pièce', img: 'body-bleu.jpg', w: 900, h: 985, tailles: ['6 mois', '9 mois', '12 mois', '18 mois'] }
    ]
  },
  {
    id: 'peluche', titre: 'Peluche', court: 'Peluche',
    produits: [
      { id: 'peluche-panthere', nom: 'Peluche panthère RAID', desc: 'Panthère noire couchée de 30 cm, toute douce, yeux dorés, collier bleu et écusson RAID tricolore brodé sur le poitrail.', prix: 30, unite: 'pièce', img: 'peluche-panthere.jpg', w: 900, h: 675, stock: 40 }
    ]
  },
  {
    id: 'casquettes', titre: 'Casquettes', court: 'Casquettes',
    produits: [
      { id: 'casquette-jaune', nom: 'Casquette jaune 31', desc: 'Visière et face jaunes, filet noir à l’arrière, panthère et 31 brodés en noir.', prix: 20, unite: 'pièce', img: 'casquette-jaune.jpg', w: 800, h: 800 },
      { id: 'casquette-grise', nom: 'Casquette grise 31', desc: 'Face gris chiné, filet noir à l’arrière, panthère et 31 brodés en noir.', prix: 20, unite: 'pièce', img: 'casquette-grise.jpg', w: 796, h: 800 },
      { id: 'casquette-kaki', nom: 'Casquette kaki RAID', desc: 'Kaki avec filet à l’arrière, RAID brodé en relief et petit drapeau sur la visière.', prix: 20, unite: 'pièce', img: 'casquette-kaki.jpg', w: 800, h: 800 },
      { id: 'casquette-marine', nom: 'Casquette marine', desc: 'Face bleu marine, visière grise, filet blanc, panthère brodée en gris clair.', prix: 20, unite: 'pièce', img: 'casquette-marine.jpg', w: 800, h: 800 },
      { id: 'casquette-rouge', nom: 'Casquette rouge et grise 31', desc: 'Face gris chiné, visière et bouton rouges, filet blanc à l’arrière, panthère, étoile et 31 brodés en noir.', prix: 20, unite: 'pièce', img: 'casquette-rouge.jpg', w: 800, h: 800 },
      { id: 'casquette-noire', nom: 'Casquette noire RAID', desc: 'Entièrement noire avec filet à l’arrière, RAID brodé en relief ton sur ton, petit drapeau tricolore sur la visière.', prix: 20, unite: 'pièce', img: 'casquette-noire.jpg', w: 800, h: 800 }
    ]
  },
  {
    id: 'serviette', titre: 'Serviettes et foutas', court: 'Serviettes & foutas',
    produits: [
      { id: 'serviette', nom: 'Serviette de bain', desc: 'Éponge anthracite avec grand logo en relief. Dimensions : 190 × 90 cm.', prix: 30, unite: 'pièce', img: 'serviette.jpg', w: 870, h: 900 },
      { id: 'fouta-grise', nom: 'Fouta grise', desc: 'Gris clair à fines rayures grises, franges nouées. Logo R à la croix occitane et filets tricolores brodé.', prix: 12, unite: 'pièce', img: 'fouta-grise.jpg', w: 900, h: 900 },
      { id: 'fouta-bleue', nom: 'Fouta bleue', desc: 'Blanche à rayures bleu ciel, franges nouées. Logo R à la croix occitane et filets tricolores brodé.', prix: 10, unite: 'pièce', img: 'fouta-bleue.jpg', w: 900, h: 900 }
    ]
  },
  {
    id: 'petanque', titre: 'Pétanque', court: 'Pétanque',
    produits: [
      { id: 'petanque', nom: 'Boules de pétanque OBUT', desc: 'Modèle lisse, 100 % inox, Ø 73 mm, 620 g minimum. Gravées RAID, livrées avec pochette.', prix: 75, unite: 'les 3 boules', img: 'petanque.jpg', w: 900, h: 600, stock: 2 }
    ]
  },
  {
    id: 'montres', titre: 'Montres', court: 'Montres',
    produits: [
      { id: 'montre-acier', nom: 'Montre acier RAID', desc: 'Boîtier et bracelet en acier, cadran blanc au logo RAID, index tricolores et date. Étanche 10 ATM.', prix: 60, unite: 'pièce', img: 'montre-acier.jpg', w: 900, h: 900 },
      { id: 'montre-chrono-noire', nom: 'Chronographe noir RAID', desc: 'Boîtier noir à lunette graduée, cadran noir et blanc à trois compteurs, logo RAID, bracelet silicone perforé.', prix: 60, unite: 'pièce', img: 'montre-chrono-noire.jpg', w: 900, h: 900, stock: 0 }
    ]
  },
  {
    id: 'couteau', titre: 'Couteau', court: 'Couteau', mention: 'Vente réservée aux personnes majeures.',
    produits: [
      { id: 'couteau-secours', nom: 'Couteau de secours RAID', desc: 'Lame inox 420 microdentée à revêtement titane, manche acier/aluminium aspect carbone, RAID en relief. Assemblage vissé pour une ouverture fluide dans le temps, verrouillage Liner Lock qui maintient la lame en position. Doté d’un brise-vitre et d’un coupe-ceinture : un outil de secours au quotidien.', prix: 40, unite: 'pièce', img: 'couteau-secours.jpg', w: 900, h: 985 }
    ]
  },
  {
    id: 'mugs', titre: 'Mugs', court: 'Mugs',
    produits: [
      { id: 'mug-inox', nom: 'Mug alu RAID', desc: 'Aluminium brossé, logo RAID gravé.', prix: 10, unite: 'pièce', img: 'mug-inox.jpg', w: 900, h: 900 },
      { id: 'mug-noir', nom: 'Mug noir et rouge RAID', desc: 'Noir mat à l’intérieur rouge, grand sceau RAID Police Nationale en blanc.', prix: 10, unite: 'pièce', img: 'mug-noir.jpg', w: 900, h: 900 },
      { id: 'mug-noir-relief', nom: 'Mug noir et rouge en relief', desc: 'Noir mat à l’intérieur rouge, sceau RAID Police Nationale en relief ton sur ton, filets bleu et rouge.', prix: 10, unite: 'pièce', img: 'mug-noir-relief.jpg', w: 900, h: 900 },
      { id: 'mug-noir-brillant', nom: 'Mug noir brillant RAID', desc: 'Céramique noire brillante, grand sceau RAID Police Nationale argenté.', prix: 10, unite: 'pièce', img: 'mug-noir-brillant.jpg', w: 900, h: 900, stock: 0 },
      { id: 'mug-blanc', nom: 'Mug blanc RAID', desc: 'Céramique blanche brillante, grand sceau RAID Police Nationale en noir, filets bleu et rouge.', prix: 10, unite: 'pièce', img: 'mug-blanc.jpg', w: 900, h: 900 }
    ]
  },
  // Rayons à venir : sans produit, ils affichent « Bientôt disponible » (pas de ligne au catalogue).
  {
    id: 'gourdes', titre: 'Gourdes', court: 'Gourdes',
    produits: [
      { id: 'gourde-noire', nom: 'Gourde noire RAID', desc: 'Gourde en métal noir mat, 550 ml, bouchon vissé. Insigne RAID « Since 1985 » gravé argent.', prix: 20, unite: 'pièce', img: 'gourde-noire.jpg', w: 900, h: 900 },
      { id: 'gourde-cuivre', nom: 'Gourde cuivre RAID', desc: 'Gourde en métal finition cuivre brossé, 550 ml, bouchon vissé. Insigne RAID « Since 1985 » gravé.', prix: 20, unite: 'pièce', img: 'gourde-cuivre.jpg', w: 900, h: 900 },
      { id: 'tumbler-noir', nom: 'Tumbler RAID 1,2 L', desc: 'Noir, gobelet isotherme en inox avec poignée, grand sceau RAID « Since 1985 » gravé. Couvercle avec paille incluse, amovible et réutilisable. Garde le froid longtemps, accepte les boissons chaudes. Grande capacité : 1 200 ml. Sans BPA, compatible lave-vaisselle.', prix: 15, unite: 'pièce', img: 'tumbler-noir.jpg', w: 900, h: 985 }
    ]
  },
  {
    id: 'papeterie', titre: 'Papeterie', court: 'Papeterie',
    produits: [
      { id: 'bloc-notes', nom: 'Bloc-notes RAID', desc: 'Couverture noire souple, insigne RAID Police nationale et devise « Servir sans faillir » embossés ton sur ton. Pages lignées, fermeture élastique.', prix: 5, unite: 'pièce', img: 'bloc-notes.jpg', w: 900, h: 900 },
      { id: 'stylo', nom: 'Stylo RAID', desc: 'Stylo bille noir mat à clip, embout stylet pour écran tactile. RAID et panthère gravés.', prix: 2.5, unite: 'pièce', img: 'stylo.jpg', w: 900, h: 900 }
    ]
  },
  {
    id: 'pochettes', titre: 'Pochettes velours', court: 'Pochettes',
    produits: [
      { id: 'pochette-l-rose', nom: 'Pochette velours grand modèle rose poudré', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille L : 30 × 20 cm.', prix: 20, unite: 'pièce', img: 'pochette-rose.jpg', w: 900, h: 600 },
      { id: 'pochette-s-rose', nom: 'Pochette velours petit modèle rose poudré', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille S : 17 × 12 cm, surface d’utilisation 15 × 9 cm.', prix: 15, unite: 'pièce', img: 'pochette-rose.jpg', w: 900, h: 600 },
      { id: 'pochette-l-vert', nom: 'Pochette velours grand modèle vert forêt', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille L : 30 × 20 cm.', prix: 20, unite: 'pièce', img: 'pochette-vert.jpg', w: 900, h: 600 },
      { id: 'pochette-s-vert', nom: 'Pochette velours petit modèle vert forêt', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille S : 17 × 12 cm, surface d’utilisation 15 × 9 cm.', prix: 15, unite: 'pièce', img: 'pochette-vert.jpg', w: 900, h: 600 },
      { id: 'pochette-l-vert-de-gris', nom: 'Pochette velours grand modèle vert-de-gris', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille L : 30 × 20 cm.', prix: 20, unite: 'pièce', img: 'pochette-vert-de-gris.jpg', w: 900, h: 600 },
      { id: 'pochette-s-vert-de-gris', nom: 'Pochette velours petit modèle vert-de-gris', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille S : 17 × 12 cm, surface d’utilisation 15 × 9 cm.', prix: 15, unite: 'pièce', img: 'pochette-vert-de-gris.jpg', w: 900, h: 600 },
      { id: 'pochette-l-bleu-nuit', nom: 'Pochette velours grand modèle bleu nuit', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille L : 30 × 20 cm.', prix: 20, unite: 'pièce', img: 'pochette-bleu-nuit.jpg', w: 900, h: 600 },
      { id: 'pochette-s-bleu-nuit', nom: 'Pochette velours petit modèle bleu nuit', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille S : 17 × 12 cm, surface d’utilisation 15 × 9 cm.', prix: 15, unite: 'pièce', img: 'pochette-bleu-nuit.jpg', w: 900, h: 600 },
      { id: 'pochette-l-bordeaux', nom: 'Pochette velours grand modèle bordeaux', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille L : 30 × 20 cm.', prix: 20, unite: 'pièce', img: 'pochette-bordeaux.jpg', w: 900, h: 600 },
      { id: 'pochette-s-bordeaux', nom: 'Pochette velours petit modèle bordeaux', desc: 'Pochette en velours avec fermeture éclair dorée brillante, multi-usages, doublure zippée cachée. Taille S : 17 × 12 cm, surface d’utilisation 15 × 9 cm.', prix: 15, unite: 'pièce', img: 'pochette-bordeaux.jpg', w: 900, h: 600 }
    ]
  },
  { id: 'verrerie', titre: 'Verrerie', court: 'Verrerie', produits: [] },
  {
    id: 'ecussons', titre: 'Écussons', court: 'Écussons',
    produits: [
      { id: 'ecusson-noel', nom: 'Écusson PVC Joyeux Noël RAID · Série limitée', desc: 'Écusson rond en PVC 3D, Ø 80 mm, dos velcro. Panthère au bonnet de Noël, Père Noël opérateur, bonhomme de neige et pain d’épices en tenue RAID, sapins et bande tricolore. Haute résistance et étanche. Édition de Noël en série limitée.', prix: 10, unite: 'pièce', img: 'ecusson-noel.jpg', w: 900, h: 900 }
    ]
  },
  {
    id: 'porte-cles', titre: 'Porte-clés', court: 'Porte-clés',
    produits: [
      { id: 'porte-cles-r', nom: 'Porte-clés R tricolore', desc: 'En PVC souple. Grand R noir à la croix occitane sur trois griffes bleu, blanc, rouge. Anneau métal.', prix: 6, unite: 'pièce', img: 'porte-cles-r.jpg', w: 900, h: 985, stock: 50 },
      { id: 'porte-cles-operateur', nom: 'Porte-clés opérateur RAID', desc: 'En PVC souple. Opérateur de profil, casque RAID et lunettes, logo R tricolore sur l’épaule. Anneau métal.', prix: 6, unite: 'pièce', img: 'porte-cles-operateur.jpg', w: 900, h: 985, stock: 50 }
    ]
  }
];

window.COMMANDE = {
  mail: 'gost31.antenne@gmail.com',
  sujet: 'Commande de goodies',
  modele: 'Bonjour,\nJe souhaite commander :\n- 1 t-shirt Breacher\n- 1 casquette grise 31\nNom : …\nMerci !'
};

window.MENTION_ALCOOL = 'L’abus d’alcool est dangereux pour la santé. À consommer avec modération. Vente interdite aux mineurs.';

// Petits utilitaires partagés : prix, lien mailto, bouton Copier.
window.Outils = {
  prix: function (n) { return (Math.round(n * 100) % 100 ? n.toFixed(2).replace('.', ',') : String(n)) + ' €'; },   // 2.5 → « 2,50 € »
  mailto: function (corps) {
    var c = window.COMMANDE;
    return 'mailto:' + c.mail + '?subject=' + encodeURIComponent(c.sujet) + '&body=' + encodeURIComponent(corps || c.modele);
  },
  brancherCopie: function (racine) {
    (racine || document).querySelectorAll('[data-copier]').forEach(function (btn) {
      var libelle = btn.textContent;
      btn.addEventListener('click', function () {
        var texte = btn.getAttribute('data-copier');
        var fini = function () {
          btn.textContent = 'Adresse copiée';
          btn.classList.add('est-copie');
          setTimeout(function () { btn.textContent = libelle; btn.classList.remove('est-copie'); }, 2000);
        };
        var secours = function () {
          var cible = document.getElementById(btn.getAttribute('aria-controls'));
          if (!cible) return;
          var r = document.createRange(); r.selectNodeContents(cible);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
          btn.textContent = 'Sélectionnée : Ctrl+C';
        };
        try { navigator.clipboard.writeText(texte).then(fini, secours); } catch (e) { secours(); }
      });
    });
  }
};

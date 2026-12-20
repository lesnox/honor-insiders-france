/*
  CONTENU DU SITE HONOR INSIDERS FRANCE
  -------------------------------------
  Pour publier un article : copie un bloc { ... } de la liste "articles",
  colle-le EN HAUT de la liste, modifie les champs, enregistre, puis
  renvoie ce fichier sur ton hébergement. Rien d'autre à toucher.

  Champs d'un article :
    slug      : identifiant unique, lettres minuscules, chiffres et tirets (ex. "magic9-pro-max-test")
    type      : "news" | "rumeur" | "test" | "guide"
    titre     : le titre
    date      : "AAAA-MM-JJ"
    gamme     : "Magic" | "Série chiffrée" | "Power" | "Magic V" | "Montres et audio" | "PC et tablettes" | "HONOR Choice" | "Général"
    chapo     : une ou deux phrases de résumé
    corps     : liste de blocs : { p: "paragraphe" } | { h: "intertitre" } | { ul: ["point", "point"] }
    source    : { nom: "Nom du site", url: "https://..." }   (facultatif)
    fiabilite : 1 à 5, uniquement pour les rumeurs
    statut    : "En cours" | "Confirmée" | "Démentie", uniquement pour les rumeurs
    une       : true pour mettre l'article à la une (un seul à la fois)
    notes     : pour les tests : [{ critere: "Écran", note: 9 }, ...] ; note: null = pas encore noté
    verdict, plus, moins : pour les tests
    origine   : pour les tests, d'où vient l'exemplaire (acheté, prêté...)
    images    : [{ src: "images/nom-du-fichier.jpg", legende: "Texte sous la photo" }, ...]
                (facultatif ; mets les photos dans un dossier "images" à côté de index.html.
                 La première sert d'image de couverture.)
    couverture: illustration utilisée quand l'article n'a pas encore de photo
    video     : identifiant d'une vidéo YouTube à afficher dans l'article
                (les 11 caractères après "watch?v=" dans l'adresse de la vidéo)

  Les événements, la chaîne YouTube et les vidéos sont en bas du fichier.
*/

window.CONTENU = {
  articles: [
    {
      slug: "test-honor-magic9-pro-max-version-chinoise",
      couverture: "images/cover-test-magic9.svg",
      type: "test",
      une: true,
      titre: "Test du HONOR Magic9 Pro Max (version chinoise, 1 To) : le photophone qui ne ralentit jamais",
      date: "2026-12-20",
      gamme: "Magic",
      chapo: "Plus d'un mois au quotidien avec la version chinoise 16 Go / 1 To en coloris Green Moss : une rapidité constante, un jour et demi d'autonomie et des photos superbes, surtout avec le kit photo.",
      origine: "Exemplaire acheté par nos soins en import (version chinoise), utilisé au quotidien pendant plus d'un mois.",
      verdict: "Le Magic9 Pro Max coche toutes les cases : il est d'une rapidité constante, tient un jour et demi et fait partie des meilleurs photophones du moment. Le mode ARRI et le kit photo en font un vrai outil de création. En version chinoise, prévoyez simplement d'installer vous-même les services Google.",
      notes: [
        { critere: "Design", note: 10 },
        { critere: "Écran", note: 10 },
        { critere: "Photo", note: 10 },
        { critere: "Autonomie", note: 10 },
        { critere: "Performances", note: 10 },
        { critere: "Logiciel", note: 10 }
      ],
      plus: [
        "Une rapidité de tous les instants",
        "Des photos magnifiques, encore meilleures avec le kit photo",
        "Le mode ARRI pour changer l'ambiance colorimétrique d'une scène en un geste",
        "Un jour et demi d'autonomie"
      ],
      moins: [
        "Version chinoise : services Google à installer soi-même",
        "Version chinoise : montres Wear OS probablement incompatibles"
      ],
      images: [
        /* Ajoute tes photos ici, par exemple :
        { src: "images/magic9-green-moss.jpg", legende: "Le Magic9 Pro Max en coloris Green Moss" },
        */
      ],
      corps: [
        { h: "La version testée" },
        { ul: [
          "Version chinoise, 16 Go de RAM et 1 To de stockage, coloris Green Moss",
          "Écran AMOLED LTPO de 6,8 pouces, 120 Hz",
          "Snapdragon 8 Elite Extreme Gen 6",
          "Deux capteurs de 200 Mpx (principal et téléobjectif), traitement d'image ARRI",
          "Batterie silicium-carbone de 8 800 mAh sur la version chinoise, charge 100 W filaire et 80 W sans fil",
          "MagicOS 11, version chinoise"
        ] },
        { h: "Performances : aucune attente" },
        { p: "Après plus d'un mois, le constat est simple : le téléphone ne ralentit jamais. Applications, appareil photo, retouches : tout s'ouvre et s'enchaîne sans le moindre temps mort. Le Snapdragon 8 Elite Extreme Gen 6 tient ses promesses au quotidien." },
        { h: "Photo : le cœur du Magic9 Pro Max" },
        { p: "Les photos sont tout simplement magnifiques. Le duo de capteurs de 200 Mpx livre des images détaillées, et l'ensemble prend encore une autre dimension avec le kit photo, qui transforme le téléphone en véritable outil de prise de vue." },
        { p: "Le mode ARRI est l'une des fonctions les plus réjouissantes. Il permet de changer facilement la colorimétrie d'une scène pour lui donner une ambiance différente : chaude, froide, cinéma. On joue avec, et on y revient." },
        { h: "Autonomie : un jour et demi" },
        { p: "Avec sa grosse batterie silicium-carbone, le Magic9 Pro Max tient un jour et demi en usage réel, appareil photo compris. Et quand il faut recharger, la charge rapide de 100 W limite l'attente." },
        { h: "Acheter la version chinoise : ce qu'il faut savoir" },
        { p: "La version chinoise coûte moins cher que la version européenne, qui n'est attendue qu'en janvier 2027. En octobre, un revendeur spécialisé l'affichait autour de 1 387 euros en 16 Go / 1 To. Quelques points sont à connaître avant de franchir le pas." },
        { ul: [
          "Les services Google ne sont pas préinstallés, mais le Play Store s'installe",
          "MagicOS 11 chinois propose de nombreuses langues en plus du chinois et de l'anglais",
          "Selon le revendeur, la bande 4G 20 utilisée en France est prise en charge",
          "Quick Share et Gemini comme assistant par défaut demandent des contournements",
          "Les montres Wear OS risquent de ne pas fonctionner",
          "La garantie est celle du revendeur d'import, pas celle de HONOR France"
        ] },
        { h: "Conclusion" },
        { p: "Rapide, endurant et redoutable en photo, le Magic9 Pro Max est un coup de cœur total. Pour qui accepte de configurer lui-même les services Google, la version chinoise permet de profiter de ce photophone avant sa sortie en Europe." }
      ],
      source: { nom: "Notebookcheck (import de la version chinoise)", url: "https://www.notebookcheck.net/Arri-camera-flagships-with-eSIM-at-the-lowest-possible-price-Importing-the-Honor-Magic-9-Pro-Max.1415313.0.html" }
    },
    {
      slug: "magic9-pro-max-fiche-technique",
      couverture: "images/cover-magic9-fiche.svg",
      type: "news",
      titre: "HONOR Magic9 Pro Max : ce qu'il faut savoir sur le nouveau haut de gamme",
      date: "2026-12-19",
      gamme: "Magic",
      chapo: "Grand écran de 6,8 pouces, deux capteurs de 200 Mpx et une batterie silicium-carbone : HONOR détaille les principaux atouts de son nouveau fleuron.",
      corps: [
        { p: "Présenté en Chine en septembre puis lancé à l'international en novembre, le Magic9 Pro Max est désormais commercialisé en France. HONOR vient de mettre en avant les points qu'il juge essentiels sur ce modèle." },
        { h: "Écran et puce" },
        { p: "La dalle AMOLED LTPO de 6,8 pouces affiche une définition de 2 868 × 1 320 pixels à 120 Hz. En HDR, elle peut atteindre localement 10 000 nits, avec un traitement antireflet. À l'intérieur, on retrouve le Snapdragon 8 Elite Extreme Gen 6 de Qualcomm." },
        { h: "Photo" },
        { p: "Le module photo associe un capteur principal et un téléobjectif, tous deux de 200 Mpx, avec une stabilisation annoncée à 8 stops selon la norme CIPA. Un mode vidéo ARRI CINEMA filme en 4K à 60 images par seconde. Des téléconvertisseurs optionnels (G200 et G500) se fixent devant l'objectif." },
        { h: "Autonomie et robustesse" },
        { ul: [
          "Batterie silicium-carbone de 8 000 mAh (version internationale)",
          "Charge filaire 100 W et sans fil 80 W",
          "Certifications IP68, IP69 et IP69K",
          "MagicOS 11, basé sur Android 17, avec de nouvelles fonctions d'IA"
        ] },
        { h: "Ce que ça change pour vous" },
        { p: "C'est le smartphone le plus complet de HONOR à ce jour, surtout pour la photo au téléobjectif. Notre test complet arrive après plusieurs semaines d'utilisation." }
      ],
      source: { nom: "World Is Small", url: "https://worldissmall.fr/2026/12/19/honor-devoile-les-neuf-principaux-atouts-du-magic9-pro-max/" }
    },
    {
      slug: "power-3-deux-flashs-14000-mah",
      couverture: "images/cover-power3.svg",
      type: "rumeur",
      titre: "HONOR Power 3 : 14 000 mAh et deux flashs façon phares de voiture ?",
      date: "2026-12-17",
      gamme: "Power",
      fiabilite: 4,
      statut: "En cours",
      chapo: "HONOR a confirmé son prochain smartphone endurant. Les fuites du leaker Digital Chat Station sur Weibo en dévoilent déjà l'allure et la fiche technique.",
      corps: [
        { p: "Le Power 3 est officiel : HONOR l'a confirmé lors d'un événement le 16 décembre, avec des précommandes ouvertes à partir du 14 janvier 2027. Pour le reste, il faut s'en remettre aux fuites." },
        { h: "Ce qui circule" },
        { ul: [
          "Batterie d'environ 14 000 mAh (deux leakers concordants)",
          "Écran de 7 pouces en définition 1.5K",
          "Charge rapide 90 W",
          "Puce Dimensity de la série 8500, peut-être une édition spéciale du Dimensity 8550",
          "Deux grands flashs LED en anneau qui rappellent des phares, plus un flash classique",
          "Nom de code « Krupp », coloris bordeaux et trois objectifs à l'arrière"
        ] },
        { h: "Notre avis" },
        { p: "Indice 4 sur 5 : le téléphone est confirmé et les infos viennent de Digital Chat Station, l'un des leakers les plus fiables du marché chinois, recoupé par Fixed Focus Digital. Le prix, le poids et les pays de lancement restent inconnus, notamment pour la France." }
      ],
      source: { nom: "Notebookcheck", url: "https://www.notebookcheck.net/Honor-s-next-outdoor-phone-appears-with-two-headlight-style-flashes.1481452.0.html" }
    },
    {
      slug: "magic9-pro-max-lucky-red",
      couverture: "images/cover-lucky-red.svg",
      type: "news",
      titre: "Le Magic9 Pro Max passe au rouge avec l'édition limitée Lucky Red",
      date: "2026-12-19",
      gamme: "Magic",
      chapo: "HONOR lance le 24 décembre en Chine une version rouge de son haut de gamme. Aucune sortie en France n'est annoncée pour l'instant.",
      corps: [
        { p: "Pour la fin d'année, HONOR décline son Magic9 Pro Max dans une teinte rouge baptisée Lucky Red. Cette édition limitée sort le 24 décembre, uniquement en Chine." },
        { p: "Elle est proposée à 8 499 yuans (environ 1 270 dollars) en version 16 Go de RAM et 1 To de stockage. La fiche technique ne change pas : Snapdragon 8 Elite Extreme Gen 6, écran de 6,8 pouces et double capteur de 200 Mpx." },
        { h: "Et en France ?" },
        { p: "Rien d'officiel. Les éditions colorées réservées à la Chine arrivent rarement en Europe, mais on vous préviendra si HONOR France l'annonce." }
      ],
      source: { nom: "Gagadget", url: "https://gagadget.com/fr/738951-honor-lance-un-magic-9-pro-max-rouge-en-chine-le-24-decembre/" }
    },
    {
      slug: "batterie-15000-mah-en-test",
      couverture: "images/cover-batterie.svg",
      type: "rumeur",
      titre: "HONOR testerait une batterie de 15 000 mAh pour une semaine d'autonomie",
      date: "2026-11-04",
      gamme: "Général",
      fiabilite: 3,
      statut: "En cours",
      chapo: "Selon une fuite publiée sur Weibo, HONOR travaille sur un smartphone équipé d'une batterie de 14 000 à 15 000 mAh.",
      corps: [
        { p: "Le 3 novembre, le leaker Digital Chat Station a indiqué sur Weibo qu'une batterie de 14 000 à 15 000 mAh était en phase d'essai chez HONOR. L'objectif serait un téléphone capable de tenir environ une semaine sur une seule charge." },
        { h: "Notre avis" },
        { p: "Indice 3 sur 5 : la source est réputée, mais aucun modèle n'est nommé et aucune certification ne l'appuie encore. Le Power 3, annoncé avec environ 14 000 mAh, pourrait être une première étape." }
      ],
      source: { nom: "Clubic", url: "https://www.clubic.com/actualite-637639-toujours-plus-honor-testerait-un-smartphone-avec-une-batterie-de-15-000-mah.html" }
    },
    {
      slug: "indice-de-fiabilite",
      couverture: "images/cover-indice.svg",
      type: "guide",
      titre: "Comment lire notre indice de fiabilité des rumeurs",
      date: "2026-12-20",
      gamme: "Général",
      chapo: "Chaque rumeur publiée ici porte une note de 1 à 5. Voici ce qu'elle signifie et comment on l'attribue.",
      corps: [
        { p: "Les fuites sur HONOR naissent souvent sur Weibo, puis sont reprises partout sans recul. Notre indice sert à distinguer le bruit des infos solides." },
        { ul: [
          "1 : bruit isolé, source inconnue",
          "2 : fuite unique, source peu suivie",
          "3 : plusieurs sources concordantes",
          "4 : leaker reconnu ou document de certification (TENAA, 3C, FCC)",
          "5 : quasi confirmé : teaser officiel ou fiche d'un revendeur"
        ] },
        { p: "Quand une rumeur est confirmée ou démentie, l'article reste en ligne avec un statut mis à jour. On ne supprime rien : c'est aussi comme ça qu'on juge la fiabilité des leakers." }
      ]
    },
    {
      slug: "astrophoto-smartphone-debuter",
      couverture: "images/cover-astro.svg",
      type: "guide",
      titre: "Astrophoto au smartphone : bien démarrer",
      date: "2026-12-18",
      gamme: "Général",
      chapo: "Voie lactée, Lune, conjonctions : un smartphone récent fait déjà de belles images du ciel, à condition de respecter quelques règles.",
      corps: [
        { h: "Le matériel" },
        { ul: [
          "Un trépied et une pince pour smartphone : indispensable",
          "Un déclencheur à distance ou le retardateur de 3 secondes",
          "Une batterie externe, le froid vide vite la batterie"
        ] },
        { h: "Les réglages" },
        { ul: [
          "Mode Pro : mise au point manuelle sur l'infini, ISO entre 800 et 3200",
          "Pose de 10 à 30 secondes pour le ciel profond, très courte pour la Lune",
          "Format RAW si le téléphone le propose, pour retravailler l'image ensuite"
        ] },
        { h: "Aller plus loin" },
        { p: "Empiler plusieurs poses (le stacking) réduit le bruit numérique. On y consacrera un guide complet, avec des comparaisons entre modèles HONOR." }
      ]
    }
  ],

  /*
    ÉVÉNEMENTS : date au format "AAAA-MM-JJ". Le compte à rebours se calcule tout seul.
    Passé la date, l'événement passe dans "Événements passés".
  */
  evenements: [
    {
      titre: "Précommandes du HONOR Power 3",
      date: "2027-01-14",
      lieu: "Chine (marchés internationaux non annoncés)",
      description: "Ouverture des précommandes du smartphone endurant de HONOR, attendu avec une batterie d'environ 14 000 mAh.",
      lien: "#article-power-3-deux-flashs-14000-mah"
    },
    {
      titre: "Sortie du Magic9 Pro Max Lucky Red",
      date: "2026-12-24",
      lieu: "Chine uniquement",
      description: "Édition limitée rouge du Magic9 Pro Max, 16 Go / 1 To.",
      lien: "#article-magic9-pro-max-lucky-red"
    }
  ],
  /*
    CHAÎNE YOUTUBE : la page Vidéos affiche automatiquement les dernières vidéos
    de la chaîne (liste "uploads"). Rien à mettre à jour.
  */
  chaine: {
    nom: "Opinion Tech 4.0",
    url: "https://www.youtube.com/@techavis",
    playlist: "UUQxY4oQGVk2GnO-A1pZWfnA"
  },

  /*
    VIDÉOS ÉPINGLÉES : tes vidéos préférées, affichées en grand sur l'accueil.
    id = les 11 caractères après "watch?v=" (ou après "youtu.be/") dans l'adresse.
    Exemple : { id: "dQw4w9WgXcQ", titre: "Mon test du Magic9 Pro Max", date: "2026-12-20" },
  */
  videos: [
  ]
};

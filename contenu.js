/*
  CONTENU DU SITE HONOR INSIDERS FRANCE
  -------------------------------------
  Pour publier un article : copie un bloc { ... } de la liste "articles",
  colle-le EN HAUT de la liste, modifie les champs, enregistre, puis
  renvoie ce fichier sur ton hébergement. Rien d'autre à toucher.

  Champs d'un article :
    slug      : identifiant unique, lettres minuscules, chiffres et tirets (ex. "magic9-pro-max-test")
    type      : "news" | "rumeur" | "test" | "comparatif" | "guide"
    titre     : le titre
    date      : "AAAA-MM-JJ"
    gamme     : "Magic" | "Série chiffrée" | "Power" | "Magic V" | "Montres et audio" | "PC et tablettes" | "HONOR Choice" | "Général"
    chapo     : une ou deux phrases de résumé
    corps     : liste de blocs : { p: "paragraphe" } | { h: "intertitre" } | { ul: ["point", "point"] }
    source    : { nom: "Nom du site", url: "https://..." }   (facultatif)
    fiabilite : 1 à 5, uniquement pour les rumeurs
    statut    : "En cours" | "Confirmée" | "Démentie", uniquement pour les rumeurs
    une       : true pour mettre l'article à la une (un seul à la fois)
    notes     : pour les tests : [{ critere: "Écran", note: 9 }, ...] (demi-points possibles : 8.5) ;
                pour les comparatifs : une note globale par téléphone [{ critere: "HONOR 400", note: 8 }, ...]
    verdict, plus, moins : pour les tests et comparatifs
    duel      : pour les comparatifs : [{ critere: "Écran", gagnant: "HONOR 400", detail: "..." }, ...]
    origine   : pour les tests, d'où vient l'exemplaire (acheté, prêté...)
    images    : [{ src: "images/nom-du-fichier.jpg", legende: "Texte sous la photo" }, ...]
    galerie   : "diaporama" pour afficher les photos en diaporama animé (facultatif ; sinon grille classique)
                (facultatif ; mets les photos dans un dossier "images" à côté de index.html.
                 La première sert d'image de couverture.)
    couverture: illustration utilisée quand l'article n'a pas encore de photo
    videos    : vidéos hébergées sur le site : [{ src: "images/dossier/video.mp4", poster: "images/dossier/image.jpg", legende: "..." }]
    video     : identifiant d'une vidéo YouTube à afficher dans l'article
                (les 11 caractères après "watch?v=" dans l'adresse de la vidéo)

  Les événements, la chaîne YouTube et les vidéos sont en bas du fichier.
*/

window.CONTENU = {
  /* TRADUCTIONS
     Le site existe en français (langue d'origine), anglais, allemand, espagnol et chinois simplifié.
     Les traductions sont dans le dossier i18n (en.js, de.js, es.js, zh.js), rangées par "slug" d'article.
     Un article sans traduction s'affiche en français, avec une petite mention pour les lecteurs étrangers.
     Pour savoir ce qui reste à traduire : node outils/traductions.mjs */
  articles: [
    {
      "slug": "telephone-large-honor-empreinte-ultrasons-sans-visage-3d",
      "type": "rumeur",
      "titre": "Téléphone large HONOR : une empreinte à ultrasons, mais pas de reconnaissance faciale 3D ?",
      "date": "2027-01-02",
      "gamme": "Magic",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "SmartPikachu affirme que deux marques testent un lecteur d'empreintes à ultrasons sur leur futur téléphone large, sans visage 3D. HONOR n'est cité que par un mot-dièse, et une autre fuite disait l'inverse.",
      "corps": [
        {
          "p": "Le futur téléphone large de HONOR, qui ne se plie pas, fait encore parler de lui. Le 2 janvier, SmartPikachu (智慧皮卡丘) a évoqué sur Weibo la façon dont il se déverrouillerait. Sa phrase vise deux marques qu'il ne nomme pas, mais elle s'accompagne du mot-dièse « Magic9 » de HONOR."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un lecteur d'empreintes à ultrasons, technique qui se loge sous l'écran, serait en test chez les deux marques",
            "Pas de reconnaissance faciale 3D ni de lecteur d'empreintes sur la tranche à ce stade",
            "Une fuite de 郭丶静, le 21 décembre, évoquait au contraire un possible visage 3D sur le téléphone large de HONOR",
            "Huawei Central reprend le message en y ajoutant une batterie de 9 000 mAh, un petit écran au dos et une sortie au deuxième trimestre : rien de cela ne figure dans le message d'origine"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : SmartPikachu est un leaker connu, et il répond par de simples émojis aux lecteurs qui parlent de HONOR, sans les contredire. Mais la marque n'apparaît que par un mot-dièse, et les fuites se contredisent sur le visage 3D. L'appareil serait encore en test : ce choix peut changer."
        }
      ],
      "source": {
        "nom": "Weibo (SmartPikachu)",
        "url": "https://m.weibo.cn/status/RyNewd9sE"
      }
    },
    {
      "slug": "honor-magic-famille-formats-larges-premier-semestre-2027",
      "type": "rumeur",
      "titre": "HONOR Magic : toute une famille de formats larges au premier semestre 2027 ?",
      "date": "2027-01-02",
      "gamme": "Magic",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Digital Chat Station cite une « famille large » HONOR Magic parmi les téléphones à surveiller d'ici l'été. Le téléphone large de la marque pourrait donc porter le nom Magic.",
      "corps": [
        {
          "p": "Le 2 janvier, Digital Chat Station (数码闲聊站) a publié sur Weibo sa liste des téléphones à attendre au premier semestre 2027. HONOR y figure en toutes lettres, non pas avec un modèle précis, mais avec une « famille large » Magic."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une « famille large » HONOR Magic attendue au premier semestre 2027, citée à côté de celle d'OPPO",
            "Aucun nom de modèle, aucune caractéristique et aucun prix dans le message",
            "En commentaire, le leaker ajoute que la plupart des téléphones de sa liste arriveraient après le Nouvel An chinois, en mars et avril",
            "Le mot « famille » laisse penser au pliant large, officiellement attendu au MWC 2027, et au téléphone large non pliant : c'est notre lecture, il ne le précise pas"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : le leaker est reconnu et nomme clairement HONOR et la gamme Magic. La composition de cette famille reste une déduction. Teme, lui, rangeait plutôt le téléphone large dans la série N ou HONOR 800 : deux appareils différents sont possibles. Rien n'est dit sur une sortie en France."
        }
      ],
      "source": {
        "nom": "Weibo (Digital Chat Station)",
        "url": "https://m.weibo.cn/status/RyLvQuQE7"
      }
    },
    {
      "slug": "pliant-large-honor-prix-9499-12999-yuans",
      "type": "rumeur",
      "titre": "Pliant large HONOR : un prix dès 9 499 yuans ?",
      "date": "2027-01-02",
      "gamme": "Magic V",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Un blogueur chinois avance une grille de prix complète pour le premier pliant large de HONOR. C'est un simple pronostic personnel, sans source : à prendre avec beaucoup de prudence.",
      "corps": [
        {
          "p": "HONOR présentera son premier pliant large au MWC 2027, début mars, mais n'a rien dit de son prix. Le 1er janvier, le compte Weibo 寒科技 s'est lancé dans ce qu'il appelle lui-même une « prédiction audacieuse »."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "9 499 yuans en 12 + 256 Go",
            "10 499 yuans en 12 + 512 Go",
            "11 499 yuans en 16 + 512 Go",
            "12 999 yuans en 16 Go + 1 To",
            "La hausse du prix de la mémoire rendrait, selon lui, un tarif accessible peu probable"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : ce n'est pas une fuite mais l'estimation d'un seul blogueur, qui ne cite aucune source. L'argument de la mémoire plus chère se tient, pas au point de valider ces montants. Ils concernent la Chine : inutile de les convertir pour deviner un prix en France."
        }
      ],
      "source": {
        "nom": "Weibo (寒科技)",
        "url": "https://m.weibo.cn/status/RyH3Aj7ZM"
      }
    },
    {
      "slug": "telephone-large-honor-prix-3999-5000-yuans",
      "type": "rumeur",
      "titre": "Téléphone large HONOR : un prix entre 3 999 et 5 000 yuans ?",
      "date": "2027-01-01",
      "gamme": "Général",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Deux comptes Weibo avancent des prix différents pour le futur téléphone large de HONOR. Aucun ne cite de source : une info très fragile, à prendre avec beaucoup de prudence.",
      "corps": [
        {
          "p": "HONOR préparerait un téléphone non pliant à l'écran plus large que la moyenne, attendu au printemps 2027. Jusqu'ici, les fuites portaient surtout sur sa fiche technique. Le 31 décembre, deux blogueurs chinois ont parlé de son prix, avec un écart d'environ 1 000 yuans entre eux."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un prix de départ de 3 999 yuans selon 小绵羊说数码, qui commente une image de concept : une coque jaune citron, deux anneaux photo et un écran au format 9,5:16",
            "Un tarif plutôt autour de 5 000 yuans selon 叫兽科技说, qui le compare à deux autres téléphones larges déjà en vente",
            "Une batterie d'environ 9 000 mAh citée par les deux comptes",
            "Un désaccord sur la puce : Snapdragon 8 Elite Gen 5 pour le premier, modèle haut de gamme gravé en 2 nm pour le second"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : les deux montants ne concordent pas et personne n'explique d'où ils viennent. Le premier accompagne une image de concept, que son auteur juge lui-même loin de la production. 小绵羊说数码 avait déjà avancé un prix sans source pour le X90 Pro Max. Rien ne dit non plus si ce téléphone rejoindra la série HONOR 800, ni s'il sortira en France."
        }
      ],
      "source": {
        "nom": "Weibo (小绵羊说数码)",
        "url": "https://m.weibo.cn/status/RyxMQEhI0"
      }
    },
    {
      "slug": "honor-camera-de-poche-stabilisee-mwc-2027",
      "type": "rumeur",
      "titre": "HONOR : une caméra de poche stabilisée au MWC 2027 ?",
      "date": "2026-12-31",
      "gamme": "Général",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Le PDG de HONOR promet un « tout nouveau produit d'imagerie » au MWC 2027, sans dire lequel. Une fuite de l'été fait penser à une petite caméra à stabilisateur.",
      "corps": [
        {
          "p": "Le 31 décembre, Li Jian a annoncé sur Weibo que HONOR montrerait deux nouveautés au MWC 2027 : son premier pliant large avec les rendus cinéma ARRI, et un produit d'imagerie inédit. Le pliant était attendu. Le second appareil reste un mystère, et les blogueurs chinois ont vite avancé leurs hypothèses."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Officiel : un nouveau produit d'imagerie sera présenté au MWC 2027 ; HONOR ne donne ni nom, ni image, ni caractéristique",
            "Le 22 août, Digital Chat Station écrivait que HONOR, désigné par un surnom, travaillait sur une caméra à stabilisateur tenue en main et indépendante du téléphone",
            "Le blogueur 数码捷克 parie lui aussi sur une caméra de poche, en précisant que c'est une pure supposition",
            "Le Robot Phone utilise déjà une caméra montée sur stabilisateur : HONOR connaît donc cette technique"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : l'arrivée d'un nouveau produit est officielle, et la piste de la caméra vient d'un leaker reconnu. Mais personne ne prouve que les deux ne font qu'un. Il pourrait aussi s'agir d'un accessoire ou d'un autre type de caméra. Réponse au salon de Barcelone, du 1er au 4 mars 2027."
        }
      ],
      "source": {
        "nom": "Weibo (Li Jian, PDG de HONOR)",
        "url": "https://m.weibo.cn/status/Ryt7n3FIE"
      }
    },
    {
      "slug": "honor-batteries-plus-grosses-anciens-telephones-2027",
      "type": "rumeur",
      "titre": "HONOR : des batteries plus grosses pour les anciens téléphones en 2027 ?",
      "date": "2026-12-31",
      "gamme": "Général",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "Selon un blogueur chinois bien suivi, HONOR préparerait le remplacement de la batterie d'anciens modèles par une version de plus grande capacité, vers le deuxième trimestre 2027.",
      "corps": [
        {
          "p": "Et si changer la batterie de ton téléphone te faisait gagner de l'autonomie par rapport au neuf ? Le 31 décembre, le blogueur 旺仔百事通, qui parle souvent des projets de HONOR, a écrit sur Weibo que la marque y travaillait bel et bien."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Des batteries neuves de plus grande capacité pour certains anciens téléphones HONOR",
            "Tous les modèles ne seraient pas concernés, du moins pas dès le départ",
            "Deux niveaux de batterie sont cités, « Pro » et « 至臻版 » (édition supérieure) ; le second arriverait plus tard, et pas forcément pour les mêmes téléphones",
            "Un calendrier approximatif : le deuxième trimestre 2027"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : le blogueur est suivi par plus de 900 000 personnes, nomme clairement HONOR et donne des détails précis. Mais il est seul à le dire, et la marque n'a rien annoncé. Aucun modèle, aucune capacité et aucun prix ne sont connus. Rien n'indique non plus que l'offre sortirait de Chine : n'attends pas après elle pour remplacer une batterie fatiguée."
        }
      ],
      "source": {
        "nom": "Weibo (旺仔百事通)",
        "url": "https://m.weibo.cn/status/RyteF8H4q"
      }
    },
    {
      "slug": "honor-ecrans-pc-retour-2027",
      "type": "rumeur",
      "titre": "HONOR : des écrans PC à la marque dès le début de 2027 ?",
      "date": "2026-12-31",
      "gamme": "PC et tablettes",
      "fiabilite": 2,
      "statut": "En cours",
      "chapo": "Un média professionnel chinois évoque l'arrivée d'écrans d'ordinateur HONOR au premier trimestre 2027. La source est unique et son récit étonne : à prendre avec prudence.",
      "corps": [
        {
          "p": "Le 30 décembre, le blogueur 旺仔百事通 a demandé à ses abonnés sur Weibo ce qu'ils penseraient de moniteurs HONOR. Il a joint la capture d'un article publié le même jour par ChannelGate (视博合聚), qui rapporte une rumeur de marché."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "HONOR aurait déjà eu un projet d'écrans d'ordinateur, resté sans suite",
            "Il serait relancé par le groupe chinois 新紫光 (nouveau Tsinghua Unigroup), qui vendrait aussi des écrans sous sa propre marque",
            "La sortie est annoncée vers le premier trimestre 2027, sans modèle, taille ni prix"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 2 sur 5 : tout repose sur un seul article, qui parle lui-même de rumeur. Il présente en plus HONOR comme une marque de la famille Huawei, alors que les deux entreprises sont séparées depuis fin 2020, ce qui n'aide pas à le croire. Le blogueur, lui, pose une question et ne confirme rien. L'idée reste logique pour une marque qui vend déjà des PC portables, mais la prudence s'impose."
        }
      ],
      "source": {
        "nom": "Weibo (旺仔百事通, capture de ChannelGate)",
        "url": "https://m.weibo.cn/status/RykSwt2bg"
      }
    },
    {
      "slug": "pliant-large-honor-sans-camera-sous-ecran",
      "type": "rumeur",
      "titre": "Pliant large HONOR : pas de caméra cachée sous l'écran, contrairement à l'iPhone Duo ?",
      "date": "2026-12-30",
      "gamme": "Magic V",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "SmartPikachu affirme que les pliants larges chinois qu'il a pu approcher ne reprennent pas la caméra sous l'écran de l'iPhone Duo. Il associe son message à celui de HONOR.",
      "corps": [
        {
          "p": "Le 30 décembre, SmartPikachu (智慧皮卡丘) a publié sur Weibo une phrase accompagnée du mot-dièse « pliant large HONOR ». Selon lui, aucun des pliants larges chinois vus jusqu'ici ne suit Apple sur la caméra dissimulée sous l'écran."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Pas de caméra sous l'écran sur les pliants larges chinois connus du leaker à ce stade",
            "HONOR n'est cité que par le mot-dièse : la phrase vise l'ensemble des marques chinoises",
            "Il ne précise pas s'il parle de l'écran intérieur ou extérieur, ni de la solution retenue à la place",
            "L'image publiée par Teme le 28 décembre montrait un simple poinçon sur l'écran extérieur, mais son origine reste inconnue"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : SmartPikachu est un leaker connu et le mot-dièse vise clairement le pliant de HONOR. Mais il est seul à le dire, il parle de façon générale et se limite à ce qu'il a vu « pour l'instant ». Réponse probable au MWC, début mars 2027."
        }
      ],
      "source": {
        "nom": "Weibo (SmartPikachu)",
        "url": "https://m.weibo.cn/status/RyiH6AHY7"
      }
    },
    {
      "slug": "honor-x90-pro-max-ia-anti-arnaque",
      "type": "rumeur",
      "titre": "HONOR X90 Pro Max : une IA anti-arnaque intégrée au système ?",
      "date": "2026-12-30",
      "gamme": "Série chiffrée",
      "fiabilite": 3,
      "statut": "Confirmée",
      "chapo": "À quelques jours de la présentation du 4 janvier, Digital Chat Station évoque une protection par IA contre les arnaques, au niveau du système. Il en parle comme d'un ouï-dire.",
      "corps": [
        {
          "p": "Le X90 Pro Max est officiel et sera présenté en Chine le 4 janvier 2027. Dans un message Weibo du 28 décembre, Digital Chat Station (数码闲聊站) ajoute deux détails que HONOR n'a pas mis en avant jusqu'ici. Huawei Central a relayé l'information le même jour."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une protection anti-arnaque par IA, intégrée au système et décrite comme la plus poussée du secteur",
            "Selon Huawei Central, elle viserait les appels et messages indésirables, les escroqueries et les deepfakes ; le message d'origine n'entre pas dans ces détails",
            "Une batterie de 13 500 mAh utilisable en totalité, sans part de capacité bridée",
            "Une puce Dimensity 7550 Elite, déjà évoquée par d'autres fuites"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : Digital Chat Station est un leaker reconnu, mais il écrit lui-même « j'ai entendu dire » pour la fonction anti-arnaque, et « la plus poussée du secteur » sent le slogan. On ne sait pas non plus si elle existerait hors de Chine. Réponse le 4 janvier."
        },
        {
          "h": "Mise à jour"
        },
        {
          "p": "31 décembre 2026 : c'est confirmé. La boutique officielle de HONOR sur Weibo présente le X90 Pro Max comme un « expert anti-arnaque » pour toute la famille (https://m.weibo.cn/status/Ryt0fxkoW). Un testeur chinois, 码哥评测, cite des alertes vocales, le blocage de paiements à risque, la détection des voix et visages truqués par IA et une aide à distance pour les proches, même avec un téléphone d'une autre marque. La puce et la batterie utilisable en totalité, elles, ne sont pas encore officielles."
        }
      ],
      "source": {
        "nom": "Weibo (Digital Chat Station)",
        "url": "https://m.weibo.cn/status/Ry1LW9xaF"
      }
    },
    {
      "slug": "honor-power-3-prix-3000-yuans",
      "type": "rumeur",
      "titre": "HONOR Power 3 : un prix de départ autour de 3 000 yuans ?",
      "date": "2026-12-30",
      "gamme": "Power",
      "fiabilite": 2,
      "statut": "En cours",
      "chapo": "Des sites chinois évoquent un tarif proche ou au-dessus de 3 000 yuans pour le Power 3. Aucun leaker n'est nommé : une info fragile, à prendre avec prudence.",
      "corps": [
        {
          "p": "HONOR ouvre les précommandes du Power 3 le 14 janvier 2027, mais n'a rien dit du prix. Le 30 décembre, un article publié sur la plateforme chinoise SMZDM évoque une rumeur de tarif « commençant par un 3 », en précisant qu'elle n'est pas confirmée."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un prix de départ qui passerait la barre des 3 000 yuans, selon les articles SMZDM des 25 et 30 décembre",
            "Une estimation plus basse, 2 999 yuans, circulait déjà mi-décembre",
            "Le Power 2 débutait à 2 699 yuans : ce serait donc une hausse",
            "Les aides nationales chinoises à l'achat ne couvriront plus les téléphones en 2027, ce qui pourrait peser sur le prix réellement payé"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 2 sur 5 : l'ordre de grandeur est plausible pour un successeur du Power 2, mais personne ne cite de source précise et les chiffres se contredisent légèrement. Prudence, donc, d'autant qu'un prix chinois ne dit rien d'un éventuel tarif en France."
        }
      ],
      "source": {
        "nom": "SMZDM (值得买)",
        "url": "https://post.smzdm.com/p/a955x8oo/"
      }
    },
    {
      "slug": "honor-watch-7-lancement-proche",
      "type": "rumeur",
      "titre": "HONOR Watch 7 : une nouvelle montre bientôt annoncée ?",
      "date": "2026-12-30",
      "gamme": "Montres et audio",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Un compte Weibo peu suivi affirme que la HONOR Watch 7 arrive bientôt. Source unique, aucune preuve, et un détail qui cloche : à prendre avec beaucoup de prudence.",
      "corps": [
        {
          "p": "Le 29 décembre, le blogueur 小小小才神 (environ 54 000 abonnés) a écrit sur Weibo que la « HONOR Watch 7 » serait lancée prochainement. Il s'étonne que la marque saute la sixième génération."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une montre nommée HONOR Watch 7, dont la sortie serait proche",
            "Un passage direct à la septième génération, selon lui",
            "Un autre message Weibo du même jour mentionne pourtant une HONOR Watch 6 Plus, offerte avec le Robot Phone",
            "Ni date, ni prix, ni image, ni fiche technique"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : c'est un message isolé, sans source, et nous n'avons trouvé aucun autre média ni leaker pour le confirmer. L'idée d'une sixième génération « sautée » s'accorde mal avec la mention d'une Watch 6 Plus. Nous le signalons pour être complets, sans y accorder de crédit particulier."
        }
      ],
      "source": {
        "nom": "Weibo (小小小才神)",
        "url": "https://m.weibo.cn/status/RycUHEZkc"
      }
    },
    {
      "slug": "honor-win-3-ecran-large-ventilateur",
      "type": "rumeur",
      "titre": "HONOR WIN 3 : un écran large et un ventilateur pour le prochain téléphone gamer ?",
      "date": "2026-12-29",
      "gamme": "Général",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "SmartPikachu affirme que HONOR évalue un téléphone gamer au format large, avec ventilateur intégré. Le projet en serait encore au stade de l'étude.",
      "corps": [
        {
          "p": "Le 29 décembre, SmartPikachu (智慧皮卡丘) a publié sur Weibo un message d'une ligne, accompagné du mot-dièse « Honor Win3 » : un écran large et plat associé à un ventilateur serait en cours d'évaluation. Début décembre, le même leaker disait déjà que la série WIN 3 existerait en deux formats, classique et large."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un écran plat au format large, plus trapu que celui des téléphones actuels",
            "Un ventilateur intégré pour refroidir la puce pendant les longues parties",
            "Deux formats dans la gamme, un classique et un large, selon son message du 5 décembre",
            "Une version large attendue au troisième trimestre 2027, selon Huawei Central",
            "Ni taille d'écran, ni puce, ni batterie, ni prix pour l'instant"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : SmartPikachu est un leaker connu et ses deux messages vont dans le même sens. Mais il est seul à en parler, HONOR n'est cité que par le mot-dièse et « en évaluation » veut dire que rien n'est décidé. Les WIN 2 datent d'octobre 2026 : la suite n'est sans doute pas pour tout de suite."
        }
      ],
      "source": {
        "nom": "Weibo (SmartPikachu)",
        "url": "https://m.weibo.cn/status/RyaSGxCg8"
      }
    },
    {
      "slug": "pliant-large-honor-image-teme-mwc-2027",
      "type": "rumeur",
      "titre": "Pliant large HONOR : Teme en montre-t-il déjà le design ?",
      "date": "2026-12-29",
      "gamme": "Magic V",
      "fiabilite": 2,
      "statut": "En cours",
      "chapo": "Le leaker Teme (@RODENT950) a publié l'image d'un pliant large siglé HONOR, avec pour seule légende « MWC27 ». L'origine du visuel est inconnue : à prendre avec prudence.",
      "corps": [
        {
          "p": "Le 28 décembre, quelques heures après l'invitation de Guan Haitao, directeur marketing de HONOR, à venir essayer le pliant au MWC, Teme (@RODENT950) a posté sur X un visuel de pliant large. On y voit l'appareil ouvert, côté extérieur. Il ne dit pas s'il s'agit d'un rendu officiel, d'une création de fan ou d'une image générée."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un appareil court et large, avec un dos blanc et le logo HONOR en bas",
            "Un bloc photo horizontal en forme de pilule, qui réunit une ouverture ronde et une ouverture allongée",
            "Un écran extérieur aux bords fins, avec une caméra dans un poinçon centré en haut",
            "Une seule indication écrite : « MWC27 », le salon de Barcelone prévu début mars 2027",
            "Le 25 décembre, Fixed Focus Digital parlait d'un bloc photo aligné sur celui du Magic8 Pro Air"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 2 sur 5 : Teme est un leaker reconnu pour HONOR, mais une image sans explication ne vaut pas une information précise, et aucune autre source ne la confirme. La présence du pliant au MWC, elle, est bien plus crédible depuis le message de Guan Haitao. Ne prends pas ce dessin pour le design final."
        }
      ],
      "source": {
        "nom": "X (Teme, @RODENT950)",
        "url": "https://x.com/RODENT950/status/2137605299909640367"
      }
    },
    {
      "slug": "honor-800-pro-max-base-gsma",
      "type": "rumeur",
      "titre": "HONOR 800 Pro Max : la série chiffrée aurait droit à son premier « Pro Max »",
      "date": "2026-12-28",
      "gamme": "Série chiffrée",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Un HONOR 800 et un HONOR 800 Pro Max sont apparus dans la base IMEI de la GSMA. Deux leakers connus y ajoutent une grosse batterie et un écran au dos, sans certitude sur le modèle concerné.",
      "corps": [
        {
          "p": "Gizmochina a repéré le 27 décembre deux téléphones encore inédits dans la base de la GSMA, qui recense les numéros IMEI des mobiles : le HONOR 800 et le HONOR 800 Pro Max. Le même jour, SmartPikachu (智慧皮卡丘) confirmait sur Weibo que la série HONOR 800 passerait elle aussi au « Pro Max ». La veille, Teme (@RODENT950) évoquait de son côté un téléphone large, non pliant, qui pourrait rejoindre la série 800."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Deux références enregistrées : LIN-NX9 pour le HONOR 800 et LNP-NX9 pour le HONOR 800 Pro Max ; le suffixe NX9 désigne d'ordinaire les versions internationales",
            "Aucune trace d'un HONOR 800 Pro dans la base pour l'instant",
            "Selon SmartPikachu, la série teste un écran au dos, un format large, une batterie d'environ 8 000 mAh, un lecteur d'empreintes à ultrasons et de nouvelles interactions IA",
            "Selon Teme, le téléphone large aurait un triple module photo de 200 Mpx, environ 8 000 mAh, un écran secondaire comme les HONOR 700 et une puce Snapdragon 8 Elite"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : l'inscription dans la base de la GSMA est un signe solide pour les deux noms, et SmartPikachu va dans le même sens. La fiche technique est moins sûre : il s'agit de prototypes, et Teme dit lui-même que son téléphone large « pourrait » appartenir à la série 800. Rien ne prouve non plus que le Pro Max soit ce modèle large."
        }
      ],
      "source": {
        "nom": "Gizmochina (base IMEI de la GSMA)",
        "url": "https://www.gizmochina.com/2026/12/27/honor-800-and-honor-800-pro-max-show-up-in-imei-database/"
      }
    },
    {
      "slug": "honor-pliant-large-batterie-6940-mah-mwc-2027",
      "type": "rumeur",
      "titre": "Pliant large HONOR : une batterie de 6 940 mAh certifiée et un rendez-vous au MWC 2027 ?",
      "date": "2026-12-28",
      "gamme": "Magic V",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "La batterie du premier pliant large de HONOR aurait été certifiée en Chine. Un dirigeant de la marque a réagi en donnant rendez-vous au salon MWC.",
      "corps": [
        {
          "p": "Le 28 décembre, Digital Chat Station (数码闲聊站) a annoncé sur Weibo que la batterie du pliant large de HONOR, souvent appelé Magic V7, avait passé sa certification. Quelques heures plus tard, Guan Haitao, directeur marketing de HONOR, a repartagé un message sur ce sujet avec une invitation à venir essayer l'appareil au MWC."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Deux cellules de 4 790 et 2 150 mAh, soit 6 940 mAh de capacité nominale et plus de 7 000 mAh de capacité typique",
            "Des proportions d'écran proches de celles de l'iPhone Duo, avec une batterie bien plus grosse et un pli nettement moins visible",
            "Une sortie en Chine en février ou mars 2027",
            "Un nom encore en discussion chez HONOR : « Magic V7 » n'est donc pas acquis",
            "Selon le média chinois 快科技, le MWC 2027 se tient du 1er au 4 mars à Barcelone"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : le leaker est reconnu, il donne des chiffres précis et le message de Guan Haitao rend une présence au MWC très probable. Mais HONOR n'a officialisé ni la capacité, ni le nom, ni la date de sortie, et nous n'avons pas vu le document de certification lui-même. Une présentation à Barcelone ne dit rien non plus d'une vente en Europe : Teme parlait de juin ou juillet 2027 pour l'international."
        },
        {
          "h": "Mise à jour"
        },
        {
          "p": "31 décembre 2026 : le rendez-vous est désormais officiel. Li Jian, PDG de HONOR, annonce sur Weibo que le premier pliant large de la marque, avec les rendus cinéma ARRI, sera présenté au MWC 2027 (https://m.weibo.cn/status/Ryt7n3FIE). Il ne dit rien de la batterie, du nom ni du prix : cette partie de la rumeur reste à confirmer."
        }
      ],
      "source": {
        "nom": "Weibo (Digital Chat Station)",
        "url": "https://m.weibo.cn/status/Ry1hSvsRB"
      }
    },
    {
      "slug": "honor-win-pc-gamer-nouveau-modele-licence",
      "type": "rumeur",
      "titre": "PC gamer HONOR WIN : un nouveau modèle en préparation, avec une édition sous licence ?",
      "date": "2026-12-28",
      "gamme": "PC et tablettes",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "SmartPikachu affirme que HONOR poursuit ses projets de PC pour joueurs, mais que les coûts posent problème. Le message est court et donne très peu de détails.",
      "corps": [
        {
          "p": "HONOR a lancé en avril 2026 ses premiers PC portables gamer WIN en Chine. Le 27 décembre, SmartPikachu (智慧皮卡丘) a indiqué sur Weibo que le travail sur des PC de jeu continuait, avec le mot-dièse « HONOR WIN PC gamer »."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "De nouveaux PC de jeu seraient toujours en développement",
            "Les coûts seraient difficiles à contenir",
            "Une collaboration avec une licence, sans doute issue du jeu ou de la pop culture, serait prévue",
            "Des accessoires assortis compléteraient la gamme",
            "Ni nom, ni fiche technique, ni date"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : le leaker est connu et suit HONOR de près, mais il est le seul à en parler. HONOR n'apparaît que dans le mot-dièse, et des coûts trop élevés peuvent retarder ou modifier un projet."
        }
      ],
      "source": {
        "nom": "Weibo (SmartPikachu)",
        "url": "https://m.weibo.cn/status/RxS390vEi"
      }
    },
    {
      "slug": "honor-x90-pro-max-prix-2199-yuans",
      "type": "rumeur",
      "titre": "HONOR X90 Pro Max : un prix dès 2 199 yuans ?",
      "date": "2026-12-28",
      "gamme": "Série chiffrée",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Un petit compte Weibo avance un prix de départ de 2 199 yuans pour le X90 Pro Max. Aucune source n'est citée : à prendre avec beaucoup de prudence.",
      "corps": [
        {
          "p": "HONOR présentera le X90 Pro Max le 4 janvier 2027 en Chine, mais n'a pas encore donné son prix. Le 27 décembre, le compte Weibo 小绵羊说数码 a cité un tarif de départ, repris ensuite presque mot pour mot par d'autres comptes."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un prix de départ de 2 199 yuans en Chine, sans préciser la version de mémoire",
            "Un autre compte Weibo parle plus vaguement d'un téléphone à environ 2 000 yuans",
            "Cinq versions sont affichées sur la boutique HONOR, de 8 + 128 Go à 12 + 512 Go, sans prix"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : la source est peu connue, ne dit pas d'où vient le chiffre, et les reprises ne sont que des copies du même texte. L'ordre de grandeur est plausible pour cette gamme, rien de plus. Réponse le 4 janvier."
        },
        {
          "h": "Mise à jour"
        },
        {
          "p": "31 décembre 2026 : un autre blogueur Weibo, 薛定谔的机, estime plutôt le prix de départ à 2 499 yuans pour la version 8 + 128 Go (https://m.weibo.cn/status/RynLD4HAZ). Il présente ce chiffre comme une supposition : les deux montants restent donc aussi fragiles l'un que l'autre."
        },
        { "h": "Mise à jour" },
        { "p": "1er janvier 2027 : troisième montant en quelques jours. Le compte Weibo 小黄玩数码 rapporte un prix de 2 299 yuans pour la version 8 + 128 Go et de 3 499 yuans pour la version 12 + 512 Go (https://m.weibo.cn/status/Ryvod9R3c). Il parle d'un chiffre qui circule sur le web, sans en donner l'origine. Il compte aussi sur les aides à l'achat chinoises pour passer sous 2 000 yuans, alors qu'elles ne couvrent plus les téléphones en 2027. L'indice reste à 1." }
      ],
      "source": {
        "nom": "Weibo (小绵羊说数码)",
        "url": "https://m.weibo.cn/status/RxSv5jHKf"
      }
    },
    {
      "slug": "magic-10-ultra-grand-angle-200-mpx",
      "type": "rumeur",
      "titre": "Magic 10 : un ultra grand-angle de 200 Mpx à l'essai ?",
      "date": "2026-12-26",
      "gamme": "Magic",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "Le leaker SmartPikachu affirme que deux fabricants testent un ultra grand-angle de 200 Mpx, et le seul nom qu'il glisse est celui du Magic 10. Une piste crédible, mais encore au stade des essais.",
      "corps": [
        {
          "p": "Le 23 décembre, SmartPikachu (智慧皮卡丘) a écrit sur Weibo que deux fabricants de plus testaient un capteur de 200 Mpx pour l'ultra grand-angle. Sa phrase ne nomme aucune marque, mais elle est suivie du mot-dièse « HONOR Magic 10 ». GSMArena et d'autres médias y voient le futur Magic 10 Pro Max."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un capteur ultra grand-angle de 200 Mpx en test chez deux fabricants, dont probablement HONOR ; le second reste inconnu",
            "Fin novembre, Digital Chat Station évoquait déjà trois capteurs de 200 Mpx pour le Magic 10 Pro Max, dont un ultra grand-angle de 1/1,5 pouce",
            "Ce serait un net changement par rapport à l'ultra grand-angle de 50 Mpx du Magic9 Pro Max",
            "Selon GSMArena, un seul téléphone vendu aujourd'hui propose un ultra grand-angle de 200 Mpx : l'Oppo Find X10 Pro Max"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : deux leakers reconnus vont dans le même sens à un mois d'intervalle. Mais le lien avec HONOR ne tient ici qu'à un mot-dièse, le modèle exact n'est pas cité, et un capteur à l'essai n'arrive pas toujours dans le téléphone vendu."
        }
      ],
      "source": {
        "nom": "GSMArena (SmartPikachu, Weibo)",
        "url": "https://www.gsmarena.com/the_honor_magic10_pro_max_could_join_a_very_exclusive_camera_club-news-76053.php"
      }
    },
    {
      "slug": "joyeux-noel-fans-honor-2026",
      "type": "news",
      "titre": "Joyeux Noël à tous les fans HONOR !",
      "date": "2026-12-26",
      "gamme": "Général",
      "couverture": "images/cover-noel-2026.jpg",
      "chapo": "De Shenzhen à la France, merci à cette communauté qui rend la passion si belle. Je vous souhaite de très belles fêtes.",
      "corps": [
        {
          "p": "À vous qui lisez ces lignes en France ou à l'autre bout du monde : joyeux Noël ! 🎄"
        },
        {
          "p": "Cette fin d'année aura été un peu magique pour moi. J'ai rencontré à Shenzhen des fans venus de nombreux pays, nous avons ri, échangé et partagé la même passion. Et ce site est né, avec déjà vos premières visites. Merci. ❤️"
        },
        {
          "h": "Mes souhaits pour vous"
        },
        {
          "ul": [
            "Du temps avec celles et ceux que vous aimez",
            "De belles photos à garder longtemps, qu'elles soient prises avec le dernier Magic ou un vieux HONOR qui ne vous a jamais lâché",
            "Et beaucoup de cajous sous le sapin 🥜"
          ]
        },
        {
          "p": "Avez-vous pris une photo de Noël avec votre HONOR, ou trouvé un nouveau téléphone au pied du sapin ? Racontez-le en commentaire, juste en dessous."
        },
        {
          "p": "Rendez-vous en 2027 : il y aura encore des rumeurs, des tests et de belles rencontres. Prenez soin de vous. ✨"
        },
        {
          "p": "Julien, alias Lesnox"
        }
      ]
    },
    {
      "slug": "magic-v7-bloc-photo-batterie-record-pli",
      "type": "rumeur",
      "titre": "Magic V7 : la plus grosse batterie des pliants et un pli presque invisible ?",
      "date": "2026-12-26",
      "gamme": "Magic V",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Fixed Focus Digital donne de nouveaux détails sur le pliant large de HONOR. Un responsable de la marque a réagi à la rumeur sur la batterie, sans la contredire.",
      "corps": [
        {
          "p": "Le 25 décembre, le leaker chinois Fixed Focus Digital (定焦数码) a décrit sur Weibo un pliant au format large qu'il désigne seulement par la lettre « h ». Les détails correspondent au futur Magic V7. Le lendemain, Guan Haitao, un responsable de HONOR, a repris le mot-dièse sur la batterie record en ajoutant que cela ne faisait sans doute aucun doute."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un bloc photo aligné sur celui du Magic8 Pro Air",
            "La plus grosse batterie du secteur parmi les pliants ; Digital Chat Station parlait d'un peu plus de 7 000 mAh le 22 décembre",
            "Un pli comparable à celui d'un modèle « X8 », voire presque effacé",
            "Selon Teme (@RODENT950), HONOR a commencé à adapter ses applications aux pliants larges"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : le leaker est reconnu, ses propos recoupent les fuites précédentes et un responsable de HONOR a commenté la batterie avec assurance. Ce n'est pourtant pas une annonce : ni la capacité exacte, ni le nom Magic V7 ne sont confirmés."
        }
      ],
      "source": {
        "nom": "Weibo (Fixed Focus Digital)",
        "url": "https://m.weibo.cn/status/RxzMfiuZn"
      }
    },
    {
      "slug": "robot-phone-2-sortie-juin-aout-2027",
      "type": "rumeur",
      "titre": "Robot Phone 2 : une sortie entre juin et août 2027 ?",
      "date": "2026-12-26",
      "gamme": "Magic",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Le leaker Teme (@RODENT950) donne une fenêtre de sortie pour le successeur du Robot Phone et promet une vraie évolution.",
      "corps": [
        {
          "p": "Le 24 décembre, Teme a publié sur X le calendrier d'un appareil qu'il appelle « Alpha II », avec le mot-dièse du Robot Phone de HONOR. La veille, un autre leaker chinois, 旺仔百事通, avait lui aussi évoqué une deuxième génération, mais avec une date un peu plus proche."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une sortie entre juin et août 2027 selon Teme",
            "Un lancement provisoirement prévu au deuxième trimestre 2027 selon 旺仔百事通, relayé par IT之家",
            "Une mise à niveau importante, qui corrigerait de nombreux défauts du premier modèle",
            "De nouvelles technologies développées par HONOR"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : deux leakers annoncent une suite pour 2027 et s'accordent sur les défauts corrigés. Les dates se rejoignent en juin, mais elles restent provisoires. Fin novembre, une autre source disait que la production n'était pas encore programmée."
        }
      ],
      "source": {
        "nom": "Teme (@RODENT950) sur X",
        "url": "https://x.com/RODENT950/status/2136037140270039165"
      }
    },
    {
      "slug": "honor-800-format-large-valide",
      "type": "rumeur",
      "titre": "HONOR 800 : le modèle à écran large serait validé",
      "date": "2026-12-26",
      "gamme": "Série chiffrée",
      "fiabilite": 4,
      "statut": "En cours",
      "chapo": "Fixed Focus Digital affirme cette fois en toutes lettres que la série HONOR 800 aura droit à un modèle au format large.",
      "corps": [
        {
          "p": "Le 22 décembre, Digital Chat Station parlait d'une série chiffrée au format large sans nommer la marque. Le 26 décembre, Fixed Focus Digital (定焦数码) a été bien plus clair sur Weibo : le format large serait acquis pour la « honor 800 series »."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un modèle au format large, non pliant, dans la série HONOR 800",
            "Les modèles classiques resteraient au catalogue, selon le média chinois 快科技",
            "Un écran au dos resterait possible, d'après le message précédent de Digital Chat Station",
            "Une présentation probable au premier semestre 2027, avec trois modèles, selon Huawei Central"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : le leaker est reconnu et nomme directement la série HONOR 800, ce qui renforce la piste du 22 décembre. La fiche technique reste inconnue. Il est aussi trop tôt pour dire si ce modèle est le téléphone de 6,39 pouces dont parlent d'autres fuites."
        }
      ],
      "source": {
        "nom": "Weibo (Fixed Focus Digital)",
        "url": "https://m.weibo.cn/status/RxGzC1gYR"
      }
    },
    {
      "slug": "honor-recharge-sans-fil-magnetique-fevrier-2027",
      "type": "rumeur",
      "titre": "Un haut de gamme HONOR avec recharge magnétique dès février 2027 ?",
      "date": "2026-12-26",
      "gamme": "Général",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Des aimants au dos, comme sur l'iPhone, pour un prochain haut de gamme HONOR ? La piste est très fragile : le leaker n'a pas nommé la marque.",
      "corps": [
        {
          "p": "Le 22 décembre, Fixed Focus Digital a évoqué sur Weibo un téléphone Android haut de gamme doté d'aimants pour la recharge sans fil. Android Authority l'attribue à HONOR, mais le message d'origine ne cite aucun fabricant, et des internautes chinois pensent plutôt à OPPO."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Deux anneaux magnétiques au dos, un intérieur et un extérieur",
            "Un lancement prévu fin février 2027",
            "Aucun nom de modèle ; Android Authority imagine que ce pourrait être le Magic V7"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : l'info vient d'un leaker connu, mais rien dans son message ne désigne HONOR. Nous la relayons pour être complets, à prendre avec beaucoup de prudence."
        }
      ],
      "source": {
        "nom": "Android Authority (Fixed Focus Digital)",
        "url": "https://www.androidauthority.com/honor-flagship-phone-magnets-qi-2-3749022/"
      }
    },
    {
      "slug": "film-fan-festival-honor-2026",
      "une": true,
      "type": "news",
      "titre": "Fan Festival HONOR 2026 : le film qui réunit les fans du monde entier",
      "date": "2026-12-23",
      "gamme": "Général",
      "couverture": "videos/fan-festival-2026/couverture.jpg",
      "chapo": "Répétitions, fous rires sur la plage et final sur scène : HONOR a mis en images les coulisses de sa fête des fans à Shenzhen. 2 min 40 à regarder avec le son.",
      "corps": [
        {
          "p": "J'y étais, et ce film officiel résume bien l'ambiance. On y suit des fans venus de plusieurs pays pendant le gala des créateurs et la fête des noix de cajou, à Shenzhen. Le slogan de l'événement s'affiche en grand sur la scène : « Oser penser, oser être différent »."
        },
        {
          "h": "150 000 km pour se retrouver"
        },
        {
          "p": "C'est la distance totale parcourue par les fans, selon le film. Cela représente plus de trois fois et demie le tour de la Terre. Des langues différentes, mais la même passion : c'est le fil rouge de la vidéo."
        },
        {
          "img": "videos/fan-festival-2026/plage.jpg",
          "legende": "Les fans réunis sur la plage de Shenzhen (image extraite du film)"
        },
        {
          "h": "Quatre fans racontent leur histoire"
        },
        {
          "ul": [
            "Zec (Portugal), administrateur de la communauté Facebook mondiale de HONOR, fan depuis 2 920 jours, soit huit ans : son histoire commence avec un HONOR 9. Il montre la photo d'un lieu dont il rêvait et qu'il est allé voir.",
            "Phuc Nguyen (Vietnam), administrateur de la communauté HONOR Vietnam, 2 190 jours : ce qui le fait avancer, c'est simplement la passion.",
            "Leon (Malaisie), photographe et vlogueur, 2 920 jours : il a choisi HONOR pour son rapport qualité-prix, puis pour l'appareil photo et ses couleurs pleines de vie.",
            "Kavin (Inde), fondateur de la communauté Reddit mondiale de HONOR, 4 085 jours, soit plus de onze ans : pour lui, il ne s'agit pas seulement de produits ou de téléphones, « c'est une famille »."
          ]
        },
        {
          "h": "Trois répétitions, puis la scène"
        },
        {
          "p": "Le film a aussi son petit suspense : les fans préparent ensemble une chanson. Première répétition, première rencontre. Deuxième répétition sur la plage, et le groupe trouve son rythme. Troisième répétition dans la grande salle, avant le final devant le public, bras levés. En regardant bien, on aperçoit sur le prompteur les paroles de « We Are the Champions »."
        },
        {
          "h": "Un souvenir fait à la main"
        },
        {
          "p": "Entre deux répétitions, place à l'atelier : photos de voyage collées comme sur une pellicule de cinéma, dessins, autocollants et petits mots écrits au feutre doré. Les groupes posent ensuite fièrement avec leurs affiches."
        },
        {
          "img": "videos/fan-festival-2026/atelier.jpg",
          "legende": "Les affiches créées par les fans pendant l'atelier (image extraite du film)"
        },
        {
          "h": "À bientôt"
        },
        {
          "p": "Le film se termine par une photo de famille géante dans la salle et un « See you again » écrit à la main. Pour revivre la journée en photos, retrouvez mon reportage sur la fête des noix de cajou dans la rubrique Événements."
        },
        {
          "p": "Et vous, quel moment vous a le plus plu ? Dites-le en commentaire, juste en dessous. Si vous apparaissez dans le film et préférez ne pas y figurer ici, écrivez-moi depuis la page Contact."
        }
      ],
      "videos": [
        {
          "src": "videos/fan-festival-2026/fan-festival-honor-2026.mp4",
          "poster": "videos/fan-festival-2026/couverture.jpg",
          "legende": "Fan Festival HONOR 2026, les coulisses (2 min 40, en anglais sous-titré). Vidéo : HONOR"
        }
      ]
    },
    {
      slug: "honor-800-format-large-ecran-dorsal",
      type: "rumeur",
      titre: "HONOR 800 : un écran plus large et un second écran au dos en 2027 ?",
      date: "2026-12-22",
      gamme: "Série chiffrée",
      fiabilite: 2,
      statut: "En cours",
      chapo: "Digital Chat Station évoque une « série chiffrée » de 2027 au format large, peut-être avec un écran au dos. Des internautes chinois y voient le HONOR 800, mais le leaker ne cite pas la marque : à prendre avec prudence.",
      corps: [
        {
          p: "Dans un message publié sur Weibo le 22 décembre, Digital Chat Station parle d'une série chiffrée de 2027 pour laquelle un téléphone classique au format large serait à l'étude, avec éventuellement un écran intégré au dos. Il ne nomme aucun fabricant. Le rapprochement avec le HONOR 800 vient d'une publication partagée ensuite sur Coolapk et Weibo."
        },
        {
          h: "Ce qui circule"
        },
        {
          ul: [
            "Un format « barre » plus large que celui des téléphones actuels, encore en phase d'évaluation",
            "Un écran dorsal intégré, présenté comme une simple possibilité",
            "L'actuelle série HONOR 700 a déjà un petit écran au dos, ce qui nourrit le rapprochement",
            "Selon un autre compte Weibo très suivi, les noms Honor 800 et 800 Pro Max seraient apparus dans la base de données GSMA"
          ]
        },
        {
          h: "Notre avis"
        },
        {
          p: "Indice 2 sur 5 : Digital Chat Station est un leaker de premier plan, mais il n'a pas cité HONOR et parle d'un projet à l'étude, pas d'un produit décidé. D'autres marques ont aussi des séries chiffrées. Le lien avec le HONOR 800 est donc une déduction, plausible mais fragile."
        },
        { "h": "Mise à jour" },
        { "p": "26 décembre 2026 : Fixed Focus Digital affirme à son tour, en nommant cette fois la série HONOR 800, que le format large serait validé. La piste devient nettement plus solide ; l'écran au dos, lui, reste une simple possibilité." }
      ],
      source: {
        nom: "Digital Chat Station sur Weibo",
        url: "https://m.weibo.cn/status/Rx5hqpVwM"
      }
    },
    {
      slug: "magic-10-robot-phone-2-capteur-1-1-12-pouce",
      type: "rumeur",
      titre: "Magic 10 et Robot Phone 2 : un grand capteur photo de 1/1,12 pouce en vue ?",
      date: "2026-12-22",
      gamme: "Magic",
      fiabilite: 4,
      statut: "En cours",
      chapo: "Le leaker Teme (@RODENT950) associe un capteur principal de 1/1,12 pouce aux futurs Magic 10 et Robot Phone 2. L'idée circulait déjà en Chine depuis plusieurs semaines.",
      corps: [
        {
          p: "Dans un message très court publié le 21 décembre sur X, Teme évoque des capteurs « super primary color » de 1/1,12 pouce, accompagnés de deux mots-dièse : Magic 10 et Robot Phone 2. Il ne donne ni la définition, ni les modèles précis de la gamme."
        },
        {
          h: "Ce qui circule"
        },
        {
          ul: [
            "Un capteur de 1/1,12 pouce pour la série Magic 10 et pour le Robot Phone 2, selon Teme",
            "Début décembre, le leaker SmartPikachu parlait déjà d'un capteur sur mesure de cette taille, en 200 Mpx, à l'essai pour les Magic 10",
            "Fin novembre, une autre source chinoise évoquait deux options à l'étude pour le Robot Phone 2 : 1/1,28 pouce, comme sur le modèle actuel, ou 1/1,12 pouce",
            "La production du Robot Phone 2 ne serait pas encore programmée"
          ]
        },
        {
          h: "Notre avis"
        },
        {
          p: "Indice 4 sur 5 : Teme est un leaker reconnu et la taille du capteur recoupe deux fuites chinoises antérieures. L'information est plus solide pour les Magic 10 que pour le Robot Phone 2, dont le calendrier reste flou. HONOR n'a rien confirmé, et un composant testé n'arrive pas toujours dans le téléphone vendu."
        }
      ],
      source: {
        nom: "Teme (@RODENT950) sur X",
        url: "https://x.com/RODENT950"
      }
    },
    {
      "slug": "countless-moments-film-communaute-honor",
      "une": true,
      "type": "news",
      "titre": "Countless moments : vos vies, vos histoires, vos souvenirs",
      "date": "2026-12-22",
      "gamme": "Général",
      "couverture": "videos/countless-moments/couverture.jpg",
      "chapo": "« Life is made up of countless moments. » Un film de 3 min 07 composé des photos et vidéos partagées par les fans HONOR du monde entier.",
      "corps": [
        {
          "p": "🎬 Chaque petit moment de cette vidéo vient de vous : de vos vies, de vos histoires et de vos souvenirs. ❤️"
        },
        {
          "p": "Vous vous souvenez de toutes ces belles photos et vidéos que vous avez partagées avec la communauté HONOR ? Elles ont enfin été réunies pour créer quelque chose de spécial. 🎞️"
        },
        {
          "h": "Une musique rien que pour ce film"
        },
        {
          "p": "Pour accompagner ces images, une musique originale composée spécialement pour cette version du film : un piano discret au lever du jour, puis tout l'orchestre pour les sauts en parachute, la fête et les feux d'artifice. 🎶"
        },
        {
          "p": "Merci à tous les fans qui rendent cela possible. 🙏 Je suis fier d'avoir rencontré certains d'entre vous à Shenzhen. 🇨🇳"
        },
        {
          "h": "Et toi, tu t'es reconnu ?"
        },
        {
          "p": "👉 Regarde la vidéo jusqu'au bout, reconnais-toi peut-être à l'écran, et dis-moi quel moment t'a le plus touché : écris-moi depuis la page Contact."
        },
        {
          "p": "Tu apparais dans ce film et tu préfères ne pas y figurer ? Écris-moi aussi depuis la page Contact, et je ferai le nécessaire."
        },
        {
          "p": "🔔 Pour ne rien manquer de mes prochains contenus tech, abonne-toi à ma chaîne YouTube Opinion Tech 4.0. #HONOR #HONORFrance #HONORFans #CountlessMoments #Communauté #Lesnox"
        }
      ],
      "videos": [
        {
          "src": "videos/countless-moments/countless-moments.mp4",
          "poster": "videos/countless-moments/couverture.jpg",
          "legende": "Countless moments, le film des fans HONOR (3 min 07, musique originale)"
        }
      ]
    },
    {
      "slug": "pourquoi-media-de-fans-honor-insiders-france",
      "type": "news",
      "titre": "Pourquoi j’ai créé un média de fans, et ce que ça m’a appris",
      "date": "2026-12-21",
      "gamme": "Général",
      "couverture": "images/media-fans/couverture.jpg",
      "chapo": "Construire un site fiable, multilingue et ouvert à la communauté, autour d’une marque que j’aime.",
      "corps": [
        {
          "p": "Tout est parti d’un constat simple. En suivant HONOR pour mes vidéos, je passais mes soirées à croiser des fuites venues de Weibo, des certifications chinoises et des sites anglophones. Les infos existaient, mais elles étaient dispersées, souvent traduites à la va-vite, et rarement hiérarchisées. Un fan francophone n’avait aucun moyen simple de savoir si une rumeur était sérieuse."
        },
        {
          "p": "J’ai donc créé HONOR Insiders France, avec une règle de départ : ne jamais publier une info sans dire ce qu’elle vaut."
        },
        {
          "h": "1. La fiabilité avant la vitesse"
        },
        {
          "img": "images/media-fans/fiabilite.jpg",
          "legende": "Chaque rumeur porte un indice de fiabilité de 1 à 5."
        },
        {
          "p": "Chaque rumeur publiée porte un indice de 1 à 5. Un « bruit isolé » vaut 1, une certification officielle vaut 4, un teaser de la marque vaut 5. La source est toujours citée, et quand une rumeur se confirme ou se dément, l’article est mis à jour. C’est une discipline de journaliste appliquée à un sujet de passionné : elle rend le site plus lent qu’un compte de leaks, mais elle le rend digne de confiance."
        },
        {
          "h": "2. Automatiser ce qui peut l’être"
        },
        {
          "img": "images/media-fans/automatiser.jpg",
          "legende": "La veille du matin, la lettre et les traductions tournent seules ; la ligne éditoriale reste la mienne."
        },
        {
          "p": "Une veille quotidienne, une newsletter toutes les deux semaines, des traductions en quatre langues : seul, ce rythme est impossible à tenir à la main. J’ai donc automatisé la veille du matin, la préparation de la lettre et les traductions, en gardant la main sur la ligne éditoriale et sur ce qui est publié."
        },
        {
          "h": "3. Penser international dès le départ"
        },
        {
          "img": "images/media-fans/international.jpg",
          "legende": "Le site en français et en chinois simplifié, parmi cinq langues."
        },
        {
          "p": "HONOR est une marque chinoise très suivie en Europe. Le site existe en français, anglais, allemand, espagnol et chinois simplifié. Il s’installe sur un téléphone comme une application, et fonctionne en mode jour comme en mode nuit."
        },
        {
          "h": "4. Raconter, pas seulement informer"
        },
        {
          "img": "images/media-fans/raconter.jpg",
          "legende": "Mon voyage à Shenzhen, décembre 2026."
        },
        {
          "p": "En décembre, j’étais à Shenzhen pour le gala mondial des créateurs HONOR et la fête de la communauté. Les reportages, photos et vidéos de ce voyage sont sur le site. C’est ce qui distingue un média de fans d’un simple agrégateur : quelqu’un qui était là, et qui raconte."
        },
        {
          "h": "5. Ouvrir la porte à la communauté"
        },
        {
          "img": "images/media-fans/communaute.jpg",
          "legende": "La page « Devenir rédacteur »."
        },
        {
          "p": "Un site de fans ne devrait pas être l’affaire d’une seule personne. D’autres passionnés peuvent maintenant proposer leur candidature et publier leurs articles dans un éditeur simple, après une relecture et dans le respect d’une charte : sources citées, photos dont on a les droits, transparence sur les produits prêtés."
        },
        {
          "h": "Ce que j’en retiens"
        },
        {
          "p": "Un projet de passionné gagne à être traité avec la rigueur d’un projet professionnel : une ligne éditoriale claire, des règles écrites, des outils qui travaillent pour soi, et une communauté qu’on implique. C’est vrai pour un site de fans, et ça l’est pour beaucoup d’autres projets."
        },
        {
          "p": "Le site est à découvrir sur honor-insiders.com. Je serais ravi d’avoir vos retours, et si vous connaissez des passionnés de tech qui aiment écrire, la porte est ouverte."
        },
        {
          "p": "HONOR Insiders France est un site de fans indépendant, non affilié à HONOR."
        }
      ]
    },
    {
      "slug": "voyage-shenzhen-honor-2026-video",
      "une": true,
      "type": "news",
      "titre": "Mon voyage à Shenzhen avec HONOR, en vidéo",
      "date": "2026-12-21",
      "gamme": "Général",
      "couverture": "videos/voyage-shenzhen/couverture.jpg",
      "chapo": "Trois minutes pour revivre mon voyage en Chine : la baie de Shenzhen, le gala mondial des créateurs et la fête des noix de cajou, filmés avec mon Magic9 Pro Max.",
      "corps": [
        {
          "p": "Les 16 et 17 décembre, j'étais à Shenzhen pour les événements HONOR, avec des fans et des créateurs venus du monde entier. J'ai rassemblé mes meilleurs moments dans un montage rythmé de trois minutes."
        },
        {
          "h": "Au programme"
        },
        {
          "ul": [
            "L'arrivée à Shenzhen et la découverte de la ville",
            "Le gala mondial des créateurs HONOR 2026, avec la présentation du partenariat avec ARRI",
            "La fête des noix de cajou, la grande soirée de la communauté HONOR",
            "Les coulisses, les rencontres et la grande photo de groupe"
          ]
        },
        {
          "p": "Toutes les images ont été tournées avec mon Magic9 Pro Max. Pour les détails et les photos, retrouve mes deux reportages dans la rubrique Événements : le gala des créateurs du 16 décembre et la fête des noix de cajou du 17 décembre."
        }
      ],
      "videos": [
        {
          "src": "videos/voyage-shenzhen/voyage-shenzhen.mp4",
          "poster": "videos/voyage-shenzhen/couverture.jpg",
          "legende": "Mon voyage à Shenzhen avec HONOR, décembre 2026 (montage : Lesnox)"
        }
      ]
    },
    {
      "slug": "honor-smartphone-ecran-large-6-39-pouces-8000-mah",
      "type": "rumeur",
      "titre": "Un HONOR haut de gamme au format large de 6,39 pouces avec 8 000 mAh au printemps 2027 ?",
      "date": "2026-12-21",
      "gamme": "Magic",
      "fiabilite": 3,
      "statut": "En cours",
      "chapo": "Deux leakers chinois décrivent un téléphone HONOR compact mais plus large que la moyenne, avec puce Snapdragon haut de gamme, grosse batterie et triple capteur photo de 200 Mpx. Il ne s'agit encore que d'un prototype.",
      "corps": [
        {
          "p": "Après le pliant au format large attendu en mars, HONOR préparerait un smartphone classique reprenant la même idée : un écran plus large et moins haut que d'habitude. Le 16 décembre, Fixed Focus Digital (定焦数码) a décrit un prototype en test, et un nouveau message relayant Digital Chat Station est venu recouper ces éléments le 20 décembre."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un écran d'environ 6,39 pouces au format large, sur un téléphone de type « barre » et non pliant",
            "Une puce de la famille Snapdragon 8 Elite Gen 6, la référence SM8950 étant la plus souvent citée",
            "Une batterie d'au moins 8 000 mAh, HONOR cherchant à atteindre 9 000 mAh",
            "Un triple module photo avec un grand capteur de 200 Mpx et un téléobjectif périscopique sur les premiers prototypes",
            "Une sortie en Chine entre mars et avril 2027, dans la foulée du pliant au format large ; aucun nom commercial, certains évoquant une déclinaison « Wide » de la série Magic"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 3 sur 5 : deux leakers suivis décrivent le même appareil avec des chiffres concordants, ce qui donne du poids à l'existence du projet. Mais il s'agit d'un prototype d'ingénierie : puce, batterie et photo peuvent encore changer, et le rattachement à la série Magic n'est qu'une supposition."
        },
        { "h": "Mise à jour" },
        { "p": "26 décembre 2026 : Digital Chat Station évoque sur Weibo un prototype large de 6,39 pouces avec un écran OLED de BOE et une puce gravée en 2 nm. Il ne nomme pas HONOR, mais le média chinois IT之家 le lui attribue. Par ailleurs, selon le leaker 郭丶静 relayé par Huawei Central, le lancement glisserait au deuxième trimestre 2027." },
        {
          "h": "Mise à jour"
        },
        {
          "p": "28 décembre 2026 : selon le blogueur 关同学GiM, cité le 26 décembre par le compte Weibo 数码叭叭叭, il resterait un peu plus de quatre mois avant la sortie, ce qui mènerait vers fin avril ou début mai 2027. Il doute aussi des 9 000 mAh et estime, d'après l'épaisseur de l'appareil, une batterie de 7 500 à 8 000 mAh. C'est une estimation isolée, à prendre avec prudence."
        }
      ],
      "source": {
        "nom": "CNMO (Fixed Focus Digital)",
        "url": "https://phone.cnmo.com/news/824700.html"
      }
    },
    {
      "slug": "honor-x90-pro-max-batterie-13500-mah-lancement-janvier",
      "type": "rumeur",
      "titre": "HONOR X90 Pro Max : une batterie de 13 500 mAh et un lancement repoussé à janvier ?",
      "date": "2026-12-21",
      "gamme": "Série chiffrée",
      "fiabilite": 4,
      "statut": "Confirmée",
      "chapo": "HONOR a officialisé le nom du X90 Pro Max et ouvert les réservations en Chine, sans fiche technique. Les fuites, elles, parlent d'une batterie géante et d'un léger retard.",
      "corps": [
        {
          "p": "Le 16 décembre, au gala des créateurs, HONOR a confirmé le nom du X90 Pro Max et lancé des préréservations en Chine. La marque le présente comme le X le plus puissant à ce jour, mais n'a donné ni batterie, ni écran, ni puce, ni prix. Les fuites comblent les trous."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une batterie d'environ 13 500 mAh selon Digital Chat Station ; une cellule HONOR de 13 300 mAh (capacité nominale) a obtenu la certification chinoise 3C début novembre, sans que le téléphone soit nommé",
            "Un écran de 6,96 ou 7 pouces en définition 1,5K",
            "Une charge rapide de 90 W",
            "Une puce de milieu de gamme, encore non précisée",
            "Un lancement attendu fin décembre qui aurait glissé à janvier 2027"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 4 sur 5 : Digital Chat Station est un leaker reconnu et une certification 3C appuie la capacité de la batterie. Le lien entre cette cellule et le X90 Pro Max reste toutefois une déduction, et la date de lancement repose sur une source anonyme."
        },
        {
          "h": "Mise à jour"
        },
        {
          "p": "28 décembre 2026 : HONOR confirme sur son compte Weibo officiel la batterie de 13 500 mAh, l'écran de 7 pouces au format large et la présentation du X90 Pro Max le 4 janvier 2027 à 14 h 30 (heure de Pékin). La rumeur passe donc en « Confirmée » sur ces points. La puce, la charge de 90 W et le prix restent à officialiser."
        },
        { "h": "Mise à jour" },
        { "p": "29 décembre 2026 : HONOR confirme aussi, sur son compte Weibo officiel, la charge rapide de 90 W, et annonce une charge inversée de 30 W ainsi qu'une batterie conçue pour durer 8 ans. Il reste à connaître la puce et le prix." }
      ],
      "source": {
        "nom": "tech-ish (Digital Chat Station, certification 3C)",
        "url": "https://tech-ish.com/2026/12/21/honor-x90-pro-max-reservations-battery-leak/"
      }
    },
    {
      "slug": "honor-x90-pro-max-dimensity-7550-elite-ou-snapdragon",
      "type": "rumeur",
      "titre": "HONOR X90 Pro Max : un Dimensity 7550 Elite plutôt qu'un Snapdragon ?",
      "date": "2026-12-21",
      "gamme": "Série chiffrée",
      "fiabilite": 2,
      "statut": "En cours",
      "chapo": "Une nouvelle fuite contredit la précédente sur la puce du X90 Pro Max. L'info est fragile, à prendre avec prudence.",
      "corps": [
        {
          "p": "Le X90 Pro Max est en préréservation en Chine, mais HONOR n'a pas encore dévoilé sa fiche technique. Sur Weibo, deux blogueurs ont livré des détails qui ne collent pas tout à fait avec les fuites précédentes."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une puce MediaTek Dimensity 7550 Elite selon le blogueur 熊猫很禿然, alors qu'une fuite plus ancienne évoquait un Snapdragon 6s Gen 4",
            "Un écran de 6,96 pouces en 2760 × 1320 pixels (format 18,8:9) selon 体验more",
            "Une batterie d'environ 13 500 mAh et une charge de 90 W, déjà annoncées par d'autres sources"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 2 sur 5 : la puce repose sur un seul blogueur peu suivi et contredit une autre fuite. Seuls la batterie et la charge sont recoupées. Prudence en attendant la fiche officielle."
        },
        {
          "h": "Mise à jour"
        },
        {
          "p": "28 décembre 2026 : Digital Chat Station, leaker reconnu, cite à son tour le Dimensity 7550 Elite et un écran au format 18,8:9. La piste MediaTek devient nettement plus solide. HONOR a officialisé la batterie de 13 500 mAh et un écran de 7 pouces, mais pas encore la puce : réponse le 4 janvier."
        },
        { "h": "Mise à jour" },
        { "p": "1er janvier 2027 : le blogueur Weibo 叫兽科技说 indique que des exemplaires de démonstration sont déjà visibles en magasin en Chine, et cite à son tour le Dimensity 7550 Elite, avec un écran 1.5K de 7 pouces (https://m.weibo.cn/status/RyuOYsIoC). La piste MediaTek se confirme un peu plus, mais HONOR n'a toujours pas officialisé la puce à notre connaissance." }
      ],
      "source": {
        "nom": "Weibo (relais 暨南数码 et 黄海峰看科技)",
        "url": "https://m.weibo.cn/status/RwQAix3Q0"
      }
    },
    {
      "slug": "honor-smartphone-6-6-pouces-10000-mah-2027",
      "type": "rumeur",
      "titre": "Un HONOR de 6,6 pouces avec 10 000 mAh en 2027 ?",
      "date": "2026-12-21",
      "gamme": "Général",
      "fiabilite": 2,
      "statut": "En cours",
      "chapo": "Un smartphone compact à très grosse batterie serait en test pour 2027. Rien ne dit encore qu'il s'agit d'un HONOR : prudence.",
      "corps": [
        {
          "p": "Digital Chat Station a évoqué sur Weibo un téléphone de 6,6 pouces prévu pour 2027 qui testerait une batterie d'environ 10 000 mAh. Le leaker n'a pas cité de marque ; c'est le site chinois IT之家 qui l'attribue à HONOR, par déduction."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Un écran d'environ 6,6 pouces, donc un format plutôt compact",
            "Une batterie d'environ 10 000 mAh en cours de test",
            "Une sortie envisagée en 2027"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 2 sur 5 : le leaker est sérieux, mais il ne nomme pas HONOR et l'attribution vient d'une interprétation. La marque mise déjà sur les grosses batteries, ce qui rend la piste plausible sans la confirmer."
        }
      ],
      "source": {
        "nom": "IT之家 et Digital Chat Station (Weibo)",
        "url": "https://m.weibo.cn/status/RwYCMq7KC"
      }
    },
    {
      "slug": "magic-10-prix-4999-yuans-13000-mah",
      "type": "rumeur",
      "titre": "Magic 10 : des prix dès 4 999 yuans et jusqu'à 13 000 mAh ?",
      "date": "2026-12-21",
      "gamme": "Magic",
      "fiabilite": 1,
      "statut": "En cours",
      "chapo": "Un compte Weibo peu connu avance déjà les prix et les batteries de la série Magic 10. Une info très fragile, sans source, à prendre avec beaucoup de prudence.",
      "corps": [
        {
          "p": "Alors que la série Magic 10 n'est attendue que dans de longs mois, un compte Weibo peu suivi publie déjà des prix et des capacités de batterie. Il ne cite aucune source."
        },
        {
          "h": "Ce qui circule"
        },
        {
          "ul": [
            "Une « Super Edition » à partir de 4 999 yuans et un Pro Max à partir de 6 999 yuans",
            "Un modèle standard de 6,37 pouces avec environ 9 000 mAh",
            "Une Super Edition dotée d'une batterie de 13 000 mAh"
          ]
        },
        {
          "h": "Notre avis"
        },
        {
          "p": "Indice 1 sur 5 : c'est un bruit isolé, d'une source inconnue et sans élément vérifiable. Nous le relayons pour être complets, mais ces chiffres peuvent très bien ne jamais se confirmer."
        },
        { "h": "Mise à jour" },
        { "p": "30 décembre 2026 : le même compte Weibo a publié le 29 décembre des chiffres différents : un prix de départ de 5 499 yuans, une batterie de 10 000 mAh, trois capteurs de 200 Mpx, une ouverture variable et une charge de 100 W, avec ou sans fil. Il ne cite toujours aucune source. Ces versions qui changent d'un message à l'autre confirment l'indice de 1 sur 5." }
      ],
      "source": {
        "nom": "Weibo (小绵羊说数码)",
        "url": "https://m.weibo.cn/status/RwPCI5tsg"
      }
    },
    {
      slug: "magic-v7-lancement-chine-mondial-2027",
      type: "rumeur",
      titre: "Magic V7 : lancement en Chine en mars, puis dans le monde en juin-juillet 2027 ?",
      date: "2026-12-21",
      gamme: "Magic V",
      fiabilite: 4,
      statut: "En cours",
      chapo: "Le prochain pliant de HONOR se précise : un format large, une batterie record pour la catégorie, et un calendrier en deux temps, d'abord la Chine au premier semestre, puis l'international.",
      corps: [
        { p: "Deux leakers dessinent désormais le calendrier du Magic V7. Digital Chat Station, l'un des plus fiables du marché chinois, annonce un lancement en Chine dès mars 2027, ce qui rejoint les propos du PDG Li Jian sur un pliant à écran large prévu pour mars. Le 20 décembre, le leaker @rodent950 a ajouté que la sortie mondiale suivrait en juin ou juillet 2027." },
        { h: "Ce qui circule" },
        { ul: [
          "Lancement en Chine en mars 2027, au premier semestre",
          "Lancement international en juin ou juillet 2027",
          "Un pliant au format large : grand écran intérieur de 7,6 pouces et écran extérieur d'environ 5,5 pouces",
          "Une batterie silicium-carbone de 7 000 mAh, présentée comme la plus grande de sa catégorie",
          "Un Snapdragon de dernière génération",
          "Un capteur principal de 200 Mpx, un téléobjectif périscope et le traitement d'image ARRI",
          "Un dos au design proche de celui du Magic8 Pro Air"
        ] },
        { h: "Notre avis" },
        { p: "Indice 4 sur 5 : la date chinoise vient de Digital Chat Station et colle avec ce qu'a laissé entendre le PDG de HONOR, ce qui la rend solide. La date mondiale, elle, repose sur un seul leaker moins suivi : prenez juin-juillet comme une tendance, pas comme une date ferme. Comme les Magic V précédents, une sortie en France est probable, mais rien n'est confirmé." },
        { h: "Mise à jour" },
        { p: "22 décembre 2026 : Digital Chat Station décrit sur Weibo un prototype de pliant large avec une puce Snapdragon gravée en 2 nm, un écran de 7,6 pouces, une batterie d'un peu plus de 7 000 mAh, une charnière nettement revue pour rendre le pli presque imperceptible et des capteurs de 200 Mpx. Rendez-vous serait donné après le Nouvel An chinois. Il ne nomme pas la marque, mais le média chinois 快科技 (Kuai Technology) l'attribue au premier pliant large de HONOR, et ces éléments correspondent à ceux déjà connus du Magic V7." },
        {"h":"Mise à jour"},
        {"p":"2 janvier 2027 : SmartPikachu situe à son tour le pliant large de HONOR, comme celui d'OPPO, aux alentours de mars (https://m.weibo.cn/status/RyL5D39t7). Il cite une puce de la série Snapdragon « 8E6 » (sixième génération), un capteur principal de 200 Mpx et un pli moins visible que celui de l'iPhone Duo. Les deux marques en seraient à tester l'adaptation de l'interface et les fonctions d'IA."}
      ],
      source: { nom: "Notebookcheck", url: "https://www.notebookcheck.net/Global-launch-window-leaks-for-new-premium-wide-foldable-with-record-breaking-battery.1484960.0.html" }
    },
    {
      slug: "magic-10-fonctions-photo-arri",
      type: "rumeur",
      titre: "Magic 10 : de nouvelles fonctions photo signées ARRI en préparation ?",
      date: "2026-12-21",
      gamme: "Magic",
      fiabilite: 3,
      statut: "En cours",
      chapo: "À peine le Magic9 sorti, son successeur fait déjà parler de lui : selon un leaker chinois, la série Magic 10 irait encore plus loin avec ARRI.",
      corps: [
        { p: "Le 19 décembre, le leaker SmartPikachu a affirmé sur Weibo que la future série Magic 10 apporterait de nouvelles fonctions photo développées avec ARRI. C'est la suite logique du partenariat présenté au gala des créateurs à Shenzhen, qui équipe déjà le Magic9 Pro Max." },
        { h: "Ce qui circule" },
        { ul: [
          "Des outils de retouche ARRI simplifiés, directement dans l'appareil photo",
          "Un filigrane ARRI dédié sur les modèles haut de gamme",
          "Trois capteurs photo de 200 Mpx, une piste déjà évoquée par le même leaker en novembre",
          "Un lancement qui n'interviendrait pas avant près d'un an"
        ] },
        { h: "Notre avis" },
        { p: "Indice 3 sur 5 : SmartPikachu est suivi de près et plusieurs de ses fuites sur le Magic 10 vont dans le même sens, mais tout repose sur une seule source et le lancement est encore lointain. Les détails peuvent largement évoluer d'ici là." }
      ],
      source: { nom: "Huawei Central (SmartPikachu, Weibo)", url: "https://www.huaweicentral.com/honor-plans-new-arri-imaging-features-for-magic-10-series/" }
    },
    {
      slug: "kit-photo-500-mm-honor-g500-magic9-pro-max",
      galerie: "diaporama",
      couverture: "images/cover-g500.svg",
      type: "guide",
      titre: "Kit photo 500 mm du Magic9 Pro Max : le « canon géant » de HONOR en détail",
      date: "2026-12-20",
      gamme: "Magic",
      chapo: "Avec le téléconvertisseur G500 et sa poignée, HONOR pousse le Magic9 Pro Max jusqu'à 500 mm en équivalent, une première sur smartphone. Ce que contient le kit, comment il fonctionne et à qui il s'adresse.",
      images: [
        { src: "images/g500/arc-de-triomphe.jpg", legende: "L'Arc de Triomphe depuis les Champs-Élysées, au coucher du soleil" },
        { src: "https://www-file.honor.com/content/dam/honor/cn/product/accessories/honor-m9-g500/assets/imgs/section-kv/sec1-product-pc.svg", legende: "Le téléconvertisseur G500 et sa poignée photo (visuel officiel HONOR)" },
        { src: "images/g500/casse-noisette.jpg", legende: "Un soldat casse-noisette sur une façade décorée pour Noël" },
        { src: "images/g500/robe-lolita.jpg", legende: "Une robe tout en dentelle, saisie de loin sur une place" },
        { src: "images/g500/escaliers.jpg", legende: "Les lignes d'un escalier de granit" },
        { src: "images/g500/bateau-poseidon.jpg", legende: "Le Poseidon et les reflets de l'eau" },
        { src: "images/g500/bitte-amarrage.jpg", legende: "Une bitte d'amarrage rouillée, avec un joli flou d'arrière-plan" },
        { src: "images/g500/fleurs.jpg", legende: "Bruyères et chrysanthèmes chez un fleuriste" }
      ],
      corps: [
        { p: "Présenté avec la série Magic9 le 28 septembre en Chine, le téléconvertisseur HONOR G500 est l'accessoire le plus spectaculaire du Magic9 Pro Max. En Chine, on le surnomme le « canon géant » (巨炮), par opposition au petit G200 de 200 mm, dit « pouce ». HONOR le présente comme le premier téléconvertisseur de 500 mm pour smartphone : les modèles concurrents restaient jusqu'ici sous les 400 mm." },
        { h: "Comment ça marche" },
        { p: "Le G500 se fixe devant le téléobjectif du téléphone, grâce à une coque et une bague d'adaptation. Il multiplie optiquement par environ 5,9 la focale native de 85 mm du Magic9 Pro Max, pour atteindre 500 mm en équivalent. Au-delà, le zoom numérique prend le relais jusqu'à 14 000 mm, avec bien sûr une qualité qui baisse à mesure qu'on recadre." },
        { p: "Derrière la lentille, c'est le capteur téléobjectif de 200 Mpx du téléphone qui travaille, avec sa stabilisation renforcée. Elle est indispensable : à 500 mm, le moindre tremblement décale le cadrage de plusieurs fois la taille de l'image." },
        { h: "Ce qu'il y a dans la boîte" },
        { ul: [
          "Le téléconvertisseur G500 : 1 lentille asphérique et 15 lentilles sphériques, toutes en verre, avec un traitement contre les reflets parasites",
          "Une coque de protection et une bague d'adaptation pour le fixer au téléphone",
          "Une poignée photo rechargeable, gainée façon cuir, avec filetage 1/4 de pouce pour trépied et fixation magnétique d'accessoires",
          "Les bouchons avant et arrière, un câble de charge, un étui de rangement et une dragonne avec deux attaches rapides"
        ] },
        { h: "Les modes photo et vidéo compatibles" },
        { p: "Une fois le G500 en place, l'appareil photo bascule sur des modes dédiés : un mode super-téléobjectif avec photo animée, la vidéo, un mode scène pensé pour les concerts et le mode Pro pour tout régler à la main." },
        { h: "Pour quoi faire ?" },
        { ul: [
          "La Lune : HONOR a dévoilé le kit à la Fête de la mi-automne avec des photos de pleine lune très détaillées",
          "Les concerts, depuis le fond de la salle",
          "Le sport, depuis les tribunes",
          "Les animaux et les oiseaux, sans les déranger"
        ] },
        { h: "Prix et compatibilité" },
        { p: "Le G500 est réservé au Magic9 Pro Max, seul modèle de la série à avoir le téléobjectif adapté. Pour les autres, HONOR propose le G200 de 200 mm, bien plus discret avec ses 81 mm pour 88 g, mais il ne se monte pas sur tous les modèles : vérifiez la compatibilité avant d'acheter. En Chine, le kit G500 avec sa poignée est vendu un peu moins de 2 000 yuans sur la boutique officielle HONOR de JD.com. Aucune sortie en France n'est annoncée pour l'instant : il faut passer par l'import." },
        { h: "Mes photos" },
        { p: "Les photos de cet article sont les miennes, prises avec le Magic9 Pro Max et son kit photo, en Chine et à Paris. Le téléobjectif permet de saisir une scène de loin, sans se faire remarquer, et d'isoler un détail : une façade, une texture, un reflet sur l'eau. Le flou d'arrière-plan, naturel à longue focale, fait le reste." },
        { h: "Mon avis" },
        { p: "Dans mon test du Magic9 Pro Max, le kit photo est ce qui m'a le plus marqué : c'est lui qui fait passer le téléphone d'excellent photophone à véritable outil de prise de vue. Il ne remplacera pas un appareil photo hybride avec un vrai téléobjectif, mais pour la Lune, un concert ou une sortie nature, il permet des images qu'aucun smartphone seul ne peut faire. Mon test complet du Magic9 Pro Max est à lire sur le site." }
      ],
      source: { nom: "HONOR (fiche officielle du G500, en chinois)", url: "https://www.honor.com/cn/accessories/honor-teleconverter-g500/" }
    },
    {
      "slug": "gala-mondial-createurs-honor-2026",
      "galerie": "diaporama",
      "type": "news",
      "une": true,
      "couverture": "images/cover-gala-createurs.svg",
      "titre": "J'étais au gala mondial des créateurs HONOR 2026 à Shenzhen",
      "date": "2026-12-16",
      "gamme": "Général",
      "chapo": "Janusz Kamiński, ARRI, le Magic9 Pro Max Lucky Red et un mur couvert de signatures : j'étais au gala mondial des créateurs HONOR, le 16 décembre à Shenzhen. Mon récit en photos et en vidéo.",
      "images": [
        {
          "src": "images/gala-16/gala-02.jpg",
          "legende": "Ma signature sur le mur du gala : « Julien aka Lesnox »"
        },
        {
          "src": "images/gala-16/gala-01.jpg",
          "legende": "Avec un autre fan HONOR devant le mur des signatures"
        },
        {
          "src": "images/gala-16/gala-03.jpg",
          "legende": "L'ouverture du gala par la présentatrice"
        },
        {
          "src": "images/gala-16/gala-04.jpg",
          "legende": "Une intervention sur scène"
        },
        {
          "src": "images/gala-16/gala-07.jpg",
          "legende": "Le dialogue des maîtres sur le tournant de la cinématographie"
        },
        {
          "src": "images/gala-16/gala-08.jpg",
          "legende": "Janusz Kamiński, deux fois oscarisé, sur scène"
        },
        {
          "src": "images/gala-16/gala-09.jpg",
          "legende": "Janusz Kamiński au micro"
        },
        {
          "src": "images/gala-16/gala-10.jpg",
          "legende": "Les nouveautés photo et vidéo, avec la science de l'image ARRI"
        },
        {
          "src": "images/gala-16/gala-11.jpg",
          "legende": "Micro canon, effets de stabilisateur et agent IA pour la photo"
        },
        {
          "src": "images/gala-16/gala-12.jpg",
          "legende": "Lancement du laboratoire d'imagerie commun HONOR et ARRI"
        },
        {
          "src": "images/gala-16/gala-13.jpg",
          "legende": "Projection d'un court métrage tourné au Magic9 Pro Max"
        },
        {
          "src": "images/gala-16/gala-14.jpg",
          "legende": "Les invités du programme d'imagerie mobile HONOR"
        },
        {
          "src": "images/gala-16/gala-15.jpg",
          "legende": "Les résultats de vente annoncés pour la série Magic9"
        },
        {
          "src": "images/gala-16/gala-16.jpg",
          "legende": "Magic9 et Magic9 Pro Max, numéros un des ventes selon HONOR"
        },
        {
          "src": "images/gala-16/gala-17.jpg",
          "legende": "Les récompenses 2026 du Magic9 Pro Max présentées sur scène"
        },
        {
          "src": "images/gala-16/gala-18.jpg",
          "legende": "Le Magic9 Pro Max Lucky Red présenté sur scène"
        },
        {
          "src": "images/gala-16/gala-05.jpg",
          "legende": "Sur scène pendant le gala"
        },
        {
          "src": "images/gala-16/gala-06.jpg",
          "legende": "Sur scène pendant le gala"
        }
      ],
      "videos": [
        {
          "src": "images/gala-16/labo-arri.mp4",
          "poster": "images/gala-16/labo-arri.jpg",
          "legende": "La présentation du laboratoire d'imagerie HONOR et ARRI"
        },
        {
          "src": "images/gala-16/ambiance-salle.mp4",
          "poster": "images/gala-16/ambiance-salle.jpg",
          "legende": "L'ambiance dans la salle du gala"
        }
      ],
      "corps": [
        {
          "p": "Le 16 décembre, j'étais à Shenzhen pour le gala mondial des créateurs HONOR 2026, en tant que fan de la marque. L'événement ouvrait deux jours de festivités sur la baie de Jinsha, dans le district de Dapeng, sous le thème « Oser penser, oser être différent ». Et j'ai même laissé ma signature sur le grand mur du gala, au milieu de celles des invités."
        },
        {
          "h": "Un gala pensé comme un film"
        },
        {
          "p": "HONOR avait mis les petits plats dans les grands : coup d'envoi à 15 h, retransmission en direct réalisée avec le centre multimédia de la chaîne Cinéma chinoise, et une mise en scène d'avant-première de film plutôt que de conférence de lancement. Toutes les photos de cet article ont été prises avec mon Magic9 Pro Max."
        },
        {
          "h": "Le dialogue des maîtres"
        },
        {
          "p": "Moment fort de l'après-midi : un échange sur « le tournant de la cinématographie », avec Janusz Kamiński, directeur de la photographie hollywoodien deux fois oscarisé, et Mu Deyuan, professeur à l'Académie du cinéma de Pékin."
        },
        {
          "h": "HONOR et ARRI, encore plus proches"
        },
        {
          "p": "HONOR a présenté ses nouveautés photo et vidéo développées avec la science de l'image d'ARRI, sous le slogan « Laisser la technologie libérer l'imagination, rendre la création plus libre ». À l'écran : un micro canon « qualité cinéma », des mouvements de caméra façon stabilisateur, un agent d'IA qui guide la prise de vue et des photos Live au rendu cinéma."
        },
        {
          "p": "Les deux marques ont aussi lancé leur laboratoire d'imagerie commun, d'un symbolique coup de clap, avec un objectif affiché : explorer ensemble l'avenir de l'image mobile. Un court métrage tourné en Ouzbékistan au Magic9 Pro Max a ensuite été projeté sur grand écran."
        },
        {
          "h": "Prix, invités et résultats"
        },
        {
          "ul": [
            "La remise des prix du programme d'imagerie mobile HONOR, avec parmi les invités Simon Hill, président de la Royal Photographic Society et membre du jury",
            "Les chiffres de vente annoncés par HONOR : la série Magic9 en tête des nouveaux flagships Android 2026 en Chine, le Magic9 Pro Max en tête des flagships du quatrième trimestre en Malaisie",
            "Les récompenses 2026 du Magic9 Pro Max, dont un prix de « smartphone au rendu cinéma » et un prix du meilleur smartphone vidéo",
            "La présentation du Magic9 Pro Max en édition rouge « Lucky Red »",
            "La confirmation du HONOR Power 3, le prochain smartphone endurant de la marque"
          ]
        }
      ],
      "source": {
        "nom": "Sina / HONOR (programme du gala)",
        "url": "https://www.sina.cn/weibo/detail/5376694216298151.html"
      }
    },
    {
      "slug": "fete-noix-de-cajou-honor-2026",
      "galerie": "diaporama",
      "une": true,
      "type": "news",
      "couverture": "images/cover-fete-cajou.svg",
      "titre": "Fête des noix de cajou : HONOR a célébré sa communauté de fans",
      "date": "2026-12-17",
      "gamme": "Général",
      "chapo": "Échanges entre créateurs, rencontre avec le directeur marketing et le PDG de HONOR, fans du monde entier sur scène : le 17 décembre, HONOR fêtait sa communauté. J'y étais, et je vous raconte en photos et en vidéo.",
      "images": [
        {
          "src": "images/fete-17/fete-19.jpg",
          "legende": "Les fans du monde entier réunis sur scène pour la fête des noix de cajou"
        },
        {
          "src": "images/fete-17/fete-01.jpg",
          "legende": "Farandole géante devant la scène en plein air"
        },
        {
          "src": "images/fete-17/fete-02.jpg",
          "legende": "Selfie de groupe entre fans venus du monde entier"
        },
        {
          "src": "images/fete-17/fete-18.jpg",
          "legende": "Selfie sous l'installation lumineuse"
        },
        {
          "src": "images/fete-17/fete-08.jpg",
          "legende": "Les fans internationaux sortent leurs smartphones HONOR"
        },
        {
          "src": "images/fete-17/fete-17.jpg",
          "legende": "La grande salle de la fête des fans"
        },
        {
          "src": "images/fete-17/fete-06.jpg",
          "legende": "Sur scène : « Garder la passion au cœur »"
        },
        {
          "src": "images/fete-17/fete-16.jpg",
          "legende": "Un discours sous le signe de la passion"
        },
        {
          "src": "images/fete-17/fete-07.jpg",
          "legende": "Une rencontre sur le tapis rouge"
        },
        {
          "src": "images/fete-17/fete-05.jpg",
          "legende": "Selfie dans la salle avec d'autres invités"
        },
        {
          "src": "images/fete-17/fete-04.jpg",
          "legende": "Dans les fauteuils de réalisateur, avec un autre fan"
        },
        {
          "src": "images/fete-17/fete-03.jpg",
          "legende": "L'équipe d'organisation dans le décor cinéma"
        },
        {
          "src": "images/fete-17/fete-10.jpg",
          "legende": "En selle sur la moto aux couleurs de HONOR"
        },
        {
          "src": "images/fete-17/fete-11.jpg",
          "legende": "Un DJ set entouré de personnages robots"
        },
        {
          "src": "images/fete-17/fete-12.jpg",
          "legende": "Un personnage robot, Magic9 Pro Max rouge en main"
        },
        {
          "src": "images/fete-17/fete-09.jpg",
          "legende": "Pose avec un personnage robot, Magic9 en main"
        },
        {
          "src": "images/fete-17/fete-13.jpg",
          "legende": "Magic9 contre Magic9"
        },
        {
          "src": "images/fete-17/fete-14.jpg",
          "legende": "Le Magic9 Pro Max Lucky Red en exposition"
        },
        {
          "src": "images/fete-17/fete-15.jpg",
          "legende": "Un objectif cinéma ARRI à côté du Magic9 Pro Max"
        }
      ],
      "videos": [
        {
          "src": "images/fete-17/entree-ceo.mp4",
          "poster": "images/fete-17/entree-ceo.jpg",
          "legende": "L'entrée sur scène du PDG de HONOR"
        }
      ],
      "corps": [
        {
          "p": "Le 17 décembre, la deuxième journée de l'événement de Shenzhen était consacrée à la communauté. En Chine, les fans HONOR se surnomment les « noix de cajou », et la marque leur dédie une fête pour les remercier de leur fidélité. J'y étais, en tant que membre de la communauté HONOR, aux côtés de fans venus du monde entier."
        },
        {
          "h": "Ce que je retiens"
        },
        {
          "p": "Avant tout, un vrai moment d'échange entre créateurs. Ces deux jours ont été l'occasion de discussions intenses autour de la marque, de ses produits et de son avenir, avec des passionnés venus des quatre coins du monde."
        },
        {
          "p": "Le point d'orgue : une rencontre avec le directeur marketing de HONOR, à qui nous avons offert un cadeau au nom de la communauté, puis avec le PDG. Et pour finir en beauté, une grande photo de groupe avec toute la salle."
        },
        {
          "h": "Sur scène"
        },
        {
          "p": "La soirée s'est ouverte dans la grande salle avec l'entrée du PDG de HONOR, Li Jian, puis un discours placé sous le signe de la passion. Moment fort pour nous : tous les fans internationaux ont été invités à monter ensemble sur scène, sous le slogan « Oser penser, oser être différent »."
        },
        {
          "h": "Une fête pour la communauté"
        },
        {
          "ul": [
            "Une scène en plein air sur la pelouse, avec un groupe en live, une farandole géante et une installation lumineuse",
            "Une opération solidaire pour les animaux, qui a permis de donner de la nourriture à des « petites boules de poils »",
            "Un mur de signatures pour célébrer les 6 ans de la communauté",
            "Des selfies à n'en plus finir entre fans de tous les pays, smartphones HONOR en main"
          ]
        },
        {
          "h": "Côté animations"
        },
        {
          "p": "Dans les espaces intérieurs, on pouvait enfourcher une moto de course aux couleurs de HONOR, poser dans un décor de plateau de cinéma, ou croiser des personnages robots autour d'un DJ set. Le Magic9 Pro Max Lucky Red était exposé à côté d'un véritable objectif de cinéma ARRI, clin d'œil au partenariat présenté la veille."
        },
        {
          "h": "Et côté photo"
        },
        {
          "p": "Le même jour se tenait la toute première masterclass de l'académie d'imagerie HONOR et ARRI. Une partie des photos de cet article a été prise avec mon Magic9 Pro Max, les autres par les photographes de l'événement."
        }
      ],
      "source": {
        "nom": "Sina / HONOR (fête des fans)",
        "url": "https://www.sina.cn/weibo/detail/5377483463199906.html"
      }
    },
    {
      slug: "test-honor-magic9-pro-max-version-chinoise",
      couverture: "images/cover-test-magic9.svg",
      type: "test",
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
      "slug": "test-honor-90",
      "type": "test",
      "couverture": "images/cover-honor-90.svg",
      "titre": "Test du HONOR 90 : 200 Mpx et une autonomie qui ne faiblit pas",
      "date": "2023-08-22",
      "gamme": "Série chiffrée",
      "chapo": "Écran incurvé lumineux, capteur de 200 Mpx et batterie endurante : le HONOR 90 est un milieu de gamme très équilibré, à condition de ne pas compter sur le zoom ni sur le haut-parleur.",
      "origine": "Test réalisé dans le cadre du programme Testeur Sosh. Prix au moment du test : 499 € en 512 Go.",
      "verdict": "Un milieu de gamme très équilibré, idéal si l'on veut de l'autonomie et de belles photos sans zoom. Ceux qui tiennent au son ou au zoom regarderont plus haut en gamme.",
      "notes": [{"critere": "Design", "note": 8.5}, {"critere": "Écran", "note": 9}, {"critere": "Performances", "note": 8}, {"critere": "Photo", "note": 7.5}, {"critere": "Autonomie", "note": 9.5}, {"critere": "Son", "note": 5}],
      "plus": [
        "Design incurvé élégant",
        "Écran AMOLED 120 Hz lumineux, avec un PWM à 3 840 Hz qui ménage les yeux",
        "Fluide, avec beaucoup de mémoire",
        "Excellente autonomie",
        "Très bonnes photos de jour et selfies",
        "Bon rapport qualité-prix"
      ],
      "moins": [
        "Haut-parleur mono",
        "Zoom numérique faible au-delà de x2",
        "Ni stabilisation optique ni électronique",
        "La version noire marque les traces de doigts"
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjY5aTQ0MDE5OUFBQTU2NDZENzA?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le HONOR 90 en version verte"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjUzaTBGMTY2RjRBQUMwOEI3MjE?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le dos vert, légèrement granuleux et pailleté"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjEwaTkxM0QzQjIwRDJEMTFEREE?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "L'écran incurvé de 6,7 pouces"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjUxaUNFRkUwQzk5RkFDODc3NTU?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le capteur principal de 200 Mpx"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjE4aTFDQTYxOTc4QkZERTA5OEY?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 90"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjE3aTZCNjc5Qjk2RjYxMDFCNDI?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo de nuit"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjIwaUQ4RUU2RDU0NUZDQTI4MjI?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 90"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjIyaTIzMEFGQ0U1MzE1MzgzRjU?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 90"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjI4aUU3MkIyNkUxNkJCN0M5ODU?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Selfie avec le capteur frontal de 50 Mpx"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjMyaTU0MkU5NUZFQkYyOTRCQjQ?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Zoom numérique x5"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjc0NDcyLTUzMjMxaUQ1M0JBREVDRTdDNzg0Mzc?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Zoom numérique x10 : la qualité chute nettement"
        }
      ],
      "corps": [
        {
          "h": "Design"
        },
        {
          "p": "Le HONOR 90 séduit d'emblée avec ses courbes élégantes. La version verte que j'ai testée a un dos légèrement granuleux, avec un effet pailleté. La version noire, brillante, marque beaucoup plus les traces de doigts."
        },
        {
          "h": "Écran"
        },
        {
          "p": "La dalle AMOLED incurvée de 6,7 pouces (2 664 × 1 200 pixels, 120 Hz) offre de belles couleurs et un bon contraste. Son PWM à 3 840 Hz limite le scintillement et fatigue moins les yeux."
        },
        {
          "h": "Performances"
        },
        {
          "p": "Avec le Snapdragon 7 Gen 1, 12 Go de RAM et 512 Go de stockage, le téléphone reste fluide et réactif, même avec plusieurs applications ouvertes. Magic OS 7.1 est simple à prendre en main."
        },
        {
          "h": "Autonomie : le point fort"
        },
        {
          "p": "Sur une journée complète, de 9 h à 19 h, avec GPS, mails, photos, vidéos et 1 h 30 de Pokémon Go, il me restait encore 63 % de batterie."
        },
        {
          "h": "Photo"
        },
        {
          "ul": [
            "Capteur principal de 200 Mpx : des photos détaillées, vives et nettes en plein jour ; le mode haute résolution permet de recadrer sans trop perdre",
            "Ultra grand-angle : correct, avec des couleurs plutôt réalistes",
            "Mode nuit : bon en basse lumière, mais limité dans le noir complet",
            "Selfie 50 Mpx : très bon, avec retouches et filtres"
          ]
        },
        {
          "p": "Le zoom est le point faible : au-delà de x2, la qualité baisse nettement. L'absence de téléobjectif et de stabilisation l'explique en partie, ce qui reste logique à ce prix."
        },
        {
          "h": "Son"
        },
        {
          "p": "Le haut-parleur mono est ma plus grosse déception, surtout pour les vidéos et la musique."
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/testeursosh-test-du-honor-90-par-lesnox/2674472"
      }
    },
    {
      "slug": "test-honor-magic5-lite",
      "type": "test",
      "couverture": "images/cover-magic5-lite.svg",
      "titre": "Test du HONOR Magic5 Lite : fluide et endurant, mais déroutant en photo",
      "date": "2023-03-07",
      "gamme": "Magic",
      "chapo": "Après un mois d'utilisation, le Magic5 Lite convainc par son écran, sa fluidité et ses deux jours d'autonomie. La photo, elle, déçoit.",
      "origine": "Exemplaire prêté par Sosh (programme Testeur Sosh), utilisé environ un mois. Prix au moment du test : 379 €.",
      "verdict": "Un smartphone fluide et endurant, que je recommande à ceux qui ne placent pas la photo en priorité. Côté photo, il est en retrait par rapport aux HONOR de 2022.",
      "notes": [{"critere": "Design", "note": 8}, {"critere": "Écran", "note": 8.5}, {"critere": "Performances", "note": 7.5}, {"critere": "Photo", "note": 5}, {"critere": "Autonomie", "note": 9}, {"critere": "Logiciel", "note": 5}],
      "plus": [
        "Écran AMOLED 120 Hz lumineux et fluide",
        "Environ deux jours d'autonomie",
        "Snapdragon 695 fluide au quotidien",
        "HONOR Connect pour partager avec un PC ou une tablette HONOR"
      ],
      "moins": [
        "Couleurs photo sursaturées, loin de la réalité",
        "Version noire salissante",
        "Pas de chargeur dans la boîte",
        "Suivi logiciel court, lancé sous Android 12",
        "RAM Turbo de 5 Go impossible à désactiver"
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMzQ3aTczMzFFRkEyNzlBMjk0ODg?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le HONOR Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjg2aTk2QUMwOUQ5NDMyNTkzOTc?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le déballage"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjg1aUNEQjgwMkRBRjI2RDRGOTc?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le contenu de la boîte"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjg5aUM1NENDMEYzQzA4MEREODU?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjg4aUNEMEYyMDUyQkM2NDBBRjk?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjkxaTIzRDE2OUYwNTg4MzIwRTI?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMjk0aUIwNDEyRkQ1MDRDOTAyOEM?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMzA3aUY1RUE3NEQ5QzdFOTU0MkI?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMzA4aUY5NzdEQTlFODU2NUUzNzY?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNjYyMzM2LTUyMzEyaTBGMkRCREJGRERDRjJEMDQ?revision=20&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic5 Lite"
        }
      ],
      "corps": [
        {
          "h": "Déballage"
        },
        {
          "p": "Boîte blanche classique, câble USB-C, mais pas de chargeur, ce qui devient la norme. L'application Device Clone facilite le transfert des données depuis l'ancien téléphone."
        },
        {
          "h": "Fiche technique"
        },
        {
          "ul": [
            "Écran AMOLED incurvé de 6,67 pouces, Full HD+, 120 Hz",
            "Snapdragon 695, 6 Go de RAM, 128 Go de stockage, 5G",
            "Batterie de 5 100 mAh, charge 40 W",
            "Android 12 avec Magic UI 6.1"
          ]
        },
        {
          "h": "Design et prise en main"
        },
        {
          "p": "Avec 175 g, il est léger et agréable en main malgré l'écran incurvé. La version noire marque les traces de doigts, la verte, mate, beaucoup moins. Le rejet de la paume fonctionne bien, mieux que sur mon Magic4 Pro."
        },
        {
          "h": "Au quotidien"
        },
        {
          "p": "L'écran est lumineux, en intérieur comme au soleil, et le lecteur d'empreintes est rapide. Le haut-parleur mono, placé en bas, se masque facilement avec la main en mode paysage. HONOR Connect fonctionne très bien pour partager des fichiers ou dupliquer l'écran sur un PC ou une tablette HONOR."
        },
        {
          "h": "Photo et vidéo : ma déception"
        },
        {
          "p": "Les couleurs sont trop saturées et s'éloignent de la réalité. Le zoom numérique jusqu'à x8 dégrade vite l'image, surtout en basse lumière, sans téléobjectif ni stabilisation optique. En vidéo, c'est fluide, mais les couleurs restent sursaturées."
        },
        {
          "h": "Performances et autonomie"
        },
        {
          "p": "Aucune chauffe notable : Pokémon GO et Genshin Impact tournent sans ralentissement. La RAM Turbo ajoute 5 Go de mémoire virtuelle prise sur le stockage, sans possibilité de la désactiver. L'autonomie atteint environ deux jours en usage modéré."
        },
        {
          "h": "Mises à jour"
        },
        {
          "p": "Un an de mises à jour majeures et trois ans de correctifs de sécurité : c'est court, surtout pour un téléphone lancé sous Android 12."
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/testeursosh-test-du-honor-magic-5-lite-par-lesnox/2662336"
      }
    },
    {
      "slug": "test-honor-magic7-pro",
      "type": "test",
      "couverture": "images/cover-magic7-pro.svg",
      "titre": "Test du HONOR Magic7 Pro : un vrai rival pour le très haut de gamme",
      "date": "2025-05-16",
      "gamme": "Magic",
      "chapo": "Écran superbe, puissance de pointe, IA utile et sept ans de mises à jour : le Magic7 Pro joue dans la cour des grands, avec quelques compromis sur le téléobjectif et l'autonomie.",
      "origine": "Test réalisé dans le cadre du programme Testeur Sosh, sur plusieurs mois (photos de janvier à mai 2025). Prix de lancement chez Sosh : 1 099 €.",
      "verdict": "Un sérieux concurrent sur le marché premium, que je recommande aux utilisateurs exigeants, en acceptant quelques compromis sur l'autonomie et la régularité du téléobjectif.",
      "notes": [{"critere": "Design", "note": 8.5}, {"critere": "Écran", "note": 9}, {"critere": "Performances", "note": 9.5}, {"critere": "Photo", "note": 8.5}, {"critere": "Autonomie", "note": 7.5}, {"critere": "Logiciel", "note": 9}, {"critere": "Son", "note": 8.5}],
      "plus": [
        "Écran OLED lumineux et fluide",
        "Performances de très haut niveau",
        "Photo polyvalente et IA puissante",
        "Charge ultra-rapide 100 W",
        "Design premium, IP68 et IP69",
        "Bon son stéréo",
        "Sécurité avancée (empreinte ultrasonique, visage 3D)",
        "Sept ans de mises à jour"
      ],
      "moins": [
        "Téléobjectif irrégulier malgré ses 200 Mpx",
        "Autonomie bonne mais pas exceptionnelle pour un haut de gamme",
        "Applications préinstallées décevantes à ce prix",
        "Reflets sur l'anneau chromé du module photo",
        "Pas de verre antireflet"
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3Mjg3aTRERDkyQjUzM0VCNUE5MUY?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le HONOR Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3Mjg2aTRFMjhGRjQ4MTREOUIzMEU?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le design du Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3Mjg1aUQ4NjlDRUM4ODRFRjg4NjM?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le module photo et son anneau chromé"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjM2aUIxRjlBNEY3QTVERjk5QzE?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjM1aTBBOThBMDA0REQzQzA4NzI?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjM0aURGRkZDQkE5QUNGNzlGMDc?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjM5aUI2RDQyQzc3QjY5MEFBMjM?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic7 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjIyaTQxQ0RDODMxODc4OUM0MUI?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "La cible du zoom IA x100"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjI2aUMyRDVDODZDODAyMTVGNDM?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Après l'amélioration de la photo par l'IA"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjI4aUQ1MzMwOTdBODg5NEE1QTE?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Avant l'extension d'image par IA"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4NjM1LTU3MjI3aTY2OTkwQTVDM0NEM0M3OTY?revision=14&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Après l'extension d'image par IA"
        }
      ],
      "corps": [
        {
          "h": "Design et prise en main"
        },
        {
          "p": "Élégant, agréable en main et résolument premium, le Magic7 Pro est certifié IP68 et IP69 contre l'eau et la poussière. Seul bémol : l'anneau chromé du module photo crée des reflets au soleil ou quand on photographie à travers une vitre."
        },
        {
          "h": "Écran"
        },
        {
          "p": "Sa dalle OLED de 6,8 pouces, jusqu'à 120 Hz et 5 000 nits en pointe, est l'une des meilleures du marché. Dommage qu'il n'ait pas de verre antireflet pour l'usage en extérieur."
        },
        {
          "h": "Performances"
        },
        {
          "p": "Le Snapdragon 8 Elite et ses 12 Go de RAM avalent tout : applications, jeux 3D, multitâche. MagicOS est fluide, mais les applications préinstallées (Booking, LinkedIn, Amazon, TikTok, WPS Office) n'ont pas leur place sur un haut de gamme."
        },
        {
          "h": "Photo"
        },
        {
          "ul": [
            "Capteur principal de 50 Mpx à ouverture variable",
            "Ultra grand-angle de 50 Mpx",
            "Téléobjectif de 200 Mpx (zoom x3)"
          ]
        },
        {
          "p": "Les photos de jour comme de nuit sont excellentes. Le téléobjectif est le point faible : couleurs irrégulières, détails trop lissés et transitions inégales entre les objectifs."
        },
        {
          "h": "Les fonctions d'IA"
        },
        {
          "ul": [
            "Portail magique : glisser un texte ou une image d'une appli à l'autre d'un geste de l'articulation, dans l'esprit d'Entourer pour chercher de Google",
            "Traduction en temps réel dans 13 langues, en mode conversation ou interprète, avec transcription dans Notes",
            "Super zoom IA jusqu'à x100, extension d'image et portrait studio Harcourt",
            "Résumés automatiques des notes et enregistrements, avec identification des intervenants",
            "Détection des deepfakes en appel vidéo, annoncée pour une mise à jour"
          ]
        },
        {
          "h": "Mises à jour"
        },
        {
          "p": "Sept ans de mises à jour Android et de sécurité : une première pour HONOR, au niveau des Google Pixel et Samsung Galaxy S récents."
        },
        {
          "h": "Autonomie et charge"
        },
        {
          "p": "La batterie de 5 270 mAh tient un jour et demi en usage classique, un peu moins que certains concurrents directs. La charge 100 W fait 0 à 100 % en un peu plus de 30 minutes, et la charge sans fil monte à 80 W."
        },
        {
          "h": "Son et sécurité"
        },
        {
          "p": "Les haut-parleurs stéréo sont équilibrés, avec des basses correctes et du volume. Le lecteur d'empreintes ultrasonique est rapide et la reconnaissance faciale 3D est assez fiable pour les applications bancaires."
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/honor-magic7-pro--testeursosh/2738635"
      }
    },
    {
      "slug": "test-honor-400",
      "type": "test",
      "couverture": "images/cover-honor-400.svg",
      "titre": "HONOR 400 au quotidien : un excellent compagnon, pas un téléphone de gamer",
      "date": "2025-05-21",
      "gamme": "Série chiffrée",
      "chapo": "Capteur de 200 Mpx bluffant, design fin, grosse batterie et filtres portrait réussis : le HONOR 400 est un très bon rapport qualité-prix, tant qu'on ne lui demande pas de jouer en haute performance.",
      "origine": "Test réalisé dans le cadre du programme Testeur Sosh.",
      "verdict": "Un excellent compagnon du quotidien au très bon rapport qualité-prix. Je le recommande pour la photo, la vidéo, les réseaux sociaux et la bureautique légère, pas aux joueurs exigeants.",
      "notes": [{"critere": "Design", "note": 9}, {"critere": "Écran", "note": 8}, {"critere": "Performances", "note": 6.5}, {"critere": "Photo", "note": 9}, {"critere": "Autonomie", "note": 8.5}, {"critere": "Son", "note": 8.5}],
      "plus": [
        "Écran AMOLED 120 Hz",
        "Design fin et léger",
        "Photo de haut niveau : 200 Mpx, zoom, portraits IA",
        "AI Image to Video",
        "Batterie de 5 300 mAh et charge 66 W",
        "Son puissant"
      ],
      "moins": [
        "Pas de charge sans fil",
        "Pas de certification IP68",
        "Puce limitée pour les jeux exigeants"
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3NDE2aUZDMkE2QzNFMjgyNjg5QTE?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le HONOR 400"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzI0aTZEQTFBRTFDN0I0MDRDMkY?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Le HONOR 400"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MjkzaTUwQzI3M0ZEQUZBNDVEOEI?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le capteur de 200 Mpx"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MjkyaTQzNTEwMjMyMzM3Q0M4QkE?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 400"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3Mjk0aUFFNEZFNUUwRUY1NzZENkU?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 400"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3NDEzaUZEMDUyQjZENDdCQjg3NjI?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le HONOR 400"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzExaUE3NjkyRTdCQzcyNDUyNTc?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Filtre portrait Harcourt éclatant"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzEyaUVCQjZCNkYzOUI1OTlENjE?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Filtre portrait Harcourt couleur"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzEzaTRFMjExREU0MzUyREFEQUI?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Filtre portrait Harcourt classique"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzE0aTZBOEJDMEJERUNEQ0I4MUQ?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Filtre CC200"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzM4OTYxLTU3MzIxaTJGNDg1QTNEQ0Y5OEM3Qjg?revision=16&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Un design fin et léger"
        }
      ],
      "corps": [
        {
          "h": "Une caméra de 200 Mpx bluffante"
        },
        {
          "p": "Le capteur principal de 200 Mpx m'a bluffé : une netteté impressionnante et une dynamique correcte même en basse lumière. L'ultra grand-angle de 12 Mpx fait le travail, et la caméra selfie de 50 Mpx rend des tons de peau naturels."
        },
        {
          "h": "AI Image to Video"
        },
        {
          "p": "Cette fonction transforme une photo en courte vidéo animée de 5 secondes. C'est ludique et parfait pour les réseaux sociaux."
        },
        {
          "h": "Des filtres portrait réussis"
        },
        {
          "p": "Les filtres façon pellicule, hérités du HONOR 200, et les modes Harcourt sont élégants et très simples à utiliser."
        },
        {
          "h": "Design"
        },
        {
          "p": "Avec 7,3 mm d'épaisseur et 184 g, le HONOR 400 est fin et léger, agréable lors des longues utilisations."
        },
        {
          "h": "Son et stockage"
        },
        {
          "p": "Le son est fort et clair, même à volume élevé. Les 512 Go de stockage d'origine sont un vrai luxe."
        },
        {
          "h": "Autonomie et charge"
        },
        {
          "p": "La batterie de 5 300 mAh tient une journée et plus. La charge filaire de 66 W la remplit presque en une trentaine de minutes."
        },
        {
          "h": "Performances"
        },
        {
          "p": "Le Snapdragon 7 Gen 3, avec 8 Go de RAM et 8 Go de RAM Turbo, suffit au quotidien. Il montre ses limites dans les jeux lourds et le multitâche intensif, et chauffe pendant le traitement des photos ou en jeu."
        },
        {
          "h": "Écran et résistance"
        },
        {
          "p": "L'écran AMOLED plat à 120 Hz est fluide et bien contrasté, mais j'aurais aimé un peu plus de luminosité en plein soleil. La certification IP66 rassure au quotidien, sans atteindre l'IP68."
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/honor-400--mon-retour-dexp%C3%A9rience-au-quotidien-sur-un-smartphone-pas-comme-les-a/2738961"
      }
    },
    {
      "slug": "comparatif-honor-400-vs-honor-200-pro",
      "type": "comparatif",
      "notes": [{"critere": "HONOR 400", "note": 8}, {"critere": "HONOR 200 Pro", "note": 8.5}],
      "couverture": "images/cover-400-vs-200pro.svg",
      "titre": "HONOR 400 ou HONOR 200 Pro : lequel choisir ?",
      "date": "2025-06-13",
      "gamme": "Série chiffrée",
      "chapo": "Le HONOR 400 mise sur le rapport qualité-prix, le 200 Pro sur le haut de gamme. Critère par critère, voici lequel convient à quel usage.",
      "origine": "Comparatif réalisé dans le cadre du programme Testeur Sosh. Prix indicatifs : environ 449 € pour le HONOR 400, 799 € pour le HONOR 200 Pro.",
      "verdict": "Le HONOR 400 conviendra à environ 80 % des utilisateurs : équilibré, abordable et suivi longtemps. Le 200 Pro reste une vraie référence pour les exigeants en photo, jeu et vidéo, ou pour une finition premium.",
      "duel": [
        {
          "critere": "Design",
          "gagnant": "Les deux",
          "detail": "Le 400 est plus léger, avec un dos effet marbre élégant ; le 200 Pro (199 g, écran incurvé) a une finition plus luxueuse."
        },
        {
          "critere": "Écran",
          "gagnant": "Les deux",
          "detail": "Le 400 (6,7 pouces plat, jusqu'à 6 000 nits) est plus lisible dehors ; le 200 Pro (6,78 pouces incurvé 1.5K, HDR 4 000 nits) a de plus belles couleurs."
        },
        {
          "critere": "Photo",
          "gagnant": "Les deux",
          "detail": "Le 400 et son 200 Mpx brillent de jour ; le 200 Pro l'emporte la nuit, au zoom optique x2,5 et en portrait Harcourt."
        },
        {
          "critere": "Performances",
          "gagnant": "HONOR 200 Pro",
          "detail": "Son Snapdragon 8s Gen 3 charge plus vite et reste plus fluide en usage intensif que le Snapdragon 7 Gen 3 du 400."
        },
        {
          "critere": "Mises à jour",
          "gagnant": "HONOR 400",
          "detail": "Six ans de mises à jour majeures et de sécurité, jusqu'en 2030, contre quatre ans de majeures et cinq de sécurité pour le 200 Pro."
        },
        {
          "critere": "Batterie et charge",
          "gagnant": "HONOR 200 Pro",
          "detail": "Capacités proches (5 300 contre 5 200 mAh), mais le 200 Pro charge à 100 W en filaire et 66 W sans fil, contre 66 W filaire seulement pour le 400."
        }
      ],
      "corps": [
        {
          "h": "Pour qui ?"
        },
        {
          "ul": [
            "HONOR 400 : pour un téléphone équilibré, abordable, endurant et suivi longtemps ; une belle surprise, surtout en plein jour",
            "HONOR 200 Pro : pour la photo de nuit, le zoom, le jeu et la vidéo, ou pour une finition haut de gamme"
          ]
        }
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzQwNDYzLTU3NTk3aUQ5QjRCRkJBQzIzQTA3RTg?revision=4&image-dimensions=1200x1200&constrain-image=true",
          "legende": "HONOR 400 et HONOR 200 Pro"
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/testeursosh%F0%9F%A4%94-mon-avis--honor-400-vs-honor-200-pro-%E2%80%93-lequel-faut-il-choisir-en-2/2740463"
      }
    },
    {
      "slug": "comparatif-galaxy-s26-ultra-vs-honor-magic8-pro",
      "type": "comparatif",
      "notes": [{"critere": "Galaxy S26 Ultra", "note": 8.5}, {"critere": "HONOR Magic8 Pro", "note": 9}],
      "couverture": "images/cover-s26u-vs-magic8pro.svg",
      "titre": "Galaxy S26 Ultra ou HONOR Magic8 Pro : mon ressenti de testeur",
      "date": "2026-06-17",
      "gamme": "Magic",
      "chapo": "Deux haut de gamme, la même puce, deux philosophies : le couteau suisse de Samsung face à l'endurance et au rapport qualité-prix de HONOR.",
      "origine": "Comparatif réalisé dans le cadre du programme Testeur Sosh. Prix Sosh relevés en juin 2026 : S26 Ultra dès 1 469 € ; Magic8 Pro 12 + 512 Go à 1 299,90 €, en promotion à 929 € au moment du comparatif.",
      "verdict": "Le S26 Ultra s'adresse à ceux qui veulent le S Pen, l'écosystème Samsung, l'écran anti-regards et la photo la plus polyvalente. Le Magic8 Pro est le bon choix pour le rapport qualité-prix, l'autonomie, la charge rapide et un écran très lumineux.",
      "duel": [
        {
          "critere": "Design",
          "gagnant": "HONOR Magic8 Pro",
          "detail": "Plus compact et plus agréable à une main sur la durée ; le S26 Ultra, massif mais premium, s'utilise surtout à deux mains."
        },
        {
          "critere": "Écran",
          "gagnant": "Les deux",
          "detail": "Samsung gagne sur la confidentialité avec son Privacy Display ; HONOR sur la luminosité extrême (6 000 cd/m² annoncées) et le confort en usage prolongé."
        },
        {
          "critere": "Performances et logiciel",
          "gagnant": "Égalité",
          "detail": "Même Snapdragon 8 Elite Gen 5, aucun des deux n'a montré de signe de faiblesse ; jusqu'à 7 ans de mises à jour de part et d'autre."
        },
        {
          "critere": "Photo et vidéo",
          "gagnant": "Les deux",
          "detail": "Le S26 Ultra est plus polyvalent selon les focales et filme en 8K ; le téléobjectif de 200 Mpx du Magic8 Pro excelle la nuit et en zoom."
        },
        {
          "critere": "Batterie et charge",
          "gagnant": "HONOR Magic8 Pro",
          "detail": "La différence la plus nette : 6 270 mAh silicium-carbone, 100 W filaire et 80 W sans fil, contre 5 000 mAh, 60 W et 25 W."
        },
        {
          "critere": "Prix",
          "gagnant": "HONOR Magic8 Pro",
          "detail": "Nettement moins cher, surtout en promotion."
        }
      ],
      "corps": [
        {
          "h": "Autonomie : l'écart le plus net"
        },
        {
          "p": "En fin de journée, le Magic8 Pro me laissait toujours plus de marge, et il recharge très vite. Le S26 Ultra finit la journée sans stress, mais ne tiendrait pas deux jours en usage soutenu."
        },
        {
          "h": "Photo"
        },
        {
          "ul": [
            "S26 Ultra : principal 200 Mpx, ultra grand-angle 50 Mpx, téléobjectif x5 de 50 Mpx et un capteur de 10 Mpx ; vidéo jusqu'en 8K",
            "Magic8 Pro : principal 50 Mpx, ultra grand-angle 50 Mpx, téléobjectif « Ultra Night » de 200 Mpx ; vidéo 4K à 120 i/s"
          ]
        }
      ],
      "images": [
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYxMDUwaTJDNkY4MzNDQzAzMUJFMDI?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Galaxy S26 Ultra et HONOR Magic8 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTkyaUVFMkI5QkI5QjA3QkYxQ0Q?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic8 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTk4aUQzMTVDNTcxN0FGQzgwODA?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic8 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTk5aTU1MUZBNjc5QTg2Qjk5MkU?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic8 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYxMDAxaTc4QTY3NDE2REVFNDE1OEU?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Magic8 Pro"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTgxaTI2MENCNDg5NUY1NEVCQzk?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Galaxy S26 Ultra"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTgyaTU1NThBRkZGODNCNjQ2RjA?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Photo prise avec le Galaxy S26 Ultra"
        },
        {
          "src": "https://communaute.sosh.fr/t5/s/orangefr/images/bS0yNzg4NDcwLTYwOTgzaUNCNkMzODNGNTJENTBFNDg?revision=11&image-dimensions=1200x1200&constrain-image=true",
          "legende": "Galaxy S26 Ultra en zoom x100"
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/blog/bienvenue/samsung-galaxy-s26-ultra-vs-honor-magic8-pro--mon-ressenti-en-tant-que-testeur-s/2788470"
      }
    },
    {
      "slug": "test-video-honor-magic8-lite",
      "type": "test",
      "couverture": "images/cover-magic8-lite.svg",
      "titre": "Mon test vidéo du HONOR Magic8 Lite, le smartphone endurant et rassurant",
      "date": "2026-03-19",
      "gamme": "Magic",
      "chapo": "Pensé pour en finir avec l'angoisse de la batterie vide et la peur de la casse, le Magic8 Lite a eu droit à mon test en vidéo : avis sans filtre, retour d'usage et astuces.",
      "origine": "Test réalisé dans le cadre du programme Testeur Sosh.",
      "verdict": "",
      "notes": [],
      "plus": [],
      "moins": [],
      "corps": [
        {
          "p": "HONOR présente le Magic8 Lite comme la réponse à deux inquiétudes du quotidien : tomber en panne de batterie et abîmer son téléphone. Dans ma vidéo, je donne mon avis franc, mon retour d'expérience et quelques astuces pour en profiter."
        },
        {
          "p": "Le test complet est à retrouver en vidéo sur la communauté Sosh."
        }
      ],
      "source": {
        "nom": "Publié initialement sur la communauté Sosh",
        "url": "https://communaute.sosh.fr/t5/News/HONOR-Magic-8-Lite-le-smartphone-endurant-et-rassurant-propos%C3%A9/bc-p/2778431"
      }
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
        { p: "Indice 4 sur 5 : le téléphone est confirmé et les infos viennent de Digital Chat Station, l'un des leakers les plus fiables du marché chinois, recoupé par Fixed Focus Digital. Le prix, le poids et les pays de lancement restent inconnus, notamment pour la France." },
        { "h": "Mise à jour" },
        { "p": "1er janvier 2027 : le 31 décembre, Digital Chat Station a de nouveau cité le Power 3 et ses 14 000 mAh, en tête de son classement des plus grosses batteries de téléphones chinois (https://m.weibo.cn/status/RyuXqb5zT). Il ajoute que plusieurs marques, sans les nommer, tentent de lancer des modèles d'environ 15 000 mAh en 2027. HONOR n'a pas encore officialisé la capacité du Power 3." }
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
      titre: "Fête des noix de cajou, la fête des fans HONOR",
      date: "2026-12-17",
      lieu: "Shenzhen, Chine",
      description: "Journée dédiée à la communauté : partage, action solidaire et 6 ans de la communauté.",
      lien: "#article-fete-noix-de-cajou-honor-2026"
    },
    {
      titre: "Gala mondial des créateurs HONOR 2026",
      date: "2026-12-16",
      lieu: "Baie de Jinsha, Shenzhen, Chine",
      description: "Gala tourné comme un film, prix de l'imagerie mobile, partenariat ARRI et Magic9 Pro Max Lucky Red.",
      lien: "#article-gala-mondial-createurs-honor-2026"
    },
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
    PAGE D'ACCUEIL : la bannière affiche le premier article marqué une: true.
    S'il y en a plusieurs, ils sont tous mis en avant dans le bloc ci-dessous.
  */
  dossier: "Mon reportage à Shenzhen",

  /*
    CONTACT : l'adresse est écrite en deux morceaux pour compliquer la vie des robots.
    formsubmit : après le premier message, FormSubmit t'envoie un code (une suite de lettres
    et de chiffres). Colle-le ici pour que ton adresse n'apparaisse plus dans le formulaire.
  */
  contact: {
    email: ["julien.boisseau", "hotmail.com"].join("@"),
    web3forms: "281c372c-cc7a-4c8d-b98f-19eea1602e47",   // clé d'accès Web3Forms (reçue par e-mail après inscription sur web3forms.com)
    formsubmit: ""   // ancien service, utilisé seulement si la clé Web3Forms est vide
  },

  /*
    COMMENTAIRES : adresse du service (dossier service-commentaires/). Vide = pas d'espace commentaires sur le site.
    Page de modération : https://commentaires.honor-insiders.com/moderation
  */
  commentaires: {
    api: "https://commentaires.honor-insiders.com"
  },

  /*
    NEWSLETTER « La quinzaine HONOR » (Brevo) : colle ici l'adresse d'envoi de ton formulaire Brevo
    (elle ressemble à https://xxxxxxxx.sibforms.com/serve/MUIF...). Tant qu'elle est vide,
    le formulaire affiche « Les inscriptions ouvrent très bientôt ».
  */
  newsletter: {
    brevo: "https://48e52303.sibforms.com/serve/MUIFAE1r1cKIcJhgiJ8T6GYYguzTvRLmoNuCGcVpzVzygnXjqasKa0R8mJzEMZzVvWdInZSkgVX2EDeq1K2B9Ne-cnwhgGG5sNMHaG9n7gnkccw87CHF17DgUc_a5Vpy0_ysMfMAifu_eOyLeWquWFI6HCR3QrBJmebg1T2XNfh7UDak4-j5cbx3RVR1mjOjhptAp8HlfaM23JAOkg=="
  },

  mentions: {
    editeur: "Julien Boisseau",
    ville: "Spicheren (Moselle)"
  },

  /*
    CHAÎNE YOUTUBE : la rubrique Vidéos affiche automatiquement la playlist HONOR
    de la chaîne (toutes les vidéos ajoutées à cette playlist). Rien à mettre à jour.
  */
  chaine: {
    nom: "Opinion Tech 4.0",
    url: "https://www.youtube.com/@techavis",
    playlist: "PLwiE0kZ6Y8WYCtCU-CK23izaWg3mjXqhT",
    playlistNom: "HONOR",
    playlistUrl: "https://www.youtube.com/playlist?list=PLwiE0kZ6Y8WYCtCU-CK23izaWg3mjXqhT"
  },

  /*
    VIDÉOS ÉPINGLÉES : tes vidéos préférées, affichées en grand sur l'accueil.
    id = les 11 caractères après "watch?v=" (ou après "youtu.be/") dans l'adresse.
    Exemple : { id: "dQw4w9WgXcQ", titre: "Mon test du Magic9 Pro Max", date: "2026-12-20" },
  */
  videos: [
  ]
};

// ========================================
// CONSTANTES GLOBALES
// ========================================

const ANNEE = 2027;

// ========================================
// ORGANISATION
// ========================================

const ORGANISATION = {
  nom: "APEL - Trail du Muguet",
  rue: "112 Rue Le Fort",
  codePostal: "07200",
  ville: "Vesseaux",
};

// ========================================
// EMAIL
// ========================================

const EMAIL_CONTACT = "trailmuguetvesseaux@laposte.net";

// ========================================
// TELEPHONE
// ========================================

const PHONE_CONTACT = "04 75 93 79 36";

// ========================================
// TRAIL DU MUGUET 2027
// Source unique des données
// ========================================

const TRAIL_DATA = {
  event: {
    name: "Trail du Muguet",
    edition: ANNEE,
    date: "01 Mai 2027",
    heureDepart: "09:15",
    location: "Vesseaux • Ardèche",

    schema: {
      startDate: "2027-05-01T09:15:00+02:00",

      endDate: "2027-05-01T18:00:00+02:00",

      description:
        "Le Trail du Muguet est une journée sportive organisée à Vesseaux en Ardèche, avec des courses nature pour adultes et jeunes ainsi que des randonnées.",

      image:
        "https://apelvesseaux.github.io/trail-du-muguet/assets/img/seo/og-image.webp",

      eventStatus: "https://schema.org/EventScheduled",

      placeName: "Espace Séraphin Gimbert",
      address: {
        streetAddress: "190 Chemin de l'Hermas",
        postalCode: "07200",
        addressLocality: "Vesseaux",
        addressRegion: "Ardèche",
        addressCountry: "FR",
      },

      organizer: {
        name: ORGANISATION.nom,
        url: "https://apelvesseaux.github.io/trail-du-muguet/",
      },
    },
  },

  adultes: [
    {
      id: "trail-adulte1",
      type: "adulte",
      nom: "La Foulée du Muguet",
      distance: 24,
      distanceLabel: "24 km",
      denivele: 835,
      deniveleLabel: "835 D+",
      temps: "2h à 5h",
      ravitos: 3,
      difficulte: "★★★☆☆",
      badge: "Confirmé",
      badgeClass: "badge-medium",
      image: "assets/img/courses/trail-adulte1.webp",
      description: "Sentiers forestiers",
      parcoursUrl: "parcours-trail-adulte1.html",
      gpx: "assets/gpx/trail-adulte1.gpx",
    },

    {
      id: "trail-adulte2",
      type: "adulte",
      nom: "Le Brin qui pique",
      distance: 13,
      distanceLabel: "13 km",
      denivele: 421,
      deniveleLabel: "421 D+",
      temps: "1h à 2h30",
      ravitos: 2,
      difficulte: "★★★☆☆",
      badge: "Accessible",
      badgeClass: "badge-easy",
      image: "assets/img/courses/trail-adulte2.webp",
      description: "Découverte",
      parcoursUrl: "parcours-trail-adulte2.html",
      gpx: "assets/gpx/trail-adulte2.gpx",
    },

    {
      id: "trail-adulte3",
      type: "adulte",
      nom: "Le défi des 8",
      distance: 8,
      distanceLabel: "8 km",
      denivele: 268,
      deniveleLabel: "268 D+",
      temps: "30min à 1h30",
      ravitos: 1,
      difficulte: "★★★★☆",
      badge: "Débutant",
      badgeClass: "badge-family",
      image: "assets/img/courses/trail-adulte3.webp",
      description: "Accessible à tous",
      parcoursUrl: "parcours-trail-adulte3.html",
      gpx: "assets/gpx/trail-adulte3.gpx",
    },
  ],

  jeunes: [
    {
      id: "trail-jeunes1",
      type: "jeune",
      nom: "Cadets",
      distance: 8,
      distanceLabel: "8 km",
      denivele: 268,
      deniveleLabel: "268 D+",
      temps: "30min à 1h30",
      ravitos: 1,
      badge: "Nés en 2010 et 2011",
      badgeClass: "badge-medium",
      image: "assets/img/courses/trail-jeunes1.webp",
      description: "Esprit trail grandeur nature",
    },

    {
      id: "trail-jeunes2",
      type: "jeune",
      nom: "Minimes",
      distance: 3.7,
      distanceLabel: "3.7 km",
      denivele: 111,
      deniveleLabel: "111 D+",
      temps: "15min à 40min",
      ravitos: 0,
      badge: "Nés en 2012 et 2013",
      badgeClass: "badge-easy",
      image: "assets/img/courses/trail-jeunes2.webp",
      description: "Découverte du trail",
    },

    {
      id: "trail-jeunes3",
      type: "jeune",
      nom: "Benjamins",
      distance: 2.2,
      distanceLabel: "2.2 km",
      denivele: 52,
      deniveleLabel: "52 D+",
      temps: "10min à 20min",
      ravitos: 0,
      badge: "Nés en 2014 et 2015",
      badgeClass: "badge-family",
      image: "assets/img/courses/trail-jeunes3.webp",
      description: "Initiation à la course nature",
    },
  ],

  enfants: [
    {
      id: "trail-enfants1",
      type: "enfant",
      nom: "Nés en 2016 – 2017",
      distance: "1200m",
      image: "assets/img/courses/trail-enfants1.webp",
    },

    {
      id: "trail-enfants2",
      type: "enfant",
      nom: "Nés en 2018 – 2019",
      distance: "900m",
      image: "assets/img/courses/trail-enfants2.webp",
    },

    {
      id: "trail-enfants3",
      type: "enfant",
      nom: "Nés en 2020 – 2021",
      distance: "550m",
      image: "assets/img/courses/trail-enfants3.webp",
    },

    {
      id: "trail-enfants4",
      type: "enfant",
      nom: "Nés en 2022",
      distance: "250m",
      image: "assets/img/courses/trail-enfants4.webp",
    },
  ],

  randonnees: [
    {
      id: "rando1",
      type: "randonnee",
      nom: "Petite Randonnée",
      distance: "10.5 km",
      deniveleLabel: "327 D+",
      temps: "2h",
      badge: "Accessible",
      badgeClass: "badge-easy",
      image: "assets/img/courses/rando1.webp",
      description: "Découverte des sentiers de Vesseaux",
    },

    {
      id: "rando2",
      type: "randonnee",
      nom: "Grande Randonnée",
      distance: "Pas d'info",
      deniveleLabel: "Pas d'info",
      temps: "Pas d'info",
      badge: "Confirmé",
      badgeClass: "badge-medium",
      image: "assets/img/courses/rando2.webp",
      description: "Panoramas ardéchois",
    },
  ],
};

const parcoursDetails = {
  "trail-adulte1": {
    descriptionLongue:
      "L'épreuve reine du Trail du Muguet. Ce parcours de 24 km et 835 m de dénivelé positif emmène les coureurs à travers les sentiers et forêts des hauteurs de Vesseaux. Entre montées exigeantes, descentes techniques et magnifiques points de vue sur les reliefs ardéchois, cette course offre une expérience trail complète aux coureurs confirmés.",

    profil: "assets/img/parcours/trail-adulte1-profil.webp",

    carte: "assets/img/parcours/trail-adulte1-carte.webp",

    pointsEau: 0,

    ravitaillements: [
      {
        nom: "Ravitaillement 1",
        km: 2,
      },
      {
        nom: "Ravitaillement 2",
        km: 3,
      },
      {
        nom: "Ravitaillement 3",
        km: 4,
      },
    ],
  },

  "trail-adulte2": {
    descriptionLongue:
      "Un parcours idéal pour découvrir l'univers du trail ou se challenger sur une distance intermédiaire. Avec ses 13 km et 421 m de dénivelé positif, 'Le Brin qui pique' alterne chemins forestiers, monotraces et portions plus roulantes, offrant un bel aperçu des paysages naturels qui entourent Vesseaux.",

    profil: "assets/img/parcours/trail-adulte2-profil.webp",

    carte: "assets/img/parcours/trail-adulte2-carte.webp",

    pointsEau: 1,

    ravitaillements: [
      {
        nom: "Ravitaillement 1",
        km: 6,
      },
      {
        nom: "Ravitaillement 2",
        km: 8,
      },
      {
        nom: "Ravitaillement 3",
        km: 12,
      },
    ],
  },

  "trail-adulte3": {
    descriptionLongue:
      "Accessible à tous, ce parcours de 8 km et 268 m de dénivelé positif permet de s'initier au trail dans une ambiance conviviale. Son tracé varié emprunte les sentiers autour de Vesseaux avec juste ce qu'il faut de montées et de relances pour découvrir les sensations de la course nature tout en profitant des paysages ardéchois.",

    profil: "assets/img/parcours/trail-adulte3-profil.webp",

    carte: "assets/img/parcours/trail-adulte3-carte.webp",

    pointsEau: 2,

    ravitaillements: [
      {
        nom: "Ravitaillement 1",
        km: 2,
      },
      {
        nom: "Ravitaillement 2",
        km: 4,
      },
    ],
  },

  "trail-jeunes1": {
    descriptionLongue:
      "Une véritable course nature destinée aux cadets. Avec ses 8 km et 268 m de dénivelé positif, ce parcours emprunte les sentiers autour de Vesseaux et constitue un beau défi sportif pour les jeunes traileurs en quête de dépassement de soi.",

    profil: "assets/img/parcours/trail-jeunes1-profil.webp",

    carte: "assets/img/parcours/trail-jeunes1-carte.webp",

    pointsEau: 1,

    ravitaillements: [],
  },

  "trail-jeunes2": {
    descriptionLongue:
      "Un parcours dynamique conçu pour les minimes. Ses 3,7 km et 111 m de dénivelé positif alternent chemins, relances et petits passages techniques afin de découvrir l'esprit du trail dans un format adapté à la catégorie.",

    profil: "assets/img/parcours/trail-jeunes2-profil.webp",

    carte: "assets/img/parcours/trail-jeunes2-carte.webp",

    pointsEau: 1,

    ravitaillements: [],
  },

  "trail-jeunes3": {
    descriptionLongue:
      "Une course accessible et ludique pour les benjamins. Sur 2,2 km et 52 m de dénivelé positif, les jeunes coureurs évoluent sur un tracé nature varié qui leur permet de s'initier à la compétition et au plaisir de courir en pleine nature.",

    profil: "assets/img/parcours/trail-jeunes3-profil.webp",

    carte: "assets/img/parcours/trail-jeunes3-carte.webp",

    pointsEau: 1,

    ravitaillements: [],
  },

  rando1: {
    descriptionLongue:
      "Une randonnée accessible à tous pour découvrir les sentiers qui entourent Vesseaux. Ce parcours de 10,5 km et 327 m de dénivelé positif alterne chemins forestiers, pistes et beaux panoramas sur les paysages ardéchois. Une sortie idéale pour profiter pleinement de la nature dans une ambiance conviviale.",

    profil: "assets/img/parcours/rando1-profil.webp",

    carte: "assets/img/parcours/rando1-carte.webp",

    pointsEau: 1,

    ravitaillements: [],
  },

  rando2: {
    descriptionLongue:
      "Destinée aux marcheurs en quête d'une aventure plus sportive, cette grande randonnée propose un parcours plus long et plus exigeant à travers les sentiers et reliefs de Vesseaux. Entre forêts, chemins vallonnés et magnifiques points de vue sur l'Ardèche, elle permettra aux participants de profiter pleinement des richesses naturelles du territoire.",

    profil: "assets/img/parcours/rando2-profil.webp",

    carte: "assets/img/parcours/rando2-carte.webp",

    pointsEau: 2,

    ravitaillements: [],
  },
};

const PROGRAMME = [
  {
    id: "prog-01",
    heure: "08:00",
    titre: "Retrait des dossards pour le parcours :<br>- La Foulée du Muguet",
    description:
      "Rendez vous à l'interieur de la salle polyvalente, fin à 08:45.",
    type: "organisation",
  },

  {
    id: "prog-02",
    heure: "08:05",
    titre: "Début des départs randonnées<br>départ libre mais échelonné",
    description:
      "Rendez vous à la salle des fêtes de Vesseaux, fin des départs à 11:30.",
    type: "organisation",
  },

  {
    id: "prog-03",
    heure: "09:00",
    titre: "Échauffement en musique<br>pour le parcours La Foulée du Muguet",
    description: "Rendez vous devant le podium, départ à 09:15",
    type: "dossards",
  },

  {
    id: "prog-04",
    heure: "09:15",
    titre: "Départ<br>parcours La Foulée du Muguet",
    description: "Course principale",
    type: "depart",
  },

  {
    id: "prog-05",
    heure: "09:20",
    titre:
      "Retrait des dossards pour les parcours :<br>- Le Brin qui pique<br>- La course Cadets",
    description:
      "Rendez vous à l'interieur de la salle polyvalente, fin à 10:00.",
    type: "depart",
  },

  {
    id: "prog-06",
    heure: "10:15",
    titre: "Échauffement en musique<br>pour le parcours Le Brin qui pique",
    description: "Rendez vous devant le podium, départ à 10:30",
    type: "depart",
  },

  {
    id: "prog-07",
    heure: "10:30",
    titre:
      "Départ des parcours :<br>- Le Brin qui pique<br>- Le défi des 8<br>- La course Cadets",
    description: "Courses secondaires et jeunes",
    type: "jeunes",
  },

  {
    id: "prog-08",
    heure: "11:30",
    titre: "Fin des départs randonnées",
    description: "",
    type: "jeunes",
  },

  {
    id: "prog-09",
    heure: "12:30",
    titre:
      "Remise des prix pour les parcours :<br>- La Foulée du Muguet<br>- Le Brin qui pique<br>- Le défi des 8<br>- La course Cadets",
    description: "Rendez vous devant le podium.",
    type: "organisation",
  },

  {
    id: "prog-10",
    heure: "13:15",
    titre:
      "Retrait des dossards pour les parcours :<br>- Minimes<br>- Benjamins<br>- Courses enfants",
    description:
      "Rendez vous à l'interieur de la salle polyvalente, fin à 13:45.",
    type: "organisation",
  },

  {
    id: "prog-11",
    heure: "14:00",
    titre: "Départ<br>Course Minimes",
    description: "",
    type: "jeunes",
  },

  {
    id: "prog-12",
    heure: "14:30",
    titre: "Départ<br>Course Benjamins",
    description: "",
    type: "jeunes",
  },

  {
    id: "prog-13",
    heure: "15:00",
    titre:
      "Départ des courses enfants :<br>- Nés en 2016 - 2017<br>- Nés en 2018 - 2019",
    description: "",
    type: "jeunes",
  },

  {
    id: "prog-14",
    heure: "15:30",
    titre:
      "Départ des courses enfants :<br>- Nés en 2020 - 2021<br>- Nés en 2022",
    description: "",
    type: "jeunes",
  },

  {
    id: "prog-15",
    heure: "Sur place",
    titre:
      "- Atelier récupération avec ostéopathe<br>- Mise à disposition de douches<br>- Buvettes et Snack",
    description: "",
    type: "organisation",
  },
];

/* ========================================
   PARTENAIRES
======================================== */

const PARTNERS = [
  "partner-borrely.webp",
  "partner-chauvet.webp",
  "partner-escape-games-ruoms.webp",
  "partner-intersport.webp",
  "partner-la-foir-fouille.webp",
  "partner-leclerc.webp",
  "partner-premium-mazet.webp",
  "partner-pole-expert.webp",
  "partner-qypao.webp",
  "partner-riffard-pompes-funebres.webp",
  "partner-rocca-fruit.webp",
  "partner-sam-travaux.webp",
  "partner-premium-sport-2000.webp",
  "partner-travaux-du-midi.webp",
];

/* ========================================
   INSCRIPTIONS
======================================== */

const INSCRIPTIONS = {
  limiteDossards: 500,

  dateOuverture: "01 janvier 2027",

  dateCloture: "30 avril 2027 à 16h00",

  dateCourse: "01 mai 2027",

  dateLimiteCourrier: "17 avril 2027",

  textes: {
    ouverture: "Les inscriptions en ligne sont ouvertes du",

    cloture: "jusqu'au",

    randonnee:
      "Les inscriptions à la randonnée se font uniquement sur place le",
  },

  periodesTarifs: {
    avant: "Jusqu'au 30/03/2027",
    normal: "31/03/2027 → 30/04/2027",
    surPlace: "01/05/2027",
  },

  sportsNConnect:
    "https://new.sportsnconnect.com/members/events/registration/trials/4qTTi78QmZpQg1Fia6BLCj",

  ppsUrl: "https://pps.athle.fr/",

  titres: {
    informations: "Informations importantes",

    tarifs: "Droits d'inscription",
    tarifsLabel: "TARIFS",

    documents: "Pièces à fournir",
    documentsLabel: "DOCUMENTS",

    modalites: "Conditions d'inscription",
  },

  libelles: {
    boutonInscription: "S'inscrire en ligne",
    boutonPPS: "Accéder au PPS",

    parcours: "Parcours",

    pps: "PPS ou licence FFA",
    parentale: "Autorisation parentale",
    parentaleCadet: "Autorisation parentale Cadet",

    gratuitMoinsDe11Ans: "gratuit pour les moins de 11 ans",

    inscriptionSurPlace: "Inscription uniquement sur place.",
  },

  symboles: {
    valide: "✓",
    invalide: "",
  },

  tableaux: {
    tarifs: {
      parcours: "Parcours",
    },

    documents: {
      parcours: "Parcours",
      pps: "PPS ou licence FFA",
      parentale: "Autorisation parentale",
      cadet: "Autorisation parentale Cadet",
    },
  },

  randonnee: {
    nom: "Randonnée",
    prix: 6,
    gratuitMoinsDe11Ans: true,
    inscriptionSurPlaceUniquement: true,
  },

  informationsImportantes: [
    "Les inscriptions sont limitées à 500 dossards.",

    "Les inscriptions sur place restent possibles selon les places encore disponibles.",
  ],

  tarifs: [
    {
      parcours: "La Foulée du Muguet",
      avant: 20,
      normal: 22,
      surPlace: 24,
    },
    {
      parcours: "Le Brin qui pique",
      avant: 13,
      normal: 15,
      surPlace: 17,
    },
    {
      parcours: "Le défi des 8",
      avant: 10,
      normal: 12,
      surPlace: 14,
    },
    {
      parcours: "Cadets",
      avant: 7,
      normal: 10,
      surPlace: 12,
    },
    {
      parcours: "Minimes / Benjamins",
      avant: 4,
      normal: 5,
      surPlace: 7,
    },
    {
      parcours: "Courses enfants",
      avant: 3,
      normal: 3,
      surPlace: 5,
      medaille: true,
    },
  ],

  documents: [
    {
      parcours: "La Foulée du Muguet",
      pps: true,
      parentale: false,
      cadet: false,
    },
    {
      parcours: "Le Brin qui pique",
      pps: true,
      parentale: false,
      cadet: false,
    },
    {
      parcours: "Cadets",
      pps: false,
      parentale: false,
      cadet: true,
    },
    {
      parcours: "Minimes",
      pps: false,
      parentale: true,
      cadet: false,
    },
    {
      parcours: "Benjamins",
      pps: false,
      parentale: true,
      cadet: false,
    },
    {
      parcours: "Courses enfants",
      pps: false,
      parentale: true,
      cadet: false,
    },
    {
      parcours: "Randonnée",
      pps: false,
      parentale: false,
      cadet: false,
    },
  ],

  majeurs: {
    titre: "Participants majeurs",

    description:
      "La participation aux courses chronométrées est soumise à la présentation d'une licence FFA valide ou d'un PPS.",

    licences: [
      "Licence Athlé Compétition",
      "Licence Athlé Running",
      "Licence Athlé Entreprise",
    ],
  },

  cadets: {
    titre: "Participants cadets",

    options: [
      "Attestation PPS mineur obtenue sur la plateforme FFA.",
      "Questionnaire de santé conservé par les parents accompagné de l'autorisation parentale.",
    ],
  },

  jeunes: {
    titre: "Courses enfants et jeunes",

    description: "Le PPS n'est pas nécessaire pour les catégories suivantes.",

    categories: ["Randonnées", "Benjamins", "Minimes", "Courses enfants"],

    autorisation: "Une autorisation parentale reste obligatoire.",

    randonnee:
      "Les inscriptions à la randonnée se font uniquement sur place le",
  },

  courrier: {
    titre: "Inscription par courrier",

    texteDateLimite:
      "Les dossiers papier doivent parvenir à l'organisation avant le",

    organisme: ORGANISATION.nom,
    rue: ORGANISATION.rue,
    codePostal: ORGANISATION.codePostal,
    ville: ORGANISATION.ville,

    paiement: "Paiement par chèque à l'ordre de : APEL Vesseaux.",

    telephone: "Aucune inscription ne sera prise par téléphone.",
  },

  pdfs: {
    bulletin: {
      label: "DOCUMENT",
      titre: "Bulletin d'inscription",

      fichier: "assets/pdf/bulletin-inscription-trail-2026.pdf",

      bouton: "Télécharger le bulletin",
    },

    autorisation: {
      label: "MINEURS",
      titre: "Autorisation parentale",

      fichier: "assets/pdf/autorisation-parentale-2026.pdf",

      bouton: "Télécharger l'autorisation",
    },

    sante: {
      label: "SANTÉ",
      titre: "Informations médicales",

      fichier: "assets/pdf/informations-sante-2026.pdf",

      bouton: "Télécharger le document",
    },
  },
};

// ========================================
// Parcours
// ========================================

const ALL_PARCOURS = [
  ...TRAIL_DATA.adultes,
  ...TRAIL_DATA.jeunes,
  ...TRAIL_DATA.randonnees,
];

// ========================================
// Statistiques automatiques
// ========================================

const STATS = {
  totalEpreuves:
    TRAIL_DATA.adultes.length +
    TRAIL_DATA.jeunes.length +
    TRAIL_DATA.enfants.length +
    TRAIL_DATA.randonnees.length,

  totalAdultes: TRAIL_DATA.adultes.length,

  totalJeunes: TRAIL_DATA.jeunes.length,

  totalEnfants: TRAIL_DATA.enfants.length,

  totalRandonnees: TRAIL_DATA.randonnees.length,
};

// ========================================
// Liste des inscrits
// ========================================

const INSCRITS = {
  url: "https://new.sportsnconnect.com/client/events/ed_ViLmfwCxKwKAFzVNeJ96Vf-trail-du-muguet-2026",

  titre: "Liste des inscrits",

  description: `Consultez la liste des participants inscrits au Trail du Muguet ${TRAIL_DATA.event.edition}.`,

  informations: [
    "La liste est mise à jour régulièrement.",
    "Les inscriptions récentes peuvent nécessiter un délai avant apparition.",
    "En cas d'erreur, contactez l'organisation.",
  ],

  bouton: "Consulter la liste des inscrits",

  cible: "_blank",
};

// ========================================
// Résultats
// ========================================

const RESULTATS = {
  titre: "Résultats",

  description:
    "Consultez les classements de l'édition précédente du Trail du Muguet.",

  annee: ANNEE - 1,

  pdfs: {
    adulte1: {
      label: "24 KM",
      titre: "La Foulée du Muguet",
      fichier: "assets/pdf/trail-du-muguet-2026-24-km.pdf",
      bouton: "Télécharger les résultats",
    },

    adulte2: {
      label: "13 KM",
      titre: "Le Brin qui pique",
      fichier: "assets/pdf/trail-du-muguet-2026-13-km-1.pdf",
      bouton: "Télécharger les résultats",
    },

    jeunes1: {
      label: "JEUNES",
      titre: "Benjamins",
      fichier: "assets/pdf/classement-course-minimes-2026-copie.pdf",
      bouton: "Télécharger les résultats",
    },

    jeunes2: {
      label: "JEUNES",
      titre: "Minimes",
      fichier: "assets/pdf/classement-course-benjamins-20261-copie.pdf",
      bouton: "Télécharger les résultats",
    },

    jeunes3: {
      label: "JEUNES",
      titre: "Cadets",
      fichier: "assets/pdf/classement-course-cadets-20261-copie.pdf",
      bouton: "Télécharger les résultats",
    },
  },
};

// ========================================
// Photos
// ========================================

const PHOTOS = {
  titre: "Photos",

  description:
    "Retrouvez les albums photos des différentes éditions du Trail du Muguet.",

  editions: [
    {
      annee: 2026,

      titre: "7ème édition - 1er mai 2026",

      albums: [
        {
          auteur: "Marie-Laure",
          url: "https://photos.app.goo.gl/nPcRbisX9jX9DBbx6",
        },

        {
          auteur: "Thierry Bertrand",
          url: "https://photos.app.goo.gl/JwfWxLAz5sTtbuhN6",
        },

        {
          auteur: "Charlotte et Albine",
          url: "https://photos.app.goo.gl/b9HfGwVbXnqnmfXBA",
        },
      ],
    },
  ],
};

// ========================================
// Newsletters
// ========================================

const NEWSLETTERS = {
  titre: "Newsletters",

  description:
    "Retrouvez les newsletters publiées par l'équipe du Trail du Muguet.",

  pdfs: [
    {
      titre: "Newsletter 1",
      fichier: "assets/newsletters/newsletter-1.pdf",
    },

    {
      titre: "Newsletter 2",
      fichier: "assets/newsletters/newsletter-2.pdf",
    },

    {
      titre: "Newsletter 3",
      fichier: "assets/newsletters/newsletter-3.pdf",
    },
  ],
};

// ========================================
// Contact
// ========================================

const CONTACT = {
  titre: "Contact",

  description:
    "Pour toute question concernant le Trail du Muguet, n'hésitez pas à nous contacter.",

  email: EMAIL_CONTACT,

  telephone: PHONE_CONTACT,

  adresse: ORGANISATION,

  reseaux: {
    facebook:
      "https://www.facebook.com/people/Trail-du-muguet/100063634800742/",
    instagram: "https://www.instagram.com/trail_du_muguet_vesseaux",
  },

  bouton: "Envoyer un e-mail",
};

// ========================================
// ACCÈS ET PARKINGS
// ========================================

const ACCES = {
  section: {
    label: "PLAN D'ACCÈS",
    titre: "Rendez-vous à Vesseaux",
    description:
      "Le départ et l'arrivée du Trail du Muguet se situent à l'Espace Séraphin Gimbert.",
  },

  titre: "Infos, accès et sécurité",

  informations: [
    "Afin de faciliter votre arrivée, plusieurs zones de stationnement sont mises à votre disposition.",

    "🚫 Interdiction de se garer sur les accotements de la départementale.",

    "⚠️ Pour votre sécurité et celle de tous, la route départementale (RD104) sera limitée à 50 km/h aux abords du site et des parkings.",

    "🚗 Nous vous attendons nombreux ! Pensez au covoiturage pour faciliter l'accès et limiter l'impact environnemental 🌿",

    "🙏 Merci de respecter la signalisation et les consignes des bénévoles pour assurer la sécurité de tous.",
  ],

  depart: {
    titre: "Départ du Trail du Muguet",
    lieu: "Espace Séraphin Gimbert",
    ville: "Vesseaux - Ardèche",

    lat: 44.655806,
    lng: 4.449694,

    gps: "https://maps.google.com/?q=44.655806,4.449694",

    bouton: "Itinéraire GPS",
  },

  parkings: [
    {
      nom: "Parking 1",
      lat: 44.656488,
      lng: 4.448338,
      distance: "250 m",
    },
    {
      nom: "Parking 2",
      lat: 44.657,
      lng: 4.448389,
      distance: "250 m",
    },
    {
      nom: "Parking 3",
      lat: 44.657139,
      lng: 4.447528,
      distance: "300 m",
    },
    {
      nom: "Parking 4",
      lat: 44.654944,
      lng: 4.445639,
      distance: "450 m",
    },
    {
      nom: "Parking 5",
      lat: 44.653611,
      lng: 4.445306,
      distance: "650 m",
    },
    {
      nom: "Parking 6",
      lat: 44.652333,
      lng: 4.445444,
      distance: "850 m",
    },
  ],
};

// ========================================
// HERO
// ========================================

const HERO = {
  badge: TRAIL_DATA.event.date,

  lieu: "VESSEAUX ARDÈCHE",

  titre: TRAIL_DATA.event.name.toUpperCase(),

  slogan: ["Une aventure entre sentiers, forêts", "et panoramas ardéchois."],

  boutonInscription: "Je m'inscris",

  boutonParcours: "Découvrir les parcours",
};

// ========================================
// FAQ
// ========================================

const FAQ = [
  {
    question: "Comment s'inscrire ?",
    reponse: "Les inscriptions se font directement depuis la page dédiée.",
  },

  {
    question: "Où retirer son dossard ?",
    reponse: "À l'Espace Séraphin Gimbert le jour de l'événement.",
  },
];

// ========================================
// BENEVOLES
// ========================================

const BENEVOLES = {
  titre: "Rejoignez l'aventure",

  description:
    "Sans bénévoles il n'y a pas de Trail. Rejoignez notre équipe et vivez l'événement de l'intérieur.",

  email: EMAIL_CONTACT,

  sujet: `Candidature bénévole Trail du Muguet ${TRAIL_DATA.event.edition}`,

  corps: `Bonjour,

          Je souhaite participer en tant que bénévole au Trail du Muguet ${TRAIL_DATA.event.edition}.

          Nom :
          Prénom :
          Téléphone :
          Adresse e-mail :

          Disponibilités :

          Poste(s) souhaité(s) :
          - Parking
          - Ravitaillement
          - Balisage
          - Accueil des coureurs
          - Autre :

          Commentaire :

          Merci et à bientôt.`,

  bouton: "Envoyer votre candidature",
};

// ========================================
// SEO
// ========================================

const SEO = {
  siteName: "Trail du Muguet Vesseaux",

  image:
    "https://apelvesseaux.github.io/trail-du-muguet/assets/img/seo/og-image.webp",

  logo: "https://apelvesseaux.github.io/trail-du-muguet/assets/img/logo.webp",

  keywords:
    "Trail du Muguet, Vesseaux, Ardèche, Trail nature, Course à pied, Trail Ardèche",

  pages: {
    accueil: {
      title: "Accueil",
      description:
        "Trail du Muguet à Vesseaux en Ardèche. Courses nature, randonnées, bénévoles et convivialité.",
    },

    courses: {
      title: "Courses",
      description: "Découvrez les différentes courses du Trail du Muguet.",
    },

    parcours: {
      title: "Parcours",
      description: "Profils, cartes et informations détaillées des parcours.",
    },

    programme: {
      title: "Programme",
      description:
        "Consultez le programme complet de la journée du Trail du Muguet.",
    },

    inscriptions: {
      title: "Inscriptions",
      description:
        "Inscription au Trail du Muguet, tarifs et documents nécessaires.",
    },

    inscrits: {
      title: "Liste des inscrits",
      description:
        "Consultez la liste des participants inscrits au Trail du Muguet.",
    },

    resultats: {
      title: "Résultats",
      description:
        "Classements et résultats des précédentes éditions du Trail du Muguet.",
    },

    photos: {
      title: "Photos",
      description:
        "Retrouvez les albums photos des éditions du Trail du Muguet.",
    },

    newsletters: {
      title: "Newsletters",
      description:
        "Consultez toutes les newsletters publiées par l'organisation.",
    },

    partenaires: {
      title: "Partenaires",
      description:
        "Découvrez les partenaires qui soutiennent le Trail du Muguet.",
    },

    benevoles: {
      title: "Bénévoles",
      description: "Rejoignez l'équipe des bénévoles du Trail du Muguet.",
    },

    planacces: {
      title: "Plan d'accès",
      description:
        "Accès, stationnement et informations pratiques pour rejoindre le Trail du Muguet.",
    },

    reglement: {
      title: "Règlement",
      description: "Consultez le règlement officiel du Trail du Muguet.",
    },

    contact: {
      title: "Contact",
      description: "Contactez l'organisation du Trail du Muguet.",
    },
  },
};

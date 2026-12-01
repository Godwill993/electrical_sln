// Application-wide Constants & Cameroon Defaults
import { getLocalAsset } from '../assets';

export const DEFAULT_SETTINGS = {
  company_name: "Electrical Solutions",
  company_tagline: "Travaux électriques au Cameroun",
  phone: "+237 673 44 29 25",
  whatsapp: "+237 673 44 29 25",
  whatsapp_raw: "237673442925",
  email: "njibruligsche@gmail.com",
  address: "Yaoundé, Cameroun",
  working_hours: "Lun - Sam : 07h30 - 18h30",
  emergency_phone: "+237 673 44 29 25",
  facebook_url: "",
  instagram_url: "",
  linkedin_url: "",
};

export const CITIES_SERVED = [
  {
    name: "Yaoundé",
    region: "Centre",
    areas: ["Bastos", "Nlongkak", "Omnisports", "Biyem-Assi", "Mvan", "Mendong", "Ngousso", "Odza"],
    headquarters: true
  },
  {
    name: "Douala",
    region: "Littoral",
    areas: ["Akwa", "Bonanjo", "Bonapriso", "Deido", "Makepe", "Bonamoussadi", "Logbessou", "Yassa", "Bassa Industrial", "Bali"],
    headquarters: false
  },
  {
    name: "Kribi",
    region: "Sud",
    areas: ["Port Autonome", "Centre-Ville", "Mpalla", "Grand Batanga", "Tara"],
    headquarters: false
  },
  {
    name: "Bafoussam",
    region: "Ouest",
    areas: ["Djeleng", "Tamadja", "Kamkop", "Banengo"],
    headquarters: false
  },
  {
    name: "Limbe & Buea",
    region: "Sud-Ouest",
    areas: ["Down Beach", "Bota", "Molyko", "Clerks Quarters"],
    headquarters: false
  }
];

export const SERVICE_CATEGORIES = [
  { id: "homes", labelEn: "Home services", labelFr: "Pour la maison" },
  { id: "businesses", labelEn: "Business services", labelFr: "Pour les entreprises" },
  { id: "emergency", labelEn: "Repairs and safety", labelFr: "Dépannage et sécurité" }
];

export const SERVICES = [
  {
    id: "house-wiring",
    slug: "house-wiring",
    category: "homes",
    titleEn: "Home wiring",
    titleFr: "Électricité pour la maison",
    shortDescEn: "We install or repair wiring, lights, sockets and electrical panels in new and existing homes.",
    shortDescFr: "Nous installons ou réparons les câbles, lumières, prises et tableaux électriques dans les maisons neuves ou existantes.",
    icon: "Home",
    featured: true,
    highlights: [
      "New wiring or repairs",
      "Lights, switches and sockets",
      "Electrical panel installation",
      "Protection from shocks and voltage surges"
    ],
    fullDescFr: "Nous posons ou réparons les câbles, les prises, l’éclairage et les tableaux électriques. Nous pouvons aussi vérifier les protections qui aident à réduire les risques de choc électrique et de dégâts sur les appareils.",
    fullDescEn: "We install or repair wiring, sockets, lights and electrical panels. We can also check safety devices that help reduce the risk of electric shock and damage to appliances."
  },
  {
    id: "cctv-surveillance",
    slug: "cctv-surveillance",
    category: "businesses",
    titleEn: "Security cameras",
    titleFr: "Caméras de surveillance",
    shortDescEn: "We install indoor and outdoor cameras, recording equipment and phone viewing for homes and businesses.",
    shortDescFr: "Nous installons des caméras intérieures et extérieures, l’enregistrement vidéo et l’accès aux images sur téléphone.",
    icon: "ShieldAlert",
    featured: true,
    highlights: [
      "Indoor and outdoor camera options",
      "Day and night recording options",
      "Save and review recordings",
      "View cameras on your phone"
    ],
    fullDescFr: "Nous installons des caméras pour surveiller une maison, une boutique ou un bureau. Selon le matériel choisi, vous pouvez voir les images en direct et revoir les enregistrements sur votre téléphone.",
    fullDescEn: "We install cameras to help monitor homes, shops and offices. Depending on the equipment, you can view live footage and replay recordings on your phone."
  },
  {
    id: "electric-gates",
    slug: "electric-gates",
    category: "businesses",
    titleEn: "Electric gates",
    titleFr: "Portails électriques",
    shortDescEn: "We fit gate motors, connect the controls and safety sensors, and help with common faults.",
    shortDescFr: "Nous installons les moteurs de portail, raccordons les commandes et capteurs de sécurité, et aidons à résoudre les pannes courantes.",
    icon: "DoorOpen",
    featured: true,
    highlights: [
      "Motor and control installation",
      "Power and safety sensor connections",
      "Remote control setup",
      "Maintenance and fault checks"
    ],
    fullDescFr: "Un portail motorisé utilise un moteur électrique et des commandes pour s’ouvrir et se fermer. Nous pouvons installer ces éléments, raccorder les capteurs de sécurité et vérifier le système en cas de panne.",
    fullDescEn: "An electric gate uses a motor and controls to open and close. We can install these parts, connect safety sensors and check the system when something goes wrong."
  },
  {
    id: "lifts-elevators",
    slug: "lifts-elevators",
    category: "businesses",
    titleEn: "Lifts and elevators",
    titleFr: "Ascenseurs et monte-charges",
    shortDescEn: "We handle power connections and electrical checks for lifts and goods lifts.",
    shortDescFr: "Nous nous occupons des raccordements électriques et des vérifications électriques d’ascenseurs et de monte-charges.",
    icon: "ArrowUpDown",
    featured: true,
    highlights: [
      "Power supply connections",
      "Control and safety wiring",
      "Electrical fault checks",
      "Support alongside a lift specialist"
    ],
    fullDescFr: "Les ascenseurs et monte-charges ont besoin d’une alimentation et de commandes électriques adaptées. Nous pouvons vérifier ces raccordements et aider à repérer une panne électrique. Les réparations mécaniques et les contrôles réglementaires doivent être confiés à un spécialiste des ascenseurs.",
    fullDescEn: "Lifts need suitable power connections and electrical controls. We can check these connections and help identify electrical faults. Mechanical repairs and required safety inspections should be handled by a lift specialist."
  },
  {
    id: "generator-power",
    slug: "generator-power",
    category: "businesses",
    titleEn: "Generators",
    titleFr: "Groupes électrogènes",
    shortDescEn: "We connect backup generators and set up automatic changeover when the mains supply fails.",
    shortDescFr: "Nous raccordons les groupes électrogènes et pouvons installer un système qui bascule automatiquement en cas de coupure.",
    icon: "Zap",
    featured: true,
    highlights: [
      "Generator connections",
      "Automatic changeover setup",
      "Routine service options",
      "Fault checks"
    ],
    fullDescFr: "Un groupe électrogène peut fournir du courant quand le réseau est coupé. Nous pouvons aider à le raccorder et à installer un inverseur de source pour passer du réseau au groupe. Le matériel et la puissance nécessaires dépendent de vos appareils.",
    fullDescEn: "A generator can supply power when the mains go out. We can help connect it and set up a changeover switch to move between mains and generator power. The right equipment depends on what you need to run."
  },
  {
    id: "air-conditioning",
    slug: "air-conditioning",
    category: "homes",
    titleEn: "Air conditioning",
    titleFr: "Climatisation",
    shortDescEn: "We install, clean and troubleshoot air conditioners in homes and workplaces.",
    shortDescFr: "Nous installons, nettoyons et dépannons les climatiseurs dans les maisons et les locaux professionnels.",
    icon: "Wind",
    featured: true,
    highlights: [
      "New unit installation",
      "Cleaning and routine care",
      "Help with cooling problems",
      "Fault checks"
    ],
    fullDescFr: "Nous installons et nettoyons des climatiseurs, et pouvons vérifier les problèmes courants. Le choix de l’appareil dépend notamment de la taille de la pièce et de son usage.",
    fullDescEn: "We install and clean air conditioners and can check common problems. Choosing the right unit depends on factors such as room size and how it is used."
  },
  {
    id: "networking-structured-cabling",
    slug: "networking-structured-cabling",
    category: "businesses",
    titleEn: "Internet and office networks",
    titleFr: "Réseaux internet et bureautique",
    shortDescEn: "We install network cables, Wi-Fi equipment and routers for homes and offices.",
    shortDescFr: "Nous installons des câbles réseau, routeurs et équipements Wi-Fi pour les maisons et les bureaux.",
    icon: "Wifi",
    featured: true,
    highlights: [
      "Network cable installation",
      "Wi-Fi setup",
      "Router setup",
      "Help finding connection problems"
    ],
    fullDescFr: "Nous installons les câbles, routeurs et points Wi-Fi pour aider votre réseau à couvrir les pièces et les bureaux dont vous avez besoin.",
    fullDescEn: "We install cables, routers and Wi-Fi equipment to help cover the rooms and offices you need."
  },
  {
    id: "industrial-board-appliance-repair",
    slug: "industrial-board-appliance-repair",
    category: "businesses",
    titleEn: "Motor and pump repairs",
    titleFr: "Réparation de moteurs et de pompes",
    shortDescEn: "We check and repair electrical problems in motors, pumps and control boards.",
    shortDescFr: "Nous recherchons et réparons les pannes électriques de moteurs, pompes et cartes de commande.",
    icon: "Cpu",
    featured: false,
    highlights: [
      "Motor and pump checks",
      "Control board repairs",
      "Routine maintenance",
      "Electrical fault diagnosis"
    ],
    fullDescFr: "Quand un moteur, une pompe ou une carte de commande ne fonctionne plus, nous pouvons vérifier l’alimentation et rechercher la panne électrique. Nous vous expliquons ensuite les réparations possibles.",
    fullDescEn: "If a motor, pump or control board stops working, we can check its power supply and look for electrical faults. We will explain the repair options."
  },
  {
    id: "lightning-surge-protection",
    slug: "lightning-surge-protection",
    category: "emergency",
    titleEn: "Lightning and surge protection",
    titleFr: "Protection contre la foudre",
    shortDescEn: "We install lightning and surge protection to help reduce damage during storms.",
    shortDescFr: "Nous installons des protections contre la foudre et les surtensions pour aider à limiter les dégâts.",
    icon: "CloudLightning",
    featured: false,
    highlights: [
      "Lightning protection options",
      "Surge protection for electrical panels",
      "Checks after storm damage"
    ],
    fullDescFr: "La foudre et les variations de tension peuvent endommager les appareils. Nous pouvons étudier les protections adaptées à votre bâtiment et à votre installation électrique.",
    fullDescEn: "Lightning and voltage changes can damage electrical equipment. We can look at protection options suited to your building and electrical system."
  },
  {
    id: "emergency-troubleshooting",
    slug: "emergency-troubleshooting",
    category: "emergency",
    titleEn: "Urgent electrical repairs",
    titleFr: "Dépannage électrique urgent",
    shortDescEn: "Contact us about power cuts, burning smells, sparks or other electrical problems.",
    shortDescFr: "Contactez-nous en cas de coupure, d’odeur de brûlé, d’étincelles ou d’autre problème électrique.",
    icon: "AlertOctagon",
    featured: true,
    highlights: [
      "Check what may be causing the fault",
      "Inspect damaged wires and switches",
      "Recommend next steps to make things safer"
    ],
    fullDescFr: "En cas d’odeur de brûlé, d’étincelles ou de fils endommagés, éloignez-vous de la zone. Si vous pouvez le faire sans danger, coupez le courant au disjoncteur principal, puis appelez-nous et décrivez le problème.",
    fullDescEn: "If you smell burning, see sparks or find damaged wires, keep clear of the area. If it is safe to do so, switch off power at the main breaker, then call us and describe what happened."
  }
];

export const SAMPLE_CATALOG_ITEMS = [];

export const CATEGORIES = [
  { id: "all", name_fr: "Tout", name_en: "All" },
  { id: "security", name_fr: "Caméras", name_en: "Cameras" },
  { id: "power", name_fr: "Groupes électrogènes", name_en: "Generators" },
  { id: "cooling", name_fr: "Climatisation", name_en: "Air Conditioning" },
  { id: "networking", name_fr: "Réseaux", name_en: "Networks" },
  { id: "protection", name_fr: "Protection électrique", name_en: "Electrical protection" }
];

export const BEFORE_AFTER_PROJECTS = [
  {
    id: 'lighting-installation',
    title_fr: 'Installation électrique et luminaires',
    title_en: 'Electrical and lighting installation',
    description_fr: 'Pose et raccordement d’équipements électriques avec une finition soignée.',
    description_en: 'Installation and connection of electrical equipment with a clean finish.',
    before_img: getLocalAsset(0),
    after_img: getLocalAsset(1)
  },
  {
    id: 'climate-and-power',
    title_fr: 'Climatisation et alimentation',
    title_en: 'Air conditioning and power',
    description_fr: 'Installation d’équipements électriques, climatisation et prises électriques.',
    description_en: 'Installation of electrical equipment, air conditioning and power outlets.',
    before_img: getLocalAsset(2),
    after_img: getLocalAsset(3)
  },
  {
    id: 'security-and-wiring',
    title_fr: 'Sécurité et câblage',
    title_en: 'Security and wiring',
    description_fr: 'Travaux de câblage et d’installation sur site pour une utilisation sûre.',
    description_en: 'On-site wiring and installation work for safe operation.',
    before_img: getLocalAsset(4),
    after_img: getLocalAsset(5)
  }
];

export const REVIEWS = [];

export const FAQS = [
  {
    question_fr: "Pouvez-vous réparer une installation électrique ?",
    question_en: "Can you repair an electrical system?",
    answer_fr: "Oui. Expliquez-nous ce qui se passe et où vous vous trouvez. Nous vous dirons comment organiser la suite.",
    answer_en: "Yes. Tell us what is happening and where you are. We will explain the next steps."
  },
  {
    question_fr: "Dans quelles villes intervenez-vous ?",
    question_en: "Which towns do you serve?",
    answer_fr: "Notre premier emplacement est à Yaoundé. Nous intervenons aussi à Douala, Bafoussam, Kribi, Limbe et Buea.",
    answer_en: "Our first location is in Yaoundé. We also serve Douala, Bafoussam, Kribi, Limbe and Buea."
  },
  {
    question_fr: "Installez-vous des caméras, des portails électriques et des ascenseurs ?",
    question_en: "Do you install cameras, electric gates and lifts?",
    answer_fr: "Oui. Nous installons des systèmes de vidéosurveillance et des motorisations de portails. Nous réalisons aussi les raccordements et travaux électriques des ascenseurs et monte-charges, selon le projet.",
    answer_en: "Yes. We install security camera systems and electric gate motors. We also handle electrical connections and electrical work for lifts and elevators, depending on the project."
  },
  {
    question_fr: "Comment demander une intervention ?",
    question_en: "How do I request a visit?",
    answer_fr: "Appelez-nous, écrivez-nous sur WhatsApp ou envoyez le formulaire de contact.",
    answer_en: "Call, message us on WhatsApp or use the contact form."
  }
];

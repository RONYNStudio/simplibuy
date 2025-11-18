// Données mockées SimpliBuy V6 (suppliers, products, seed messages / reviews)
window.SB_DATA = window.SB_DATA || {};

window.SB_DATA.suppliers = [
  {
    id: "SUP_LOGIFLEX",
    name: "LogiFlex Supply",
    sector: "Emballage & logistique",
    zone: "Nord / IDF",
    tagline: "Palettes et emballages opérationnels en 48–72h.",
    description: "Spécialiste cartons double cannelure, palettes Europe EPAL et solutions logistiques pour e-commerçants et PME industrielles.",
    badges: ["Local Hauts-de-France", "Eco-responsable", "Traçabilité EPAL"],
    email: "contact@logiflex-supply.fr",
    phone: "+33 3 20 00 00 01"
  },
  {
    id: "SUP_METALFORGE",
    name: "MetalForge Industrie",
    sector: "Pièces industrielles & usinage",
    zone: "France entière",
    tagline: "Pièces acier / alu sur plan, délais tenus.",
    description: "Atelier CNC multi-axes pour séries courtes et moyennes, capable de refabriquer des pièces arrêtées par le fournisseur d’origine.",
    badges: ["CNC 3/5 axes", "Traitement anti-corrosion", "Urgences prod"],
    email: "devis@metalforge-industrie.fr",
    phone: "+33 4 72 00 00 02"
  },
  {
    id: "SUP_CLEANSAFE",
    name: "CleanSafe Pro",
    sector: "Hygiène & EPI",
    zone: "France entière",
    tagline: "EPI et hygiène avec documentation audit-ready.",
    description: "Fournisseur spécialisé dans les gants nitrile haute résistance, protections respiratoires et solutions d’hygiène atelier.",
    badges: ["Certifié CE", "Audit sécurité", "Stocks tampon"],
    email: "sales@cleansafe-pro.fr",
    phone: "+33 1 43 00 00 03"
  },
  {
    id: "SUP_FRESHLINE",
    name: "FreshLine CHR",
    sector: "Restauration pro / CHR",
    zone: "Nord / IDF",
    tagline: "Emballages et consommables pour restauration rapide & traiteur.",
    description: "Solutions d’emballage contact alimentaire, boîtes repas scellables et consommables cuisine pro pour réseaux multi-sites.",
    badges: ["Food contact", "Multi-sites", "Rush midi"],
    email: "appro@freshline-chr.fr",
    phone: "+33 3 21 00 00 04"
  }
];

window.SB_DATA.products = [
  {
    id: "P_CARTON_604040",
    supplierId: "SUP_LOGIFLEX",
    name: "Caisses double cannelure 60x40x40",
    category: "Emballage & logistique",
    description: "Cartons double cannelure renforcés pour expéditions e-commerce et pièces industrielles.",
    unitPrice: 1.25,
    unit: "unité",
    minQty: 50,
    leadTimeDays: 2
  },
  {
    id: "P_FILM_ETIRABLE",
    supplierId: "SUP_LOGIFLEX",
    name: "Film étirable palette haute résistance",
    category: "Emballage & logistique",
    description: "Film étirable manuel haute résistance pour sécurisation palettes en expédition.",
    unitPrice: 2.9,
    unit: "rouleau",
    minQty: 6,
    leadTimeDays: 2
  },
  {
    id: "P_PIECE_CNC_ALU",
    supplierId: "SUP_METALFORGE",
    name: "Pièces CNC alu sur plan",
    category: "Pièces industrielles & usinage",
    description: "Usinage CNC aluminium sur plan client, séries courtes et moyennes.",
    unitPrice: 32.0,
    unit: "pièce",
    minQty: 10,
    leadTimeDays: 5
  },
  {
    id: "P_PIECE_CNC_ACIER",
    supplierId: "SUP_METALFORGE",
    name: "Pièces CNC acier sur plan",
    category: "Pièces industrielles & usinage",
    description: "Pièces acier usinées, possibilité de refabriquer des références arrêtées par le fournisseur d’origine.",
    unitPrice: 38.5,
    unit: "pièce",
    minQty: 10,
    leadTimeDays: 7
  },
  {
    id: "P_GANTS_NITRILE",
    supplierId: "SUP_CLEANSAFE",
    name: "Gants nitrile haute résistance coupure C",
    category: "Hygiène & EPI",
    description: "Gants nitrile pour atelier et industrie, coupure C, adaptés aux audits sécurité.",
    unitPrice: 0.85,
    unit: "paire",
    minQty: 100,
    leadTimeDays: 3
  },
  {
    id: "P_MASQUES_FFP2",
    supplierId: "SUP_CLEANSAFE",
    name: "Protections respiratoires FFP2",
    category: "Hygiène & EPI",
    description: "Masques FFP2 avec traçabilité CE complète, packs de 20.",
    unitPrice: 1.1,
    unit: "unité",
    minQty: 50,
    leadTimeDays: 3
  },
  {
    id: "P_BOITES_REPAS",
    supplierId: "SUP_FRESHLINE",
    name: "Boîtes repas scellables contact alimentaire",
    category: "Restauration pro / CHR",
    description: "Boîtes repas scellables adaptées au rush midi, traiteur et livraison.",
    unitPrice: 0.32,
    unit: "unité",
    minQty: 200,
    leadTimeDays: 2
  },
  {
    id: "P_EMBALLAGE_VAE",
    supplierId: "SUP_FRESHLINE",
    name: "Emballages vente à emporter",
    category: "Restauration pro / CHR",
    description: "Solutions d’emballage pour vente à emporter et réseaux multi-sites.",
    unitPrice: 0.28,
    unit: "unité",
    minQty: 200,
    leadTimeDays: 2
  }
];

window.SB_DATA.seedReviews = [
  {
    supplierId: "SUP_LOGIFLEX",
    author: "Responsable logistique – Plateforme e-commerce",
    rating: 5,
    comment: "On a réduit les ruptures cartons et surtout les urgences palettes du vendredi soir.",
    createdAt: "2025-01-12"
  },
  {
    supplierId: "SUP_METALFORGE",
    author: "Dir. industriel – PME mécanique",
    rating: 4,
    comment: "Ils ont refabriqué des pièces arrêtées en 6 jours. Sans ça, la ligne s’arrêtait.",
    createdAt: "2025-02-03"
  },
  {
    supplierId: "SUP_CLEANSAFE",
    author: "Responsable QHSE",
    rating: 5,
    comment: "La doc sécurité est carrée, on passe les audits plus sereinement.",
    createdAt: "2025-03-21"
  },
  {
    supplierId: "SUP_FRESHLINE",
    author: "Gérant multi-sites CHR",
    rating: 5,
    comment: "Ils comprennent ce que signifie le ‘rush midi’. Plus de cartons qui lâchent.",
    createdAt: "2025-04-09"
  }
];

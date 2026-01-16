
export interface ProductBenefit {
  title: string;
  text: string;
}

export interface ProductData {
  id: string;
  name: string;
  brand: string;
  category: 'dental' | 'wellness' | 'surgery' | 'preventive' | 'ortho';
  subText: string;
  description: string;
  mrp: number;
  clinicPrice: number;
  saving: number;
  badges: string[];
  image: string;
  bgImage: string; 
  titleImage: string; 
  benefits: ProductBenefit[];
  usage: string[];
  indications: string[];
  pros?: string[];
  cons?: string[];
  technicalData: { label: string; value: string }[];
  manufacturer: string;
  tags: string[];
}

export const nobleProducts: ProductData[] = [
  {
    id: "gp-aclaim",
    name: "Aclaim Toothpaste",
    brand: "Group Pharma",
    category: "wellness",
    subText: "Remineralising Enamel Protection",
    description: "Aclaim Toothpaste is a fluoride-free solution designed to restore and strengthen your enamel, providing relief from tooth sensitivity. It uses advanced nanotechnology to occlude open dentinal tubules.",
    mrp: 253,
    clinicPrice: 190,
    saving: 63,
    badges: ["Enamel Repair", "Fluoride Free"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Aclaim-Cream-70g.jpg",
    bgImage: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Relief", text: "Instant relief and lasting comfort for sensitive teeth." },
      { title: "Nano-Tech", text: "Uses hydroxyapatite particles to rebuild tooth structure." }
    ],
    indications: ["Dentin Hypersensitivity", "Weak Enamel", "White Spot Lesions"],
    usage: ["Brush twice daily with a soft toothbrush", "Do not swallow", "Rinse lightly after use"],
    pros: ["Fluoride-free (safe for certain profiles)", "Biomimetic repair", "Pleasant vanilla mint flavor"],
    cons: ["Higher price point than basic pastes", "Takes 2-4 weeks for maximum effect"],
    technicalData: [{ label: "Active", value: "Calcium Sodium Phosphosilicate" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["aclaim", "sensitivity", "enamel"]
  },
  {
    id: "gp-amflor-paste",
    name: "Amflor Toothpaste",
    brand: "Group Pharma",
    category: "ortho",
    subText: "Organic Amine Fluoride",
    description: "The gold standard for orthodontic patients. Enriched with organic amine fluoride, it provides complete care and protection from white-spot lesions during braces treatment.",
    mrp: 240,
    clinicPrice: 180,
    saving: 60,
    badges: ["Braces Care", "Amine Fluoride"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Amflor-Toothpaste-100g.jpg",
    bgImage: "https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Acid Shield", text: "Creates a protective layer that resists sugar acid attacks." },
      { title: "Ortho Safe", text: "Low abrasivity to protect bracket bonding." }
    ],
    indications: ["Fixed Braces", "Aligners", "Caries Prevention in Teens"],
    usage: ["Brush for 2 minutes covering all brackets", "Expectorate without rinsing aggressively"],
    pros: ["Superior fluoride uptake", "Non-irritating", "Specific for orthodontic hardware"],
    cons: ["Contains fluoride (requires caution in young children)", "Specific medicinal taste"],
    technicalData: [{ label: "Active", value: "Amine Fluoride" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["amflor", "braces", "ortho"]
  },
  {
    id: "gp-shy-nm",
    name: "SHY-NM Toothpaste",
    brand: "Group Pharma",
    category: "wellness",
    subText: "CSPS Bioactive Glass",
    description: "India's first and most studied Bioactive Glass technology. It works by forming a protective shield on the tooth dentin, blocking sensitive areas from the first use.",
    mrp: 312,
    clinicPrice: 234,
    saving: 78,
    badges: ["India's #1", "Bioactive"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/SHY-NM-Toothpaste.jpg",
    bgImage: "https://images.unsplash.com/photo-1512036667332-902c50916c52?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Permanent Seal", text: "Crystallizes into a bone-like layer over tubules." },
      { title: "Quick Action", text: "Noticeable relief within 48 hours." }
    ],
    indications: ["Receding Gums", "Post-Scaling Sensitivity", "Sharp Cold Pain"],
    usage: ["Use a pea-sized amount", "Massage onto sensitive areas for 1 min before brushing"],
    pros: ["Near-permanent tubule occlusion", "Strengthens gums", "High clinical evidence"],
    cons: ["Low foam formulation (feels different)", "Requires moisture-free storage"],
    technicalData: [{ label: "Active", value: "CSPS (NovaMin)" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["shynm", "sensitivity", "shield"]
  },
  {
    id: "gp-enafix-progel",
    name: "EnaFix PROGEL",
    brand: "Group Pharma",
    category: "preventive",
    subText: "10% CSP Remineraliser",
    description: "A next-generation remineralizing gel powered by 10% Calcium Sucrose Phosphate (CSP). Designed for professional preventive care and subsurface repair.",
    mrp: 1450,
    clinicPrice: 1088,
    saving: 362,
    badges: ["10% CSP", "Next Gen"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/EnaFix-Progel.jpg",
    bgImage: "https://images.unsplash.com/photo-1579165466541-74e2b49a99af?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Subsurface Fix", text: "Repairs demineralized areas beneath the enamel." },
      { title: "Post-Bleach", text: "Excellent for calming teeth after professional whitening." }
    ],
    indications: ["Enamel Erosion", "Post-Whitening ZING", "Incipient Caries"],
    usage: ["Apply with clean finger or custom tray", "Leave for 3 mins", "Do not eat for 30 mins"],
    pros: ["Extremely high mineral bioavailability", "Safe if swallowed", "Berry Bliss flavor"],
    cons: ["Premium price", "Needs professional application guidance"],
    technicalData: [{ label: "Concentration", value: "10% CSP" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["enafix", "progel", "remineralise"]
  },
  {
    id: "gp-elsenz",
    name: "Elsenz Toothpaste",
    brand: "Group Pharma",
    category: "wellness",
    subText: "12-Hour Cavity Defense",
    description: "Powered by cutting-edge Biomin F Technology. It releases calcium, phosphate, and fluoride ions slowly for up to 12 hours after brushing.",
    mrp: 277,
    clinicPrice: 208,
    saving: 69,
    badges: ["Biomin F", "12hr Protection"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Elsenz-Paste.jpg",
    bgImage: "https://images.unsplash.com/photo-1512036667332-902c50916c52?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Timed Release", text: "Continuous protection throughout the day or night." },
      { title: "Acid Buffer", text: "Raises oral pH to neutralize harmful plaque acids." }
    ],
    indications: ["Acid Reflux Patients", "High Snacking Frequency", "Morning Breath"],
    usage: ["Standard 2-minute brushing twice daily"],
    pros: ["Longest lasting protection", "Reverses early decay", "Gentle foaming"],
    cons: ["Slightly higher cost than generic fluoride pastes"],
    technicalData: [{ label: "Tech", value: "Bioactive Glass F" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["elsenz", "protection", "long-lasting"]
  },
  {
    id: "gp-densive-cleanser",
    name: "Densive Cleanser",
    brand: "Group Pharma",
    category: "dental",
    subText: "90-Tab Hygiene Pack",
    description: "Effervescent tablets that remove 99.9% of bacteria and tough stains from full and partial dentures. Also suitable for retainers and aligners.",
    mrp: 474,
    clinicPrice: 356,
    saving: 118,
    badges: ["90 Pack", "99.9% Sterile"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Densive-Cleanser.jpg",
    bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Stain Removal", text: "Fights tea, coffee, and tobacco deposits." },
      { title: "Freshness", text: "Eliminates odor-causing plaque biofilm." }
    ],
    indications: ["Complete Dentures", "Removable Aligners", "Night Guards"],
    usage: ["Dissolve one tablet in a glass of warm water", "Soak for 15 mins", "Rinse thoroughly"],
    pros: ["Large supply (3 months)", "Gentle on materials", "Color-change indicator"],
    cons: ["External use only", "Should not be used for metal-based partials long-term"],
    technicalData: [{ label: "Qty", value: "90 Tablets" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["densive", "denture", "cleaner"]
  },
  {
    id: "gp-oralife",
    name: "Oralife Gargle",
    brand: "Group Pharma",
    category: "wellness",
    subText: "100% Natural Gum Care",
    description: "A breakthrough 100% natural mouthwash developed in collaboration with Columbia Technology Ventures, USA. Perfect blend of Ayurvedic style and modern science.",
    mrp: 406,
    clinicPrice: 305,
    saving: 101,
    badges: ["100% Natural", "US Patented"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Oralife-Gargle.jpg",
    bgImage: "https://images.unsplash.com/photo-1512036667332-902c50916c52?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Antioxidant", text: "Grapefruit seed extracts soothe inflamed gums." },
      { title: "Anti-Bacterial", text: "Thyme extracts inhibit gingivitis spread." }
    ],
    indications: ["Bleeding Gums", "Mouth Ulcers", "Sore Throat"],
    usage: ["Gargle with 10ml undiluted", "Keep for 60 seconds", "Do not rinse with water after"],
    pros: ["Zero chemicals", "Zero alcohol", "Safe for long-term use"],
    cons: ["Strong herbal taste", "Natural ingredients may sediment (shake well)"],
    technicalData: [{ label: "Form", value: "Natural Throat Gargle" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["oralife", "natural", "gums"]
  },
  {
    id: "gp-freshclor",
    name: "Freshclor Mouthwash",
    brand: "Group Pharma",
    category: "wellness",
    subText: "Antiseptic Support",
    description: "Specially formulated for pre and post-recovery support. It provides gentle antiseptic care without the burning sensation of alcohol.",
    mrp: 273,
    clinicPrice: 205,
    saving: 68,
    badges: ["Alcohol Free", "Recovery Fresh"],
    image: "https://grouppharma.com/wp-content/uploads/2021/04/Freshclor.jpg",
    bgImage: "https://images.unsplash.com/photo-1579165466541-74e2b49a99af?auto=format&fit=crop&q=80&w=800",
    titleImage: "https://www.grouppharma.com/images/logo.png",
    benefits: [
      { title: "Gentle", text: "No irritation to healing tissues." },
      { title: "Complete Refresh", text: "Long-lasting breath control." }
    ],
    indications: ["Post-scaling", "General Hygiene", "Mild Gingivitis"],
    usage: ["Rinse with 15ml twice a day"],
    pros: ["Zero burn", "Stain-free formula", "Affordable"],
    cons: ["Mild antimicrobial profile compared to Chlorhexidine"],
    technicalData: [{ label: "Vol", value: "200ml" }],
    manufacturer: "Group Pharmaceuticals",
    tags: ["freshclor", "mouthwash", "antiseptic"]
  }
];

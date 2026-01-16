
import { Sparkles, Gift, Percent, Calendar, ShieldCheck, Zap, Heart, Baby, Scissors, Droplets } from 'lucide-react';

export interface Offer {
  id: string;
  category: 'treatment' | 'product' | 'general';
  targetSection: string[];
  title: string;
  highlight: string;
  description: string;
  code: string;
  cta: string;
  icon: any;
  gradient: string;
  expiry: string;
}

export const nobleOffers: Offer[] = [
  {
    id: 'smile-scan',
    category: 'treatment',
    targetSection: ['services', 'treatments', 'invisalign-page', 'aligner-page'],
    title: 'Digital Smile Simulation',
    highlight: 'FREE CONSULTATION',
    description: 'See your future smile in 3D before starting any treatment. Limited to 5 slots this week.',
    code: 'SMILE2025',
    cta: 'Claim Free Scan',
    icon: Sparkles,
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700',
    expiry: 'Valid for next 48 hours'
  },
  {
    id: 'implant-discount',
    category: 'treatment',
    targetSection: ['dental-implants-page', 'team'],
    title: 'Biological Implants',
    highlight: '₹5,000 DISCOUNT',
    description: 'Get a flat discount on premium Swiss Straumann implants. Includes free CBCT mapping.',
    code: 'NOBLEGIFT',
    cta: 'Reserve Offer',
    icon: ShieldCheck,
    gradient: 'from-blue-600 via-indigo-700 to-slate-900',
    expiry: 'Limited Time Surgical Grant'
  },
  {
    id: 'rct-comfort',
    category: 'treatment',
    targetSection: ['rct-page', 'root-canal', 'treatments'],
    title: 'Painless RCT Protocol',
    highlight: 'SINGLE VISIT SPECIAL',
    description: 'Microscopic single-visit root canal with zero post-op pain. Book a priority slot today.',
    code: 'RELIEF24',
    cta: 'Get Relief',
    icon: Zap,
    gradient: 'from-blue-500 to-teal-500',
    expiry: 'Emergency slots available'
  },
  {
    id: 'gbt-scaling',
    category: 'treatment',
    targetSection: ['scaling-page', 'products', 'scaling-whitening'],
    title: 'Guided Biofilm Therapy',
    highlight: '20% INTRO OFFER',
    description: 'Upgrade to EMS AirFlow® heated water scaling. The most comfortable cleaning ever.',
    code: 'GBTFRESH',
    cta: 'Book Spa Clean',
    icon: Droplets,
    gradient: 'from-teal-400 to-blue-600',
    expiry: 'Freshness Guaranteed'
  },
  {
    id: 'kids-shield',
    category: 'treatment',
    targetSection: ['kids-page', 'kids-dentistry'],
    title: 'Little Smiles Shield',
    highlight: 'FREE FLUORIDE VARNISH',
    description: 'Free protective coating for kids during their first checkup. Building healthy habits early.',
    code: 'KIDSMYLE',
    cta: 'Book Baby Visit',
    icon: Baby,
    gradient: 'from-purple-500 to-pink-500',
    expiry: 'For ages 1-12'
  },
  {
    id: 'product-bundle',
    category: 'product',
    targetSection: ['products'],
    title: 'Clinical Hygiene Kit',
    highlight: '25% BUNDLE OFF',
    description: 'Professional-grade Enafix & Amflor bundles curated for your specific dental profile.',
    code: 'CARE25',
    cta: 'Shop Now',
    icon: Gift,
    gradient: 'from-emerald-500 via-teal-600 to-blue-700',
    expiry: 'Exclusive Online Offer'
  },
  {
    id: 'first-visit',
    category: 'general',
    targetSection: ['home', 'about', 'faq'],
    title: 'New Patient Special',
    highlight: 'FREE AI DIAGNOSIS',
    description: 'First-time visitors get a complete AI-powered dental health audit at zero cost.',
    code: 'WELCOME',
    cta: 'Book Now',
    icon: Zap,
    gradient: 'from-orange-500 via-rose-500 to-purple-600',
    expiry: 'For New Registrations Only'
  }
];

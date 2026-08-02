export interface ServiceItem {
  id: string;
  title: string;
  category: 'media' | 'web' | 'brand';
  shortDesc: string;
  fullDesc: string;
  features: string[];
  offerings?: string[];
  thumbnails?: string[];
  metrics?: string;
  iconName?: string;
  gridSpan?: string;
  visualType?: 'photo' | 'video' | 'code' | 'brand';
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  category: 'Custom Web Dev' | '8K Videography' | 'Brand & Editorial' | 'Full Agency Retainer';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
    change: string;
  }[];
  heroImage: string;
  gallery: string[];
  techStack: string[];
  featured: boolean;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface FloatingNodeData {
  id: string;
  label: string;
  subtext: string;
  value: string;
  x: number; // percentage in view
  y: number; // percentage in view
  type: 'media' | 'web' | 'system';
  connections: string[]; // target node IDs
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  logo: string;
  avatar: string;
  projectType: string;
}

export interface ClientLogo {
  name: string;
  symbol: string;
  industry: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  scope: string[];
  budget: string;
  message: string;
}

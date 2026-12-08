export interface Profile {
  name: string;
  location: string;
  positioning: string; // e.g. "Developer / Freelancer / MCA Student"
  heroTitle: string; // e.g. "BUILDING DIGITAL PRODUCTS WITH CODE + AI."
  heroSub: string;
  aboutIntro: string;
  aboutStory: string;
  profileImage: string;
  availability: string; // e.g. "Available for Freelance & Full-Time"
  isAvailable: boolean;
  yearsExperience: string;
  projectsCompleted: string;
  satisfiedClients: string;
  coffeeCups: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  category: string; // e.g. "Flutter", "AI", "Python", "Automation", "Web", "Mobile"
  technologies: string[];
  heroImage: string;
  gallery: string[];
  videoUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  featured: boolean;
  published: boolean; // draft vs published
  archived?: boolean;
  projectDate: string;
  client?: string;
  projectType: string; // e.g. "Personal", "Client", "Open Source", "Academic"
  problem?: string;
  solution?: string;
  features?: string[];
  architecture?: string;
  challenges?: string;
  results?: string;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
  repoId?: number;
  githubFullName?: string;
  language?: string;
  stars?: number;
  forks?: number;
  license?: string;
  status?: string;
  visualType?: string;
  coverIsIllustrative?: boolean;
  demoVideoUrl?: string;
  videoThumbnail?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoDuration?: string;
  demoEnabled?: boolean;
  showComingSoon?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: 'Mobile' | 'AI & ML' | 'Languages' | 'Frontend' | 'Backend & Cloud' | 'Tools & Automation' | 'Web';
  level: number; // 0-100
  displayOrder: number;
  enabled: boolean;
  description?: string;
  brandColor?: string;
  logoUrl?: string;
  floatingAnimation?: boolean;
  showProficiency?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyLogo?: string;
  website?: string;
  displayOrder: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  course: string;
  startYear: string;
  endYear: string;
  description: string;
  logo?: string;
  certificate?: string;
  displayOrder: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  description: string;
  displayOrder: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  price?: string;
  ctaText?: string;
  displayOrder: number;
  enabled: boolean;
}

export interface SocialLink {
  id: string;
  platform: string; // "GitHub", "LinkedIn", "Instagram", "Email", "Phone", "WhatsApp", "Twitter"
  url: string;
  icon: string;
  enabled: boolean;
  displayOrder: number;
}

export interface Resume {
  id: string;
  url: string;
  fileName: string;
  updatedAt: string;
  isActive: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedDate: string;
  author: string;
  published: boolean;
  readTime: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'replied' | 'archived';
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  cardBackground: string;
  textColor: string;
  mutedTextColor: string;
  borderColor: string;
  fontFamily: string;
  borderRadius: string; // 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  darkModeDefault: boolean;
}

export interface SeoSettings {
  websiteTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  favicon: string;
  author: string;
  canonicalUrl: string;
}

export interface SiteSettings {
  googleAnalyticsId?: string;
  customStatusText: string;
  availabilityBadgeText: string;
  contactEmail: string;
  contactPhone: string;
  navItems: { id: string; label: string; href: string; enabled: boolean; order: number }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  displayOrder: number;
  enabled: boolean;
}

export interface ThreeSettings {
  enable3D: boolean;
  enableParticles: boolean;
  particleDensity: number;
  particleSpeed: number;
  mouseInteraction: boolean;
  scrollInteraction: boolean;
  postProcessing: boolean;
  bloom: boolean;
  noise: boolean;
  chromaticAberration: boolean;
  animationIntensity: number;
  mobile3D: boolean;
  desktopQuality: 'low' | 'medium' | 'high' | 'ultra';
  reducedMotionFallback: boolean;
  enableFloatingLogos?: boolean;
  floatingSpeed?: number;
  glowIntensity?: number;
  connectionLines?: boolean;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  services: Service[];
  socialLinks: SocialLink[];
  resume: Resume;
  blogPosts: BlogPost[];
  contactMessages: ContactMessage[];
  themeSettings: ThemeSettings;
  seoSettings: SeoSettings;
  siteSettings: SiteSettings;
  threeSettings: ThreeSettings;
  testimonials: Testimonial[];
}

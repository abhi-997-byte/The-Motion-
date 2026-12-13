export interface Project {
  id: string;
  title: string;
  client: string;
  category: "YouTube" | "Commercial" | "Motion Graphics" | "Travel" | "Shorts" | "Corporate";
  videoUrl: string; // Embed or showcase video url
  thumbnailUrl: string;
  duration: string;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlights: string[];
  priceEst: string;
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[]; // level out of 100
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: "work" | "education" | "award" | "project";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  avatarUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPremium: boolean;
  tagline: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  category: "Editing Tips" | "Motion Graphics" | "AI Tools" | "YouTube Growth" | "Content Creation";
  date: string;
  readTime: string;
  imageUrl: string;
}

// AI Director Tool types
export interface DirectorPitchRequest {
  genre: string;
  projectDescription: string;
  visualTone: string;
  soundStyle: string;
}

export interface ShotIdea {
  timestamp: string;
  shotType: string;
  visuals: string;
  audioEffects: string;
  transitionEffect: string;
}

export interface DirectorPitchResponse {
  title: string;
  conceptSummary: string;
  colorPalette: string[];
  visualStyleNotes: string;
  timelineDraft: ShotIdea[];
  postProductionAdvice: string;
  estimatedEffortDays: number;
}

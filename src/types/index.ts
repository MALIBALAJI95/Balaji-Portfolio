export type ViewerProfile = 'recruiter' | 'developer' | 'explorer';

export interface ProfileOption {
  id: ViewerProfile;
  name: string;
  role: string;
  subtitle: string;
  description: string;
  avatarBg: string;
  avatarIcon: string;
  focusBadge: string;
  targetSection: string;
  features: string[];
}

export type ProjectCategory =
  | 'AI & Deep Learning'
  | 'Cloud & Distributed Systems'
  | 'Full-Stack Engineering'
  | 'Fintech & Security'
  | 'Social Impact & EdTech';

export type CardThemeColor =
  | 'amber'
  | 'cyan'
  | 'red'
  | 'purple'
  | 'emerald'
  | 'rose'
  | 'lime'
  | 'orange'
  | 'blue'
  | 'indigo'
  | 'teal';

export type CardIconType =
  | 'credit-card'
  | 'multi-tenant'
  | 'shield'
  | 'rag-network'
  | 'medical-dna'
  | 'cloud-engine'
  | 'satellite'
  | 'voice-sound'
  | 'artisan'
  | 'active-loop'
  | 'classroom'
  | 'cart';

export interface Project {
  id: string;
  title: string;
  seriesTag: string;
  category: ProjectCategory;
  subheadingTags: string;
  themeColor: CardThemeColor;
  iconType: CardIconType;
  matchScore: string;
  year: string;
  status: 'In Production' | 'Research Paper' | 'Deployed' | 'Open Source';
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architectureDetails: string[];
  techStack: string[];
  keyContributions: string[];
  results?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  coverImage: string;
  backdropImage: string;
  posterBadge?: string;
}

export interface JourneyEpisode {
  id: string;
  episodeNumber: number;
  title: string;
  period: string;
  role: string;
  organization: string;
  synopsis: string;
  technicalMilestones: string[];
  techStack: string[];
}

export interface JourneySeason {
  seasonNumber: number;
  seasonTitle: string;
  tagline: string;
  timeframe: string;
  episodes: JourneyEpisode[];
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  badge?: string;
  summary: string;
  responsibilities: string[];
  techStack: string[];
  stats?: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  highlighted?: boolean;
  tag?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  iconName: string;
  description: string;
  skills: SkillItem[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  badge: string;
  category: 'Hackathon' | 'Academic' | 'Certification' | 'Leadership';
}

export interface ProblemSolvedItem {
  problem: string;
  solution: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface ProjectLinkItem {
  label: string;
  url: string;
  type: 'live' | 'backend' | 'frontend' | 'monorepo' | 'docs';
}

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  bulletPoints: string[];
  linkText: string;
  linkUrl: string;
  problemSolved?: ProblemSolvedItem[];
  features?: FeatureItem[];
  links?: ProjectLinkItem[];
  architecture: {
    overview: string;
    diagram?: string;
    diagramImage?: string;
    codeSnippet?: string;
    techStack: Record<string, string>;
    databaseSchema: string[];
    dataFlow: string[];
    detailedArchitecture?: string[];
  };
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  details?: string;
}

export interface AwardItem {
  title: string;
  description: string;
}


export interface ProfileLink {
  name: string;
  url: string;
  label: string;
  iconName: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  details: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  bulletPoints: string[];
  linkText: string;
  linkUrl: string;
  architecture: {
    overview: string;
    techStack: Record<string, string>;
    databaseSchema: string[];
    dataFlow: string[];
    codeSnippet: string;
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

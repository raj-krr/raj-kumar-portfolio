import { Project, SkillCategory, EducationItem, AwardItem, ProfileLink, ExperienceItem } from './types';
import { projectsData } from './data/projects';

export { projectsData };

export const skillsData: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++']
  },
  {
    category: 'Frontend',
    skills: ['React / Next.js', 'Tailwind CSS', 'Redux', 'WebGL / Three.js']
  },
  {
    category: 'Backend',
    skills: ['Node.js / Express', 'Hono', 'REST & GraphQL', 'PostgreSQL', 'MongoDB']
  },
  {
    category: 'Cloud',
    skills: ['Docker', 'AWS', 'Vercel AI SDK', 'CI/CD Pipelines']
  }
];

export const educationData: EducationItem[] = [
  {
    period: '2021 — PRESENT',
    institution: 'Ajay Kumar Garg Engineering College',
    degree: 'B.Tech in CS & IT',
    details: 'Ajay Kumar Garg Engineering College (AKGEC) is highly regarded for its rigorous technical curriculum. Focusing on software engineering foundations, data structures, algorithms, and distributed systems.'
  },
  {
    period: '2020 — 2022',
    institution: 'H.S. Disha Public School',
    degree: 'Higher Secondary (Class XII)',
    details: 'Completed intermediate education with an aggregate score of 91% in Physics, Chemistry, and Mathematics (PCM).'
  },
  {
    period: '2019 — 2021',
    institution: 'Sanskar Public School',
    degree: 'Higher Secondary (Class XII)',
    details: 'Completed advanced high school coursework in Physics, Chemistry, and Mathematics (PCM).'
  }
];

export const awardsData: AwardItem[] = [
  {
    title: 'Reliance Foundation Scholar',
    description: 'Selected nationwide among thousands of applicants for academic excellence, innovative potential, and leadership credentials.'
  },
  {
    title: 'LeetCode Specialist',
    description: 'Solved over 100+ highly complex algorithmic challenges on LeetCode with elegant space and time complexities, mastering Data Structures and Systems Design.'
  }
];

export const profileLinks: ProfileLink[] = [
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/mr_rajkumar3579/',
    label: '100+ Solved',
    iconName: 'leetcode'
  },
  {
    name: 'Codeforces',
    url: 'https://codeforces.com/profile/mr_rajkumar3579',
    label: 'Specialist',
    iconName: 'codeforces'
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/users/mr_rajkumar',
    label: '4★ Coder',
    iconName: 'codechef'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/mr-rajkumar3579',
    label: 'Source Code',
    iconName: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/mr-rajkumar',
    label: 'Professional Network',
    iconName: 'linkedin'
  },
  {
    name: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/user/mr_rajkumar/',
    label: 'DSA Practice',
    iconName: 'geeksforgeeks'
  }
];

export const experienceData: ExperienceItem[] = [
  {
    period: 'MAY 2026 — PRESENT',
    company: 'Collegepur',
    role: 'Backend Developer Intern',
    details: 'Developing scalable backend systems, database schemas, and data pipelines to support high-throughput services. Optimizing PostgreSQL query performance, handling concurrent requests, and reducing API response latency.'
  },
  {
    period: 'JANUARY 2026 — PRESENT',
    company: 'AWS Cloud Club of AKGEC',
    role: 'Backend Developer',
    details: 'Designing and building backend services, database architectures, and serverless workflows. Collaborating on secure REST API endpoints, user authentication modules, and cloud integrations for student-centric platforms.'
  }
];

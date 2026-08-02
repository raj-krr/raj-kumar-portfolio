import { Project } from '../../types';
import { agentdeskProject } from './agentdesk';
import { chitchatProject } from './chitchat';
import { vowProject } from './vow';

export const projectsData: Project[] = [
  agentdeskProject,
  chitchatProject,
  vowProject
];

export { agentdeskProject, chitchatProject, vowProject };

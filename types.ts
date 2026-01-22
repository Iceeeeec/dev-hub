import { LucideIcon } from 'lucide-react';

export enum ProjectStatus {
  ONLINE = 'Online',
  IDLE = 'Idle',
  ERROR = 'Error',
}

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  description: string;
  icon: LucideIcon;
  iconColorClass: string;
  iconBgClass: string;
  iconBorderClass: string;
  actionLabel: string;
  actionIcon: LucideIcon;
  repoUrl?: string;
}

export interface NavItem {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
}
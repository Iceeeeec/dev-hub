/**
 * 标题: Types
 * 说明: 项目类型定义文件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import { LucideIcon } from 'lucide-react';

export enum ProjectStatus {
  ONLINE = 'Online',
  IDLE = 'Idle',
  ERROR = 'Error',
  CODE_ONLY = 'CodeOnly',
}

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  description: string;
  summary?: string;           // 项目摘要
  icon: LucideIcon;
  iconColorClass: string;
  iconBgClass: string;
  iconBorderClass: string;
  actionLabel: string;
  actionIcon: LucideIcon;
  repoUrl?: string;      // 代码仓库地址
  siteUrl?: string;      // 网站访问地址
}

export interface NavItem {
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
}
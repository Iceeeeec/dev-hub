/**
 * 标题: Constants
 * 说明: 项目常量配置文件
 * 时间: 2026-01-14
 * @author: zhoujunyu
 */

import { 
  Globe,
  Layout, 
  ShoppingCart,
  BookOpen,
  Server,
  Activity,
  ExternalLink,
  BarChart2,
  Settings
} from 'lucide-react';
import { Project, ProjectStatus } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Personal Blog',
    status: ProjectStatus.ONLINE,
    description: 'My personal space for thoughts and technical articles. Built with Next.js.',
    icon: BookOpen,
    iconColorClass: 'text-emerald-500',
    iconBgClass: 'bg-emerald-500/10',
    iconBorderClass: 'border-emerald-500/20',
    actionLabel: 'Visit',
    actionIcon: ExternalLink,
    siteUrl: 'https://blog.example.com',              // 网站地址
    repoUrl: 'https://github.com/example/blog'        // 仓库地址
  },
  {
    id: '2',
    name: 'Company Landing Page',
    status: ProjectStatus.ONLINE,
    description: 'Main corporate website featuring product showcase and pricing.',
    icon: Globe,
    iconColorClass: 'text-blue-500',
    iconBgClass: 'bg-blue-500/10',
    iconBorderClass: 'border-blue-500/20',
    actionLabel: 'Visit',
    actionIcon: ExternalLink,
    siteUrl: 'https://company.example.com',
    repoUrl: 'https://github.com/example/landing'
  },
  {
    id: '3',
    name: 'E-commerce Store',
    status: ProjectStatus.IDLE,
    description: 'Online shop for digital goods. Currently under scheduled maintenance.',
    icon: ShoppingCart,
    iconColorClass: 'text-amber-500',
    iconBgClass: 'bg-amber-500/10',
    iconBorderClass: 'border-amber-500/20',
    actionLabel: 'Details',
    actionIcon: Settings,
    siteUrl: 'https://shop.example.com',
    repoUrl: 'https://github.com/example/shop'
  },
  {
    id: '4',
    name: 'Legacy Admin Portal',
    status: ProjectStatus.ERROR,
    description: 'Internal dashboard for old client data. Showing 502 errors.',
    icon: Layout, 
    iconColorClass: 'text-red-500',
    iconBgClass: 'bg-red-500/10',
    iconBorderClass: 'border-red-500/20',
    actionLabel: 'Check',
    actionIcon: Activity,
    siteUrl: 'https://admin.example.com',
    repoUrl: 'https://github.com/example/admin'
  },
  {
    id: '5',
    name: 'Documentation Site',
    status: ProjectStatus.ONLINE,
    description: 'API references and user guides for the main product.',
    icon: Server,
    iconColorClass: 'text-purple-500',
    iconBgClass: 'bg-purple-500/10',
    iconBorderClass: 'border-purple-500/20',
    actionLabel: 'Visit',
    actionIcon: ExternalLink,
    siteUrl: 'https://docs.example.com',
    repoUrl: 'https://github.com/example/docs'
  },
  {
    id: '6',
    name: 'Analytics Dashboard',
    status: ProjectStatus.ONLINE,
    description: 'Real-time traffic monitoring interface for marketing team.',
    icon: BarChart2,
    iconColorClass: 'text-teal-500',
    iconBgClass: 'bg-teal-500/10',
    iconBorderClass: 'border-teal-500/20',
    actionLabel: 'Analyze',
    actionIcon: BarChart2,
    siteUrl: 'https://analytics.example.com',
    repoUrl: 'https://github.com/example/analytics'
  }
];
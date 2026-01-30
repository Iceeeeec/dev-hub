/**
 * 标题: ProjectDetail
 * 说明: 项目详情页组件
 * 时间: 2026-01-23
 * @author: zhoujunyu
 */

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Share2,
  Edit2,
  Clock,
  Code
} from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { useI18n } from '../contexts/I18nContext';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onEdit: (project: Project) => void;
  onShare: (project: Project) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ 
  project, 
  onBack, 
  onEdit, 
  onShare 
}) => {
  const { t } = useI18n();

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ONLINE: return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20';
      case ProjectStatus.IDLE: return 'text-amber-500 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20';
      case ProjectStatus.ERROR: return 'text-red-500 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20';
      case ProjectStatus.CODE_ONLY: return 'text-violet-500 bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20';
      default: return 'text-slate-500 bg-slate-50 dark:bg-slate-500/10 border-slate-200 dark:border-slate-500/20';
    }
  };

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ONLINE: return <CheckCircle className="w-5 h-5" />;
      case ProjectStatus.IDLE: return <Clock className="w-5 h-5" />;
      case ProjectStatus.ERROR: return <XCircle className="w-5 h-5" />;
      case ProjectStatus.CODE_ONLY: return <Code className="w-5 h-5" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col animate-fade-in-up overflow-hidden">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex-shrink-0 flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-4 transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>{t('detail.back')}</span>
      </button>

      <div className="flex-1 bg-white dark:bg-[#16202a] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col min-h-0">
        {/* Header */}
        <div className="p-8 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-[#16202a] flex-shrink-0">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border shadow-sm ${project.iconBgClass} ${project.iconBorderClass}`}>
                {React.createElement(project.icon, { className: `w-10 h-10 ${project.iconColorClass}` })}
              </div>
              
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{project.name}</h1>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(project.status)}`}>
                  {getStatusIcon(project.status)}
                  <span>{t(`status.${project.status}`)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => onShare(project)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors"
                title={t('actions.share')}
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onEdit(project)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors"
                title={t('actions.edit')}
              >
                <Edit2 className="w-5 h-5" />
              </button>
              
              {/* GitHub Link moved to header */}
              {project.repoUrl && (
                <a 
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1e2936] transition-colors"
                  title={t('share.repo')}
                >
                  <Github className="w-5 h-5" />
                </a>
              )}

              {project.siteUrl && (
                <a 
                  href={project.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>{t('detail.visit')}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 flex-1 overflow-y-auto custom-scrollbar">
          <section>
            <div className="markdown-content text-slate-600 dark:text-slate-300">
              <ReactMarkdown>{project.description}</ReactMarkdown>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
